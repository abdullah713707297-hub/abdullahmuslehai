/* home-exact: homepage face only. No other sections/pages are added or changed. */
(function(){
'use strict';
if(window.__homeExact)return;window.__homeExact=1;
var css=[
'body.home-exact{overflow-x:hidden!important}',
'body.home-exact .hero,body.home-exact footer{max-width:560px!important;box-sizing:border-box!important}',
'body.home-exact .hero{display:flex!important;flex-direction:column!important;align-items:center!important;text-align:center!important;padding:74px 16px 0!important;margin:0 auto!important;min-height:0!important;box-sizing:border-box!important}',
'body.home-exact .hero-top{position:fixed!important;top:0!important;left:0!important;right:0!important;height:58px!important;z-index:100000!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0 64px!important;margin:0!important;background:rgba(3,10,24,.92)!important;border-bottom:1px solid rgba(212,175,55,.35)!important;box-sizing:border-box!important}',
'body.home-exact .hero-brand{display:block!important;text-align:center!important;color:#fff!important;font-size:17px!important;font-weight:800!important;line-height:1.25!important;margin:0!important}',
'body.home-exact .hero-brand small{display:block!important;color:#d4af37!important;font-size:11px!important;font-weight:600!important}',
'body.home-exact .hero-top .theme-pill,body.home-exact .hero-top>a,body.home-exact .hero-top>button:not(.lang-globe-btn),body.home-exact .hero-top>img{display:none!important}',
'body.home-exact .lang-globe-btn,body.home-exact>.lang-switcher.fix10-globe,body.home-exact .fix10-globe{position:fixed!important;top:7px!important;left:12px!important;right:auto!important;background:rgba(4,18,36,.85)!important;border:1px solid rgba(212,175,55,.65)!important;border-radius:12px!important;width:44px!important;height:44px!important;z-index:100003!important;display:inline-flex!important;visibility:visible!important;opacity:1!important}',
'body.home-exact #drBtn{position:fixed!important;top:7px!important;right:12px!important;left:auto!important;width:44px!important;height:44px!important;z-index:100003!important;display:grid!important;visibility:visible!important;opacity:1!important}',
'body.home-exact .hero-badge{order:1!important;display:inline-flex!important;margin:8px auto 14px!important;padding:7px 16px!important;border:1px solid rgba(212,175,55,.65)!important;border-radius:999px!important;background:rgba(4,32,42,.72)!important;color:#ffe9a8!important;font-size:13px!important;font-weight:700!important;line-height:1.4!important}',
'body.home-exact .brain-ring{order:2!important;width:124px!important;height:124px!important;margin:0 auto 12px!important;border-radius:50%!important;padding:4px!important;background:conic-gradient(from 210deg,#8a6414,#f6d365,#b8860b,#fff0b3,#8a6414)!important;box-shadow:0 0 0 2px rgba(212,175,55,.35),0 0 34px rgba(212,175,55,.45)!important;box-sizing:border-box!important}',
'body.home-exact .brain-ring img{width:100%!important;height:100%!important;display:block!important;border-radius:50%!important;object-fit:cover!important;position:static!important;margin:0!important}',
'body.home-exact .hero h1{order:3!important;margin:0!important;padding:0 0 .12em!important;font-size:clamp(34px,9.2vw,48px)!important;line-height:1.18!important;font-weight:900!important;color:#fff!important;white-space:nowrap!important}',
'body.home-exact .hero h1 .gold,body.home-exact .hero h1 .g{color:#f2c94c!important}',
'body.home-exact .hero-en{order:4!important;margin:2px 0 10px!important;color:#e8c766!important;font-size:13px!important;font-weight:700!important;letter-spacing:.34em!important;text-indent:.34em!important;direction:ltr!important}',
'body.home-exact .admin{order:5!important;display:flex!important;align-items:center!important;gap:12px!important;width:100%!important;max-width:420px!important;margin:0 auto 16px!important;color:#ffe9a8!important;font-size:15px!important;font-weight:700!important}',
'body.home-exact .admin:before,body.home-exact .admin:after{content:""!important;flex:1!important;height:1px!important;background:linear-gradient(90deg,transparent,#d4af37,transparent)!important}',
'body.home-exact .hero-chips{order:6!important;display:flex!important;flex-wrap:nowrap!important;justify-content:center!important;gap:8px!important;width:100%!important;margin:0 0 14px!important;padding:0!important}',
'body.home-exact .hero-chips>*{flex:1 1 0!important;min-width:0!important;padding:9px 4px!important;border:1px solid rgba(212,175,55,.55)!important;border-radius:999px!important;background:rgba(4,18,36,.78)!important;color:#fff!important;font-size:12.5px!important;font-weight:700!important;text-align:center!important;white-space:nowrap!important;overflow:hidden!important}',
'body.home-exact .exact-entry{order:7!important;width:100%!important;min-height:56px!important;margin:0 0 12px!important;border:0!important;border-radius:16px!important;background:linear-gradient(90deg,#00d9c0,#0096c7)!important;color:#fff!important;font-size:17px!important;font-weight:900!important;box-shadow:0 10px 28px rgba(0,190,190,.28)!important}',
'body.home-exact .exact-programming{order:8!important;width:100%!important;min-height:54px!important;margin:0 0 18px!important;border:2px solid #d4af37!important;border-radius:16px!important;background:rgba(4,18,36,.55)!important;color:#f2c94c!important;font-size:17px!important;font-weight:900!important}',
'body.home-exact .tool-day{order:9!important;width:100%!important;height:192px!important;min-height:192px!important;max-height:192px!important;overflow:hidden!important;margin:0!important;padding:14px 16px!important;border:1px solid rgba(212,175,55,.45)!important;border-radius:22px!important;box-sizing:border-box!important;text-align:right!important}',
'body.home-exact .tool-day .td-head{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;margin:0 0 14px!important}',
'body.home-exact .tool-day .td-badge{display:inline-flex!important;padding:5px 12px!important;border-radius:999px!important;background:#fff!important;color:#5b21b6!important;font-size:12px!important;font-weight:800!important}',
'body.home-exact .tool-day .td-main{display:flex!important;align-items:center!important;gap:14px!important}',
'body.home-exact .tool-day .td-logo{width:44px!important;height:44px!important;flex:0 0 44px!important;border-radius:16px!important;object-fit:contain!important;background:#fff!important;padding:6px!important;box-sizing:border-box!important;flex:0 0 auto!important}',
'body.home-exact .tool-day .td-name{font-size:18px!important;line-height:1.3!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:900!important;color:#fff!important;margin:0 0 6px!important}',
'body.home-exact .tool-day .td-desc{font-size:13px!important;line-height:1.5!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:39px;color:#dbeafe!important;margin:0!important}',
'body.home-exact .tool-day .td-try{display:flex!important;width:100%!important;min-height:38px!important;font-size:14px!important;align-items:center!important;justify-content:center!important;margin:16px 0 12px!important;border-radius:14px!important;background:linear-gradient(90deg,#00d9c0,#0096c7)!important;color:#fff!important;font-size:16px!important;font-weight:900!important;text-decoration:none!important}',
'body.home-exact .tool-day .td-count{font-size:13px!important;color:#ffe9a8!important;text-align:center!important;margin:0 0 8px!important;font-weight:700!important}',
'body.home-exact .tool-day .td-bar{height:8px!important;border-radius:999px!important;background:rgba(255,255,255,.16)!important;overflow:hidden!important}',
'body.home-exact .tool-day .td-bar i{display:block!important;height:100%!important;border-radius:999px!important;background:linear-gradient(90deg,#d4af37,#00d9c0)!important}',
'body.home-exact .hero>.hero-cap,body.home-exact .hero>img,body.home-exact .hero>.search-wrap,body.home-exact .hero>.chips,body.home-exact .hero>.modern,body.home-exact .hero>.credit,body.home-exact #home-about-mini{display:none!important}',

'body.home-exact footer{max-width:560px!important;margin:22px auto 0!important;padding:18px 8px 96px!important;text-align:center!important;border-top:1px solid rgba(212,175,55,.3)!important;color:#e5e7eb!important}',
'body.home-exact #assistantBtn,body.home-exact .fix10-assistant{position:fixed!important;bottom:18px!important;left:16px!important;right:auto!important;z-index:100002!important;display:grid!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important}',
'body.home-exact .hero,body.home-exact .hero *,body.home-exact .hero::before,body.home-exact .hero::after,body.home-exact .hero *::before,body.home-exact .hero *::after,body.home-exact footer,body.home-exact footer *,body.home-exact .hero-top,body.home-exact .hero-top *,body.home-exact #drBtn,body.home-exact #assistantBtn,body.home-exact .lang-globe-btn{animation:none!important;transition:none!important;transform:none!important;will-change:auto!important}','body.home-exact .lang-globe-btn{align-items:center!important;justify-content:center!important;font-size:20px!important;line-height:1!important;padding:0!important}','#typeBox,.hero .wonder-card #typeBox{height:64px!important;min-height:64px!important;max-height:64px!important;overflow:hidden!important;box-sizing:border-box!important;animation:none!important;transition:none!important;transform:none!important}','@media(max-width:420px){body.home-exact .hero{padding-left:14px!important;padding-right:14px!important}body.home-exact .hero{padding-top:70px!important}body.home-exact .brain-ring{width:112px!important;height:112px!important}body.home-exact .hero-brand{font-size:15px!important}}'
].join('\n');
function addCss(){if(document.getElementById('home-exact-css'))return;var s=document.createElement('style');s.id='home-exact-css';s.textContent=css;(document.head||document.documentElement).appendChild(s);}
function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
function byText(root,sel,needle){return Array.prototype.slice.call(root.querySelectorAll(sel)).filter(function(el){return txt(el).indexOf(needle)>-1;})[0];}
function arrange(){
 addCss();
 
 var hero=document.querySelector('.hero');
 if(!hero||document.body.classList.contains('digital-open')){document.body.classList.remove('home-exact');return;}
 document.body.classList.add('home-exact');
 var digital=document.getElementById('digital-world');
 var wonder=byText(hero,'button.box,button,a','ما هو الذكاء الاصطناعي');
 if(wonder&&digital&&!digital.contains(wonder)){wonder.classList.remove('wonder-card');digital.appendChild(wonder);}
 else if(wonder&&!digital){wonder.style.display='none';}
 var top=hero.querySelector('.hero-top'),badge=hero.querySelector('.hero-badge'),h1=hero.querySelector('h1'),en=hero.querySelector('.hero-en'),admin=hero.querySelector('.admin'),chips=hero.querySelector('.hero-chips'),tool=hero.querySelector('.tool-day');
 if(top&&!document.querySelector('.lang-globe-btn')){var globe=document.createElement('button');globe.type='button';globe.className='lang-globe-btn';globe.textContent='🌐';globe.title='Language / اللغة';globe.setAttribute('aria-label','Language / اللغة');globe.addEventListener('click',function(){var d=document.getElementById('drBtn');if(d)d.click();});top.appendChild(globe);} var ring=hero.querySelector('.brain-ring');
 var ring=hero.querySelector('.brain-ring');if(!ring){ring=document.createElement('div');ring.className='brain-ring fix-actions';ring.setAttribute('aria-hidden','true');var img=document.createElement('img');img.src='/logo.webp';img.alt='';ring.appendChild(img);}
 var entry=byText(hero,'button,a','الدخول إلى العالم الرقمي')||hero.querySelector('.hero-btn.teal');
 var programming=byText(hero,'button,a','ما هي البرمجة');
 if(entry){entry.classList.add('exact-entry');if(!entry.dataset.exactEntry){entry.dataset.exactEntry='1';entry.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();document.body.classList.add('digital-open');window.scrollTo(0,0);},true);}}
 if(programming){programming.classList.remove('wonder-card');programming.classList.add('exact-programming');}
 if(h1&&!h1.querySelector('.exact-white')){h1.innerHTML='<span class="exact-white" style="color:#fff">الذكاء</span> <span class="gold">الاصطناعي</span>';}
 if(chips){Array.prototype.slice.call(chips.children).forEach(function(c,i){c.style.display=i<3?'':'none';});}
 var want=[top,badge,ring,h1,en,admin,chips,entry,programming,tool].filter(Boolean),cur=Array.prototype.slice.call(hero.children).filter(function(el){return want.indexOf(el)>-1;});if(cur.length!==want.length||cur.some(function(el,i){return el!==want[i];}))want.forEach(function(el){hero.appendChild(el);});
}
arrange();
/* first-paint: arrange once, no periodic DOM moves */
if(window.MutationObserver){var scheduled=false;new MutationObserver(function(){if(scheduled)return;scheduled=true;setTimeout(function(){scheduled=false;arrange();},80);}).observe(document.documentElement,{childList:true,subtree:true});}
})();
