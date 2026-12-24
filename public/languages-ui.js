(function(){
if(window.__langUi)return;window.__langUi=1;
var css=document.createElement('style');css.textContent=[
'.langx-hero{border-radius:22px!important;padding:20px!important;max-width:980px!important;margin:14px auto!important;overflow:visible!important}',
'.langx-intro{background:linear-gradient(135deg,rgba(22,101,52,.16),rgba(234,179,8,.10));border:1px solid rgba(234,179,8,.45);border-radius:18px;padding:14px 18px;max-width:820px;margin:8px auto 14px;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.18)}',
'.langx-intro b{display:block;font-size:18px;margin-bottom:6px;color:#facc15}',
'.langx-intro p{margin:0;font-size:14.5px;line-height:1.9;opacity:.92}',
'.langx-cats{max-width:820px;margin:12px auto;border:1px solid rgba(234,179,8,.45);border-radius:18px;background:rgba(22,101,52,.14);overflow:hidden}',
'.langx-cats-head{width:100%;display:flex;justify-content:space-between;align-items:center;background:none;border:0;color:inherit;font:inherit;font-weight:800;font-size:17px;padding:13px 18px;cursor:pointer}',
'.langx-cats-body{display:none;flex-wrap:wrap;gap:8px;justify-content:center;padding:4px 14px 16px}',
'.langx-cats.open .langx-cats-body{display:flex}',
'.langx-grid{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(215px,1fr))!important;gap:14px!important;align-items:stretch!important}',
'.langx-card{cursor:pointer;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;border-radius:18px!important;padding:0 0 14px!important;text-align:center}',
'.langx-top{background:linear-gradient(135deg,#14532d,#166534);border-radius:18px 18px 0 0;padding:16px 10px 12px;margin-bottom:10px}',
'.langx-ico{position:relative;overflow:hidden;width:64px;height:64px;margin:0 auto 8px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#ffffff,#d9f2ef);color:#0b4a5a!important;border:2px solid rgba(250,204,21,.65);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:19px;color:#fde68a;direction:ltr}',
'.langx-ico img{position:absolute;inset:7px;width:calc(100% - 14px);height:calc(100% - 14px);object-fit:contain;display:block}','.langx-name{font-size:19px;font-weight:900;line-height:1.35;padding:0 10px;overflow-wrap:anywhere}',
'.langx-name{font-size:20px;font-weight:900;margin:2px 0 4px;color:#fff}','.langx-pill{display:inline-block;margin:3px 2px;padding:3px 11px;border-radius:999px;background:rgba(234,179,8,.16);border:1px solid rgba(234,179,8,.4);font-size:12.5px;font-weight:700}',
'.langx-desc{font-size:13px;line-height:1.75;opacity:.88;padding:6px 14px 2px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
'.langx-more{margin-top:9px;font-size:13px;font-weight:800;color:#facc15}',
'.langx-modal{position:fixed!important;inset:0!important;z-index:2147483647!important;box-sizing:border-box;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px}',
'.langx-box{position:relative;z-index:1;box-sizing:border-box;direction:rtl;text-align:right;background:#0f2417;color:#f3f4f6;border:1px solid rgba(234,179,8,.5);border-radius:20px;max-width:640px;width:100%;max-height:88vh;overflow:auto;padding:22px;position:relative;box-shadow:0 24px 60px rgba(0,0,0,.5)}',
'.langx-box *{max-width:100%!important;overflow-wrap:anywhere}',
'.langx-box pre{overflow:auto!important;white-space:pre-wrap}', '.langx-detail{direction:rtl;text-align:right;line-height:1.9;font-size:15px;overflow-wrap:anywhere}', '.langx-detail h3{text-align:center;font-size:24px;line-height:1.4;margin:8px 0 12px}', '.langx-detail p{line-height:1.9;margin:10px 0}', '.langx-detail button{cursor:pointer}',
'.langx-close{position:sticky;top:0;float:left;width:38px;height:38px;border-radius:50%;border:0;background:#166534;color:#fff;font-size:19px;cursor:pointer;z-index:2}',
'@media(max-width:560px){.langx-grid{grid-template-columns:repeat(auto-fill,minmax(158px,1fr))!important}.langx-intro p{font-size:13.5px}}'
].join('');document.head.appendChild(css);
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function openModal(title,html){if(!css.isConnected)document.head.appendChild(css);document.querySelectorAll('.langx-modal').forEach(function(x){x.remove()});
 var m=document.createElement('div');m.className='langx-modal';m.style.cssText='position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px';
 m.innerHTML='<div class="langx-box" role="dialog" aria-label="'+esc(title)+'"><button class="langx-close" aria-label="إغلاق">×</button><div class="langx-detail">'+html+'</div></div>';
 document.body.appendChild(m);m.querySelector('.langx-box').style.cssText='background:#0f2417;color:#f3f4f6;border:1px solid rgba(234,179,8,.5);border-radius:20px;max-width:640px;width:100%;max-height:88vh;overflow:auto;padding:22px;position:relative';document.body.style.overflow='hidden';
 function close(){m.remove();document.body.style.overflow='';document.removeEventListener('keydown',onKey)}function onKey(e){if(e.key==='Escape')close()}document.addEventListener('keydown',onKey);var cb=m.querySelector('.langx-close');if(cb){cb.style.cssText='position:sticky;top:0;float:left;width:40px;height:40px;border-radius:50%;border:0;background:#166534;color:#fff;font-size:20px;cursor:pointer;z-index:5';cb.focus()}
 m.addEventListener('click',function(e){if(e.target===m||e.target.closest('.langx-close'))close()});
 var pron=m.querySelectorAll('button');pron.forEach(function(b){if(b.textContent.indexOf('نطق')>-1)b.addEventListener('click',function(){try{var u=new SpeechSynthesisUtterance(title.replace(/[^A-Za-z#+ ]/g,' ').trim()||title);u.lang='en-US';speechSynthesis.speak(u)}catch(e){}})});
}
var DEV='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';var LOGOS={html:DEV+'html5/html5-original.svg',css:DEV+'css3/css3-original.svg',javascript:DEV+'javascript/javascript-original.svg',python:DEV+'python/python-original.svg',java:DEV+'java/java-original.svg',c:DEV+'c/c-original.svg','c++':DEV+'cplusplus/cplusplus-original.svg','c#':DEV+'csharp/csharp-original.svg',php:DEV+'php/php-original.svg',typescript:DEV+'typescript/typescript-original.svg',go:DEV+'go/go-original.svg',rust:DEV+'rust/rust-original.svg',swift:DEV+'swift/swift-original.svg',kotlin:DEV+'kotlin/kotlin-original.svg',dart:DEV+'dart/dart-original.svg',ruby:DEV+'ruby/ruby-original.svg',sql:DEV+'azuresqldatabase/azuresqldatabase-original.svg',r:DEV+'r/r-original.svg'};function enhance(){ function enhance(){if(!css.isConnected)document.head.appendChild(css);
 if(location.hash.indexOf('languages')<0)return;
 var search=document.querySelector('input[placeholder*="لغة"]');if(!search)return;
 var chips=[].filter.call(document.querySelectorAll('button'),function(b){var t=b.textContent.trim();return ['الكل','ويب','جوال','أنظمة','بيانات'].some(function(k){return t.indexOf(k)>-1})&&t.length<24&&!b.closest('#dr')});
 var hero=search;while(hero.parentElement&&hero.parentElement.querySelectorAll('h3').length===0&&hero.parentElement!==document.body)hero=hero.parentElement;
 if(hero&&hero!==document.body&&hero.textContent.length<1500)hero.classList.add('langx-hero');
 if(!document.querySelector('.langx-intro')){
  var cand=[].filter.call(document.querySelectorAll('p,div,section'),function(e){var t=e.textContent||'';return t.indexOf('لغة')>-1&&t.indexOf('ابدأ')>-1&&t.length>60&&t.length<700&&!e.querySelector('input,button,h3')});
  cand.sort(function(a,b){return a.textContent.length-b.textContent.length});
  if(cand[0]){var intro=document.createElement('div');intro.className='langx-intro';intro.innerHTML='<b>💡 كيف تختار لغتك؟</b><p>'+esc(cand[0].textContent.trim())+'</p>';cand[0].parentNode.insertBefore(intro,cand[0]);cand[0].style.display='none'}
 }
 if(chips.length&&!chips[0].closest('.langx-cats')){
  var box=document.createElement('div');box.className='langx-cats';
  box.innerHTML='<button type="button" class="langx-cats-head" aria-expanded="false"><span>🌐 العالم الرقمي</span><span class="langx-arrow">▾</span></button><div class="langx-cats-body"></div>';
  var body=box.querySelector('.langx-cats-body');chips.forEach(function(c){body.appendChild(c)});
  if(hero&&hero.parentNode&&hero.textContent.length<1500)hero.parentNode.insertBefore(box,hero.nextSibling);else{var anchor=search.closest('div')||search;anchor.parentNode.insertBefore(box,anchor.nextSibling)}
  box.querySelector('.langx-cats-head').addEventListener('click',function(){var open=box.classList.toggle('open');this.setAttribute('aria-expanded',open);box.querySelector('.langx-arrow').textContent=open?'▴':'▾'});
 }
 var jobs=[];document.querySelectorAll('h3').forEach(function(h){if(h.closest('.langx-modal'))return;
  var card=h;while(card.parentElement&&card.parentElement.querySelectorAll('h3').length===1&&card.parentElement.textContent.indexOf('نطق الاسم')>-1&&card.parentElement.textContent.length<3000&&!card.parentElement.querySelector('input')&&card.parentElement!==document.body)card=card.parentElement;
  if(card.closest('.langx-modal')||card.dataset.langx||card.textContent.indexOf('نطق الاسم')<0||card.querySelector('input')||card.textContent.length>3000)return;if(!jobs.some(function(j){return j.card===card}))jobs.push({h:h,card:card})});if(jobs.length&&jobs[0].card.parentElement&&jobs[0].card.parentElement.querySelector('input')){var grid=document.createElement('div');grid.className='langx-grid';jobs[0].card.parentNode.insertBefore(grid,jobs[0].card);jobs.forEach(function(j){grid.appendChild(j.card)})}jobs.forEach(function(job){var h=job.h,card=job.card;if(!jobs.some(function(j){return j.card===card}))jobs.push({h:h,card:card})});if(jobs.length&&jobs[0].card.parentElement&&jobs[0].card.parentElement.querySelector('input')){var grid=document.createElement('div');grid.className='langx-grid';jobs[0].card.parentNode.insertBefore(grid,jobs[0].card);jobs.forEach(function(j){grid.appendChild(j.card)})}jobs.forEach(function(job){var h=job.h,card=job.card;if(card.dataset.langx)return;card.dataset.langx='1';
  var detail=card.__langDetail||card.innerHTML;card.__langDetail=detail;var title=h.textContent.trim();
  var ps=card.querySelectorAll('p'),desc='';ps.forEach(function(p){if(p.textContent.trim().length>desc.length)desc=p.textContent.trim()});
  var txt=card.textContent,diff=(txt.match(/سهلة|متوسطة|صعبة/)||[''])[0],year=(txt.match(/(19|20)\d\d/)||[''])[0];
  var en=title.replace(/[^A-Za-z#+ ]/g,' ').trim(),ini=(en.split(/\s+/).map(function(w){return w[0]}).join('').slice(0,2)||'<>').toUpperCase();
  if(card.parentElement&&!card.parentElement.querySelector('input'))card.parentElement.classList.add('langx-grid');
  card.classList.add('langx-card');card.setAttribute('tabindex','0');card.setAttribute('role','button');card.setAttribute('aria-label',title);
  var logo=LOGOS[(en.split(/\s+/)[0]||'').toLowerCase()];card.innerHTML='<div class="langx-top"><div class="langx-ico"><span>'+esc(ini)+'</span>'+(logo?'<img src="'+logo+'" alt="'+esc(en)+' logo" loading="lazy" onerror="this.remove()">':'')+'</div><div class="langx-name">'+esc(title)+'</div></div>'+(diff?'<span class="langx-pill">'+esc(diff)+'</span>':'')+(year?'<span class="langx-pill">'+esc(year)+'</span>':'')+'<div class="langx-desc">'+esc(desc)+'</div><div class="langx-more">التفاصيل ▾</div>';
  function open(){openModal(title,detail)}
  card.addEventListener('click',open);
  card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
 });
}
var timer;function run(){clearTimeout(timer);timer=setTimeout(enhance,120)}
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
window.addEventListener('hashchange',run);run();
})();
