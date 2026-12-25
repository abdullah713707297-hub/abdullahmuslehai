/* مساعد عبدالله مصلح — واجهة محادثة كاملة: شريط جانبي وسجل محلي واقتراحات وصوت وصور. */
(function () {
  'use strict';
  if (window.__aiChat) return; window.__aiChat = 1;
  var LS = 'aiChatsV2';
  var chats = [];
  try { chats = JSON.parse(localStorage.getItem(LS) || '[]'); } catch (e) {}
  var activeId = chats.length ? chats[0].id : null;
  var busy = false, aborter = null, typer = null, pendingImage = null;
  function save() { try { localStorage.setItem(LS, JSON.stringify(chats.slice(0, 50))); } catch (e) {} }
  function active() { return chats.find(function (c) { return c.id === activeId; }) || null; }
  function newChat() {
    var c = { id: Date.now() + '', title: 'محادثة جديدة', msgs: [] };
    chats.unshift(c); activeId = c.id; save(); renderAll();
    setTimeout(function () { input.focus(); }, 50);
  }
  var css = `
  .ai-chat-launch{display:flex;align-items:center;gap:10px;width:min(94vw,680px);margin:88px auto 14px;position:relative;z-index:5;padding:15px 20px;border:1px solid rgba(255,255,255,.22);border-radius:999px;background:#2f2f2f;color:#ececec;font-family:inherit;font-size:16px;cursor:pointer;text-align:right;box-shadow:0 8px 30px rgba(0,0,0,.35)}
  .ai-chat-launch span{flex:1;color:#b4b4b4}.ai-chat-launch b{width:32px;height:32px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;font-size:18px}
  #aiChatPage{position:fixed;inset:0;z-index:100010;display:none;background:#212121;color:#ececec;direction:rtl;font-family:"IBM Plex Sans Arabic",system-ui,-apple-system,"Segoe UI",sans-serif}
  #aiChatPage.open{display:flex}
  .ac-side{width:272px;flex:0 0 272px;background:#171717;display:flex;flex-direction:column;padding:12px;box-sizing:border-box;transition:margin .25s}
  .ac-side.hide{margin-right:-272px}
  .ac-logo{display:flex;align-items:center;gap:10px;padding:6px 8px 14px;font-weight:800;font-size:17px}
  .ac-logo i{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#2dd4bf,#f5b544);display:grid;place-items:center;font-style:normal}
  .ac-new,.ac-item{width:100%;text-align:right;border:0;background:transparent;color:#ececec;border-radius:10px;padding:10px 12px;cursor:pointer;font-family:inherit;font-size:14.5px;display:flex;gap:10px;align-items:center}
  .ac-new:hover,.ac-item:hover{background:#2a2a2a}.ac-item.on{background:#2f2f2f}
  .ac-item span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ac-item em{font-style:normal;color:#9a9a9a;padding:0 4px}.ac-item em:hover{color:#fff}
  .ac-search{margin:10px 0 4px;padding:9px 12px;border-radius:10px;border:1px solid #333;background:#212121;color:#ececec;font-family:inherit}
  .ac-label{color:#9a9a9a;font-size:12px;padding:14px 12px 6px}
  .ac-list{flex:1;overflow-y:auto}
  .ac-user{border-top:1px solid #2a2a2a;padding:12px 8px 2px;display:flex;gap:10px;align-items:center;font-size:14px}
  .ac-user i{width:32px;height:32px;border-radius:50%;background:#0f766e;display:grid;place-items:center;font-style:normal;font-weight:800}
  .ac-main{flex:1;display:flex;flex-direction:column;min-width:0}
  .ac-top{height:56px;display:flex;align-items:center;gap:8px;padding:0 14px}
  .ac-top .model{font-weight:700;font-size:16px;padding:8px 10px;border-radius:10px}
  .ac-top .sp{flex:1}
  .ac-icon{border:0;background:transparent;color:#ececec;width:38px;height:38px;border-radius:10px;cursor:pointer;font-size:18px}
  .ac-icon:hover{background:#2f2f2f}
  .ac-scroll{flex:1;overflow-y:auto}
  .ac-col{max-width:768px;margin:0 auto;padding:20px 20px 30px;box-sizing:border-box}
  .ac-welcome{text-align:center;padding:9vh 0 26px}
  .ac-welcome h2{font-size:30px;font-weight:600;margin:0 0 8px}
  .ac-welcome p{color:#b4b4b4;margin:0}
  .ac-sugs{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:640px;margin:26px auto 0}
  .ac-sug{text-align:right;border:1px solid #383838;background:transparent;color:#ececec;border-radius:16px;padding:14px 16px;cursor:pointer;font-family:inherit;font-size:14.5px;line-height:1.7}
  .ac-sug:hover{background:#2a2a2a}.ac-sug b{display:block;font-size:18px;margin-bottom:2px}
  .ac-row{display:flex;gap:14px;margin:26px 0;line-height:1.95;font-size:16px}
  .ac-row.me{justify-content:flex-start}
  .ac-bubble{background:#2f2f2f;border-radius:22px;padding:10px 18px;max-width:78%;white-space:pre-wrap;overflow-wrap:anywhere}
  .ac-bubble img{max-width:260px;border-radius:14px;display:block;margin-bottom:8px}
  .ac-ava{width:32px;height:32px;flex:0 0 32px;border-radius:50%;background:linear-gradient(135deg,#2dd4bf,#f5b544);display:grid;place-items:center;font-size:16px;margin-top:2px}
  .ac-body{flex:1;min-width:0;overflow-wrap:anywhere}
  .ac-body p{margin:0 0 12px}.ac-body h3{margin:18px 0 8px;font-size:18px}
  .ac-body ul,.ac-body ol{margin:6px 0 14px;padding-right:22px}
  .ac-body code{background:#2f2f2f;border-radius:6px;padding:1px 6px;font-size:13.5px;direction:ltr;unicode-bidi:embed}
  .ac-code{background:#0d0d0d;border:1px solid #333;border-radius:12px;margin:12px 0;overflow:hidden;direction:ltr;text-align:left}
  .ac-code-head{display:flex;justify-content:space-between;align-items:center;background:#2a2a2a;color:#cdcdcd;font-size:12.5px;padding:7px 12px}
  .ac-code-head button{border:0;background:transparent;color:#ececec;cursor:pointer;font-family:inherit}
  .ac-code pre{margin:0;padding:14px;overflow-x:auto;font-size:13.5px;line-height:1.6}
  .ac-actions{display:flex;gap:4px;margin-top:6px}
  .ac-actions button{border:0;background:transparent;color:#b4b4b4;cursor:pointer;border-radius:8px;padding:5px 8px;font-family:inherit;font-size:13px}
  .ac-actions button:hover{background:#2f2f2f;color:#fff}
  .ac-sources{margin-top:12px;font-size:13.5px;color:#b4b4b4}
  .ac-sources a{display:inline-block;margin:4px 0 0 6px;border:1px solid #383838;border-radius:999px;padding:4px 12px;color:#ececec;text-decoration:none;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:middle}
  .ac-sources a:hover{background:#2a2a2a}
  .ac-dots span{display:inline-block;width:8px;height:8px;border-radius:50%;background:#b4b4b4;margin-left:5px;animation:acb 1s infinite}
  .ac-dots span:nth-child(2){animation-delay:.15s}.ac-dots span:nth-child(3){animation-delay:.3s}
  @keyframes acb{0%,100%{opacity:.25}50%{opacity:1}}
  .ac-composer{padding:8px 20px calc(10px + env(safe-area-inset-bottom))}
  .ac-box{max-width:768px;margin:0 auto;background:#2f2f2f;border:1px solid #424242;border-radius:28px;padding:10px 12px 8px;box-sizing:border-box}
  .ac-preview{display:none;align-items:center;gap:10px;padding:2px 6px 8px;font-size:13px;color:#cdcdcd}
  .ac-preview img{width:46px;height:46px;object-fit:cover;border-radius:10px}
  .ac-preview button{border:0;background:#424242;color:#fff;border-radius:50%;width:24px;height:24px;cursor:pointer}
  #aiChatInput{width:100%;border:0;outline:0;background:transparent;color:#ececec;font-family:inherit;font-size:16px;resize:none;max-height:180px;padding:6px 8px;box-sizing:border-box}
  .ac-tools{display:flex;align-items:center;gap:4px}
  .ac-tools .sp{flex:1}
  .ac-send{width:36px;height:36px;border-radius:50%;border:0;background:#fff;color:#111;cursor:pointer;font-size:18px;font-weight:900}
  .ac-send:disabled{background:#424242;color:#9a9a9a;cursor:default}
  .ac-mic.rec{color:#f87171}
  .ac-note{text-align:center;color:#9a9a9a;font-size:12.5px;padding:8px 0 2px}
  @media(max-width:760px){.ac-side{position:absolute;inset-inline-start:0;top:0;bottom:0;z-index:5;box-shadow:0 0 40px rgba(0,0,0,.5)}.ac-sugs{grid-template-columns:1fr}.ac-welcome h2{font-size:24px}}
  `;
  var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  var page = document.createElement('section');
  page.id = 'aiChatPage'; page.setAttribute('role', 'dialog'); page.setAttribute('aria-modal', 'true'); page.setAttribute('aria-label', 'محادثة الذكاء الاصطناعي');
  page.innerHTML =
    '<aside class="ac-side" id="acSide">'
    + '<div class="ac-logo"><i>🤖</i> مساعد عبدالله مصلح</div>'
    + '<button class="ac-new" id="acNew">✎ محادثة جديدة</button>'
    + '<input class="ac-search" id="acSearch" placeholder="🔍 بحث في المحادثات">'
    + '<div class="ac-label">المحادثات السابقة</div><div class="ac-list" id="acList"></div>'
    + '<div class="ac-user"><i>ع</i><div>زائر الموقع<small style="display:block;color:#9a9a9a">محادثة مجانية</small></div></div></aside>'
    + '<div class="ac-main"><div class="ac-top">'
    + '<button class="ac-icon" id="acToggle" title="الشريط الجانبي">☰</button>'
    + '<div class="model">مساعد الذكاء الاصطناعي ▾</div><div class="sp"></div>'
    + '<button class="ac-icon" id="acShare" title="مشاركة">↗</button>'
    + '<button class="ac-icon" id="acClose" title="إغلاق">✕</button></div>'
    + '<div class="ac-scroll" id="acScroll"><div class="ac-col" id="acCol"></div></div>'
    + '<div class="ac-composer"><div class="ac-box">'
    + '<div class="ac-preview" id="acPreview"></div>'
    + '<textarea id="aiChatInput" rows="1" maxlength="500" placeholder="اسأل أي شيء… (500 حرف كحد أقصى)" aria-label="اكتب سؤالك"></textarea>'
    + '<div class="ac-tools">'
    + '<button class="ac-icon" id="acAttach" title="إرفاق صورة">＋</button>'
    + '<input type="file" id="acFile" accept="image/*" hidden>'
    + '<button class="ac-icon ac-mic" id="acMic" title="إدخال صوتي">🎙</button>'
    + '<div class="sp"></div>'
    + '<button class="ac-send" id="aiChatSend" title="إرسال">↑</button></div></div>'
    + '<div class="ac-note">تنبيه: قد يخطئ مساعد الذكاء الاصطناعي أحيانًا، فتحقق من المعلومات المهمة والمصادر، ولا تشارك بياناتك الشخصية.</div></div></div>';
  document.body.appendChild(page);
  var col = page.querySelector('#acCol'), scroll = page.querySelector('#acScroll');
  var input = page.querySelector('#aiChatInput'), sendBtn = page.querySelector('#aiChatSend');
  var side = page.querySelector('#acSide'), list = page.querySelector('#acList');
  var preview = page.querySelector('#acPreview'), fileInput = page.querySelector('#acFile');

  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
  function md(text) {
    var blocks = [];
    var t = String(text || '').replace(/```(\w*)\n([\s\S]*?)```/g, function (m, lang, code) {
      blocks.push({ lang: lang || 'code', code: code });
      return '\u0001' + (blocks.length - 1) + '\u0001';
    });
    t = esc(t)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:#7dd3fc">$1</a>');
    var lines = t.split('\n'), html = '', inList = false;
    lines.forEach(function (line) {
      var ph = line.trim().match(/^\u0001(\d+)\u0001$/);
      if (ph) {
        if (inList) { html += '</ul>'; inList = false; }
        var b = blocks[+ph[1]];
        html += '<div class="ac-code"><div class="ac-code-head"><span>' + esc(b.lang) + '</span><button data-copy="' + esc(b.code) + '">⧉ نسخ</button></div><pre>' + esc(b.code) + '</pre></div>';
        return;
      }
      var h = line.match(/^#{1,3}\s+(.*)/);
      var li = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/);
      if (h) { if (inList) { html += '</ul>'; inList = false; } html += '<h3>' + h[1] + '</h3>'; }
      else if (li) { if (!inList) { html += '<ul>'; inList = true; } html += '<li>' + li[1] + '</li>'; }
      else if (line.trim()) { if (inList) { html += '</ul>'; inList = false; } html += '<p>' + line + '</p>'; }
    });
    if (inList) html += '</ul>';
    return html;
  }
  function sourcesHtml(sources) {
    if (!sources || !sources.length) return '';
    var links = sources.filter(function (s) { return s && /^https?:\/\//.test(s.url || ''); })
      .map(function (s) { return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">🔗 ' + esc(s.title || s.url) + '</a>'; }).join('');
    return links ? '<div class="ac-sources">المصادر:<br>' + links + '</div>' : '';
  }
  function renderList() {
    var q = (page.querySelector('#acSearch').value || '').trim();
    list.innerHTML = '';
    chats.filter(function (c) { return !q || c.title.indexOf(q) >= 0; }).forEach(function (c) {
      var b = document.createElement('button');
      b.className = 'ac-item' + (c.id === activeId ? ' on' : '');
      b.innerHTML = '<span>' + esc(c.title) + '</span><em title="حذف">🗑</em>';
      b.addEventListener('click', function (e) {
        if (e.target.tagName === 'EM') {
          chats = chats.filter(function (x) { return x.id !== c.id; });
          if (activeId === c.id) activeId = chats.length ? chats[0].id : null;
          save(); renderAll(); return;
        }
        activeId = c.id; renderAll();
        if (innerWidth <= 760) side.classList.add('hide');
      });
      list.appendChild(b);
    });
    if (!list.children.length) list.innerHTML = '<div class="ac-label">لا توجد محادثات بعد</div>';
  }
  var SUGS = [
    ['📰', 'ما أحدث أخبار الذكاء الاصطناعي اليوم؟'],
    ['💡', 'اشرح لي الذكاء الاصطناعي ببساطة'],
    ['💻', 'اكتب لي كود بايثون لحساب المتوسط'],
    ['📱', 'ما أفضل هاتف للتصوير بسعر متوسط؟']
  ];
  function renderMsgs() {
    var c = active();
    col.innerHTML = '';
    if (!c || !c.msgs.length) {
      var w = document.createElement('div'); w.className = 'ac-welcome';
      w.innerHTML = '<h2>بمَ يمكنني مساعدتك اليوم؟</h2><p>اسأل عن أي شيء، وسأبحث لك في الإنترنت وأجيب بالعربية مع المصادر.</p>';
      var grid = document.createElement('div'); grid.className = 'ac-sugs';
      SUGS.forEach(function (s) {
        var b = document.createElement('button'); b.className = 'ac-sug';
        b.innerHTML = '<b>' + s[0] + '</b>' + esc(s[1]);
        b.addEventListener('click', function () { send(s[1]); });
        grid.appendChild(b);
      });
      w.appendChild(grid); col.appendChild(w); return;
    }
    c.msgs.forEach(function (m, i) { col.appendChild(rowEl(m, i)); });
    scroll.scrollTop = scroll.scrollHeight;
  }
  function rowEl(m, i) {
    var row = document.createElement('div');
    if (m.role === 'user') {
      row.className = 'ac-row me';
      row.innerHTML = '<div class="ac-bubble">' + (m.img ? '<img src="' + m.img + '" alt="صورة مرفقة">' : '') + esc(m.text) + '</div>';
    } else {
      row.className = 'ac-row';
      row.innerHTML = '<div class="ac-ava">🤖</div><div class="ac-body">' + md(m.text) + sourcesHtml(m.sources)
        + '<div class="ac-actions"><button data-act="copy">⧉ نسخ</button>'
        + (i === (active() ? active().msgs.length - 1 : -1) ? '<button data-act="regen">↻ إعادة توليد</button>' : '')
        + '</div></div>';
      row.querySelector('[data-act="copy"]').addEventListener('click', function () { copyText(m.text, this); });
      var rg = row.querySelector('[data-act="regen"]');
      if (rg) rg.addEventListener('click', regenerate);
    }
    row.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () { copyText(btn.getAttribute('data-copy'), btn); });
    });
    return row;
  }
  function copyText(t, btn) {
    function done() { if (btn) { var o = btn.textContent; btn.textContent = '✓ تم النسخ'; setTimeout(function () { btn.textContent = o; }, 1500); } }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done).catch(done);
    else done();
  }
  function renderAll() { renderList(); renderMsgs(); }
  function setBusy(v) {
    busy = v;
    sendBtn.textContent = v ? '■' : '↑';
    sendBtn.title = v ? 'إيقاف' : 'إرسال';
  }
  function typeReply(text, sources) {
    var c = active();
    var row = document.createElement('div'); row.className = 'ac-row';
    row.innerHTML = '<div class="ac-ava">🤖</div><div class="ac-body"></div>';
    col.appendChild(row);
    var body = row.querySelector('.ac-body');
    var words = String(text).split(/(\s+)/), i = 0, shown = '';
    return new Promise(function (resolve) {
      typer = setInterval(function () {
        shown += words.slice(i, i + 6).join(''); i += 6;
        body.innerHTML = md(shown);
        scroll.scrollTop = scroll.scrollHeight;
        if (i >= words.length) {
          clearInterval(typer); typer = null;
          body.innerHTML = md(text) + sourcesHtml(sources);
          resolve();
        }
      }, 24);
      row._finish = function () {
        if (typer) { clearInterval(typer); typer = null; }
        body.innerHTML = md(text) + sourcesHtml(sources); resolve();
      };
      page._typingRow = row;
    });
  }
  async function ask(historyMsgs, message, image) {
    aborter = new AbortController();
    var r = await fetch('/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: aborter.signal,
      body: JSON.stringify({ message: message, history: historyMsgs, image: image || undefined })
    });
    return r.json();
  }
  async function send(text) {
    text = (text != null ? text : input.value).trim();
    if (busy) return;
    if (!text && !pendingImage) return;
    if (!active()) newChat();
    var c = active();
    var img = pendingImage; pendingImage = null; preview.style.display = 'none'; preview.innerHTML = '';
    input.value = ''; autoGrow();
    var historyMsgs = c.msgs.slice(-10).map(function (m) { return { role: m.role === 'user' ? 'user' : 'model', text: m.text }; });
    c.msgs.push({ role: 'user', text: text || 'صِف هذه الصورة', img: img ? img.thumb : null });
    if (c.title === 'محادثة جديدة') c.title = (text || 'صورة مرفقة').slice(0, 42);
    save(); renderAll();
    setBusy(true);
    var wait = document.createElement('div'); wait.className = 'ac-row';
    wait.innerHTML = '<div class="ac-ava">🤖</div><div class="ac-body ac-dots"><span></span><span></span><span></span></div>';
    col.appendChild(wait); scroll.scrollTop = scroll.scrollHeight;
    try {
      var data = await ask(historyMsgs, text, img ? { mimeType: img.mimeType, data: img.data } : null);
      wait.remove();
      var reply = (data && data.reply) || 'عذرًا، تعذّر الحصول على إجابة الآن. جرّب مرة أخرى بعد قليل.';
      await typeReply(reply, data && data.sources);
      c.msgs.push({ role: 'model', text: reply, sources: (data && data.sources) || [] });
    } catch (e) {
      wait.remove();
      if (e && e.name === 'AbortError') {
        c.msgs.push({ role: 'model', text: '⏹ تم إيقاف توليد الإجابة.', sources: [] });
      } else {
        c.msgs.push({ role: 'model', text: 'عذرًا، حدث خطأ في الاتصال. تحقق من الإنترنت وجرّب مرة أخرى.', sources: [] });
      }
    }
    save(); setBusy(false); renderAll(); input.focus();
  }
  async function regenerate() {
    var c = active(); if (!c || busy) return;
    var lastUser = -1;
    c.msgs.forEach(function (m, i) { if (m.role === 'user') lastUser = i; });
    if (lastUser < 0) return;
    var q = c.msgs[lastUser].text;
    var historyMsgs = c.msgs.slice(0, lastUser).slice(-10).map(function (m) { return { role: m.role === 'user' ? 'user' : 'model', text: m.text }; });
    c.msgs = c.msgs.slice(0, lastUser + 1); save(); renderAll(); setBusy(true);
    var wait = document.createElement('div'); wait.className = 'ac-row';
    wait.innerHTML = '<div class="ac-ava">🤖</div><div class="ac-body ac-dots"><span></span><span></span><span></span></div>';
    col.appendChild(wait); scroll.scrollTop = scroll.scrollHeight;
    try {
      var data = await ask(historyMsgs, q, null);
      wait.remove();
      var reply = (data && data.reply) || 'عذرًا، تعذّر الحصول على إجابة الآن.';
      await typeReply(reply, data && data.sources);
      c.msgs.push({ role: 'model', text: reply, sources: (data && data.sources) || [] });
    } catch (e) {
      wait.remove();
      c.msgs.push({ role: 'model', text: e && e.name === 'AbortError' ? '⏹ تم إيقاف توليد الإجابة.' : 'عذرًا، حدث خطأ في الاتصال.', sources: [] });
    }
    save(); setBusy(false); renderAll();
  }
  function stopAll() {
    if (aborter) aborter.abort();
    if (page._typingRow && page._typingRow._finish) page._typingRow._finish();
  }
  function autoGrow() { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 180) + 'px'; }
  input.addEventListener('input', autoGrow);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  });
  sendBtn.addEventListener('click', function () { if (busy) stopAll(); else send(); });
  page.querySelector('#acNew').addEventListener('click', newChat);
  page.querySelector('#acSearch').addEventListener('input', renderList);
  page.querySelector('#acToggle').addEventListener('click', function () { side.classList.toggle('hide'); });
  page.querySelector('#acShare').addEventListener('click', function () { copyText(location.origin + location.pathname + '#chat', this); });
  function openChat() {
    if (!active()) newChat(); else renderAll();
    page.classList.add('open'); document.body.style.overflow = 'hidden';
    if (innerWidth <= 760) side.classList.add('hide');
    setTimeout(function () { input.focus(); }, 60);
  }
  function closeChat() {
    page.classList.remove('open'); document.body.style.overflow = '';
    if (location.hash === '#chat') window.history.back();
  }
  page.querySelector('#acClose').addEventListener('click', function () { chats = []; activeId = null; try { localStorage.removeItem(LS); } catch (e) {} closeChat(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && page.classList.contains('open')) closeChat(); });
  page.querySelector('#acAttach').addEventListener('click', function () { fileInput.click(); });
  fileInput.addEventListener('change', function () {
    var f = fileInput.files && fileInput.files[0]; fileInput.value = '';
    if (!f) return;
    var img = new Image();
    img.onload = function () {
      var scale = Math.min(1, 1024 / Math.max(img.width, img.height));
      var cv = document.createElement('canvas');
      cv.width = Math.round(img.width * scale); cv.height = Math.round(img.height * scale);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      var url = cv.toDataURL('image/jpeg', 0.85);
      pendingImage = { mimeType: 'image/jpeg', data: url.split(',')[1], thumb: url };
      preview.style.display = 'flex';
      preview.innerHTML = '<img src="' + url + '" alt=""><span>' + esc(f.name) + '</span><button title="إزالة">✕</button>';
      preview.querySelector('button').addEventListener('click', function () { pendingImage = null; preview.style.display = 'none'; preview.innerHTML = ''; });
      URL.revokeObjectURL(img.src); input.focus();
    };
    img.src = URL.createObjectURL(f);
  });
  var mic = page.querySelector('#acMic');
  mic.addEventListener('click', function () {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { input.placeholder = 'الإدخال الصوتي غير مدعوم في هذا المتصفح'; return; }
    var rec = new SR(); rec.lang = 'ar-SA'; rec.interimResults = true;
    mic.classList.add('rec'); mic.textContent = '⏺';
    rec.onresult = function (e) {
      var t = '';
      for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
      input.value = t; autoGrow();
    };
    rec.onend = rec.onerror = function () { mic.classList.remove('rec'); mic.textContent = '🎙'; };
    rec.start();
  });
  function isHome() {
    var h = (location.hash || '').replace(/^#\/?/, '').split(/[/?]/)[0];
    return !h || h === 'home' || h === 'index' || h === 'chat';
  }
  function ensureLauncher() {
    var existing = document.querySelector('.ai-chat-launch');
    if (existing) { existing.style.display = isHome() ? 'flex' : 'none'; return; }
    if (!isHome()) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ai-chat-launch'; b.id = 'aiChatLaunch';
    b.innerHTML = '<span>اسأل الذكاء الاصطناعي عن أي شيء…</span><b>↑</b>';
    b.addEventListener('click', function () { location.hash = '#chat'; openChat(); });
    document.body.insertBefore(b, document.body.firstChild);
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
