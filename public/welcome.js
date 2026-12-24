/* Welcome splash: shown only on the site root with no hash route,
   so deep links (e.g. /#/tools/...) open directly as before. */
(function () {
  var path = window.location.pathname;
  var hash = window.location.hash;
  if ((path !== '/' && path !== '/index.html') || (hash && hash !== '#' && hash !== '#/')) return;

  var style = document.createElement('style');
  style.textContent = [
    'html{background:#02181d}',
    '#welcome-splash{position:fixed;inset:0;z-index:99999;overflow-y:auto;direction:rtl;color:#f4fbfb;font-family:Cairo,system-ui,sans-serif;background:radial-gradient(720px 460px at 50% -8%,rgba(20,184,166,.55),transparent 65%),radial-gradient(560px 380px at 88% 108%,rgba(212,175,55,.28),transparent 65%),radial-gradient(480px 340px at 8% 96%,rgba(8,145,178,.35),transparent 65%),linear-gradient(180deg,#04262e 0%,#02181d 58%,#010d11 100%);transition:opacity .35s ease}',
    '#welcome-splash::before{content:"";position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(2px 2px at 12% 18%,rgba(255,255,255,.75),transparent 60%),radial-gradient(1.5px 1.5px at 82% 12%,rgba(250,204,21,.8),transparent 60%),radial-gradient(1.5px 1.5px at 68% 30%,rgba(94,234,212,.8),transparent 60%),radial-gradient(2px 2px at 26% 72%,rgba(250,204,21,.55),transparent 60%),radial-gradient(1.5px 1.5px at 92% 64%,rgba(255,255,255,.6),transparent 60%),radial-gradient(1.5px 1.5px at 6% 44%,rgba(94,234,212,.65),transparent 60%)}',
    '#welcome-splash.leaving{opacity:0;pointer-events:none}',
    '.ws-inner{position:relative;box-sizing:border-box;max-width:580px;min-height:100dvh;margin:0 auto;padding:34px 22px 26px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}',
    '.ws-photo{width:138px;height:138px;border-radius:50%;object-fit:cover;border:3px solid #d4af37;box-shadow:0 0 0 6px rgba(212,175,55,.14),0 0 46px rgba(20,184,166,.75),0 0 90px rgba(212,175,55,.35);background:#06333c}',
    '.ws-badge{margin-top:22px;padding:8px 18px;border-radius:999px;border:1px solid rgba(212,175,55,.65);background:rgba(4,47,56,.72);color:#fde68a;font-size:1rem;font-weight:700;box-shadow:0 0 24px rgba(20,184,166,.35)}',
    '.ws-title{margin:18px 0 4px;font-size:clamp(2.35rem,10vw,3.6rem);line-height:1.25;font-weight:900;word-spacing:.32em;text-shadow:0 0 34px rgba(20,184,166,.65)}',
    '.ws-en{margin:2px 0 0;direction:ltr;font-size:.86rem;font-weight:700;letter-spacing:.38em;text-indent:.38em;text-transform:uppercase;color:#5eead4}',
    '.ws-owner{margin:16px 0 0;font-size:1.08rem;color:#d7f3f0}',
    '.ws-owner strong{color:#facc15;font-weight:900;text-shadow:0 0 18px rgba(250,204,21,.45)}',
    '.ws-card{box-sizing:border-box;width:100%;margin-top:24px;padding:22px 22px 20px;border-radius:24px;border:1px solid rgba(94,234,212,.35);background:linear-gradient(160deg,rgba(8,74,86,.72),rgba(3,32,40,.78));box-shadow:0 24px 60px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.09);backdrop-filter:blur(8px)}',
    '.ws-card p{margin:0;font-size:1.06rem;line-height:2.05;color:#eefafa}',
    '.ws-enter{margin-top:26px;width:100%;max-width:440px;padding:18px 16px;white-space:nowrap;font-size:clamp(.95rem,4.2vw,1.22rem);border:0;border-radius:999px;cursor:pointer;font-family:inherit;font-size:1.22rem;font-weight:900;color:#03262d;background:linear-gradient(90deg,#2dd4bf,#14b8a6 42%,#d4af37 115%);box-shadow:0 16px 42px rgba(20,184,166,.45),0 0 34px rgba(212,175,55,.28);transition:transform .18s ease,box-shadow .18s ease}',
    '.ws-enter:hover,.ws-enter:focus-visible{transform:translateY(-2px);box-shadow:0 20px 48px rgba(20,184,166,.58),0 0 44px rgba(212,175,55,.4);outline:none}',
    '.ws-footer{margin-top:28px;font-size:.82rem;color:rgba(204,251,241,.68)}',
    '@media (max-width:420px){.ws-inner{padding:26px 18px 22px}.ws-photo{width:118px;height:118px}.ws-card{padding:18px}.ws-card p{font-size:1rem;line-height:1.95}}'
  '.ws-badge{margin-top:26px;width:100%;box-sizing:border-box;text-align:center}', '.ws-photo{display:block;margin:0 auto;box-shadow:0 0 34px rgba(245,181,68,.8)}', '.ws-title span{display:block;color:#fff;line-height:1.18}', '.ws-title .ws-gold{background:linear-gradient(90deg,#f59e0b,#fde68a,#f5b544);-webkit-background-clip:text;background-clip:text;color:transparent}', '.ws-en{margin-top:14px;display:flex;align-items:center;justify-content:center;gap:12px;color:#f5b544;white-space:nowrap}', '.ws-en:before,.ws-en:after{content:"";height:2px;flex:1;max-width:80px;background:linear-gradient(90deg,transparent,#f5b544)}', '.ws-en:after{background:linear-gradient(90deg,#f5b544,transparent)}', '.ws-owner{display:flex;align-items:center;justify-content:center;gap:10px;color:#f5b544;white-space:nowrap}', '.ws-owner:before,.ws-owner:after{content:"";height:1px;flex:1;max-width:60px;background:linear-gradient(90deg,transparent,#f5b544)}', '.ws-owner:after{background:linear-gradient(90deg,#f5b544,transparent)}', '.ws-chips{display:flex;flex-wrap:nowrap;gap:8px;width:100%;margin:16px 0 0;box-sizing:border-box}', '.ws-chips span{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;padding:9px 6px;border-radius:999px;border:1px solid rgba(245,181,68,.55);background:rgba(245,181,68,.10);color:#fff;font-size:clamp(12px,3.4vw,15px);font-weight:800}', '.ws-card{padding-bottom:70px}', '.ws-enter{white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}' ].join('');
  (document.head || document.documentElement).appendChild(style);

  function show() {if(!style.isConnected)document.head.appendChild(style);if(document.getElementById('welcome-splash'))return;
    if (!document.body || document.getElementById('welcome-splash')) return;
    var splash = document.createElement('div');
    splash.id = 'welcome-splash';
    splash.setAttribute('role', 'dialog');
    splash.setAttribute('aria-modal', 'true');
    splash.setAttribute('aria-label', 'صفحة الترحيب');
    splash.innerHTML =
      '<div class="ws-inner">' +
        '<img class="ws-photo" src="/favicon.jpg" alt="عبدالله مصلح">' +
        '<div class="ws-badge">مرحبًا بك في عالمك الرقمي ✨</div>' +
        '<h1 class="ws-title"><span>الذكاء</span><span class="ws-gold">الاصطناعي</span></h1>' +
        '<p class="ws-en">Artificial Intelligence</p>' +
        '<p class="ws-owner">تحت إدارة <strong>عبدالله مصلح</strong></p>' +
        '<div class="ws-chips"><span>92 أداة</span><span>جوالات ولابتوبات</span><span>تعليم من الصفر</span></div>' + '<div class="ws-card"><p>أهلًا بك في موقعك للعالم الرقمي. الذكاء الاصطناعي صار جزءًا من حياتنا اليومية، وهنا جمعنا لك كل ما تحتاجه لتفهمه وتستفيد منه: أدوات مختارة، وتعليم من الصفر، وأحدث الأجهزة، بأسلوب عربي بسيط.</p></div>' +
        '<button type="button" class="ws-enter" id="welcome-enter">الدخول إلى العالم الرقمي والتكنولوجيا ←</button>' +
        '<div class="ws-footer">أدوات الذكاء الاصطناعي · تحت إدارة عبدالله مصلح</div>' +
      '</div>';
    document.body.appendChild(splash);
    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    var dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;try{window.localStorage.setItem('welcomeSeen','1');}catch(e){}
      window.removeEventListener('hashchange', onHash);
      document.documentElement.style.overflow = prevOverflow;
      splash.classList.add('leaving');
      setTimeout(function () { splash.remove(); style.remove(); }, 380);
    }
    function onHash() {
      var h = window.location.hash;
      if (h && h !== '#' && h !== '#/') dismiss();
    }
    window.addEventListener('hashchange', onHash);
    document.getElementById('welcome-enter').addEventListener('click', dismiss);
  }

  var forceWelcome=/[?&]welcome=1/.test(window.location.search)||window.location.hash==='#/welcome';window.showWelcomeSplash=show;if(forceWelcome||!window.localStorage.getItem('welcomeSeen')){if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
  else show();}
})();
