/* محادثة ذكاء اصطناعي مجانية: صندوق صغير أسفل الصفحة الرئيسية يفتح واجهة محادثة منفصلة. */
(function () {
  'use strict';
  if (window.__aiChat) return; window.__aiChat = 1;
  var history = [];
  var css = [
    '.ai-chat-launch{display:block;width:min(94vw,520px);margin:18px auto 6px;padding:14px 18px;border:1.5px solid rgba(45,212,191,.65);border-radius:999px;background:linear-gradient(135deg,rgba(45,212,191,.18),rgba(245,181,68,.16));color:#eafffb;font-family:Cairo,sans-serif;font-size:18px;font-weight:800;cursor:pointer;text-align:center;box-shadow:0 10px 28px rgba(0,0,0,.28)}',
    '.ai-chat-launch small{display:block;font-size:13px;font-weight:600;color:#bfe9e2;margin-top:2px}',
    '.ai-chat-launch:hover{transform:translateY(-2px)}',
    '#aiChatPage{position:fixed;inset:0;z-index:100010;display:none;flex-direction:column;background:linear-gradient(180deg,#04141f,#06202b);color:#eef7fa;direction:rtl;font-family:"IBM Plex Sans Arabic",system-ui,sans-serif}',
    '#aiChatPage.open{display:flex}',
    '.ai-chat-head{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid #1d4356;background:#05232e}',
    '.ai-chat-head h2{flex:1;margin:0;font-family:Cairo,sans-serif;font-size:20px;color:#fff}',
    '.ai-chat-head button{border:1px solid #24536a;background:#0a2432;color:#e8f6f8;border-radius:12px;padding:9px 14px;cursor:pointer;font-weight:700}',
    '#aiChatMsgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;max-width:820px;width:100%;margin:0 auto;box-sizing:border-box}',
    '.ai-msg{max-width:88%;padding:12px 16px;border-radius:18px;line-height:1.9;white-space:pre-wrap;overflow-wrap:anywhere}',
    '.ai-msg.me{align-self:flex-start;background:linear-gradient(135deg,#2dd4bf,#14b8a6);color:#04202b;border-bottom-right-radius:6px}',
    '.ai-msg.bot{align-self:flex-end;background:#0a2a3a;border:1px solid #1d4356;color:#e6f4f6;border-bottom-left-radius:6px}',
    '.ai-sources{margin-top:10px;padding-top:8px;border-top:1px solid #1d4356;font-size:13.5px}',
    '.ai-sources b{color:#f5c86b}.ai-sources a{display:block;color:#2dd4bf;text-decoration:none;margin-top:4px;overflow-wrap:anywhere}',
    '.ai-sources a:hover{text-decoration:underline}',
    '#aiChatForm{display:flex;gap:10px;padding:12px 16px calc(12px + env(safe-area-inset-bottom));border-top:1px solid #1d4356;background:#05232e;max-width:820px;width:100%;margin:0 auto;box-sizing:border-box}',
    '#aiChatInput{flex:1;padding:13px 16px;border-radius:999px;border:1px solid #24536a;background:#071e2c;color:#eef7fa;font-size:16px}',
    '#aiChatSend{border:0;border-radius:999px;padding:13px 24px;background:linear-gradient(135deg,#fde68a,#f5b544);color:#1a1205;font-weight:900;cursor:pointer;font-family:Cairo,sans-serif}',
    '#aiChatSend:disabled{opacity:.55;cursor:wait}'
  ].join('');
  var style = document.createElement('style'); style.id = 'ai-chat-style'; style.textContent = css;
  document.head.appendChild(style);

  var page = document.createElement('section');
  page.id = 'aiChatPage'; page.setAttribute('role', 'dialog'); page.setAttribute('aria-modal', 'true'); page.setAttribute('aria-label', 'محادثة الذكاء الاصطناعي');
  page.innerHTML = '<div class="ai-chat-head"><button type="button" id="aiChatBack">→ رجوع</button>'
    + '<h2>🤖 اسأل الذكاء الاصطناعي</h2><button type="button" id="aiChatClear">محادثة جديدة</button></div>'
    + '<div id="aiChatMsgs" aria-live="polite"></div>'
    + '<form id="aiChatForm"><input id="aiChatInput" type="text" maxlength="2000" autocomplete="off" '
    + 'placeholder="اكتب سؤالك… أبحث لك في الإنترنت وأجيب بالعربية مع المصادر" aria-label="اكتب سؤالك">'
    + '<button id="aiChatSend" type="submit">إرسال</button></form>';
  document.body.appendChild(page);
  var msgs = page.querySelector('#aiChatMsgs');
  var input = page.querySelector('#aiChatInput');
  var sendBtn = page.querySelector('#aiChatSend');

  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  function addMsg(text, who, sources) {
    var d = document.createElement('div'); d.className = 'ai-msg ' + who; d.innerHTML = esc(text);
    if (sources && sources.length) {
      var box = document.createElement('div'); box.className = 'ai-sources'; box.innerHTML = '<b>🔎 المصادر:</b>';
      sources.forEach(function (s) {
        if (!s || !/^https?:\/\//.test(s.url || '')) return;
        var a = document.createElement('a'); a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.textContent = '• ' + (s.title || s.url); box.appendChild(a);
      });
      if (box.children.length > 1) d.appendChild(box);
    }
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
  }
  function greet() {
    if (!msgs.children.length) addMsg('مرحبًا بك 👋 أنا مساعد الذكاء الاصطناعي في موقع عبدالله مصلح. اسألني عن أي شيء، وسأبحث لك في الإنترنت وأجيب بالعربية مع روابط المصادر.', 'bot');
  }
  function openChat() { greet(); page.classList.add('open'); document.body.style.overflow = 'hidden'; setTimeout(function () { input.focus(); }, 60); }
  function closeChat() { page.classList.remove('open'); document.body.style.overflow = ''; if (location.hash === '#chat') window.history.back(); }
  page.querySelector('#aiChatBack').addEventListener('click', closeChat);
  page.querySelector('#aiChatClear').addEventListener('click', function () { history = []; msgs.innerHTML = ''; greet(); input.focus(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && page.classList.contains('open')) closeChat(); });

  page.querySelector('#aiChatForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim(); if (!q || sendBtn.disabled) return;
    input.value = ''; addMsg(q, 'me');
    var waiting = addMsg('⏳ أبحث في الإنترنت وأجهّز الإجابة…', 'bot');
    sendBtn.disabled = true;
    fetch('/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: q, history: history.slice(-10) })
    }).then(function (r) { return r.json(); }).then(function (data) {
      waiting.remove();
      var reply = (data && data.reply) || 'عذرًا، تعذّر الحصول على إجابة الآن. جرّب مرة أخرى بعد قليل.';
      addMsg(reply, 'bot', data && data.sources);
      history.push({ role: 'user', text: q }, { role: 'model', text: reply });
    }).catch(function () {
      waiting.remove();
      addMsg('عذرًا، حدث خطأ في الاتصال. تحقق من الإنترنت وجرّب مرة أخرى.', 'bot');
    }).finally(function () { sendBtn.disabled = false; input.focus(); });
  });

  function isHome() {
    var h = (location.hash || '').replace(/^#\/?/, '').split(/[/?]/)[0];
    return !h || h === 'home' || h === 'index' || h === 'chat';
  }
  function ensureLauncher() {
    var existing = document.querySelector('.ai-chat-launch'); if (existing) { existing.style.display = isHome() ? 'block' : 'none'; return; } if (!isHome()) return;
    var hero = document.querySelector('.hero');
    if (!hero) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'credit ai-chat-launch'; b.id = 'aiChatLaunch';
    b.innerHTML = '💬 اسأل الذكاء الاصطناعي<small>ابحث واسأل عن أي شيء — إجابة بالعربية مع المصادر</small>';
    b.addEventListener('click', function () { location.hash = '#chat'; openChat(); });
    b.style.marginBottom = '96px'; document.body.appendChild(b); /* أسفل الصفحة الرئيسية، تحت النص العربي */
  }
  ensureLauncher();
  setInterval(ensureLauncher, 800);
  window.addEventListener('hashchange', function () {
    ensureLauncher();
    if (location.hash === '#chat') openChat();
    else if (page.classList.contains('open')) { page.classList.remove('open'); document.body.style.overflow = ''; }
  });
  if (location.hash === '#chat') openChat();
})();
