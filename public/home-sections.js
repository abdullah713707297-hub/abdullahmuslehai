/* Homepage: header/chip/hero/chips/buttons/tool-of-the-day/footer only.
   Other sections move intact into the digital-world area. */
(function(){
'use strict';
if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
var style=document.createElement('style');
style.textContent=[
'html,body{overflow-x:hidden;max-width:100%}',
'#home-hero-buttons{order:40!important}.tool-day{order:50!important}','#digital-world{display:none!important;width:100%;max-width:100%;box-sizing:border-box}',
'body.digital-open #digital-world{display:block!important}',
'body.digital-open .hero>*:not(.hero-top){display:none!important}',
'.digital-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:14px 0 18px;max-width:100%}',
'.digital-back{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:inherit;border-radius:999px;padding:10px 18px;font:inherit;font-weight:700;cursor:pointer;max-width:100%}',
'.digital-title{margin:0;font-size:clamp(22px,5vw,34px);line-height:1.35;overflow-wrap:anywhere}',
'#digital-world>*{max-width:100%;box-sizing:border-box}',
'#digital-world img,#digital-world video,#digital-world iframe{max-width:100%}',
'.tool-day{position:relative;overflow:hidden;box-sizing:border-box;width:100%;max-width:680px;margin:22px auto 6px;padding:20px;border-radius:24px;color:#fff;background:linear-gradient(135deg,#082f3a,#0d9488 55%,#b45309);box-shadow:0 18px 45px rgba(79,70,229,.35);text-align:start}',
'.tool-day:before{content:"";position:absolute;inset:-40% auto -40% -30%;width:45%;transform:rotate(18deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);animation:toolDayShine 8s ease-in-out infinite;pointer-events:none}',
'@keyframes toolDayShine{0%,55%{left:-35%}85%,100%{left:115%}}',
'.tool-day-inner{position:relative;transition:opacity .45s ease}',
'.tool-day.fading .tool-day-inner{opacity:0}',
'.tool-day-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}',
'.tool-day-title{display:flex;align-items:center;gap:8px;margin:0;font-size:20px}',
'.tool-day-badge{display:inline-flex;align-items:center;gap:6px;background:#fff;color:#6d28d9;border-radius:999px;padding:5px 12px;font-size:13px;font-weight:800}',
'.tool-day-main{display:flex;align-items:center;gap:16px;margin-top:16px;min-width:0}',
'.tool-day-logo{width:60px;height:60px;flex:0 0 60px;border-radius:16px;background:#fff;object-fit:contain;padding:6px;box-sizing:border-box}',
'.tool-day-text{min-width:0;flex:1}',
'.tool-day-name{margin:0;font-size:clamp(20px,5vw,28px);line-height:1.3;overflow-wrap:anywhere}',
'.tool-day-desc{margin:6px 0 0;line-height:1.8;opacity:.94;overflow-wrap:anywhere}',
'.tool-day-actions{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:18px}',
'.tool-day-try{display:inline-flex;align-items:center;gap:8px;background:#fff;color:#5b21b6;text-decoration:none;border-radius:999px;padding:11px 20px;font-weight:800;max-width:100%;box-sizing:border-box}',
'.tool-day-count{display:inline-flex;align-items:center;gap:7px;font-weight:700}',
'.tool-day-count time{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums;letter-spacing:.06em}',
'.tool-day-progress{height:8px;border-radius:999px;background:rgba(255,255,255,.28);overflow:hidden;margin-top:14px}',
'.tool-day-progress span{display:block;height:100%;width:0;background:#fff;border-radius:999px;transition:width 1s linear}',
'.tool-day svg{width:18px;height:18px;flex:0 0 auto}',
'@media(max-width:560px){.tool-day{padding:16px;border-radius:20px}.tool-day-main{align-items:flex-start;gap:12px}.tool-day-actions{align-items:stretch}.tool-day-try{justify-content:center}.digital-head{margin-top:10px}}',
'@media(prefers-reduced-motion:reduce){.tool-day:before{animation:none;display:none}.tool-day-inner,.tool-day-progress span{transition:none}}'
].join('\n');
document.head.appendChild(style);
var spark='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/></svg>';
var clock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
var arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>';
var backArrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
function norm(s){return (s||'').replace(/\s+/g,' ').trim();}
function directChild(el,parent){while(el&&el.parentElement!==parent)el=el.parentElement;return el;}
function findByHeading(parent,texts){
  var heads=parent.querySelectorAll('h1,h2,h3,h4');
  for(var i=0;i<heads.length;i++){
    if(heads[i].closest('#digital-world,.hero,footer'))continue;
    var t=norm(heads[i].textContent);
    for(var j=0;j<texts.length;j++)if(t.indexOf(texts[j])!==-1)return directChild(heads[i],parent);
  }
  return null;
}
function findByLink(parent,part){
  var links=parent.querySelectorAll('a[href]');
  for(var i=0;i<links.length;i++){
    if(links[i].closest('#digital-world,.hero,footer'))continue;
    if((links[i].getAttribute('href')||'').indexOf(part)!==-1)return directChild(links[i],parent);
  }
  return null;
}
var tools=[],currentIndex=-1,card=null;
function dayIndex(now){
  var start=new Date(2026,0,1),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  var days=Math.floor((today-start)/86400000);
  return ((days%92)+92)%92;
}
function pad(n){return String(n).padStart(2,'0');}
function renderTool(index){
  if(!card||!tools.length)return;
  var tool=tools[index%tools.length];
  var name=tool.name||tool.title||'أداة ذكاء اصطناعي';
  var desc=tool.description||tool.desc||'';
  var url=tool.url||tool.link||tool.website||'#';
  var host='';try{host=new URL(url).hostname;}catch(e){}
  var logo=tool.logo||tool.icon||(host?'https://www.google.com/s2/favicons?domain='+encodeURIComponent(host)+'&sz=128':'');
  card.querySelector('.tool-day-name').textContent=name;
  card.querySelector('.tool-day-desc').textContent=desc;
  var img=card.querySelector('.tool-day-logo');
  img.alt=name;img.style.display=logo?'':'none';if(logo)img.src=logo;
  var a=card.querySelector('.tool-day-try');a.href=url;
  currentIndex=index;
}
function tick(){
  if(!card)return;
  var now=new Date();
  var midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  var remain=Math.max(0,Math.floor((midnight-now)/1000));
  var h=Math.floor(remain/3600),m=Math.floor(remain%3600/60),s=remain%60;
  var time=card.querySelector('.tool-day-count time');
  if(time)time.textContent=pad(h)+':'+pad(m)+':'+pad(s);
  var start=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  var pct=Math.min(100,Math.max(0,(now-start)/(midnight-start)*100));
  var bar=card.querySelector('.tool-day-progress span');
  if(bar)bar.style.width=pct+'%';
  var idx=dayIndex(now);
  if(tools.length&&idx!==currentIndex){
    if(currentIndex===-1){renderTool(idx);}
    else{card.classList.add('fading');setTimeout(function(){renderTool(idx);card.classList.remove('fading');},450);}
  }
}
function ensureCard(hero){
  if(document.querySelector('.tool-day')){card=document.querySelector('.tool-day');var hb=Array.prototype.filter.call(hero.querySelectorAll('a,button'),function(x){return /الدخول إلى العالم|ما هي البرمجة/.test(x.textContent);});if(hb.length&&card.previousElementSibling!==hb[hb.length-1])hb[hb.length-1].after(card);return;}
  card=document.createElement('section');
  card.className='tool-day';card.setAttribute('aria-label','أداة اليوم');
  card.innerHTML='<div class="tool-day-inner"><div class="tool-day-top"><h2 class="tool-day-title">'+spark+'أداة اليوم</h2><span class="tool-day-badge">'+spark+'جديد اليوم</span></div><div class="tool-day-main"><img class="tool-day-logo" width="60" height="60" alt=""><div class="tool-day-text"><h3 class="tool-day-name">جارٍ تحميل أداة اليوم…</h3><p class="tool-day-desc"></p></div></div><div class="tool-day-actions"><a class="tool-day-try" href="#" target="_blank" rel="noopener noreferrer">جرّبها الآن '+arrow+'</a><span class="tool-day-count">'+clock+'<span>ينتهي بعد</span><time dir="ltr">00:00:00</time></span></div><div class="tool-day-progress" aria-hidden="true"><span></span></div></div>';
  var btns=hero.querySelector('.hero-btns');var heroBtns=hero.querySelectorAll('.hero-btn');
  if(btns&&btns.parentNode)btns.after(card);else if(heroBtns.length)heroBtns[heroBtns.length-1].after(card);else hero.appendChild(card);
  var img=card.querySelector('.tool-day-logo');
  img.addEventListener('error',function(){img.style.display='none';});
  tick();
}
function arrange(){
  var hero=document.querySelector('.hero');
  if(!hero)return;
  var parent=hero.parentElement;
  if(!parent)return;
  ensureCard(hero);
  var digital=document.getElementById('digital-world');
  if(!digital){
    digital=document.createElement('section');
    digital.id='digital-world';digital.setAttribute('aria-label','العالم الرقمي والتكنولوجيا');
    digital.innerHTML='<div class="digital-head"><button type="button" class="digital-back">'+backArrow+'رجوع</button><h2 class="digital-title">العالم الرقمي والتكنولوجيا</h2></div>';
    var footer=parent.querySelector(':scope > footer')||parent.querySelector('footer');
    if(footer&&footer.parentElement===parent)parent.insertBefore(digital,footer);
    else if(hero.nextSibling)parent.insertBefore(digital,hero.nextSibling);
    else parent.appendChild(digital);
    digital.querySelector('.digital-back').addEventListener('click',function(){
      document.body.classList.remove('digital-open');
      if(location.hash==='#digital-world')history.replaceState(null,'',location.pathname+location.search);
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }
  var ordered=[
    findByHeading(parent,['ما هو الذكاء الاصطناعي','ما هو الذكاء']),
    findByHeading(parent,['لحظة دهشة']),
    findByLink(parent,'phones')||findByHeading(parent,['هواتف']),
    findByLink(parent,'laptops')||findByHeading(parent,['لابتوبات','لابتوب']),
    parent.querySelector('#tools')?directChild(parent.querySelector('#tools'),parent):findByHeading(parent,['الأدوات الذكية','أدوات الذكاء']),
    findByHeading(parent,['أحدث أخبار','أخبار الذكاء','أخبار']),
    findByHeading(parent,['الأدوات الجديدة','أدوات جديدة','الجديدة والمميزة']),
    (findByHeading(parent,['إحصائيات'])||parent.querySelector('.stats')),
    findByHeading(parent,['من أنا'])
  ];
  var seen=[];
  ordered.forEach(function(node){
    if(node&&node!==digital&&node!==hero&&seen.indexOf(node)===-1){seen.push(node);digital.appendChild(node);}
  });
  Array.prototype.slice.call(parent.children).forEach(function(child){
    if(child===hero||child===digital)return;
    if(child.tagName==='FOOTER'||child.classList.contains('hero-top')||child.classList.contains('tool-day'))return;
    if(/drawer|menu|modal|overlay|toast|popup/i.test(child.className||''))return;
    digital.appendChild(child);
  });
  var about=digital.querySelector('.digital-about');if(!about){about=document.createElement('section');about.className='card digital-about';about.innerHTML='<h2>من أنا</h2><p>تعرّف على عبدالله مصلح وصانع هذا الموقع.</p><a class="open-link" href="#about">من أنا</a>';}digital.appendChild(about);var firstBtn=Array.prototype.filter.call(hero.querySelectorAll('a,button'),function(x){return x.textContent.indexOf('الدخول إلى العالم الرقمي')!==-1;})[0]||hero.querySelector('.hero-btn');
  digital.appendChild(about);var firstBtn=Array.prototype.filter.call(hero.querySelectorAll('a,button'),function(x){return x.textContent.indexOf('الدخول إلى العالم الرقمي')!==-1;})[0]||hero.querySelector('.hero-btn');if(firstBtn&&!firstBtn.dataset.digitalOpen){
    if(firstBtn&&!firstBtn.dataset.digitalOpen){firstBtn.dataset.digitalOpen='1';
    firstBtn.addEventListener('click',function(ev){
      ev.preventDefault();ev.stopPropagation();
      arrange();
      document.body.classList.add('digital-open');
      history.replaceState(null,'','#digital-world');
      window.scrollTo({top:0,behavior:'smooth'});
    },true);
  }
  if(location.hash==='#digital-world')document.body.classList.add('digital-open');
}
fetch('/api/tools').then(function(r){return r.json();}).then(function(data){
  tools=Array.isArray(data)?data:(data.tools||data.data||[]);
  tick();
}).catch(function(){});
arrange();
/* keep sections in the digital area even if the app re-renders */
setInterval(arrange,1000);
setInterval(tick,1000);
})();
