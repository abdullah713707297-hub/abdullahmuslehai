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
