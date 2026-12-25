// موقع أدوات الذكاء الاصطناعي — تحت إدارة عبدالله مصلح
// خادم Node بلا إطار: يخدم الواجهة وواجهة API، ويتصل بـ Supabase Postgres عبر DATABASE_URL.
// بدون DATABASE_URL يعمل بوضع العرض من data/tools.json (للتجربة المحلية فقط).
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const seed = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'tools.json'), 'utf8'));

let pool = null;
if (process.env.DATABASE_URL) {
  const { Pool } = require('pg');
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    max: 5,
  });
}

async function initDb() {
  if (!pool) { console.log('وضع العرض: لا DATABASE_URL، الأدوات من data/tools.json'); return; }
  const schema = fs.readFileSync(path.join(__dirname, 'supabase', 'schema.sql'), 'utf8');
  await pool.query(schema);
  const { rows } = await pool.query('select count(*)::int as n from public.tools');
  if (rows[0].n === 0) {
    const seedSql = fs.readFileSync(path.join(__dirname, 'supabase', 'seed-tools.sql'), 'utf8');
    await pool.query(seedSql);
    console.log('زُرعت الأدوات الـ90 في قاعدة البيانات');
  }
  console.log('قاعدة البيانات جاهزة');
}

const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };

function sendJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}
function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 1e6) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); } });
  });
}
const clean = (v, max = 2000) => String(v == null ? '' : v).slice(0, max).trim(); function toolAnnouncement(rawName) { const toolName = clean(rawName, 120).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); const announcementSubject = '🚀 جديد موقع عبدالله مصلح!'; const announcementHtml = `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;line-height:1.9;color:#1f2937;text-align:right"><p>🚀 جديد موقع عبدالله مصلح!</p><p>يسرّنا الإعلان عن إضافة أداة جديدة إلى موقع عبدالله مصلح 🎉</p><p>أداة جديدة: <strong>${toolName}</strong></p><p>نعمل باستمرار على تطوير الموقع وإضافة أدوات ذكية ومميزة لتقديم تجربة أفضل لكم، وتسهيل الوصول إلى أحدث التقنيات والخدمات في عالم الذكاء الاصطناعي.</p><p>✨ أداة جديدة، تجربة أفضل، وإمكانيات أكبر!</p><p>ندعوكم لزيارة الموقع وتجربة الأداة الجديدة، وننتظر آراءكم واقتراحاتكم لتطوير المزيد.</p><p>افتح الموقع <a href="https://abdullahmuslehai.onrender.com/#/tools">https://abdullahmuslehai.onrender.com/#/tools</a></p><p>شكرًا لثقتكم ودعمكم المستمر ❤️</p><p>عبدالله مصلح | التقنية والذكاء الاصطناعي نحو مستقبل أفضل</p></div>`; const announcementText = `🚀 جديد موقع عبدالله مصلح!

يسرّنا الإعلان عن إضافة أداة جديدة إلى موقع عبدالله مصلح 🎉

أداة جديدة: ${clean(rawName, 120)}

نعمل باستمرار على تطوير الموقع وإضافة أدوات ذكية ومميزة لتقديم تجربة أفضل لكم، وتسهيل الوصول إلى أحدث التقنيات والخدمات في عالم الذكاء الاصطناعي.

✨ أداة جديدة، تجربة أفضل، وإمكانيات أكبر!

ندعوكم لزيارة الموقع وتجربة الأداة الجديدة، وننتظر آراءكم واقتراحاتكم لتطوير المزيد.

افتح الموقع https://abdullahmuslehai.onrender.com/#/tools

شكرًا لثقتكم ودعمكم المستمر ❤️

عبدالله مصلح | التقنية والذكاء الاصطناعي نحو مستقبل أفضل`; return { subject: announcementSubject, html: announcementHtml, text: announcementText }; }

async function listTools() {
  const fallback = () => seed.tools.map((t) => ({ ...t, clickCount: 0, ratingAvg: 0, ratingCount: 0, commentCount: 0 }));
  if (!pool) return fallback();
  try {
  const { rows } = await pool.query(`
    select t.id, t.category, t.name, t.company, t.description, t.pricing, t.arabic,
      t.has_free as "hasFree", t.strong_arabic as "strongArabic", t.url,
      t.extra_links as "extraLinks", t.click_count as "clickCount",
      coalesce(round(avg(r.rating)::numeric,1),0)::float as "ratingAvg",
      count(r.id)::int as "ratingCount",
      count(r.id) filter (where r.comment <> '')::int as "commentCount"
    from public.tools t left join public.ratings r on r.tool_id = t.id
    group by t.id order by t.category, t.id`);
  return rows;
  } catch (e) { console.error('تعذر جلب الأدوات من قاعدة البيانات، عرض النسخة المدمجة:', e.message); return fallback(); }
}

async function api(req, res, url) {
  const p = url.pathname;
  try {
    if (p === '/api/tools' && req.method === 'GET') {
      return sendJson(res, 200, { categories: seed.categories, tools: await listTools(), db: !!pool });
    }
    if (p === '/api/tools' && req.method === 'POST') {
      if (!pool) return sendJson(res, 400, { error: 'الإضافة تحتاج قاعدة بيانات مربوطة' });
      if (!ADMIN_PASSWORD || req.headers['x-admin-password'] !== ADMIN_PASSWORD)
        return sendJson(res, 401, { error: 'كلمة مرور صاحب الموقع غير صحيحة' });
      const b = await readBody(req);
      if (!clean(b.name) || !clean(b.category)) return sendJson(res, 400, { error: 'الاسم والفئة مطلوبان' });
      const { rows } = await pool.query(
        `insert into public.tools (category,name,company,description,pricing,arabic,has_free,strong_arabic,url)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9) returning id`,
        [clean(b.category, 40), clean(b.name, 120), clean(b.company, 120), clean(b.description), clean(b.pricing, 300), clean(b.arabic, 300), !!b.hasFree, !!b.strongArabic, clean(b.url, 500)]);
      try { if (process.env.RESEND_API_KEY) { const { rows: subs } = await pool.query('select email from public.subscribers order by created_at'); const from = process.env.MAIL_FROM || 'onboarding@resend.dev'; const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); const toolName = esc(clean(b.name, 120)); const { subject, html, text } = toolAnnouncement(b.name); const announcementSubject = '🚀 جديد موقع عبدالله مصلح!'; const announcementHtml = `<div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.9;color:#222"><p>يسرّنا الإعلان عن إضافة أداة جديدة إلى موقع عبدالله مصلح 🎉</p><p><strong>${clean(b.name, 120)}</strong></p><p>نعمل باستمرار على تطوير الموقع وإضافة أدوات ذكية ومميزة لتقديم تجربة أفضل لكم، وتسهيل الوصول إلى أحدث التقنيات والخدمات في عالم الذكاء الاصطناعي.</p><p>✨ أداة جديدة، تجربة أفضل، وإمكانيات أكبر!</p><p>ندعوكم لزيارة الموقع وتجربة الأداة الجديدة، وننتظر آراءكم واقتراحاتكم لتطوير المزيد.</p><p><a href="https://abdullahmuslehai.onrender.com/#/tools">https://abdullahmuslehai.onrender.com/#/tools</a></p><p>شكرًا لثقتكم ودعمكم المستمر ❤️</p><p>عبدالله مصلح | التقنية والذكاء الاصطناعي نحو مستقبل أفضل.</p></div>`; const announcementText = `يسرّنا الإعلان عن إضافة أداة جديدة إلى موقع عبدالله مصلح 🎉

${clean(b.name, 120)}

نعمل باستمرار على تطوير الموقع وإضافة أدوات ذكية ومميزة لتقديم تجربة أفضل لكم، وتسهيل الوصول إلى أحدث التقنيات والخدمات في عالم الذكاء الاصطناعي.

✨ أداة جديدة، تجربة أفضل، وإمكانيات أكبر!

ندعوكم لزيارة الموقع وتجربة الأداة الجديدة، وننتظر آراءكم واقتراحاتكم لتطوير المزيد.

https://abdullahmuslehai.onrender.com/#/tools

شكرًا لثقتكم ودعمكم المستمر ❤️

عبدالله مصلح | التقنية والذكاء الاصطناعي نحو مستقبل أفضل.`; for (let i = 0; i < subs.length; i += 50) { const batch = subs.slice(i, i + 50).map(s => s.email).filter(Boolean); if (!batch.length) continue; const r = await fetch('https://api.resend.com/emails/batch', { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(batch.map(email => ({ from, to: [email], subject, html, text }))) }); if (!r.ok) console.error('Resend notify failed', r.status, await r.text().catch(() => '')); } } } catch (e) { console.error('Subscriber notification failed', e); } return sendJson(res, 201, { id: rows[0].id });
    }
    if (p === '/api/comments' && req.method === 'GET') {
      if (!pool) return sendJson(res, 200, { comments: [] });
      const toolId = parseInt(url.searchParams.get('toolId') || '0', 10);
      const { rows } = await pool.query(
        `select rating, comment, created_at as "createdAt" from public.ratings
         where tool_id=$1 and comment <> '' order by created_at desc limit 50`, [toolId]);
      return sendJson(res, 200, { comments: rows });
    }
    if (p === '/api/rate' && req.method === 'POST') {
      if (!pool) return sendJson(res, 400, { error: 'التقييم يحتاج قاعدة بيانات مربوطة' });
      const b = await readBody(req);
      const rating = Math.min(5, Math.max(1, parseInt(b.rating, 10) || 0));
      if (!b.toolId || !rating || !clean(b.visitorId, 80)) return sendJson(res, 400, { error: 'بيانات ناقصة' });
      await pool.query(
        `insert into public.ratings (tool_id, visitor_id, rating, comment) values ($1,$2,$3,$4)
         on conflict (tool_id, visitor_id) do update set rating=excluded.rating, comment=excluded.comment`,
        [b.toolId, clean(b.visitorId, 80), rating, clean(b.comment, 500)]);
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/click' && req.method === 'POST') {
      const b = await readBody(req);
      if (pool && b.toolId) await pool.query('update public.tools set click_count = click_count + 1 where id=$1', [b.toolId]);
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/visit' && req.method === 'POST') {
      const b = await readBody(req);
      if (pool) await pool.query('insert into public.visits (visitor_id) values ($1)', [clean(b.visitorId, 80) || null]);
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/subscribe' && req.method === 'POST') {
      const b = await readBody(req);
      const email = clean(b.email, 200).toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return sendJson(res, 400, { error: 'بريد غير صحيح' });
      try{ if(pool) await pool.query('insert into public.subscribers (email) values ($1) on conflict (email) do nothing', [email]); }catch(e){}
      try{ if(process.env.RESEND_API_KEY) await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.MAIL_FROM||'onboarding@resend.dev',to:[email],subject:'أهلاً بك في موقع الذكاء الاصطناعي',html:'<h2>تم اشتراكك ✅</h2><p>سنرسل لك إشعاراً عند إضافة أدوات جديدة في موقع عبدالله مصلح.</p><p><a href="https://abdullahmuslehai.onrender.com">افتح الموقع</a></p>'})}); }catch(e){}
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/stats' && req.method === 'GET') {
      if (!pool) return sendJson(res, 200, { db: false, tools: seed.tools.length });
      const { rows } = await pool.query(`
        select (select count(*)::int from public.visits) as visits,
               (select count(distinct visitor_id)::int from public.visits) as "uniqueVisitors",
               (select count(*)::int from public.visits where created_at::date = current_date) as "visitsToday",
               (select coalesce(sum(click_count),0)::int from public.tools) as clicks,
               (select count(*)::int from public.subscribers) as subscribers,
               (select count(*)::int from public.ratings) as ratings,
               (select count(*)::int from public.tools) as tools`);
      return sendJson(res, 200, { db: true, ...rows[0] });
    }
    if (p === '/api/news' && req.method === 'GET') {
      const fallbackNews = [
        {id:1,title:'Anthropic تطلق Claude Opus 5.6 وSonnet 5.6',summary:'نماذج جديدة للبرمجة والعمل المهني بقدرات محسّنة وبنفس أسعار الجيل السابق تقريباً.',source:'Anthropic',url:'https://www.anthropic.com/news',category:'نماذج جديدة',publishedAt:'2026-12-21'},
        {id:2,title:'OpenAI تفتح برنامج Voyager ونموذج GPT-Ada لشركاء مختارين',summary:'وصول مبكر لقدرات متقدمة للشركات والجهات البحثية، دون إتاحة عامة للمستخدمين بعد.',source:'OpenAI',url:'https://openai.com/news/',category:'شركات',publishedAt:'2026-12-21'},
        {id:3,title:'OpenAI تخفف القيود على نماذج الأمن السيبراني للمدافعين',summary:'نموذج جديد لمساعدة متخصصي الأمن على إصلاح أنظمتهم بسرعة أكبر.',source:'OpenAI',url:'https://openai.com/news/',category:'أدوات',publishedAt:'2026-12-22'},
        {id:4,title:'Google تنقل Antigravity إلى الهاتف',summary:'تطبيق لإدارة وكلاء البرمجة من الجوال: متابعة العمل والموافقة على الخطوات ومراجعة الكود.',source:'Google AI',url:'https://blog.google/technology/ai/',category:'أدوات',publishedAt:'2026-12-21'},
        {id:5,title:'Meta توسّع شبكة Muse للتنسيق بين المساعدين',summary:'مساعدك يقدر يشتغل مع مساعدي أقرب الناس إليك لتنسيق الخطط، ومنها عبر واتساب.',source:'Meta AI',url:'https://ai.meta.com/blog/',category:'شركات',publishedAt:'2026-12-21'},
        {id:6,title:'Mistral تطلق Voxtral 3.1 للصوت',summary:'نماذج تعرّف على الكلام وتوليف صوت في معاينة عامة.',source:'Mistral',url:'https://mistral.ai/news',category:'نماذج جديدة',publishedAt:'2026-12-21'},
        {id:7,title:'روبوتات تبني مزارع شمسية',summary:'روبوت واحد يركّب مئات الألواح الشمسية يومياً بالتعاون مع عامل بشري.',source:'أخبار تقنية',url:'https://arabicbenchmark.com/news/',category:'بحث علمي',publishedAt:'2026-12-21'},
        {id:8,title:'Proton تطلق ترجمة تركز على الخصوصية',summary:'ترجمة نصوص وصور ومستندات بعشرات اللغات دون الاحتفاظ بمحتوى المستخدمين.',source:'Proton',url:'https://proton.me/blog',category:'أدوات',publishedAt:'2026-12-21'},
        {id:9,title:'جدل حول سرعة تطوير النماذج المتقدمة',summary:'باحثون يدعون لإبطاء وتيرة التطوير ومراجعة سياسات السلامة مع تسارع الإطلاقات.',source:'بحث علمي',url:'https://arabicbenchmark.com/news/',category:'سياسات',publishedAt:'2026-12-21'},
        {id:10,title:'نصائح Google لاستخدام Gemini في 2026',summary:'قائمة نصائح وأوامر لاستخدام Gemini والبحث بالذكاء الاصطناعي والصور.',source:'Google AI',url:'https://blog.google/technology/ai/',category:'أدوات',publishedAt:'2026-12-21'}
      ];
      if (!pool) return sendJson(res, 200, { news: fallbackNews });
      try {
        const { rows } = await pool.query(
          `select id,title,summary,source,url,category,published_at as "publishedAt"
           from public.news_items order by coalesce(published_at,created_at) desc limit 30`);
        return sendJson(res, 200, { news: rows.length ? rows : fallbackNews });
      } catch (e) { return sendJson(res, 200, { news: fallbackNews }); }
    }
    return sendJson(res, 404, { error: 'غير موجود' });
  } catch (e) {
    console.error(e);
    return sendJson(res, 500, { error: 'خطأ في الخادم' });
  }
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/healthz') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); } if (url.pathname === '/robots.txt') { res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end(['User-agent: *', 'Allow: /', 'Sitemap: https://abdullahmuslehai.onrender.com/sitemap.xml', ''].join(String.fromCharCode(10))); } if (url.pathname === '/sitemap.xml') { const base = 'https://abdullahmuslehai.onrender.com/'; const sections = ['', '#/index', '#/stats', '#/tools', '#/news', '#/english', '#/dictionary', '#/languages', '#/it', '#/ai', '#/cs', '#/programming', '#/about-programming', '#/digital', '#/cyber', '#/modern', '#/github']; return (async () => { let ids = (seed.tools || []).map((t) => t.id); try { if (pool) { const { rows } = await pool.query('select id from public.tools order by id'); if (rows.length) ids = rows.map((r) => r.id); } } catch (e) {} const urls = sections.concat(ids.map((id) => '#/tool/' + id)).map((h) => '<url><loc>' + base + h + '</loc></url>').join(''); res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' }); res.end('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>'); })(); }
  if (url.pathname === '/api/chat') return require('./chat-api')(req, res, sendJson);  if (url.pathname.startsWith('/api/')) return api(req, res, url);
  let file = url.pathname === '/' ? '/index.html' : url.pathname;
  const full = path.join(__dirname, 'public', path.normalize(file));
  if (!full.startsWith(path.join(__dirname, 'public'))) { res.writeHead(403); return res.end(); }
  fs.readFile(full, (err, data) => {
    if (err) {
      return fs.readFile(path.join(__dirname, 'public', 'index.html'), (e2, d2) => {
        res.writeHead(e2 ? 404 : 200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store, no-cache, must-revalidate' });
        let html=e2?'غير موجود':d2.toString();const tm=url.pathname.match(/^\/tool\/(.+)/);if(tm&&!e2){const name=decodeURIComponent(tm[1]).replace(/-/g,' ').replace(/[<>&"']/g,'');const og='<meta property="og:title" content="'+name+' | عبدالله مصلح"><meta property="og:description" content="'+name+' — أداة ذكاء اصطناعي على موقع عبدالله مصلح"><meta property="og:url" content="https://abdullahmuslehai.onrender.com/tool/'+tm[1]+'"><meta name="twitter:title" content="'+name+' | عبدالله مصلح">';html=html.replace('</head>',og+'</head>').replace(/<title>[^<]*<\/title>/,'<title>'+name+' | عبدالله مصلح</title>');}res.end(html);
      });
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(full)] || 'application/octet-stream', 'Cache-Control': /\.(html|js|css|jpg|jpeg|webp|png|ico)$/.test(full) ? 'no-store, no-cache, must-revalidate' : 'public, max-age=86400' });
    res.end(data);
  });
});

initDb()
  .catch((e) => console.error('تعذر تهيئة قاعدة البيانات:', e.message))
  .finally(() => server.listen(PORT, () => console.log('الموقع يعمل على المنفذ ' + PORT)));


// إشعار المشتركين بالأدوات المضافة مباشرة في قاعدة البيانات (خارج POST /api/tools).
// جدول notified_tools يمنع التكرار عند إعادة التشغيل؛ الأدوات حتى 90 تُزرع كمُشعَر بها
// عند إنشاء الجدول فقط، حتى لا تصل إعلانات قديمة، بينما تُشعَر الأدوات الأحدث مرة واحدة.
let notifiedCheckRunning = false;
async function checkUnnotifiedTools() {
  if (!pool || notifiedCheckRunning) return;
  notifiedCheckRunning = true;
  try {
    await pool.query('create table if not exists public.notified_tools (tool_id int primary key, notified_at timestamptz default now())');
    const { rows: existing } = await pool.query('select count(*)::int as n from public.notified_tools');
    if (existing[0].n === 0) {
      await pool.query('insert into public.notified_tools (tool_id) select id from public.tools where id <= 90 on conflict (tool_id) do nothing');
    }
    const { rows: tools } = await pool.query('select t.id, t.name, t.url from public.tools t left join public.notified_tools n on n.tool_id = t.id where t.id > 90 and n.tool_id is null order by t.id');
    if (!tools.length) return;
    const { rows: subs } = await pool.query('select email from public.subscribers order by created_at');
    const emails = [...new Set(subs.map((s) => String(s.email || '').trim().toLowerCase()).filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && !/@(example\.(com|org|net)|test\.com)$/.test(e)))];
    const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    for (const tool of tools) {
      if (emails.length) {
        if (!process.env.RESEND_API_KEY) { console.error('لا RESEND_API_KEY: تأجيل إشعار الأداة', tool.id); return; }
        const name = esc(clean(tool.name, 120)); const { subject, html, text } = toolAnnouncement(tool.name);
        const link = esc(clean(tool.url, 500));
        const oldBackgroundHtml = '<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif"><h2>🚀 جديد في موقع عبدالله مصلح!</h2><p>أُضيفت أداة جديدة: <b>' + clean(tool.name, 120) + '</b></p>' + (link ? '<p>رابط الأداة: <a href="' + link + '">' + link + '</a></p>' : '') + '<p><a href="https://abdullahmuslehai.onrender.com/#/tools">تصفح الأدوات</a></p></div>';
        let sent = false;
        for (let i = 0; i < emails.length; i += 1) {
          const batch = emails.slice(i, i + 1);
          const r = await fetch('https://api.resend.com/emails/batch', {
            method: 'POST',
            headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify(batch.map((to) => ({ from: process.env.MAIL_FROM || 'onboarding@resend.dev', to: [to], subject, html, text }))),
          });
          if (!r.ok) { console.error('فشل إرسال إشعار الأداة', tool.id, r.status, await r.text().catch(() => '')); continue; } sent = true; console.log('أُرسل إشعار الأداة', tool.id, r.status);
           
        }
        if (!sent) return;
      }
      await pool.query('insert into public.notified_tools (tool_id) values ($1) on conflict (tool_id) do nothing', [tool.id]);
      console.log('سُجّلت الأداة كمُشعَر بها للمشتركين', tool.id, clean(tool.name, 120));
    }
  } catch (e) {
    console.error('خطأ في فحص إشعارات الأدوات الجديدة:', e.message);
  } finally {
    notifiedCheckRunning = false;
  }
}
setInterval(checkUnnotifiedTools, 60000);
setTimeout(checkUnnotifiedTools, 10000);
