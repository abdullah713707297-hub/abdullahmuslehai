(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const style=document.createElement('style');style.id='fixes-style';
style.textContent=`
.hero-top{justify-content:flex-start!important;padding-inline-end:124px!important;min-height:56px!important}
.hero-top>.hero-brand{order:2!important;flex:0 1 auto!important;min-width:0!important}
.hero-top>img{order:1!important;position:static!important;transform:none!important;margin:0!important;left:auto!important;right:auto!important;flex:0 0 auto!important}
.hero-top>*:not(.hero-brand):not(img){order:3!important}
.hero-top .lang-globe,.hero-top #langGlobe{position:static!important;transform:none!important;left:auto!important;right:auto!important;margin-inline-start:auto!important;background:rgba(255,255,255,.08);border:1px solid rgba(212,175,55,.5);color:#fff;font-size:20px;display:grid!important;place-items:center;width:42px;height:42px;border-radius:50%;flex:0 0 42px}
.hero-top .theme-pill{display:none!important}
.hero-badge{width:min(680px,100%)!important;max-width:100%!important;text-align:center;box-sizing:border-box}
.fix-hero-logo{width:92px!important;height:92px!important;border-radius:50%!important;object-fit:cover;border:3px solid #d4af37;box-shadow:0 0 0 5px rgba(212,175,55,.18),0 10px 28px rgba(0,0,0,.35);margin:10px auto 4px;display:block}
.fix-actions{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch!important;gap:12px;width:min(92vw,560px)!important;max-width:100%;box-sizing:border-box;margin:12px auto}
.fix-actions>*{flex:0 0 auto!important;width:100%!important;max-width:100%!important;min-width:0!important;white-space:normal!important;box-sizing:border-box;text-align:center;min-height:58px!important;display:flex!important;align-items:center!important;justify-content:center!important;line-height:1.5!important;padding:14px 12px!important;opacity:1!important;visibility:visible!important;font-size:clamp(15px,4.5vw,18px)!important;overflow:visible!important;text-overflow:clip!important;line-height:1.35}.fix-chips>*{background:rgba(10,35,55,.85)!important;color:#fff!important;border:1px solid rgba(212,175,55,.55)!important;border-radius:999px!important;padding:9px 6px!important;font-weight:800}
.stats{flex-wrap:nowrap!important;width:min(680px,100%);margin-inline:auto}
.stats>*{flex:1 1 0;min-width:0;text-align:center;white-space:normal}
.fix-actions>*:nth-child(1){background:linear-gradient(135deg,#2ee6c8,#14c8a8)!important;color:#04202b!important;-webkit-text-fill-color:#04202b!important}.fix-actions>*:nth-child(2){background:rgba(58,47,13,.9)!important;color:#fbbf24!important;-webkit-text-fill-color:#fbbf24!important;border:1.5px solid #f5b544!important}.hero .box.wonder-card{width:min(92vw,560px)!important;max-width:560px!important;margin:10px auto!important;padding:10px 14px 12px!important;box-sizing:border-box!important;min-height:0!important;height:auto!important}.hero .box.wonder-card #typeBox{height:auto!important;min-height:0!important;max-height:none!important;font-size:17px!important;line-height:1.5!important;padding:4px 6px!important;margin:4px 0!important}.wonder-card .hero-cap{margin:4px 0 0!important;font-size:13px!important}.wonder-card>*{margin-top:4px!important;margin-bottom:4px!important}
#drPanel .head,#drPanel .dr-head{position:sticky!important;top:0!important;z-index:5;background:inherit}
#drPanel .x{position:sticky!important;top:10px!important;z-index:6}
@media(max-width:640px){.hero{padding-top:78px!important}.hero-badge{margin-top:6px!important}.fix-actions{gap:12px;width:min(94vw,560px)!important}.fix-actions>*{font-size:clamp(15px,4.5vw,18px)!important;padding-inline:12px!important;white-space:normal!important;width:100%!important;overflow:visible!important;text-overflow:clip!important}}
`;
document.head.appendChild(style);
function fixHeader(){
 $$('.hero-top').forEach(bar=>{
  bar.style.setProperty('justify-content','flex-start','important');
  const brand=$('.hero-brand',bar),img=$(':scope>img',bar);
  if(brand){brand.style.setProperty('order','2','important');brand.style.setProperty('flex','0 1 auto','important');}
  if(img){if(!img.src.includes('favicon.jpg')){img.src='/favicon.jpg';img.alt='صورة عبدالله مصلح';}img.style.setProperty('order','1','important');img.style.setProperty('position','static','important');img.style.setProperty('transform','none','important');img.style.setProperty('margin','0','important');}
  [...bar.children].forEach(c=>{if(c!==brand&&c!==img){c.style.setProperty('order','3','important');if(c.classList.contains('lang-globe')||c.id==='langGlobe')c.style.setProperty('margin-inline-start','auto','important');}});
  $$('#dr img').forEach(i=>{i.src='/logo.webp';i.alt='شعار الذكاء الاصطناعي';});let globe=$('.lang-globe,#langGlobe',bar);
  if(!globe){globe=document.createElement('button');globe.type='button';globe.className='lang-globe';globe.id='langGlobe';globe.textContent='🌐';globe.setAttribute('aria-label','Language / اللغة');globe.onclick=()=>{const cur=localStorage.getItem('site-lang')||'ar';if(window.setSiteLanguage)setSiteLanguage(cur==='en'?'ar':'en');};bar.appendChild(globe);}
 });
}
function findByText(txt,root=document){return $$('section,article,div,a,button',root).filter(e=>e.children.length<30&&(e.textContent||'').includes(txt)).sort((a,b)=>a.textContent.length-b.textContent.length)[0];}
function homeOrder(){
 const hero=$('.hero');if(!hero)return;
 const badge=$('.hero-badge',hero),h1=$('h1',hero);
 if(badge&&!$('.fix-hero-logo',hero)){const logo=document.createElement('img');logo.className='fix-hero-logo';logo.src='/logo.webp';logo.alt='شعار الذكاء الاصطناعي';badge.after(logo);}
 const stats=$('.stats',hero);
 const btns=$$('button,a',hero).filter(e=>/الدخول إلى العالم الرقمي|ما هي البرمجة/.test(e.textContent||''));
 if(btns.length>=2){let wrap=$('#home-hero-buttons',hero)||$('.fix-actions',hero);if(wrap)wrap.classList.add('fix-actions');if(!wrap){wrap=document.createElement('div');wrap.className='fix-actions';btns[0].before(wrap);}btns.slice(0,2).forEach(b=>if(b.parentElement!==wrap)wrap.appendChild(b));wrap.style.cssText='display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch!important;gap:12px;width:min(92vw,560px);max-width:100%;box-sizing:border-box;margin:12px auto';btns.slice(0,2).forEach(b=>b.style.cssText+=';flex:0 0 auto!important;width:100%!important;max-width:100%!important;min-width:0!important;margin:0!important;align-self:stretch!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;min-height:58px!important;line-height:1.5!important;padding:14px 12px!important;opacity:1!important;visibility:visible!important;box-sizing:border-box');const chips=$$('button',hero).filter(e=>/92 أداة|جوالات ولابتوبات|تعليم من الصفر/.test(e.textContent||''));if(chips.length>=3){let cw=$('.fix-chips',hero);if(!cw){cw=document.createElement('div');cw.className='fix-chips';}wrap.before(cw);chips.slice(0,3).forEach(c=>cw.appendChild(c));cw.style.cssText='display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;gap:10px;width:min(680px,100%);margin:12px auto 0';chips.slice(0,3).forEach(c=>c.style.cssText+=';flex:1 1 0!important;min-width:0!important');}}
 const main=$('#app')||document.body;
 const order=['ما هو الذكاء الاصطناعي','لحظة دهشة','الهواتف المحمولة','أحدث أخبار التقنية','من أنا'];
 const cards=order.map(t=>findByText(t,main)).filter(Boolean);
 const parents=[...new Set(cards.map(c=>c.parentElement))];
 if(cards.length>=3&&parents.length===1){cards.forEach(c=>{if(c.parentElement!==parents[0])parents[0].appendChild(c)});}
 const news=findByText('أحدث أخبار التقنية',main);
 if(news){const items=$$('a,article,li',news).filter(e=>/\d{4}|قبل|ساعة|يوم/.test(e.textContent||''));items.slice(3).forEach(e=>e.style.display='none');}
}
const latin=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
function dates(){$$('time,.date,.news-date,[class*=news]').forEach(e=>{if(e.children.length===0)e.textContent=latin(e.textContent);});}
const EN={'الرئيسية':'Home','فهرس الموقع':'Site index','دليل الأدوات':'Tools guide','الجوالات واللابتوبات':'Phones & laptops','التعليم من الصفر':'Learn from zero','الأخبار':'News','الإحصائيات':'Stats','من أنا':'About me','مشاركة الموقع':'Share site','آخر فيديوهات القناة':'Latest channel videos','اطلب أداة':'Request a tool','إرسال الطلب':'Send request','تواصل معي':'Contact me','اللغة':'Language','المظهر':'Appearance','نهاري':'Light','ليلي':'Dark','أداة':'tools','جوالات ولابتوبات':'Phones & laptops','تعليم من الصفر':'Learn from zero','أدوات الذكاء الاصطناعي':'AI tools','ابحث عن أداة':'Search for a tool','فيه مجاني':'Free tier','عربية قوية':'Strong Arabic','أحدث أخبار التقنية':'Latest tech news','كل الأخبار':'All news','الأتمتة والوكلاء الأذكياء':'Automation & agents','المحادثة والكتابة والبحث':'Chat, writing & search','البرمجة وكتابة الكود':'Coding','التصميم والعروض التقديمية':'Design & presentations','توليد الصور وتحريرها':'Image generation','التعليم والتعلم':'Education','الإنتاجية: ملخصات واجتماعات ومستندات':'Productivity','التسويق وصناعة المحتوى والسوشيال ميديا':'Marketing & content','توليد الفيديو وتحريره':'Video generation','الصوت: تعليق وتفريغ وموسيقى':'Audio & music'};
function translate(){
 if((localStorage.getItem('site-lang')||document.documentElement.lang)!=='en')return;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(n=>{let t=n.nodeValue;Object.keys(EN).sort((a,b)=>b.length-a.length).forEach(k=>{if(t.includes(k))t=t.split(k).join(EN[k]);});n.nodeValue=t;});
 $$('input[placeholder],textarea[placeholder]').forEach(e=>{if(e.placeholder.includes('اطلب'))e.placeholder='Request a tool';if(e.placeholder.includes('ابحث'))e.placeholder='Search...';});
}
const TITLES={'':'الذكاء الاصطناعي | عبدالله مصلح','tools':'أدوات الذكاء الاصطناعي | عبدالله مصلح','languages':'لغات البرمجة | عبدالله مصلح','news':'أخبار التقنية | عبدالله مصلح','about':'من أنا | عبدالله مصلح','phones':'الهواتف واللابتوبات | عبدالله مصلح','stats':'إحصائيات الموقع | عبدالله مصلح'};
function title(){
 const tool=location.pathname.match(/^\/tool\/(.+)/);
 if(tool){document.title=decodeURIComponent(tool[1]).replace(/-/g,' ')+' | عبدالله مصلح';return;}
 const route=(location.hash.replace('#/','').split(/[/?]/)[0]||'');
 document.title=TITLES[route]||(route?route.replace(/-/g,' ')+' | عبدالله مصلح':TITLES['']);
}

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const map={'العربية':'ar','English':'en','فارسی':'fa','اردو':'ur'};
 const code=map[b.textContent.trim()];
 if(code&&window.setSiteLanguage){e.preventDefault();e.stopImmediatePropagation();setSiteLanguage(code);setTimeout(translate,60);}
},true);
function apply(){fixHeader();homeOrder();dates();translate();title();}
let queued=false;const queue=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;apply();});}};
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true});
addEventListener('hashchange',queue);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
setTimeout(apply,400);setTimeout(apply,1200);
})();

/* Digital field pages (all 13): neat compact rectangular cards, like the site index */
(()=>{
const s=document.createElement('style');
s.textContent=
'.digital-cards-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:start;margin:10px 0}'+
'.digital-cards-grid>.box{border-radius:12px!important;padding:12px 14px!important;margin:0!important;font-size:13px!important;line-height:1.65!important;text-align:start!important}'+
'.digital-cards-grid>.box.wide{grid-column:1/-1}'+
'.digital-cards-grid>.box h3{font-size:15px!important;margin:0 0 6px!important;line-height:1.4!important}'+
'.digital-cards-grid>.box p,.digital-cards-grid>.box li{font-size:13px!important;line-height:1.65!important;margin:4px 0!important}'+
'.digital-cards-grid>.box ul,.digital-cards-grid>.box ol{margin:4px 0!important;padding-inline-start:18px!important}'+
'.digital-cards-grid>.box .chip{font-size:11px!important;padding:3px 8px!important;margin:2px!important}'+
'@media(max-width:640px){.digital-cards-grid{grid-template-columns:1fr}}';
document.head.appendChild(s);
function arrange(){
if(!/^#\/digital\/(1[0-2]|[0-9])\b/.test(location.hash))return;
const app=document.querySelector('#app')||document.body;
if(app.querySelector('.digital-cards-grid'))return;
const boxes=[...app.querySelectorAll('section.box')].filter(b=>b.querySelector('h3'));
if(boxes.length<3)return;
const grid=document.createElement('div');grid.className='digital-cards-grid';
boxes[0].parentNode.insertBefore(grid,boxes[0]);
boxes.forEach((b,i)=>{if(i!==2&&i!==3)b.classList.add('wide');grid.appendChild(b);});
}
let q=false;const queue=()=>{if(!q){q=true;requestAnimationFrame(()=>{q=false;arrange();});}};
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true});
addEventListener('hashchange',queue);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arrange);else arrange();
setTimeout(arrange,400);setTimeout(arrange,1200);
})();
