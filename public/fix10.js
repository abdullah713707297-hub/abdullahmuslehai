/* fix10: globe, hero, drawer, i18n, meta router, home order, assistant */
(function(){
'use strict';
if(window.__fix10)return;window.__fix10=1;
var css=[
'.hero{padding-top:64px!important}',
'.hero .badge,.hero-badge{margin-top:0!important}',
'.hero h1,.hero h1 .gold,.hero h1 span{overflow:visible!important;line-height:1.3!important;padding-bottom:.22em!important}',
'.fix-globe{display:none!important}',
'.lang-switcher[data-fix10-ph]{display:none!important}',
'body>.lang-switcher.fix10-globe{position:fixed!important;top:10px!important;right:12px!important;left:auto!important;z-index:100003!important;display:inline-flex!important;visibility:visible!important;opacity:1!important}',
'.fix10-globe .lang-globe-btn{width:44px!important;height:44px!important;display:inline-flex!important;align-items:center;justify-content:center;background:linear-gradient(145deg,#0b1e42,#07142e)!important;color:#f3d27a!important;border:2px solid rgba(212,175,55,.65)!important;border-radius:15px!important;font-size:22px!important;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35)}',
'.fix10-globe .lang-globe-menu{position:absolute!important;top:calc(100% + 8px)!important;inset-inline-end:0!important;right:0!important;left:auto!important}',
'.hero-top{padding-right:68px!important}',
'#dr .x{position:sticky!important;top:12px!important;float:none!important;display:block!important;margin:0 auto 8px 0!important;z-index:50!important}',
'.fix10-assistant{transition:opacity .3s,visibility .3s}','body.fix10-past-hero .fix10-assistant,body.fix10-past-hero #assistantBtn{display:grid!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important}',
'body:not(.fix10-past-hero) .fix10-assistant,body:not(.fix10-past-hero) #assistantBtn{opacity:0!important;visibility:hidden!important;pointer-events:none!important}'
].join('\n');
function addCss(){if(document.getElementById('fix10-css'))return;var s=document.createElement('style');s.id='fix10-css';s.textContent=css;(document.head||document.documentElement).appendChild(s);}
addCss();
/* ---------- English for phones / laptops / news / automation ---------- */
var EN=[
['الهواتف المحمولة','Mobile Phones'],['الجوالات واللابتوبات','Phones & Laptops'],['قسم الهواتف','Phones Section'],['استعرض قسم الهواتف','Browse Phones'],['افتح قسم اللابتوبات','Open Laptops'],['اللابتوبات','Laptops'],['أحدث أخبار التقنية','Latest Tech News'],['أخبار التقنية','Tech News'],['كل الأخبار','All News'],['الأخبار','News'],
['الأتمتة والوكلاء الأذكياء','Automation & AI Agents'],['الأتمتة','Automation'],['أتمتة','Automation'],['الوكلاء الأذكياء','AI Agents'],['وكيل ذكي','AI agent'],['وكيل','agent'],
['وكل الشركات الكبرى: أحدث الطرازات ومواصفاتها الكاملة وفيديو مميز يشتغل بالصوت','and all major brands: latest models, full specs and a featured video with sound'],
['وكل الشركات الكبرى: أحدث الطرازات ومواصفاتها الكاملة وفيديو مميز بالصوت','and all major brands: latest models, full specs and a featured video with sound'],
['المواصفات الكاملة','Full specifications'],['المواصفات','Specifications'],['مواصفات','Specs'],['الشاشة','Display'],['المعالج','Processor'],['كرت الشاشة','Graphics card'],['بطاقة الرسوميات','Graphics card'],['الكاميرا','Camera'],['البطارية','Battery'],['الذاكرة','Memory'],['الرام','RAM'],['التخزين','Storage'],['السعر','Price'],['الوزن','Weight'],['نظام التشغيل','Operating system'],['الشحن','Charging'],['مقاومة الماء','Water resistance'],['المنافذ','Ports'],['لوحة المفاتيح','Keyboard'],['سنة الإصدار','Release year'],['الإصدار','Release'],['الشركة','Brand'],['الموديل','Model'],['الطراز','Model'],['الحجم','Size'],['الدقة','Resolution'],['الألوان','Colors'],['اللون','Color'],['مقاس','Size'],['بوصة','inch'],['ميجابكسل','MP'],['ساعة','hours'],['ساعات','hours'],['يوم','days'],['أيام','days'],['مجاني','Free'],['مدفوع','Paid'],['خطة مجانية','Free plan'],['زيارة الموقع','Visit website'],['اقرأ المزيد','Read more'],['التفاصيل','Details'],['بحث','Search'],['ابحث','Search'],[' الكل ',' All '],['أفكار ومشاريع مميزة','Featured ideas and projects'],['تنقل','moves'],['إلى الهاتف','to the phone'],['تطبيق لإدارة وكلاء البرمجة من الجوال: متابعة العمل والموافقة على الخطوات ومراجعة الكود.','An app to manage coding agents from your phone: follow work, approve steps and review code.'],['توسّع شبكة','expands the network'],['للتنسيق بين المساعدين','for coordination between assistants'],['مساعدك يقدر يشتغل مع مساعدي أقرب الناس إليك لتنسيق الخطط، ومنها عبر واتساب.','Your assistant can work with the assistants of people close to you to coordinate plans, including via WhatsApp.'],['للصوت','for voice'],['نماذج تعرّف على الكلام وتوليف صوت في معاينة عامة.','Speech recognition and voice synthesis models in public preview.'],['ذكية','smart'],['مجانية','free'],['خبرًا تقنيًا','tech news items'],['جارٍ تحميل','Loading'],['صفحة','page'],['أو اختر أحد الأقسام التالية','or choose one of the sections below'],['ووكلاء تستضيفهم بنفسك','and self-hosted agents'],['الأذكياء','smart'],[' و',' and '],['جديد','New'],['مميز','Featured'],['الأدوات الجديدة والمميزة','New & Featured Tools'],['قسم الأدوات الذكية','Smart Tools'],['إحصائيات الموقع','Site Statistics'],['من أنا؟','About me'],['من أنا','About me'],['ما هو الذكاء الاصطناعي؟','What is Artificial Intelligence?'],['لحظة دهشة','Moment of Wonder'],['اضغط هنا واكتشف معناه وأنواعه وكيف يتعلم','Tap here to discover what it means, its types and how it learns'],
['نماذج جديدة للبرمجة والعمل المهني بقدرات محسّنة وبنفس أسعار الجيل السابق تقريباً.','New models for coding and professional work with improved capabilities at roughly the same prices as the previous generation.'],
['وصول مبكر لقدرات متقدمة للشركات والجهات البحثية، دون إتاحة عامة للمستخدمين بعد.','Early access to advanced capabilities for companies and research institutions, not yet available to the public.'],
['نموذج جديد لمساعدة متخصصي الأمن على إصلاح أنظمتهم بسرعة أكبر.','A new model to help security specialists fix their systems faster.'],
['وكيل جوجل الجديد داخل تطبيق','Google new agent inside the'],['ينفذ مهام يومية متعددة مثل الحجز والاتصال بموافقة المستخدم','performs multiple daily tasks such as booking and calling with user approval'],
['نموذج جوجل السريع الجديد للمهام الكثيرة والوكلاء، سياق مليون توكن','Google fast new model for many tasks and agents, one-million-token context'],
['أتمتة ووكلاء تستضيفهم بنفسك. أدوات مفتوحة المصدر تعمل محلياً','Self-hosted automation and agents. Open-source tools that run locally'],
['أدوات مفتوحة المصدر تعمل محلياً','Open-source tools that run locally'],['مساعد برمجة مفتوح في الطرفية أو المحرر، تربطه بنموذج محلي أو','Open coding assistant in the terminal or editor, connect it to a local model or'],['تدفع له','you pay for'],['تفريغ صوت محلياً؛','Local audio transcription;'],['واجهة سهلة فوق','an easy interface on top of'],['ترجمة فيديوهاتك بخصوصية.','Translate your videos privately.'],['نماذج صور مفتوحة الأوزان تعمل في','Open-weight image models that run in'],['بلا علامة مائية وبشروط رخصة.','with no watermark, under license terms.'],
['أُطلق','launched'],['ديسمبر','December'],['تطلق','launches'],['تفتح','opens'],['تخفف القيود على نماذج الأمن السيبراني للمدافعين','eases restrictions on cybersecurity models for defenders'],['برنامج','program'],['ونموذج','and model'],['لشركاء مختارين','for selected partners']
];
EN.sort(function(a,b){return b[0].length-a[0].length;});
function trEn(s){var out=s;EN.forEach(function(p){if(out.indexOf(p[0])>-1)out=out.split(p[0]).join(p[1]);});return out;}
var origText=new WeakMap(),origAttr=new WeakMap(),origI18n=new WeakMap();
function lang(){return window.__siteLang||document.documentElement.lang||'ar';}
function captureI18n(){document.querySelectorAll('[data-i18n]').forEach(function(el){if(!origI18n.has(el)&&lang()==='ar')origI18n.set(el,{h:el.innerHTML,p:el.getAttribute('placeholder'),a:el.getAttribute('aria-label'),t:el.getAttribute('title')});});}
function restoreArabic(){
 document.querySelectorAll('[data-i18n]').forEach(function(el){var ar=el.getAttribute('data-ar')||el.getAttribute('data-i18n-ar');var o=origI18n.get(el);if(ar)el.innerHTML=ar;else if(o){el.innerHTML=o.h;if(o.p!=null)el.setAttribute('placeholder',o.p);if(o.a!=null)el.setAttribute('aria-label',o.a);if(o.t!=null)el.setAttribute('title',o.t);}});
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){if(origText.has(n)&&n.nodeValue!==origText.get(n)){n.nodeValue=origText.get(n);return;}var out=n.nodeValue;EN.forEach(function(p){if(p[1].length>3&&out.indexOf(p[1])>-1)out=out.split(p[1]).join(p[0]);});[['Automation & agents','الأتمتة والوكلاء'],['Site Statistics','إحصائيات الموقع'],['Mobile Phones','الهواتف المحمولة'],['Latest Tech News','أحدث أخبار التقنية'],['All News','كل الأخبار'],['Smart Tools','قسم الأدوات الذكية'],['New & Featured Tools','الأدوات الجديدة والمميزة'],['About me','من أنا'],['Stats','إحصائيات']].forEach(function(p){if(out.indexOf(p[0])>-1)out=out.split(p[0]).join(p[1]);});if(out!==n.nodeValue&&n.parentElement&&!n.parentElement.closest('script,style,.lang-switcher'))n.nodeValue=out;});
 document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function(el){var o=origAttr.get(el);if(o)Object.keys(o).forEach(function(k){if(el.getAttribute(k)!==o[k])el.setAttribute(k,o[k]);});});
}
function translateEnglish(){
 if(!document.body)return;
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){var p=n.parentElement;if(!p||p.closest('script,style,.lang-switcher,#dr'))return;if(!/[\u0600-\u06FF]/.test(n.nodeValue))return;var out=trEn(n.nodeValue);if(out!==n.nodeValue){if(!origText.has(n))origText.set(n,n.nodeValue);n.nodeValue=out;}});
 document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function(el){['placeholder','title','aria-label'].forEach(function(k){var v=el.getAttribute(k);if(v&&/[\u0600-\u06FF]/.test(v)){var out=trEn(v);if(out!==v){if(!origAttr.has(el))origAttr.set(el,{});var o=origAttr.get(el);if(!(k in o))o[k]=v;el.setAttribute(k,out);}}});});
}
/* ---------- globe: one, opposite the menu (menu left, globe right) ---------- */
function fixGlobe(){
 var all=[].slice.call(document.querySelectorAll('.lang-switcher'));
 if(!all.length)return;
 var real=document.querySelector('body > .fix10-globe')||all.filter(function(e){return !e.hasAttribute('data-fix10-ph');})[0]||all[0];
 var keptPh=false;
 all.forEach(function(e){if(e===real)return;var prev=e.previousElementSibling;if(!keptPh&&prev&&prev.classList&&prev.classList.contains('theme-pill')){e.setAttribute('data-fix10-ph','1');keptPh=true;}else e.remove();});
 real.removeAttribute('data-fix10-ph');real.classList.add('fix10-globe');
 if(real.parentElement!==document.body)document.body.appendChild(real);
}
/* ---------- meta / canonical follow the router ---------- */
function setMeta(sel,attr,val){var els=document.querySelectorAll(sel);var el=els[0];for(var i=1;i<els.length;i++)els[i].remove();if(!el){el=document.createElement('meta');var m=sel.match(/\[(property|name)="([^"]+)"\]/);if(m)el.setAttribute(m[1],m[2]);document.head.appendChild(el);}if(el.getAttribute(attr)!==val)el.setAttribute(attr,val);}
function fixMeta(){
 var hash=location.hash&&location.hash!=='#/'?location.hash:'';
 var url=location.origin+location.pathname+hash;
 var can=document.querySelectorAll('link[rel="canonical"]');var c=can[0];for(var i=1;i<can.length;i++)can[i].remove();
 if(!c){c=document.createElement('link');c.rel='canonical';document.head.appendChild(c);}
 if(c.getAttribute('href')!==url)c.setAttribute('href',url);
 setMeta('meta[property="og:url"]','content',url);
 setMeta('meta[property="og:title"]','content',document.title);
 setMeta('meta[name="twitter:title"]','content',document.title);
 setMeta('meta[name="twitter:url"]','content',url);
 var d=document.querySelector('meta[name="description"]');
 if(d){setMeta('meta[property="og:description"]','content',d.getAttribute('content')||'');setMeta('meta[name="twitter:description"]','content',d.getAttribute('content')||'');}
 ['twitter:card','twitter:image'].forEach(function(n){var els=document.querySelectorAll('meta[name="'+n+'"]');for(var j=1;j<els.length;j++)els[j].remove();});
}
/* ---------- homepage order ---------- */
var TARGETS=['أحدث أخبار التقنية','Latest Tech News','من أنا','About me','قسم الأدوات الذكية','إحصائيات الموقع','الأدوات الجديدة والمميزة','الهواتف المحمولة','اللابتوبات'];
function findByText(txt,sel){var els=document.querySelectorAll(sel||'h1,h2,h3,a,button');for(var i=0;i<els.length;i++){if((els[i].textContent||'').indexOf(txt)>-1&&!els[i].closest('#dr,footer'))return els[i];}return null;}
function block(el){if(!el)return null;if(el.tagName==='A'||el.tagName==='BUTTON')return el;var s=el.closest('section,article');if(s){var hits=TARGETS.filter(function(t){return s.textContent.indexOf(t)>-1;});if(hits.length<=2)return s;}var n=el;while(n.parentElement&&!/^(MAIN|BODY)$/.test(n.parentElement.tagName)&&n.parentElement.children.length<3)n=n.parentElement;return n;}
function fixOrder(){
 var h=location.hash;if(h&&h!=='#/'&&h!=='#')return;
 var footer=document.querySelector('footer');if(!footer||!footer.parentElement)return;
 var news=block(findByText('أحدث أخبار التقنية','h2')||findByText('Latest Tech News','h2'));
 var laptops=block(document.querySelector('a[href="#/laptops"]')||findByText('اللابتوبات','h3'));
 var tools=block(findByText('قسم الأدوات الذكية','h2')||findByText('Smart Tools','h2'));
 var featured=block(findByText('الأدوات الجديدة والمميزة','h2')||findByText('New & Featured Tools','h2'));
 var stats=block(findByText('إحصائيات الموقع','h2')||findByText('Site Statistics','h2'));
 var about=document.getElementById('home-about-mini')||block(document.querySelector('a[href="#/about"]'));
 var phonesEl=document.querySelector('a[href="#/phones"]');var newsH=findByText('أحدث أخبار التقنية','h2')||findByText('Latest Tech News','h2');if(newsH&&phonesEl&&!document.getElementById('fix10-news')){var featH=findByText('الأدوات الجديدة والمميزة','h2')||findByText('New & Featured Tools','h2');var wrap=document.createElement('div');wrap.id='fix10-news';var node=newsH;while(node&&node!==featH){var nxt=node.nextSibling;wrap.appendChild(node);node=nxt;}phonesEl.parentElement.insertBefore(wrap,phonesEl.nextSibling);news=wrap;}var seq=[news,laptops,tools,featured,stats,about].filter(Boolean);
 if(seq.length<3)return;
 var phones=document.querySelector('a[href="#/phones"]');var cand=[news,phones,tools,featured,stats,laptops].filter(Boolean).map(function(e){return e.parentElement;});var common=null,best=-1;cand.forEach(function(c){if(!c||c===document.body)return;var score=[news,phones,tools,featured,stats,laptops].filter(function(e){return e&&c.contains(e);}).length;if(score>best){best=score;common=c;}});if(!common)return;common.style.display='flex';common.style.flexDirection='column';var items=[[phones,30],[news,40],[laptops,50],[tools,60],[featured,65],[stats,70],[about,90]];var chosen=[];items.forEach(function(it){var el=it[0];if(!el)return;while(el.parentElement&&el.parentElement!==common)el=el.parentElement;if(el.parentElement===common){el.style.order=it[1];chosen.push(el);}});[].slice.call(common.children).forEach(function(ch){if(chosen.indexOf(ch)>-1||ch.style.order)return;if(phones&&(phones.compareDocumentPosition(ch)&Node.DOCUMENT_POSITION_FOLLOWING)&&(!about||(ch.compareDocumentPosition(about)&Node.DOCUMENT_POSITION_FOLLOWING)))ch.style.order=45;});
 
 
}
/* ---------- assistant: reserved, hidden until past hero ---------- */
function fixAssistant(){
 document.querySelectorAll('button').forEach(function(b){var t=(b.getAttribute('aria-label')||'')+' '+(b.textContent||'');if(/مساعد الموقع|Site assistant/.test(t))b.classList.add('fix10-assistant');});
 var hero=document.querySelector('.hero');
 var past=!hero||window.scrollY>(hero.offsetTop+hero.offsetHeight-120);
 document.body.classList.toggle('fix10-past-hero',!!past);
}
var busy=false,timer=null;
function run(){if(busy||!document.body)return;busy=true;try{addCss();captureI18n();fixGlobe();fixOrder();fixAssistant();fixMeta();if(lang()==='en')translateEnglish();else if(lang()==='ar')restoreArabic();}catch(e){}busy=false;}
function schedule(){clearTimeout(timer);timer=setTimeout(run,120);}
window.addEventListener('scroll',function(){fixAssistant();},{passive:true});
window.addEventListener('hashchange',function(){schedule();setTimeout(run,400);});
document.addEventListener('site-lang-change',function(ev){
 var next=(ev.detail&&ev.detail.lang)||lang();
 var y=window.scrollY;
 setTimeout(function(){
  /* rerender current route so every [data-i18n] is rebuilt in the new language */
  try{window.dispatchEvent(new HashChangeEvent('hashchange'));}catch(e){}
  setTimeout(function(){window.scrollTo(0,y);if(next==='ar')restoreArabic();if(next==='en')translateEnglish();run();window.scrollTo(0,y);},350);
 },60);
});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){run();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});});
else{run();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});}
[300,900,2000,4000].forEach(function(ms){setTimeout(run,ms);});
})();
