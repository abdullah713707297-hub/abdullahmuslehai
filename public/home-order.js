/* Homepage order per spec: slim fixed header, hero, buttons, AI card,
   wonder moment, phones card, existing sections, mini about, footer.
   Reuses existing DOM/handlers so identity, content and functions stay. */
(() => {
  const OLD = 'الدخول إلى الموقع';
  const NEW = 'الدخول إلى العالم الرقمي والتكنولوجيا';
  const css = `
    html,body{overflow-x:hidden!important;max-width:100%}
    .hero{padding-top:86px!important;box-sizing:border-box;max-width:100%}
    .hero-top{position:fixed!important;top:0;left:0;right:0;width:100%!important;max-width:none!important;z-index:1000;height:62px;min-height:62px;padding:7px 14px!important;display:flex;align-items:center;gap:10px;background:rgba(6,12,28,.93)!important;backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.09);box-sizing:border-box;margin:0!important}
    .hero-top{justify-content:flex-start!important}.hero-top>img{order:1;position:static!important;transform:none!important;margin:0!important;left:auto!important;right:auto!important;width:44px!important;height:44px!important;flex:0 0 44px;border-radius:50%;object-fit:cover}
    .hero-brand{order:2;min-width:0;flex:0 1 auto!important}.hero-top>*:not(.hero-brand):not(img):not(button){order:3;margin-inline-start:auto!important}.hero-top>button,.pagehead>button{order:2!important;position:static!important;transform:none!important;margin:0!important;left:auto!important;right:auto!important;flex:0 0 auto!important}
    .hero-brand b,.hero-brand span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .theme-pill,.lang-switcher{flex:0 0 auto}
    .hero-badge{width:fit-content!important;max-width:92vw;margin-inline:auto!important;white-space:normal!important;text-align:center}
    .hero h1 .w,.hero h1 .g{display:block!important;font-size:clamp(46px,13vw,78px)!important;line-height:1.35!important;margin:0!important}
    .hero .en,.home-en{letter-spacing:.32em!important;text-transform:uppercase;text-align:center;font-size:clamp(11px,3.4vw,15px)!important;white-space:normal;overflow-wrap:anywhere}
    .hero .admin{display:flex!important;flex-direction:row!important;align-items:center;justify-content:center;gap:14px;text-align:center;width:min(640px,100%);max-width:640px;margin-inline:auto;flex-wrap:nowrap;white-space:nowrap}
    .hero .admin::before{content:"";height:1px;flex:1;background:linear-gradient(90deg,transparent,#d4af37)}
    .hero .admin::after{content:"";height:1px;flex:1;background:linear-gradient(90deg,#d4af37,transparent)}
    #home-hero-buttons{display:flex;flex-direction:column;align-items:stretch;gap:14px;margin:26px auto 10px;width:min(92vw,560px);max-width:100%;box-sizing:border-box}
    .home-enter,.home-prog{width:100%!important;max-width:560px;min-height:58px;padding:14px 12px!important;border-radius:16px!important;font-size:clamp(15px,4.4vw,19px)!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.5!important;opacity:1!important;visibility:visible!important;box-sizing:border-box;font-weight:800;white-space:normal!important;line-height:1.5;text-align:center;box-sizing:border-box;cursor:pointer}
    .home-enter{background:linear-gradient(135deg,#19e3c2,#0aa8c7 55%,#0784b8)!important;color:#fff!important;border:0!important;box-shadow:0 12px 30px rgba(10,180,190,.35)}
    .home-prog{background:transparent!important;color:#f2c94c!important;border:2px solid #d4af37!important;box-shadow:none!important}
    .hero-cap{display:none!important}.hero .wonder-card{width:min(92vw,560px)!important;max-width:560px!important;margin:10px auto!important;padding:10px 14px 12px!important;box-sizing:border-box!important}.hero .wonder-card #typeBox{height:auto!important;min-height:0!important;max-height:none!important;font-size:17px!important;line-height:1.5!important;padding:4px 6px!important}    .home-admin-text{width:auto!important;flex:0 0 auto!important;display:inline!important}    .wonder-card,.wonder-card:hover,.wonder-card *,#typeBox{animation:none!important;transform:none!important;transition:none!important}.wonder-card{contain:layout}#typeBox{height:64px!important;min-height:64px!important;max-height:64px!important;overflow:hidden!important;display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important;box-sizing:border-box!important}
.home-phones{display:flex!important;flex-direction:column;gap:12px;overflow:hidden}
    .home-phones img{width:100%!important;height:auto!important;max-height:340px;object-fit:cover;border-radius:16px}
    .home-company-chips{display:flex;flex-wrap:wrap;gap:8px}
    .home-company-chips span{border:1px solid rgba(45,212,191,.55);color:#5eead4;border-radius:999px;padding:5px 12px;font-size:13px;font-weight:700}
    #home-about-mini{display:flex;align-items:center;gap:14px;width:min(680px,calc(100% - 32px));margin:28px auto;padding:16px;border:1px solid rgba(212,175,55,.45);border-radius:20px;color:inherit;text-decoration:none;box-sizing:border-box;background:rgba(255,255,255,.04)}
    #home-about-mini img{width:58px;height:58px;border-radius:50%;object-fit:cover;flex:0 0 58px}
    #home-about-mini b{display:block;font-size:19px;margin-bottom:4px}
    #home-about-mini span{opacity:.88;line-height:1.7}
    .exact-hacker-card{order:8!important;width:100%!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;gap:14px!important;margin:0 0 18px!important;padding:16px 18px!important;border-radius:20px!important;border:1px solid rgba(212,175,55,.7)!important;background:linear-gradient(135deg,rgba(212,175,55,.2),rgba(4,18,36,.82) 48%,rgba(0,157,192,.18))!important;box-shadow:0 14px 34px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,233,168,.35)!important;color:#fff!important;text-decoration:none!important;text-align:right!important}.exact-hacker-card .ehc-icon{width:52px!important;height:52px!important;flex:0 0 52px!important;display:grid!important;place-items:center!important;border-radius:16px!important;background:linear-gradient(145deg,#ffe9a8,#d4af37)!important;font-size:26px!important}.exact-hacker-card .ehc-text{flex:1!important;min-width:0!important;display:flex!important;flex-direction:column!important;gap:3px!important}.exact-hacker-card .ehc-text strong{font-size:18px!important;line-height:1.35!important;font-weight:900!important;color:#fff!important}.exact-hacker-card .ehc-text small{font-size:13px!important;line-height:1.55!important;color:#dbeafe!important}.exact-hacker-card .ehc-arrow{width:34px!important;height:34px!important;flex:0 0 34px!important;display:grid!important;place-items:center!important;border-radius:50%!important;border:1px solid rgba(212,175,55,.65)!important;color:#ffe9a8!important;font-size:18px!important;font-weight:900!important}.home-footer{padding-bottom:24px!important}
    .home-footer-line{border:0;border-top:1px solid rgba(212,175,55,.55);width:min(680px,90%);margin:18px auto}
    #typeBox,.hero .wonder-card #typeBox{height:64px!important;min-height:64px!important;max-height:64px!important;overflow:hidden!important;box-sizing:border-box!important;animation:none!important;transition:none!important;transform:none!important}@media(max-width:480px){.hero{padding-inline:16px!important}.hero .en,.home-en{letter-spacing:.2em!important}.hero-top{padding-inline:10px!important}}
  `;
  if (!document.getElementById('home-order-style')) {
    const s = document.createElement('style');
    s.id = 'home-order-style'; s.textContent = css;
    document.head.appendChild(s);
  }
  const txt = e => ((e && (e.innerText || e.textContent)) || '').trim();
  function replaceText(el, from, to) {
    let done = false;
    el.querySelectorAll('*').forEach(n => n.childNodes.forEach(c => {
      if (c.nodeType === 3 && c.textContent.includes(from)) { c.textContent = c.textContent.replaceAll(from, to); done = true; }
    }));
    el.childNodes.forEach(c => {
      if (c.nodeType === 3 && c.textContent.includes(from)) { c.textContent = c.textContent.replaceAll(from, to); done = true; }
    });
    if (!done && txt(el).includes(from)) el.textContent = txt(el).replaceAll(from, to);
  }
  function apply() {
    document.querySelectorAll('button,a').forEach(el => { if (txt(el).includes(OLD)) replaceText(el, OLD, NEW); });
    const hero = document.querySelector('.hero');
    if (!hero) { const m = document.getElementById('home-about-mini'); if (m) m.remove(); return; } const adminEl = hero.querySelector('.admin'); if (adminEl && !adminEl.querySelector('.home-admin-text')) adminEl.innerHTML = '<span class="home-admin-text">' + txt(adminEl) + '</span>';
    const en = hero.querySelector('.en') || [...hero.querySelectorAll('*')].filter(e => /^Artificial Intelligence$/i.test(txt(e))).sort((a,b) => txt(a).length - txt(b).length)[0]; if (en) en.classList.add('home-en');
    if (en && txt(en) !== 'ARTIFICIAL INTELLIGENCE') en.textContent = 'ARTIFICIAL INTELLIGENCE';
    const btns = [...document.querySelectorAll('.hero-btn')];
    const enter = btns.find(e => txt(e).includes(NEW));
    const prog = btns.find(e => txt(e).includes('ما هي البرمجة')); if (prog && !hero.querySelector('.exact-hacker-card')) { const hacker=document.createElement('a'); hacker.className='exact-hacker-card'; hacker.href='#/hacker'; hacker.setAttribute('aria-label','تعليم الهاكر الأخلاقي'); hacker.innerHTML="<span class='ehc-icon'>🛡️</span><span class='ehc-text'><strong>تعليم الهاكر الأخلاقي</strong><small>أساسيات الأمن السيبراني والاختراق الأخلاقي خطوة بخطوة</small></span><span class='ehc-arrow'>←</span>"; prog.after(hacker); }
    document.querySelectorAll('.hero-cap').forEach(e => e.remove());
    return;/*home-final*/const staleBox=document.getElementById('home-hero-buttons');if(staleBox&&document.body.classList.contains('home-exact')&&!staleBox.children.length)staleBox.remove();if (enter && prog && !document.body.classList.contains('home-exact')) {
      enter.classList.add('home-enter'); prog.classList.add('home-prog');
      let box = document.getElementById('home-hero-buttons');
      if (!box) {
        box = document.createElement('div'); box.id = 'home-hero-buttons';
        const admin = hero.querySelector('.admin');
        if (admin) admin.after(box); else hero.appendChild(box);
      }
      if (box.children[0] !== enter || box.children[1] !== prog) { box.appendChild(enter); box.appendChild(prog); }
    }
      const phones = document.querySelector('a[href="#phones"]') || [...document.querySelectorAll('a')].find(a => a.querySelector('h3') && txt(a.querySelector('h3')).includes('الهواتف المحمولة'));
    if (phones && !phones.dataset.homeOrdered) {
      const heading = phones.querySelector('h1,h2,h3,h4');
      const desc = [...phones.querySelectorAll('p,div,span')].filter(e => txt(e).includes('كل الشركات')).sort((a,b) => txt(a).length - txt(b).length)[0];
      const img = phones.querySelector('img');
      const cta = [...phones.querySelectorAll('*')]
        .filter(e => /افتح قسم الهواتف|استعرض قسم الهواتف/.test(txt(e)))
        .sort((a,b) => txt(a).length - txt(b).length)[0];
      if (cta) replaceText(cta, 'افتح قسم الهواتف', 'استعرض قسم الهواتف');
      const chips = document.createElement('div');
      chips.className = 'home-company-chips';
      ['Apple iPhone','Samsung','Xiaomi','Huawei','Honor'].forEach(c => {
        const sp = document.createElement('span'); sp.textContent = c; chips.appendChild(sp);
      });
      [heading, desc, img, chips, cta].forEach(n => { if (n) phones.appendChild(n); });
      phones.classList.add('home-phones');
      phones.dataset.homeOrdered = '1';
    }
    const footer = document.querySelector('footer');
    if (footer) {
      footer.classList.add('home-footer');
      if (!footer.querySelector('.home-footer-line')) {
        const hr = document.createElement('hr'); hr.className = 'home-footer-line';
        const p = footer.querySelector('p');
        if (p) footer.insertBefore(hr, p); else footer.appendChild(hr);
      }
      if (!document.getElementById('home-about-mini') && footer.parentNode) {
        const a = document.createElement('a');
        a.id = 'home-about-mini'; a.href = '#about';
        a.innerHTML = '<img src="/logo.webp?v=20261225-logo2" alt="عبدالله مصلح"><div><b>من أنا؟</b><span>عبدالله مصلح — صانع محتوى تقني مهتم بالذكاء الاصطناعي والتكنولوجيا. اضغط لقراءة نبذتي.</span></div>';
        footer.parentNode.insertBefore(a, footer);
      }
    }
  }
  let busy = false, timer = null;
  function run() { if (busy) return; busy = true; try { apply(); } catch (e) {} busy = false; }
  run();
  new MutationObserver(() => { if (!timer) timer = setTimeout(() => { timer = null; run(); }, 80); })
    .observe(document.body, { childList: true, subtree: true });
  [400, 1200, 3000].forEach(ms => setTimeout(run, ms));
})();

/* site-order cleanup: index/digital ordering, duplicates, drawer/header/tool-day. */
(function(){'use strict';var busy=false,timer=null;
function route(){var h=(location.hash||'').replace(/^#\/?/,'').split(/[?#]/)[0];return h||'home';}
function css(){if(document.getElementById('site-order-css'))return;var s=document.createElement('style');s.id='site-order-css';s.textContent='html,body{overflow-x:hidden!important;max-width:100%}img,video,iframe,table{max-width:100%}.brand-sub,.hero-brand span,.drawer-news,#drawerNews{display:none!important}.tool-day,.tool-day-card{height:auto!important;min-height:0!important;max-height:none!important;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}.tool-day-price{direction:ltr;unicode-bidi:isolate;white-space:nowrap}.site-index{display:flex;flex-direction:column;gap:18px;max-width:100%;box-sizing:border-box}.site-index>a{display:block;text-decoration:none;color:inherit}.site-index>*{max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}@media(max-width:640px){.site-index{gap:14px}.site-index .btn{max-width:100%;white-space:normal}}';document.head.appendChild(s);}
function removeAll(sel,keep){document.querySelectorAll(sel).forEach(function(el,i){if(!keep||i>=keep)el.remove();});}
function toolDay(){var map={'td-card':'tool-day','td-head':'tool-day-head','td-body':'tool-day-body','td-price':'tool-day-price','td-name':'tool-day-name','td-desc':'tool-day-desc','td-cta':'tool-day-cta','td-timer':'tool-day-timer','tool-day-wrap':'tool-day'};document.querySelectorAll('[class*="td-"],[class*="tool-day"]').forEach(function(el){Object.keys(map).forEach(function(o){if(el.classList.contains(o)){el.classList.remove(o);el.classList.add(map[o]);}});if(el.classList.contains('tool-day')){el.style.height='auto';el.style.minHeight='0';}});document.querySelectorAll('.tool-day-price,.tool-day [class*="price"],[class*="tool-day"] [class*="price"]').forEach(function(el){el.setAttribute('dir','ltr');var t=(el.textContent||'').trim();var m=t.match(/([~\u2248]?\s*\$?\s*\d+(?:[.,]\d+)?\s*\$?)/);var free=/\u0645\u062c\u0627\u0646/.test(t);var sh=m?m[1].replace(/\s+/g,''):'';if(sh&&sh.indexOf('$')<0)sh+='$';var nx=((free?'\u0645\u062c\u0627\u0646\u064a ':'')+sh).trim();if(nx&&t!==nx)el.textContent=nx;});}
function cleanGlobal(){removeAll('.brand-sub');var brand=document.querySelector('header .brand,.topbar .brand');if(brand)brand.querySelectorAll('small').forEach(function(e){if(/\u062a\u062d\u062a \u0625\u062f\u0627\u0631\u0629/.test(e.textContent||''))e.remove();});removeAll('.drawer-news,#drawerNews');document.querySelectorAll('.drawer h2,.drawer h3,aside h2,aside h3').forEach(function(h){if(/\u0623\u062d\u062f\u062b \u0623\u062e\u0628\u0627\u0631/.test(h.textContent||'')){var box=h.closest('section,div')||h;if(box!==h&&box.querySelectorAll('a').length>1&&!box.querySelector('a[href="#/index"]'))box.remove();else h.remove();}});removeAll('.assistant-fab,#assistantFab,#aiAssistant');removeAll('.exact-hacker-card',1);toolDay();}
function sectionByHeading(app,re){var heads=app.querySelectorAll('h1,h2,h3');for(var i=0;i<heads.length;i++){if(re.test(heads[i].textContent||'')){var el=heads[i];var sec=heads[i].closest('section,.box,.card,.rd-sec');if(sec&&sec.querySelectorAll('h1,h2,h3').length<=3)return sec;while(el.parentElement&&el.parentElement!==app&&!el.parentElement.classList.contains('wrap')&&el.parentElement.querySelectorAll('h1,h2,h3').length<=3)el=el.parentElement;return el;}}return null;}
function card(html){var d=document.createElement('section');d.className='box';d.innerHTML=html;return d;}
function indexPage(app){if(app.querySelector('.site-index'))return;var tools=sectionByHeading(app,/\u062f\u0644\u064a\u0644 \u0627\u0644\u0623\u062f\u0648\u0627\u062a|\u0623\u062d\u062f\u062b \u0627\u0644\u0623\u062f\u0648\u0627\u062a/);var news=sectionByHeading(app,/\u0623\u062e\u0628\u0627\u0631/);var stats=sectionByHeading(app,/\u0625\u062d\u0635\u0627\u0626\u064a\u0627\u062a/);if(!tools&&!news&&!stats&&!/\u0641\u0647\u0631\u0633/.test(app.textContent||''))return;var wrap=document.createElement('div');wrap.className='wrap site-index';wrap.appendChild(card('<h1>\u0641\u0647\u0631\u0633 \u0627\u0644\u0645\u0648\u0642\u0639</h1>'));wrap.appendChild(card('<h2>\u2728 \u0644\u062d\u0638\u0629 \u062f\u0647\u0634\u0629</h2><p>\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u064a\u062a\u0639\u0644\u0645 \u0645\u0646 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0648\u064a\u062a\u0637\u0648\u0631 \u0645\u0639 \u0643\u0644 \u062a\u062c\u0631\u0628\u0629. \u0627\u0636\u063a\u0637 \u0647\u0646\u0627 \u0648\u0627\u0643\u062a\u0634\u0641 \u0645\u0639\u0646\u0627\u0647 \u0648\u0623\u0646\u0648\u0627\u0639\u0647 \u0648\u0643\u064a\u0641 \u064a\u062a\u0639\u0644\u0645.</p><a class="btn" href="#/ai">\u0627\u0639\u0631\u0641 \u0623\u0643\u062b\u0631</a>'));wrap.appendChild(card('<h2>\u0627\u0644\u062c\u0648\u0627\u0644\u0627\u062a \u0648\u0627\u0644\u0644\u0627\u0628\u062a\u0648\u0628\u0627\u062a</h2><p>\u0645\u0642\u0627\u0631\u0646\u0627\u062a \u0648\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a \u0644\u0644\u062c\u0648\u0627\u0644\u0627\u062a \u0648\u0627\u0644\u0644\u0627\u0628\u062a\u0648\u0628\u0627\u062a.</p><a class="btn" href="#/phones">\u062a\u0635\u0641\u062d \u0627\u0644\u062c\u0648\u0627\u0644\u0627\u062a \u0648\u0627\u0644\u0644\u0627\u0628\u062a\u0648\u0628\u0627\u062a</a>'));if(tools){if(!tools.querySelector('a[href="#/tools"]')){var b=document.createElement('a');b.className='btn';b.href='#/tools';b.textContent='\u062a\u0635\u0641\u062d \u0627\u0644\u0623\u062f\u0648\u0627\u062a';tools.appendChild(b);}wrap.appendChild(tools);}else wrap.appendChild(card('<h2>\u0623\u062d\u062f\u062b \u0627\u0644\u0623\u062f\u0648\u0627\u062a</h2><a class="btn" href="#/tools">\u062a\u0635\u0641\u062d \u0627\u0644\u0623\u062f\u0648\u0627\u062a</a>'));if(news)wrap.appendChild(news);else wrap.appendChild(card('<h2>\u0627\u0644\u0623\u062e\u0628\u0627\u0631</h2><a class="btn" href="#/news">\u0643\u0644 \u0627\u0644\u0623\u062e\u0628\u0627\u0631</a>'));var statsBox=card('<h2>\u0627\u0644\u0625\u062d\u0635\u0627\u0626\u064a\u0627\u062a</h2><a class="btn" href="#/stats">\u0627\u0644\u0625\u062d\u0635\u0627\u0626\u064a\u0627\u062a</a>');if(stats){var nums=stats.querySelector('.stats,.stats-grid,.grid');if(nums)statsBox.insertBefore(nums,statsBox.querySelector('a'));}wrap.appendChild(statsBox);wrap.appendChild(card('<h2>\u0645\u0646 \u0623\u0646\u0627</h2><p>\u0639\u0628\u062f\u0627\u0644\u0644\u0647 \u0645\u0635\u0644\u062d \u2014 \u0645\u062d\u062a\u0648\u0649 \u0639\u0631\u0628\u064a \u0641\u064a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0648\u0627\u0644\u062a\u0643\u0646\u0648\u0644\u0648\u062c\u064a\u0627.</p><a class="btn" href="#about">\u0645\u0646 \u0623\u0646\u0627</a>'));app.innerHTML='';app.appendChild(wrap);}
function digitalPage(app){if(app.querySelector('.site-digital-empty'))return;app.innerHTML='<div class="wrap site-digital-empty"><h1>\u0627\u0644\u0639\u0627\u0644\u0645 \u0627\u0644\u0631\u0642\u0645\u064a</h1><a class="btn" href="#/">\u0631\u062c\u0648\u0639</a></div>';}
function apply(){css();cleanGlobal();var app=document.getElementById('app');if(!app)return;var r=route();/* index: original compact numbered cards + search from app.js (pre-cleanup); homepage untouched */ if(r==='digital')digitalPage(app);cleanGlobal();}
function run(){if(busy)return;busy=true;try{apply();}catch(e){}busy=false;}
run();window.addEventListener('hashchange',function(){setTimeout(run,60);});new MutationObserver(function(){if(!timer)timer=setTimeout(function(){timer=null;run();},120);}).observe(document.body,{childList:true,subtree:true});[400,1200,3000].forEach(function(ms){setTimeout(run,ms);});})();
