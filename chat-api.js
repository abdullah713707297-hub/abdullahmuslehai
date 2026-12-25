'use strict';
// Free AI chat: Gemini (GEMINI_API_KEY) + Google Search grounding, with a free
// DuckDuckGo web-search fallback when grounding is unavailable, and a friendly
// Arabic fallback message when no key is configured or the API fails.
const FALLBACK = 'عذرًا، مساعد الذكاء الاصطناعي غير متاح حاليًا. جرّب مرة أخرى بعد قليل، أو تصفّح أقسام الموقع للعثور على ما تبحث عنه.';
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (list.length >= 10) return true;
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 32768) { reject(new Error('too large')); req.destroy(); } });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}
async function fetchJson(url, options, ms) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), ms || 30000);
  try {
    const r = await fetch(url, Object.assign({}, options || {}, { signal: ctl.signal }));
    const text = await r.text();
    let json = null; try { json = JSON.parse(text); } catch (e) {}
    return { ok: r.ok, status: r.status, json, text };
  } finally { clearTimeout(timer); }
}
const SYSTEM = 'أنت مساعد ذكاء اصطناعي في موقع عبدالله مصلح. أجب بالعربية دائمًا ما لم يطلب المستخدم لغة أخرى. ابحث في الإنترنت عن أي سؤال يحتاج معلومات حديثة أو حقائق، واذكر المصادر. كن واضحًا ومفيدًا ومختصرًا نسبيًا، وإن لم تتأكد فقل ذلك صراحة.';
async function gemini(key, contents, useSearch) {
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const body = {
    systemInstruction: { parts: [{ text: SYSTEM }] },
    contents,
    generationConfig: { temperature: 0.7, maxOutputTokens: 2048 }
  };
  if (useSearch) body.tools = [{ google_search: {} }];
  const r = await fetchJson('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body)
  }, 45000);
  if (!r.ok || !r.json) throw new Error('gemini ' + r.status);
  const cand = (r.json.candidates || [])[0] || {};
  const text = ((cand.content || {}).parts || []).map(p => p.text || '').join('').trim();
  if (!text) throw new Error('empty');
  const chunks = (((cand.groundingMetadata || {}).groundingChunks) || []);
  const seen = new Set(); const sources = [];
  for (const c of chunks) {
    const w = c.web || {};
    if (w.uri && !seen.has(w.uri)) { seen.add(w.uri); sources.push({ title: w.title || w.uri, url: w.uri }); }
  }
  return { reply: text, sources: sources.slice(0, 8), grounded: sources.length > 0 };
}
function stripTags(s) { return s.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); }
async function webSearch(q) {
  // Free fallback search (no key): DuckDuckGo HTML results.
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 15000);
  try {
    const r = await fetch('https://html.duckduckgo.com/html/?q=' + encodeURIComponent(q), {
      signal: ctl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; abdullahmuslehai-chat/1.0)' }
    });
    const html = await r.text();
    const out = [];
    const re = /<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?(?:<a[^>]+class="result__snippet"[^>]*>([\s\S]*?)<\/a>)?/g;
    let m;
    while ((m = re.exec(html)) && out.length < 6) {
      let url = m[1].replace(/&amp;/g, '&');
      const uddg = url.match(/[?&]uddg=([^&]+)/);
      if (uddg) { try { url = decodeURIComponent(uddg[1]); } catch (e) {} }
      if (/^https?:\/\//.test(url)) out.push({ title: stripTags(m[2]), url, snippet: stripTags(m[3] || '') });
    }
    return out;
  } catch (e) { return []; } finally { clearTimeout(timer); }
}
module.exports = async function chatApi(req, res, sendJson) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed', reply: FALLBACK, sources: [] });
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
  if (limited(ip)) return sendJson(res, 429, { error: 'rate_limited', reply: 'لقد أرسلت رسائل كثيرة في وقت قصير. انتظر دقيقة ثم جرّب مرة أخرى.', sources: [] });
  let payload = {};
  try { payload = JSON.parse(await readBody(req) || '{}'); } catch (e) { return sendJson(res, 400, { error: 'bad_request', reply: FALLBACK, sources: [] }); }
  const message = String(payload.message || '').trim().slice(0, 2000);
  if (!message) return sendJson(res, 400, { error: 'empty_message', reply: 'اكتب سؤالك أولًا ثم اضغط إرسال.', sources: [] });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return sendJson(res, 200, { reply: FALLBACK, sources: [], fallback: true });
  const history = Array.isArray(payload.history) ? payload.history.slice(-10) : [];
  const contents = [];
  for (const h of history) {
    const t = String((h && h.text) || '').trim().slice(0, 2000);
    if (t) contents.push({ role: h.role === 'model' ? 'model' : 'user', parts: [{ text: t }] });
  }
  contents.push({ role: 'user', parts: [{ text: message }] });
  try {
    // 1) Preferred: Gemini with Google Search grounding (free tier quota).
    try {
      const r = await gemini(key, contents, true);
      return sendJson(res, 200, Object.assign({ search: 'google' }, r));
    } catch (e) { /* fall through to free web search */ }
    // 2) Fallback: free web search, then Gemini answers from those results.
    const results = await webSearch(message);
    if (results.length) {
      const ctx = results.map((s, i) => '[' + (i + 1) + '] ' + s.title + '\n' + s.url + '\n' + s.snippet).join('\n\n');
      const withCtx = contents.slice(0, -1).concat([{ role: 'user', parts: [{ text: message + '\n\nنتائج بحث من الإنترنت (استخدمها واذكر المصادر):\n' + ctx }] }]);
      const r2 = await gemini(key, withCtx, false);
      return sendJson(res, 200, { reply: r2.reply, sources: results.map(s => ({ title: s.title, url: s.url })), search: 'web-fallback', grounded: true });
    }
    // 3) Plain Gemini answer.
    const r3 = await gemini(key, contents, false);
    return sendJson(res, 200, Object.assign({ search: 'none' }, r3));
  } catch (e) {
    console.error('chat error', e && e.message);
    return sendJson(res, 200, { reply: FALLBACK, sources: [], fallback: true });
  }
};
