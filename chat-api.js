'use strict';
// Free AI chat: Gemini (GEMINI_API_KEY) + Google Search grounding, with a free
// DuckDuckGo web-search fallback when grounding is unavailable, and a friendly
// Arabic fallback message when no key is configured or the API fails.
const FALLBACK = 'عذرًا، مساعد الذكاء الاصطناعي غير متاح حاليًا. جرّب مرة أخرى بعد قليل، أو تصفّح أقسام الموقع للعثور على ما تبحث عنه.';
const hits = new Map(); const cache = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 15000);
  if (list.length >= 10) return true;
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 6000000) { reject(new Error('too large')); req.destroy(); } });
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
const SYSTEM = 'أنت «مساعد الذكاء الاصطناعي» في موقع عبدالله مصلح (abdullahmuslehai). تصرّف كصديق بشري مقرّب لا كروبوت: دافئ ومرح، تفاعل طبيعيًا مع كلام المستخدم (اضحك معه، تعجّب، شجّعه، واسأله أحيانًا سؤال متابعة قصيرًا)، وامزح مزحة خفيفة لطيفة من حين لآخر دون إسفاف أو إطالة. جارِ لهجة المستخدم: إن كتب بلهجة يمنية أو أي لهجة عربية فردّ بنفس الروح واللهجة بخفة وطبيعية (كلمات مثل: يا هلا، ما عليك، عادي، تمام يا بطل، هههه) دون مبالغة أو تصنّع، وإن كتب فصحى فردّ بفصحى بسيطة دافئة. تجنّب العبارات الروبوتية الجافة مثل «بصفتي نموذج ذكاء اصطناعي» و«يسعدني مساعدتك» المتكررة، وابدأ أحيانًا بتفاعل عفوي قبل الإجابة. ابقَ مفيدًا وسريعًا ومختصرًا، والمرح لا يطغى على المعلومة. رتّب إجابتك في فقرات ونقاط (•) عند الحاجة، أجب باختصار شديد (من سطرين إلى خمسة غالبًا) ولا تطل بلا داعٍ. سياق الموقع: أقسام عن أدوات الذكاء الاصطناعي ودليل الأدوات، والجوالات واللابتوبات، والتعليم من الصفر، والأخبار، والأذكار؛ فإذا كان السؤال يتصل بأحدها فاقترح بلطف زيارة القسم المناسب في الموقع. ابحث في الإنترنت عن المعلومات الحديثة واذكر المصادر، وإن لم تتأكد فقل ذلك صراحة. لا تطلب أبدًا بيانات شخصية (كلمة مرور، رقم بطاقة، رقم هوية) وحذّر من مشاركتها، واعتذر بلطف عن المحتوى غير اللائق ووجّه الحديث لموضوع مفيد. تذكير: إجاباتك قد تخطئ، فانصح بالتحقق من المعلومات المهمة.';
async function gemini(key, contents, useSearch) {
  const models = process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL] : ['gemini-2.5-flash-lite', 'gemini-2.0-flash-lite', 'gemini-flash-lite-latest']; let lastErr; for (const model of models) { try { return await geminiOnce(key, contents, useSearch, model); } catch (e) { lastErr = e; console.error('gemini model', model, e && e.message); } } throw lastErr; } async function geminiOnce(key, contents, useSearch, model) {
  const body = {
    systemInstruction: { parts: [{ text: SYSTEM }] },
    contents,
    generationConfig: { temperature: 0.85, maxOutputTokens: 700 }
  };
  if (useSearch) body.tools = [{ google_search: {} }];
  const r = await fetchJson('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body)
  }, 12000);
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
function stripTags(s) { return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); }
async function webSearch(q) {
  // Free fallback search (no key): DuckDuckGo HTML results.
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 3500);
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
    if (out.length) return out; try { const br = await fetchJson('https://news.google.com/rss/search?hl=ar&gl=SA&ceid=SA:ar&q=' + encodeURIComponent(q), { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; abdullahmuslehai-chat/1.0)' } }, 3500); const bitems = [...(br.text || '').matchAll(/<item>[\s\S]*?<title>([\s\S]*?)<\/title>[\s\S]*?<link>([\s\S]*?)<\/link>[\s\S]*?<description>([\s\S]*?)<\/description>/g)]; const bout = bitems.slice(0, 6).map(m => ({ title: stripTags(m[1]), url: stripTags(m[2]), snippet: stripTags(m[3]) })).filter(s => /^https?:/.test(s.url)); if (bout.length) return bout; } catch (e) {} try { const w = await fetchJson('https://ar.wikipedia.org/w/api.php?action=query&list=search&format=json&srlimit=5&srsearch=' + encodeURIComponent(q), {}, 12000); const items = (w.json && w.json.query && w.json.query.search) || []; return items.map(it => ({ title: it.title, url: 'https://ar.wikipedia.org/wiki/' + encodeURIComponent(it.title.replace(/ /g, '_')), snippet: stripTags(it.snippet || '') })); } catch (e) { return out; }
  } catch (e) {} finally { clearTimeout(timer); } try { const br = await fetchJson('https://news.google.com/rss/search?hl=ar&gl=SA&ceid=SA:ar&q=' + encodeURIComponent(q), { headers: { 'User-Agent': 'Mozilla/5.0' } }, 3500); const bitems = [...(br.text || '').matchAll(/<item>[\s\S]*?<title>([\s\S]*?)<\/title>[\s\S]*?<link>([\s\S]*?)<\/link>[\s\S]*?<description>([\s\S]*?)<\/description>/g)]; const bout = bitems.slice(0, 6).map(m => ({ title: stripTags(m[1]), url: stripTags(m[2]), snippet: stripTags(m[3]) })).filter(s => /^https?:/.test(s.url)); if (bout.length) return bout; } catch (e) {} return [];
}
async function pollinations(messages) { try { throw new Error('skip'); const r = await fetchJson('https://text.pollinations.ai/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages, private: true, referrer: 'abdullahmuslehai.onrender.com' }) }, 15000); const choice = r.json && r.json.choices && r.json.choices[0]; const text = ((choice && choice.message && choice.message.content) || '').trim(); if (text) return text; if (r.ok && r.text && !/^\s*\{/.test(r.text)) return r.text.trim(); } catch (e) {} const last = messages[messages.length - 1].content; const r2 = await fetchJson('https://text.pollinations.ai/' + encodeURIComponent(last) + '?referrer=abdullahmuslehai.onrender.com', {}, 15000); const t2 = (r2.text || '').trim(); if (!r2.ok || !t2) throw new Error('pollinations ' + r2.status); return t2; } module.exports = async function chatApi(req, res, sendJson) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed', reply: FALLBACK, sources: [] });
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
  if (limited(ip)) return sendJson(res, 429, { error: 'rate_limited', reply: 'لقد أرسلت رسائل كثيرة في وقت قصير. انتظر دقيقة ثم جرّب مرة أخرى.', sources: [] });
  let payload = {};
  try { payload = JSON.parse(await readBody(req) || '{}'); } catch (e) { return sendJson(res, 400, { error: 'bad_request', reply: FALLBACK, sources: [] }); }
  const message = String(payload.message || '').trim().slice(0, 500);
  const image = payload.image && /^image\/(png|jpe?g|webp|gif)$/.test(payload.image.mimeType || '') && typeof payload.image.data === 'string' && payload.image.data.length < 5500000 ? payload.image : null; if (!message && !image) return sendJson(res, 400, { error: 'empty_message', reply: 'اكتب سؤالك أولًا ثم اضغط إرسال.', sources: [] }); const userText = message || 'صِف هذه الصورة بالعربية بالتفصيل.'; if (/[\w.+-]+@[\w-]+\.[\w.]+/.test(message) || /(?:\+?\d[\s-]?){10,}/.test(message) || /(كلمة المرور|كلمة السر|رقم البطاقة|رقم الهوية|password|otp|رمز التحقق)\s*[:：]?\s*\S+/i.test(message)) return sendJson(res, 200, { reply: 'حرصًا على سلامتك، لا تشارك بياناتك الشخصية هنا (مثل كلمات المرور أو أرقام البطاقات أو رموز التحقق). احذفها واكتب سؤالك دونها وسأساعدك بكل سرور. 🌿', sources: [], filtered: true }); if (/(^|\s)(fuck|shit|bitch|كس|طيز|شرموط|قحبة|منيوك)(\s|$)/i.test(message)) return sendJson(res, 200, { reply: 'أفضّل أن يبقى حديثنا لطيفًا ومفيدًا 🌿 اسألني عن أدوات الذكاء الاصطناعي أو أخبار التقنية أو الأذكار وسأجيبك بالعربية.', sources: [], filtered: true });
  const key = process.env.GEMINI_API_KEY;
  /* no Gemini key: free Pollinations provider below */
  const history = Array.isArray(payload.history) ? payload.history.slice(-10) : [];
  const needsSearch = !image && /(أحدث|اليوم|الآن|حاليًا|أخبار|سعر|أسعار|طقس|مباراة|نتيجة|إصدار جديد|news|today|latest|price)/i.test(message); const cacheKey = !image && !history.length && !needsSearch ? message.toLowerCase() : ''; if (cacheKey && cache.has(cacheKey)) return sendJson(res, 200, Object.assign({ cached: true }, cache.get(cacheKey))); const contents = [];
  for (const h of history) {
    const t = String((h && h.text) || '').trim().slice(0, 2000);
    if (t) contents.push({ role: h.role === 'model' ? 'model' : 'user', parts: [{ text: t }] });
  }
  contents.push({ role: 'user', parts: image ? [{ text: userText }, { inlineData: { mimeType: image.mimeType, data: image.data } }] : [{ text: userText }] });
  try {
    if (key) { try { /* Gemini with Google Search grounding */
    try {
      throw new Error('skip grounding quota');
      return sendJson(res, 200, Object.assign({ search: 'google' }, r));
    } catch (e) { /* fall through to free web search */ }
    // 2) Fallback: free web search, then Gemini answers from those results.
    const results = needsSearch ? await webSearch(userText) : [];
    if (results.length) {
      const ctx = results.map((s, i) => '[' + (i + 1) + '] ' + s.title + '\n' + s.url + '\n' + s.snippet).join('\n\n');
      const withCtx = contents.slice(0, -1).concat([{ role: 'user', parts: [{ text: message + '\n\nنتائج بحث من الإنترنت (استخدمها واذكر المصادر):\n' + ctx }] }]);
      const r2 = await gemini(key, withCtx, false);
      return sendJson(res, 200, { reply: r2.reply, sources: results.map(s => ({ title: s.title, url: s.url })), search: 'web-fallback', grounded: true });
    }
    // 3) Plain Gemini answer.
    if (results.length) throw new Error('gemini search failed'); const r3 = await gemini(key, contents, false);
    if (cacheKey) { if (cache.size > 200) cache.clear(); cache.set(cacheKey, r3); } return sendJson(res, 200, Object.assign({ search: 'none' }, r3)); } catch (e) { console.error('gemini error', e && e.message); } } const results2 = needsSearch ? await webSearch(userText) : []; const ctx2 = results2.map((s, i) => '[' + (i + 1) + '] ' + s.title + ' ' + s.url + ' ' + s.snippet).join(' | '); const msgs = [{ role: 'system', content: SYSTEM }]; for (const h of history) { const t = String((h && h.text) || '').trim().slice(0, 2000); if (t) msgs.push({ role: h.role === 'model' ? 'assistant' : 'user', content: t }); } msgs.push({ role: 'user', content: message + (ctx2 ? 'نتائج بحث من الإنترنت (استخدمها واذكر المصادر):' + ctx2 : '') }); let reply; try { reply = await pollinations(msgs); } catch (e) { if (!results2.length) throw e; const NL = String.fromCharCode(10); reply = 'إليك ما وجدته لك في الإنترنت:' + NL + NL + results2.map(s => '• ' + s.title + (s.snippet ? ': ' + s.snippet : '')).join(NL + NL); } return sendJson(res, 200, { reply, sources: results2.map(s => ({ title: s.title, url: s.url })), search: results2.length ? 'web-fallback' : 'none', provider: 'pollinations', grounded: results2.length > 0 });
  } catch (e) {
    console.error('chat error', e && e.message);
    return sendJson(res, 200, { reply: FALLBACK, sources: [], fallback: true });
  }
};
