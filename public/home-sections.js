/* Homepage only: header, chip, hero, chips, buttons, tool of the day, footer.
   Every other section moves intact into the digital-world area. */
(function () {
  'use strict';
  if (location.pathname !== '/' && location.pathname !== '/index.html') return;
  if (window.__homeSectionsV15) return;
  window.__homeSectionsV15 = true;

  var style = document.createElement('style');
  style.id = 'home-sections-style';
  style.textContent = [
    'html,body{overflow-x:hidden;max-width:100%}',
    '#digital-world{display:none!important;width:100%;max-width:1100px;margin:0 auto;padding:10px 16px 30px;box-sizing:border-box}',
    'body.digital-open #digital-world{display:block!important}','body.digital-open .exact-hacker-card,body.digital-open #digital-world>*:not(.digital-head){display:none!important}',
    'body.digital-open .hero>*:not(.hero-top){display:none!important}',
    'body.digital-open .hero{min-height:0!important;padding-bottom:14px!important}','.hero-chips,.fix-chips{order:5!important}','#home-hero-buttons{order:6!important}','section.tool-day{order:9!important}',
    '.digital-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:14px 0 18px}',
    '.digital-back{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;border-radius:999px;padding:10px 18px;font:inherit;font-weight:800;cursor:pointer}',
    '.digital-title{margin:0;font-size:clamp(22px,5vw,34px);line-height:1.35}',
   
    '#digital-world>*{max-width:100%;box-sizing:border-box}',
    '#digital-world img,#digital-world video,#digital-world iframe{max-width:100%}',
    'section.tool-day{display:block!important;position:relative;overflow:hidden;box-sizing:border-box;width:100%;max-width:680px;margin:22px auto 6px;padding:22px;border-radius:24px;color:#fff;background:linear-gradient(135deg,#082f3a,#0d4f57 55%,#6d28d9);box-shadow:0 18px 45px rgba(0,0,0,.28);text-align:start}',
    '.tool-day-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}',
    '.tool-day-title{display:flex;align-items:center;gap:8px;margin:0;font-size:20px}',
    '.tool-day-badge{display:inline-flex;background:#fff;color:#6d28d9;border-radius:999px;padding:5px 12px;font-size:13px;font-weight:800}',
    '.tool-day-main{display:flex;align-items:center;gap:16px;margin-top:16px;min-width:0}',
    '.tool-day-logo{width:60px;height:60px;flex:0 0 60px;border-radius:16px;background:#fff;object-fit:contain;padding:6px;box-sizing:border-box}',
    '.tool-day-text{min-width:0;flex:1}',
    '.tool-day-name{margin:0;font-size:clamp(20px,5vw,28px);line-height:1.3;overflow-wrap:anywhere}',
    '.tool-day-desc{margin:6px 0 0;line-height:1.8;opacity:.94;overflow-wrap:anywhere}',
    '.tool-day-actions{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:18px}',
    '.tool-day-try{display:inline-flex;background:#fff;color:#5b21b6;text-decoration:none;border-radius:999px;padding:11px 20px;font-weight:800}',
    '.tool-day-count{font-weight:700}.tool-day-count time{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}',
    '.tool-day-progress{height:8px;border-radius:999px;background:rgba(255,255,255,.28);overflow:hidden;margin-top:14px}',
    '.tool-day-progress span{display:block;height:100%;width:0;background:#fff;border-radius:999px}',
    '@media(max-width:560px){.tool-day{padding:16px;border-radius:20px}.tool-day-main{align-items:flex-start}}'
  ].join('\n');
  document.head.appendChild(style);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var toolLoaded = false; var lastTool = null;
  function renderTool(card, tool) { lastTool = tool;
    var logo = '';
    try { logo = 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(new URL(tool.url).hostname) + '&sz=128'; } catch (e) {}
    card.innerHTML =
      '<div class="tool-day-top"><h2 class="tool-day-title">✨ أداة اليوم</h2>' +
      '<span class="tool-day-badge">' + esc(tool.pricing || 'مجاني') + '</span></div>' +
      '<div class="tool-day-main">' + (logo ? '<img class="tool-day-logo" alt="" src="' + esc(logo) + '">' : '') +
      '<div class="tool-day-text"><h3 class="tool-day-name">' + esc(tool.name) + '</h3>' +
      '<p class="tool-day-desc">' + esc(tool.description || '') + '</p></div></div>' +
      '<div class="tool-day-actions"><a class="tool-day-try" target="_blank" rel="noopener" href="' + esc(tool.url || '#') + '">جرّب الأداة ←</a>' +
      '<span class="tool-day-count">⏳ تتغير بعد <time data-tool-count>--:--:--</time></span></div>' +
      '<div class="tool-day-progress"><span data-tool-progress></span></div>';
    tick();
  }
  function loadTool(card) {
    if (toolLoaded) { if (lastTool) renderTool(card, lastTool); else setTimeout(function () { if (card.textContent.indexOf('جارٍ تحميل') > -1) renderTool(card, lastTool || { name: 'ChatGPT', description: 'مساعد ذكاء اصطناعي للمحادثة والكتابة والبحث.', pricing: 'مجاني', url: 'https://chatgpt.com' }); }, 3000); return; }
    toolLoaded = true; setTimeout(function () { if (card.textContent.indexOf('جارٍ تحميل') > -1) renderTool(card, { name: 'ChatGPT', description: 'مساعد ذكاء اصطناعي للمحادثة والكتابة والبحث.', pricing: 'مجاني', url: 'https://chatgpt.com' }); }, 5000);
    fetch('/api/tools').then(function (r) { return r.json(); }).then(function (data) {
      var tools = (data && data.tools) || [];
      if (!tools.length) throw new Error('no tools');
      var now = new Date();
      var day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
      renderTool(document.querySelector('.tool-day') || card, tools[day % tools.length]);
    }).catch(function () {
      toolLoaded = false;
      renderTool(card, { name: 'ChatGPT', description: 'مساعد ذكاء اصطناعي للمحادثة والكتابة والبحث.', pricing: 'مجاني', url: 'https://chatgpt.com' });
    });
  }
  function tick() {
    var time = document.querySelector('[data-tool-count]');
    if (!time) return;
    var now = new Date();
    var end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    var left = Math.max(0, Math.floor((end - now) / 1000));
    var text = pad(Math.floor(left / 3600)) + ':' + pad(Math.floor(left % 3600 / 60)) + ':' + pad(left % 60);
    if (time.textContent !== text) time.textContent = text;
    var bar = document.querySelector('[data-tool-progress]');
    if (bar) bar.style.width = ((86400 - left) / 864 + '%');
  }
  setInterval(tick, 1000);

  function ensureCard(hero) {
    var card = hero.querySelector(':scope > .tool-day');
    if (!card) {
      card = document.createElement('section');
      card.className = 'tool-day';
      card.setAttribute('aria-label', 'أداة اليوم');
      card.innerHTML = '<div class="tool-day-top"><h2 class="tool-day-title">✨ أداة اليوم</h2></div><p class="tool-day-desc">جارٍ تحميل أداة اليوم…</p>';
      var buttons = hero.querySelector('#home-hero-buttons');
      if (buttons && buttons.parentElement === hero) hero.insertBefore(card, buttons.nextSibling);
      else hero.appendChild(card);
      loadTool(card);
    }
    return card;
  }

  function openDigital() {
    window.__digitalOpen = true; document.body.classList.add('digital-open'); var d = document.getElementById('digital-world'); if (d) d.style.setProperty('display', 'block', 'important');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function closeDigital() {
    window.__digitalOpen = false; document.body.classList.remove('digital-open'); var d = document.getElementById('digital-world'); if (d) d.style.removeProperty('display');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.addEventListener('click', function (ev) { var b = ev.target.closest && ev.target.closest('button,a'); if (b && b.textContent.indexOf('الدخول إلى العالم الرقمي') > -1 && !document.body.classList.contains('digital-open')) { ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation(); arrange(); openDigital(); } }, true); function arrange() {
    var main = document.getElementById('app') || document.querySelector('main');
    if (!main) return;
    var hero = main.querySelector(':scope > .hero') || main.querySelector('.hero');
    if (!hero) { window.__digitalOpen = false; document.body.classList.remove('digital-open'); var d = document.getElementById('digital-world'); if (d) d.style.removeProperty('display'); return; }

    var digital = main.querySelector(':scope > #digital-world');
    if (!digital) {
      digital = document.createElement('div');
      digital.id = 'digital-world';
      digital.innerHTML = '<div class="digital-head"><button type="button" class="digital-back">→ رجوع</button><h2 class="digital-title">🌐 العالم الرقمي</h2></div>';
      main.insertBefore(digital, hero.nextSibling);
    }
    if (window.__digitalOpen) { document.body.classList.add('digital-open'); digital.style.setProperty('display', 'block', 'important'); } var back = digital.querySelector('.digital-back');
    if (back && !back.dataset.bound) {
      back.dataset.bound = '1';
      back.addEventListener('click', closeDigital);
    }
    if (hero.nextElementSibling !== digital) main.insertBefore(digital, hero.nextSibling);

    Array.prototype.slice.call(hero.querySelectorAll('button.box')).forEach(function(b){if((b.textContent||'').indexOf('ما هو الذكاء الاصطناعي')>-1)b.remove();});Array.prototype.slice.call(hero.children).forEach(function (child) { var keep = child.tagName === 'STYLE' || child.tagName === 'H1' || child.matches('.exact-hacker-card,.hero-top,.hero-badge,.hero-en,.admin,.hero-chips,.fix-chips,#home-hero-buttons,.fix-actions,.tool-day,.hero-btn,button.box'); if (!keep) child.remove(); }); Array.prototype.slice.call(main.children).forEach(function (child) {
      if (child !== hero && child !== digital && child.tagName !== 'FOOTER' && child.tagName !== 'STYLE' && child.tagName !== 'SCRIPT') child.remove();
    });
    var wonder = hero.querySelector('.wonder-card');
    if (wonder && wonder.parentNode !== digital) wonder.remove();
    var about = document.getElementById('home-about-mini');
    if (about && !digital.contains(about)) about.remove();

    ensureCard(hero);

    var first = Array.prototype.slice.call(hero.querySelectorAll('#home-hero-buttons button, #home-hero-buttons a, .hero-btn')).filter(function (b) { return b.textContent.indexOf('الدخول إلى العالم الرقمي') > -1; })[0];
    if (first && !first.dataset.digitalOpen) {
      first.dataset.digitalOpen = '1';
      first.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        openDigital();
      }, true);
    }
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    scheduled = false; arrange();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  schedule();
  /* first-paint: no periodic DOM moves */
  if (window.MutationObserver) {
    new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var t = records[i].target;
        if (t && t.closest && t.closest('.tool-day')) continue;
        schedule();
        return;
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();


/* Digital World: empty cinematic hero. Legacy content stays hidden;
   .dw-page is a direct child of #digital-world. */
(function () {
  'use strict';
  if (location.pathname !== '/' && location.pathname !== '/index.html') return;
  if (window.__dwHeroV1) return;
  window.__dwHeroV1 = true;

  var style = document.createElement('style');
  style.id = 'dw-hero-style';
  style.textContent = [
    '#digital-world{--dw-bg:#04141f;--dw-surface:#0a2432;--dw-line:#1d4356;--dw-teal:#2dd4bf;--dw-soft:#5eead4;--dw-gold:#f5b544;--dw-ink:#eef7fa;--dw-muted:#a9c6d2;overflow-x:clip}',
    'body.digital-open{background:#04141f}',
    '#digital-world>.dw-legacy{display:none!important}',
    'body.digital-open #digital-world.dw-ready>.dw-page{display:block!important}',
    '.dw-page{width:100%;max-width:560px;margin:0 auto;box-sizing:border-box;color:var(--dw-ink)}',
    '.dw-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:6px 0 18px}',
    '.dw-back{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--dw-line);background:var(--dw-surface);color:var(--dw-ink);border-radius:999px;padding:10px 18px;font:inherit;font-weight:800;cursor:pointer}',
    '.dw-back:hover,.dw-back:focus-visible{border-color:var(--dw-teal);color:var(--dw-soft)}',
    '.dw-head-title{margin:0;font-size:17px;font-weight:800;line-height:1.4;color:var(--dw-ink)}',
    '.dw-hero{position:relative;overflow:hidden;box-sizing:border-box;width:100%;max-width:560px;margin:0 auto;padding:30px 22px 26px;border-radius:28px;text-align:center;color:var(--dw-ink);background:radial-gradient(420px 260px at 50% -60px,rgba(45,212,191,.22),rgba(45,212,191,0) 70%),linear-gradient(168deg,#0b2938,#061c28 55%,#04141f);border:1px solid rgba(45,212,191,.45);box-shadow:0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(94,234,212,.18)}',
    '.dw-emblem{position:relative;width:min(220px,72vw);aspect-ratio:1;margin:2px auto 18px}',
    '.dw-ring{position:absolute;border-radius:50%;pointer-events:none}',
    '.dw-ring-gold{inset:0;border:1.5px dashed rgba(245,181,68,.75);animation:dw-spin 46s linear infinite}',
    '.dw-ring-teal{inset:15px;border:1.5px dashed rgba(45,212,191,.65);animation:dw-spin-rev 34s linear infinite}',
    '.dw-ring-gold::after{content:"";position:absolute;top:-4px;left:50%;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:var(--dw-gold);box-shadow:0 0 12px rgba(245,181,68,.9)}',
    '.dw-ring-teal::after{content:"";position:absolute;bottom:8px;right:22px;width:6px;height:6px;border-radius:50%;background:var(--dw-soft);box-shadow:0 0 12px rgba(94,234,212,.9)}',
    '@keyframes dw-spin{to{transform:rotate(360deg)}}',
    '@keyframes dw-spin-rev{to{transform:rotate(-360deg)}}',
    '.dw-globe{position:absolute;top:50%;left:50%;width:148px;height:148px;max-width:68%;transform:translate(-50%,-50%);filter:drop-shadow(0 0 18px rgba(45,212,191,.35))}',
    '.dw-eyebrow{margin:0;direction:ltr;font-size:10.5px;font-weight:800;letter-spacing:.34em;text-indent:.34em;color:var(--dw-gold)}',
    '.dw-title{margin:10px 0;font-family:Cairo,inherit;font-size:clamp(31px,9vw,37px);font-weight:900;line-height:1.35;background:linear-gradient(90deg,var(--dw-soft),var(--dw-teal));-webkit-background-clip:text;background-clip:text;color:transparent}',
    '.dw-welcome{margin:0 auto;max-width:430px;font-size:15.5px;line-height:1.9;color:var(--dw-muted)}',
    '.dw-divider{position:relative;width:64px;height:2px;margin:20px auto;border-radius:999px;background:linear-gradient(90deg,transparent,var(--dw-gold),transparent)}',
    '.dw-soon{display:inline-flex;align-items:center;border:1px solid rgba(245,181,68,.55);background:rgba(245,181,68,.12);color:var(--dw-gold);border-radius:999px;padding:7px 18px;font-weight:800;line-height:1.5}',
'.dw-timeline{box-sizing:border-box;width:100%;max-width:560px;margin:22px auto 0;text-align:start}', '.dw-tl-title{margin:0 0 16px;text-align:center;font-family:Cairo,inherit;font-size:clamp(20px,5.5vw,27px);font-weight:900;line-height:1.4;color:var(--dw-ink)}', '.dw-tl-list{position:relative;box-sizing:border-box;margin:0;padding:2px 0;padding-inline-start:30px;list-style:none}', '.dw-tl-list::before{content:"";position:absolute;top:10px;bottom:10px;inset-inline-start:9px;width:2px;border-radius:999px;background:linear-gradient(180deg,var(--dw-teal),var(--dw-gold));box-shadow:0 0 12px rgba(94,234,212,.65),0 0 20px rgba(245,181,68,.35)}', '.dw-tl-item{position:relative;box-sizing:border-box;margin:0 0 12px}', '.dw-tl-item:last-child{margin-bottom:0}', '.dw-tl-dot{position:absolute;top:21px;inset-inline-start:-27px;width:13px;height:13px;box-sizing:border-box;border-radius:50%;background:#0a2432;border:2px solid var(--dw-teal);box-shadow:0 0 10px rgba(94,234,212,.8);z-index:1}', '.dw-tl-item.is-open .dw-tl-dot{background:var(--dw-gold);border-color:var(--dw-gold);box-shadow:0 0 14px rgba(245,181,68,.95)}', '.dw-tl-card{box-sizing:border-box;max-width:100%;overflow:hidden;border:1px solid rgba(94,234,212,.22);border-radius:18px;background:rgba(10,36,50,.55);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 10px 28px rgba(0,0,0,.22)}', '.dw-tl-item.is-open .dw-tl-card{border-color:rgba(245,181,68,.55)}', '.dw-tl-head{margin:0}', '.dw-tl-btn{display:flex;align-items:center;gap:10px;box-sizing:border-box;width:100%;min-height:56px;padding:12px 14px;border:0;background:transparent;color:var(--dw-ink);font:inherit;text-align:start;cursor:pointer}', '.dw-tl-btn:focus-visible{outline:2px solid var(--dw-teal);outline-offset:-2px}', '.dw-tl-chip{flex:0 0 auto;padding:4px 10px;border:1px solid rgba(245,181,68,.65);border-radius:999px;background:rgba(245,181,68,.14);color:var(--dw-gold);font-size:13px;font-weight:800;line-height:1.4;direction:ltr}', '.dw-tl-name{flex:1 1 auto;min-width:0;font-size:15.5px;font-weight:800;line-height:1.55;overflow-wrap:break-word}', '.dw-tl-chevron{flex:0 0 auto;color:var(--dw-teal);font-size:18px;line-height:1;transition:transform .25s ease}', '.dw-tl-item.is-open .dw-tl-chevron{transform:rotate(180deg)}', '.dw-tl-panel{padding:0 14px 15px}', '.dw-tl-panel[hidden]{display:none}', '.dw-tl-panel p{margin:0;color:var(--dw-muted);font-size:14.5px;line-height:1.9;overflow-wrap:break-word}',
    '@media(max-width:560px){.dw-hero{padding:26px 18px 22px;border-radius:24px}.dw-head{margin-bottom:14px}}',
    '@media(prefers-reduced-motion:reduce){.dw-ring{animation:none}}'
  ].join('\n');
  document.head.appendChild(style);

  var globe =
    '<svg class="dw-globe" viewBox="0 0 148 148" fill="none" aria-hidden="true" focusable="false">' +
    '<circle cx="74" cy="74" r="70" stroke="#5eead4" stroke-width="1.5"/>' +
    '<circle cx="74" cy="74" r="61" stroke="#1d4356" stroke-width="1"/>' +
    '<ellipse cx="74" cy="74" rx="70" ry="26" stroke="#2dd4bf" stroke-width="1.2"/>' +
    '<ellipse cx="74" cy="74" rx="70" ry="48" stroke="#1d4356" stroke-width="1"/>' +
    '<ellipse cx="74" cy="74" rx="26" ry="70" stroke="#2dd4bf" stroke-width="1.2"/>' +
    '<ellipse cx="74" cy="74" rx="48" ry="70" stroke="#1d4356" stroke-width="1"/>' +
    '<path d="M4 74h140M74 4v140" stroke="#5eead4" stroke-width="1" opacity=".65"/>' +
    '<path d="M22 38c18 10 86 10 104 0M22 110c18-10 86-10 104 0" stroke="#f5b544" stroke-width="1" opacity=".55"/>' +
    '<circle cx="74" cy="74" r="4" fill="#f5b544"/>' +
    '<circle cx="26" cy="48" r="3" fill="#5eead4"/><circle cx="122" cy="48" r="3" fill="#f5b544"/>' +
    '<circle cx="26" cy="100" r="3" fill="#f5b544"/><circle cx="122" cy="100" r="3" fill="#5eead4"/>' +
    '</svg>';

  function build() {
    var d = document.getElementById('digital-world');
    if (!d || d.querySelector(':scope > .dw-page')) return;
    var legacy = document.createElement('div');
    legacy.className = 'dw-legacy';
    legacy.hidden = true;
    legacy.setAttribute('aria-hidden', 'true');
    while (d.firstChild) legacy.appendChild(d.firstChild);
    d.appendChild(legacy);
    var page = document.createElement('section');
    page.className = 'dw-page'; var stations = [['1956', 'ميلاد مصطلح «الذكاء الاصطناعي»', 'في مؤتمر دارتموث صاغ جون مكارثي مصطلح «الذكاء الاصطناعي»، وانطلقت أول مدرسة بحثية في المجال.'], ['1997', 'ديب بلو يغلب كاسباروف', 'حاسوب ديب بلو من IBM هزم بطل العالم في الشطرنج غاري كاسباروف، أول مرة يتفوّق فيها الحاسوب على بطل عالمي.'], ['2012', 'أليكس نت وثورة التعلم العميق', 'شبكة أليكس نت فازت بمسابقة ImageNet بفارق كبير، فعاد التعلم العميق إلى الصدارة وبدأ سباق الشبكات العصبية.'], ['2016', 'ألفاغو يغلب بطل غو', 'ألفاغو من ديب مايند هزم لي سيدول بطل العالم في غو، لعبة كان يُظن أنها تحتاج حدسًا بشريًا.'], ['2017', 'محوّلات غوغل تفتح الطريق', 'ورقة Attention is All You Need قدّمت معمار المحوّلات (Transformers)، وهو الأساس الذي بُني عليه كل نموذج لغوي حديث.'], ['2022', 'شات جي بي تي يغيّر العالم', 'أطلقته OpenAI في نوفمبر 2022 ووصل إلى 100 مليون مستخدم خلال شهرين، فصار الذكاء الاصطناعي حديث كل بيت.'], ['2026', 'اليوم… وأنت هنا', 'نماذج تفهم الصوت والصورة والفيديو، ووكلاء ينفّذون مهام كاملة، والرحلة ما زالت في بدايتها.']]; var timeline = '<section class="dw-timeline" aria-label="رحلة الذكاء الاصطناعي"><h3 class="dw-tl-title">رحلة الذكاء الاصطناعي</h3><ol class="dw-tl-list">' + stations.map(function (s) { var open = s[0] === '2022'; return '<li class="dw-tl-item' + (open ? ' is-open' : '') + '"><span class="dw-tl-dot" aria-hidden="true"></span><div class="dw-tl-card"><h4 class="dw-tl-head"><button type="button" class="dw-tl-btn" id="dw-tl-btn-' + s[0] + '" aria-expanded="' + open + '" aria-controls="dw-tl-panel-' + s[0] + '"><span class="dw-tl-chip">' + s[0] + '</span><span class="dw-tl-name">' + s[1] + '</span><span class="dw-tl-chevron" aria-hidden="true">⌄</span></button></h4><div class="dw-tl-panel" id="dw-tl-panel-' + s[0] + '" role="region" aria-labelledby="dw-tl-btn-' + s[0] + '"' + (open ? '' : ' hidden') + '><p>' + s[2] + '</p></div></div></li>'; }).join('') + '</ol></section>'; if (!window.__dwTimelineBound) { window.__dwTimelineBound = true; document.addEventListener('click', function (e) { var btn = e.target && e.target.closest ? e.target.closest('.dw-tl-btn') : null; if (!btn) return; var item = btn.closest('.dw-tl-item'); var wasOpen = item.classList.contains('is-open'); Array.prototype.forEach.call(document.querySelectorAll('.dw-tl-item'), function (it) { it.classList.remove('is-open'); var b = it.querySelector('.dw-tl-btn'); var p = it.querySelector('.dw-tl-panel'); if (b) b.setAttribute('aria-expanded', 'false'); if (p) p.hidden = true; }); if (!wasOpen) { item.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); document.getElementById(btn.getAttribute('aria-controls')).hidden = false; } }); }
    page.setAttribute('aria-label', 'العالم الرقمي');
    page.innerHTML =
      '<div class="dw-head"><button type="button" class="dw-back">→ رجوع</button>' +
      '<h2 class="dw-head-title">العالم الرقمي</h2></div>' +
      '<div class="dw-hero">' +
      '<div class="dw-emblem" aria-hidden="true"><span class="dw-ring dw-ring-gold"></span>' +
      '<span class="dw-ring dw-ring-teal"></span>' + globe + '</div>' +
      '<p class="dw-eyebrow" lang="en">DIGITAL WORLD</p>' +
      '<h3 class="dw-title">العالم الرقمي</h3>' +
      '<p class="dw-welcome">هنا يبدأ عالمك الرقمي: بوابة واحدة تجمع كل ما يخص التقنية.</p>' +
      '<div class="dw-divider" aria-hidden="true"></div>' +
      '<span class="dw-soon">قريبًا</span>' +
      '</div>' + timeline;
    d.appendChild(page);
    d.classList.add('dw-ready');
    page.querySelector('.dw-back').addEventListener('click', function () {
      window.__digitalOpen = false;
      document.body.classList.remove('digital-open');
      d.style.removeProperty('display');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  build();
  if (window.MutationObserver) {
    new MutationObserver(build).observe(document.documentElement, { childList: true, subtree: true });
  }
})();

/* Digital World header: keep the back/title row fully below the fixed topbar. */
(function () {
  'use strict';
  if (location.pathname !== '/' && location.pathname !== '/index.html') return;
  if (window.__dwHeaderSpacingV1) return;
  window.__dwHeaderSpacingV1 = true;
  var style = document.createElement('style');
  style.id = 'dw-header-spacing-style';
  style.textContent = [
    'body.digital-open .hero{padding-top:0!important;padding-bottom:0!important}',
    'body.digital-open #digital-world{padding-top:calc(84px + env(safe-area-inset-top,0px))!important;scroll-margin-top:84px}',
    '.dw-head,.digital-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:nowrap!important;width:100%;box-sizing:border-box;margin-top:0!important}',
    '.dw-back,.digital-back{flex:0 0 auto;white-space:nowrap;min-height:44px;box-sizing:border-box}',
    '.dw-head-title,.digital-title{flex:1 1 auto;min-width:0;text-align:end;overflow-wrap:anywhere}',
    '@media(max-width:640px){body.digital-open #digital-world{padding-top:calc(92px + env(safe-area-inset-top,0px))!important;padding-inline:16px}.dw-head,.digital-head{gap:10px}.dw-back,.digital-back{padding:9px 14px}.dw-head-title{font-size:17px}}'
  ].join('\n');
  document.head.appendChild(style);
})();

/* Digital World top row exactly as reference: back pill right, title left, same row below topbar. */
(function(){'use strict';if(window.__dwTopRowV2)return;window.__dwTopRowV2=true;var s=document.createElement('style');s.id='dw-top-row-style';s.textContent='.dw-head{direction:rtl!important;display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:nowrap!important;gap:12px!important;width:100%!important;box-sizing:border-box!important;margin:0 0 14px!important}.dw-back{order:1!important;flex:0 0 auto!important;margin:0!important}.dw-head-title{order:2!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;white-space:nowrap!important}@media(max-width:640px){body.digital-open #digital-world{padding-inline:16px!important}.dw-head{gap:10px!important;margin-bottom:12px!important}}';document.head.appendChild(s);})();


/* Digital World: thin hero + design/production apps library (before timeline). */
(function () {
  'use strict';
  if (location.pathname !== '/' && location.pathname !== '/index.html') return;
  if (window.__dwAppsV1) return;
  window.__dwAppsV1 = true;
  var GROUPS = ['صور', 'فيديو', 'صوت', '3D', 'Adobe'];
  var APPS = [
    ['صور', 'Ca', 'Canva', 'تصميم بوسترات وقوالب جاهزة', 'https://www.canva.com/'],
    ['صور', 'Pp', 'Photopea', 'فتوشوب داخل المتصفح', 'https://www.photopea.com/'],
    ['صور', 'Fi', 'Figma', 'تصميم واجهات تعاوني', 'https://www.figma.com/'],
    ['صور', 'Gi', 'GIMP', 'تحرير صور مفتوح المصدر', 'https://www.gimp.org/'],
    ['صور', 'In', 'Inkscape', 'شعارات وفيكتور', 'https://inkscape.org/'],
    ['صور', 'Kr', 'Krita', 'رسم رقمي', 'https://krita.org/'],
    ['فيديو', 'Cc', 'CapCut', 'مونتاج سريع للجوال', 'https://www.capcut.com/'],
    ['فيديو', 'Dr', 'DaVinci Resolve', 'مونتاج وتدريج ألوان', 'https://www.blackmagicdesign.com/products/davinciresolve'],
    ['فيديو', 'Cl', 'Clipchamp', 'مونتاج بسيط أونلاين', 'https://clipchamp.com/'],
    ['صوت', 'Au', 'Audacity', 'تسجيل وتحرير', 'https://www.audacityteam.org/'],
    ['3D', 'Bl', 'Blender', 'نمذجة وتحريك', 'https://www.blender.org/'],
    ['Adobe', 'Ps', 'Photoshop', 'تحرير الصور', 'https://www.adobe.com/products/photoshop.html'],
    ['Adobe', 'Ai', 'Illustrator', 'شعارات', 'https://www.adobe.com/products/illustrator.html'],
    ['Adobe', 'Pr', 'Premiere Pro', 'مونتاج', 'https://www.adobe.com/products/premiere.html'],
    ['Adobe', 'Ae', 'After Effects', 'موشن', 'https://www.adobe.com/products/aftereffects.html'],
    ['Adobe', 'Lr', 'Lightroom', 'ألوان', 'https://www.adobe.com/products/photoshop-lightroom.html'],
    ['Adobe', 'Id', 'InDesign', 'مجلات', 'https://www.adobe.com/products/indesign.html'],
    ['Adobe', 'Au', 'Audition', 'صوت', 'https://www.adobe.com/products/audition.html'],
    ['Adobe', 'Ex', 'Express', 'تصميم سريع', 'https://www.adobe.com/express/']
  ];
  var style = document.createElement('style');
  style.id = 'dw-apps-style';
  style.textContent = [
    'body.digital-open #home-globe-bg{display:none!important}',
    '.dw-hero{height:70px!important;min-height:70px!important;max-height:70px!important;padding:6px 14px!important;display:flex!important;align-items:center;gap:12px;text-align:right!important;overflow:hidden;box-sizing:border-box}',
    '.dw-hero .dw-emblem{width:58px!important;height:58px!important;flex:0 0 58px;margin:0!important;position:relative}',
    '.dw-hero .dw-emblem svg{width:104px!important;height:104px!important;display:block;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);margin:0}',
    '.dw-hero-text{flex:1 1 auto;min-width:0}',
    '.dw-hero .dw-title{font-size:24px!important;line-height:1.2!important;margin:0!important}',
    '.dw-hero .dw-welcome{font-size:13px!important;line-height:1.35!important;margin:2px 0 0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.dw-apps{margin:14px 0 6px;border:1px solid rgba(45,212,191,.35);border-radius:18px;background:rgba(8,47,55,.55);overflow:hidden;box-sizing:border-box}',
    'body.digital-open #digital-world .dw-apps{display:block!important}',
    '.dw-apps-toggle{width:100%;display:flex;align-items:center;gap:10px;padding:14px 16px;background:transparent;border:0;color:inherit;font:inherit;font-weight:800;font-size:18px;cursor:pointer;text-align:right;box-sizing:border-box}',
    '.dw-apps-count{font-size:12px;padding:2px 9px;border-radius:999px;background:rgba(45,212,191,.18);color:#5eead4}',
    '.dw-apps-chev{margin-inline-start:auto;transition:transform .25s}',
    '.dw-apps[data-open="1"] .dw-apps-chev{transform:rotate(180deg)}',
    '.dw-apps-body{padding:0 14px 16px}',
    '.dw-apps-body[hidden]{display:none!important}',
    '.dw-apps-filters{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 12px}',
    '.dw-apps-filter{border:1px solid rgba(45,212,191,.4);background:transparent;color:inherit;border-radius:999px;padding:7px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer}',
    '.dw-apps-filter.active{background:#14b8a6;color:#04211d;border-color:#14b8a6}',
    '.dw-apps-group{margin-top:14px}.dw-apps-group[hidden]{display:none!important}',
    '.dw-apps-group-title{margin:0 0 9px;font-size:16px;color:#5eead4}',
    '.dw-apps-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}',
    '.dw-app{display:flex;flex-direction:column;gap:5px;padding:13px;border:1px solid rgba(148,163,184,.28);border-radius:14px;background:rgba(255,255,255,.045);color:inherit;text-decoration:none;box-sizing:border-box}',
    '.dw-app[hidden]{display:none!important}',
    '.dw-app:hover{border-color:rgba(45,212,191,.7)}',
    '.dw-app-icon{width:42px;height:42px;border-radius:11px;display:grid;place-items:center;font-weight:900;font-size:17px;background:linear-gradient(135deg,#0f766e,#134e4a);color:#ccfbf1;direction:ltr}.dw-app-icon img{width:36px;height:36px;object-fit:contain;border-radius:8px;display:block;background:#fff;padding:2px;box-sizing:border-box}',     '.dw-app-icon img{width:36px;height:36px;object-fit:contain;border-radius:8px;display:block;background:#fff;padding:2px;box-sizing:border-box}',
    '.dw-apps-group[data-group="Adobe"] .dw-app-icon{background:#1e1b4b;color:#c4b5fd;border:1px solid rgba(167,139,250,.55)}',
    '.dw-app-name{font-weight:800;font-size:15px;direction:ltr;text-align:right;overflow-wrap:anywhere}',
    '.dw-app-desc{font-size:13px;opacity:.82;line-height:1.45}',
    '@media(max-width:640px){.dw-hero{padding:6px 10px!important;gap:9px}.dw-hero .dw-title{font-size:20px!important}.dw-hero .dw-welcome{font-size:12px!important}.dw-apps-grid{grid-template-columns:1fr 1fr}.dw-apps-toggle{font-size:16px;padding:13px 12px}.dw-apps-body{padding:0 10px 13px}}'
  ].join('\n');
  document.head.appendChild(style);
  var section = null;
  function setOpen(open, save) {
    if (!section) return;
    section.setAttribute('data-open', open ? '1' : '0');
    var body = section.querySelector('.dw-apps-body');
    var toggle = section.querySelector('.dw-apps-toggle');
    if (body) body.hidden = !open;
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (save) { try { localStorage.setItem('dwAppsOpen', open ? '1' : '0'); } catch (e) {} }
  }
  function setup() {
    var hero = document.querySelector('#digital-world .dw-hero');
    if (!hero) return null;
    if (section && document.contains(section)) return section;
    hero.querySelectorAll('.dw-ring,.dw-soon,.dw-eyebrow,.dw-divider').forEach(function (el) { el.remove(); });
    var emblem = hero.querySelector('.dw-emblem');
    var title = hero.querySelector('.dw-title');
    var welcome = hero.querySelector('.dw-welcome');
    var text = document.createElement('div');
    text.className = 'dw-hero-text';
    if (title) text.appendChild(title);
    if (welcome) text.appendChild(welcome);
    if (emblem) hero.appendChild(emblem);
    hero.appendChild(text);
    section = document.createElement('section');
    section.className = 'dw-apps';
    section.id = 'dw-apps';
    section.setAttribute('aria-label', 'برامج التصميم والإنتاج');
    var html = '<button type="button" class="dw-apps-toggle" aria-expanded="false" aria-controls="dw-apps-body">' +
      '<span aria-hidden="true">🎨</span><span>برامج التصميم والإنتاج</span>' +
      '<span class="dw-apps-count">' + APPS.length + '</span>' +
      '<span class="dw-apps-chev" aria-hidden="true">⌄</span></button>' +
      '<div class="dw-apps-body" id="dw-apps-body" hidden>' +
      '<div class="dw-apps-filters" role="group" aria-label="تصفية البرامج">' +
      '<button type="button" class="dw-apps-filter active" data-filter="all">الكل</button>';
    GROUPS.forEach(function (g) {
      html += '<button type="button" class="dw-apps-filter" data-filter="' + g + '">' + g + '</button>';
    });
    html += '</div>';
    GROUPS.forEach(function (g) {
      html += '<div class="dw-apps-group" data-group="' + g + '"><h4 class="dw-apps-group-title">' + g + '</h4><div class="dw-apps-grid">';
      APPS.filter(function (a) { return a[0] === g; }).forEach(function (a) {
        html += '<a class="dw-app" data-group="' + a[0] + '" href="' + a[4] + '" target="_blank" rel="noopener noreferrer">' +
          (a[0] === 'Adobe' ? '<span class="dw-app-icon" aria-hidden="true">' + a[1] + '</span>' : '<span class="dw-app-icon"><img src="https://www.google.com/s2/favicons?domain=' + a[4].split('/')[2] + '&sz=128" alt="" width="36" height="36" loading="lazy"></span>') +
          '<span class="dw-app-name">' + a[2] + '</span>' +
          '<span class="dw-app-desc">' + a[3] + '</span></a>';
      });
      html += '</div></div>';
    });
    html += '</div>';
    section.innerHTML = html;
    var timeline = hero.nextElementSibling;
    if (timeline) hero.parentNode.insertBefore(section, timeline);
    else hero.parentNode.appendChild(section);
    section.querySelector('.dw-apps-toggle').addEventListener('click', function () {
      setOpen(section.getAttribute('data-open') !== '1', true);
    });
    section.querySelectorAll('.dw-apps-filter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        section.querySelectorAll('.dw-apps-filter').forEach(function (b) { b.classList.toggle('active', b === btn); });
        section.querySelectorAll('.dw-app').forEach(function (card) {
          card.hidden = f !== 'all' && card.getAttribute('data-group') !== f;
        });
        section.querySelectorAll('.dw-apps-group').forEach(function (grp) {
          grp.hidden = f !== 'all' && grp.getAttribute('data-group') !== f;
        });
      });
    });
    var saved = null;
    try { saved = localStorage.getItem('dwAppsOpen'); } catch (e) {}
    setOpen(saved === '1', false);
    return section;
  }
  function openFromDrawer() {
    if (location.hash !== '#/digital-apps') return;
    var tries = 0;
    (function attempt() {
      tries++;
      if (!document.body.classList.contains('digital-open')) {
        var clicked = false;
        document.querySelectorAll('button,a').forEach(function (el) {
          if (!clicked && el.textContent.indexOf('الدخول إلى العالم الرقمي') > -1) { el.click(); clicked = true; }
        });
        if (!clicked) {
          window.__digitalOpen = true;
          document.body.classList.add('digital-open');
          var dw = document.getElementById('digital-world');
          if (dw) dw.style.display = 'block';
        }
      }
      var sec = setup();
      if (sec) {
        setOpen(true, true);
        sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (tries < 14) setTimeout(attempt, 500);
    })();
  }
  setup();
  if (window.MutationObserver) {
    new MutationObserver(function () { setup(); }).observe(document.documentElement, { childList: true, subtree: true });
  }
  window.addEventListener('hashchange', openFromDrawer);
  openFromDrawer();
})();
