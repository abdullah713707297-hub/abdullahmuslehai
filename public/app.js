try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){document.documentElement.dataset.theme='dark'}
const app=document.getElementById('app');
let CATS=[],TOOLS=[],cat='all',query='',favOnly=false;
const visitorId=localStorage.getItem('vid')||(()=>{const v='v'+Math.random().toString(36).slice(2);localStorage.setItem('vid',v);return v})();
const favs=new Set((JSON.parse(localStorage.getItem('favs')||'[]')).map(x=>String(x)));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const catName=id=>(CATS.find(c=>c.id===id)||{}).title||id;
async function load(){const r=await fetch('/api/tools');const d=await r.json();CATS=d.categories;TOOLS=d.tools;
 fetch('/api/visit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({visitorId})}).catch(()=>{});
 route();}
function topbar(title){return `<div class="pagehead"><button class="homebtn" onclick="go('#/')" aria-label="الرئيسية">🏠</button><h2>${title}</h2><button class="homebtn" onclick="toggleTheme()" aria-label="الوضع الليلي">🌙</button></div>`}
function toggleTheme(){const h=document.documentElement;const next=h.dataset.theme==='light'?'dark':'light';h.dataset.theme=next;try{localStorage.setItem('theme',next)}catch(e){}document.querySelectorAll('.theme-pill,.homebtn').forEach(b=>{if(b.textContent.includes('🌙')||b.textContent.includes('☀️'))b.textContent=next==='light'?'☀️':'🌙'});}
function go(h){location.hash=h}
function home(){const free=TOOLS.filter(t=>t.hasFree).length;
 app.innerHTML=`<style>.hero{padding-top:52px!important;overflow-x:hidden!important;box-sizing:border-box!important}.hero-top{position:fixed!important;top:0!important;left:0!important;right:0!important;width:100%!important;max-width:none!important;height:52px!important;padding:6px 14px!important;z-index:999!important;background:rgba(7,13,31,.94)!important;backdrop-filter:blur(12px);box-sizing:border-box!important;justify-content:space-between!important}.hero-top img{position:absolute!important;left:50%!important;transform:translateX(-50%);width:38px!important;height:38px!important;box-shadow:0 0 22px rgba(245,181,68,.75)!important}.hero-badge{display:flex!important;width:100%!important;max-width:680px!important;margin:26px auto 0!important;justify-content:center!important;text-align:center!important;white-space:normal!important;box-sizing:border-box!important}.hero h1{line-height:1.18!important;margin:14px 0 0!important}.hero h1>span{display:block!important;color:#fff!important}.hero h1>span.g,.hero h1>span.gold{background:linear-gradient(90deg,#f59e0b,#fde68a,#f5b544)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}.hero-en{margin-top:14px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:12px!important;color:#f5b544!important;white-space:nowrap!important}.hero-en:before,.hero-en:after{content:'';height:2px;flex:1;max-width:90px;background:linear-gradient(90deg,transparent,#f5b544)}.hero-en:after{background:linear-gradient(90deg,#f5b544,transparent)}.hero .admin{display:flex!important;align-items:center!important;justify-content:center!important;gap:10px!important;color:#f5b544!important;white-space:nowrap!important}.hero .admin:before,.hero .admin:after{content:'';height:1px;flex:1;max-width:70px;background:linear-gradient(90deg,transparent,#f5b544)}.hero .admin:after{background:linear-gradient(90deg,#f5b544,transparent)}.hero-chips{display:flex!important;flex-wrap:nowrap!important;gap:8px!important;width:min(680px,100%)!important;margin:16px auto 0!important;box-sizing:border-box!important}.hero-chips button{flex:1 1 0!important;min-width:0!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;padding:9px 6px!important;border-radius:999px!important;border:1px solid rgba(245,181,68,.55)!important;background:rgba(245,181,68,.10)!important;color:#fff!important;font:inherit!important;font-size:clamp(12px,3.4vw,15px)!important;font-weight:800!important;cursor:pointer}.hero .wonder-card{padding-bottom:70px!important;box-sizing:border-box!important}.hero #typeBox{min-height:70px!important}.hero-btn{white-space:nowrap!important;max-width:100%!important;box-sizing:border-box!important;font-size:clamp(15px,4.4vw,20px)!important;overflow:hidden!important;text-overflow:ellipsis!important}@media(max-width:640px){.hero{padding-left:14px!important;padding-right:14px!important}.hero h1{font-size:clamp(42px,13vw,64px)!important}.hero-en{font-size:15px!important;letter-spacing:1px!important}.hero .admin{font-size:15px!important}}</style><header class="hero"><style>.modern-card{border-radius:26px;padding:20px;background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.03));border:1px solid rgba(0,255,200,.35);transition:.25s;text-align:center}.modern-card:hover{border-color:gold;box-shadow:0 0 0 1px rgba(245,197,66,.35),0 14px 35px rgba(0,0,0,.30)}</style>
 <div class="hero-top"><img src="/logo.webp" alt="الذكاء الاصطناعي" onclick="go('#/ai')" style="width:56px;height:56px;border-radius:50%;object-fit:cover;cursor:pointer;border:2px solid gold"><div class="hero-brand"><b>الذكاء الاصطناعي</b><span>تحت إدارة عبدالله مصلح</span></div><button class="theme-pill" onclick="toggleTheme()" aria-label="المظهر الليلي / النهاري" title="المظهر الليلي / النهاري">🌙</button></div>
 <div class="hero-badge">✨ موقعك العربي لعالم التقنية والذكاء الاصطناعي</div>
 <h1><span class="w">الذكاء</span><span class="g">الاصطناعي</span></h1>
 <div class="hero-en" dir="ltr">ARTIFICIAL INTELLIGENCE</div>
 <div class="admin">تحت إدارة عبدالله مصلح</div><button class="box" onclick="go('#/ai')" style="display:block;width:min(92%,560px);margin:16px auto;padding:18px;font-size:22px;font-weight:900;cursor:pointer;border:2px solid gold">🤖 ما هو الذكاء الاصطناعي؟ ✨<div class="muted" style="font-size:15px;font-weight:400">اضغط هنا واكتشف معناه وأنواعه وكيف يتعلم</div></button>
 <div class="hero-chips"><button onclick="go('#/tools')">92 أداة</button><button onclick="go('#/phones')">جوالات ولابتوبات</button><button onclick="go('#/languages')">تعليم من الصفر</button></div><div class="box wonder-card" style="max-width:560px;margin:18px auto;text-align:center"><div>✨ لحظة دهشة</div><div id="typeBox" style="min-height:64px;height:64px;font-size:22px;font-weight:800;line-height:1.8"></div></div>
 <button class="hero-btn goldline" onclick="go('#/programming')">💻 ما هي البرمجة؟ ←</button> <a class="exact-hacker-card" href="#/hacker" aria-label="تعليم الهاكر الأخلاقي" style="order:8;width:100%;box-sizing:border-box;display:flex;align-items:center;gap:14px;margin:0 0 18px;padding:16px 18px;border-radius:20px;border:1px solid rgba(212,175,55,.7);background:linear-gradient(135deg,rgba(212,175,55,.2),rgba(4,18,36,.82) 48%,rgba(0,157,192,.18));box-shadow:0 14px 34px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,233,168,.35);color:#fff;text-decoration:none;text-align:right"><span class="ehc-icon" style="width:52px;height:52px;flex:0 0 52px;display:grid;place-items:center;border-radius:16px;background:linear-gradient(145deg,#ffe9a8,#d4af37);font-size:26px">🛡️</span><span class="ehc-text" style="flex:1;min-width:0;display:flex;flex-direction:column;gap:3px"><strong style="font-size:18px;line-height:1.35;font-weight:900;color:#fff">تعليم الهاكر الأخلاقي</strong><small style="font-size:13px;line-height:1.55;color:#dbeafe">أساسيات الأمن السيبراني والاختراق الأخلاقي خطوة بخطوة</small></span><span class="ehc-arrow" style="width:34px;height:34px;flex:0 0 34px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(212,175,55,.65);color:#ffe9a8;font-size:18px;font-weight:900">←</span></a>
 <div class="hero-cap">اضغط الزر وافتح صفحة تشرح لك البرمجة وأدواتها من الصفر</div>
 <button class="hero-btn teal" onclick="go('#/index')">الدخول إلى الموقع ←</button>
 <div class="hero-cap">اضغط الزر ويفتح لك فهرس أقسام الموقع</div><img src="/hero.webp" alt="الذكاء الاصطناعي" style="width:min(96%,760px);border-radius:28px;border:1px solid rgba(0,255,200,.45);box-shadow:0 24px 60px rgba(0,0,0,.45);margin:14px auto;display:block"><div style="max-width:640px;margin:10px auto"><input placeholder="ابحث في الموقع عن أي شيء..." onkeydown="if(event.key==='Enter'){query=this.value.trim();cat='all';favOnly=false;go('#/tools')}" style="width:100%;padding:16px 20px;border-radius:999px;border:1px solid rgba(0,255,200,.6);background:rgba(0,30,35,.75);color:#eafffb;font:inherit"></div><div class="chips"><button onclick="go('#/tools')">🤖 الأدوات</button><button onclick="go('#/news')">📰 الأخبار</button><button onclick="go('#/english')">🇬🇧 الإنجليزية</button><button onclick="go('#/cyber')">🛡️ الأمن السيبراني</button><button onclick="go('#/languages')">💻 البرمجة</button><button onclick="go('#/it')">🌐 تقنية المعلومات IT</button></div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;max-width:900px;margin:20px auto;position:relative;z-index:2">
<button class="modern-card" onclick="go('#/tools')" style="cursor:pointer;color:inherit;font:inherit">🎬<h3>صناعة المحتوى</h3><p class="muted">صور، فيديو، صوت</p></button>
<button class="modern-card" onclick="go('#/languages')" style="cursor:pointer;color:inherit;font:inherit">&lt;/&gt;<h3>البرمجة والتطوير</h3><p class="muted">أكواد وأدوات المطورين</p></button>
<button class="modern-card" onclick="go('#/it')" style="cursor:pointer;color:inherit;font:inherit">🚀<h3>المشاريع</h3><p class="muted">أفكار ومشاريع مميزة</p></button>
<button class="modern-card" onclick="go('#/index')" style="cursor:pointer;color:inherit;font:inherit">👥<h3>المجتمع الرقمي</h3><p class="muted">شارك وتواصل</p></button>
<button class="modern-card" onclick="go('#/ai')" style="cursor:pointer;color:inherit;font:inherit">🤖<h3>الذكاء الاصطناعي</h3><p class="muted">ChatGPT وGemini وغيرها</p></button>
<button class="modern-card" onclick="go('#/tools')" style="cursor:pointer;color:inherit;font:inherit">🛠️<h3>الأدوات الرقمية</h3><p class="muted">أدوات مفيدة ومتنوعة</p></button>
<button class="modern-card" onclick="go('#/english')" style="cursor:pointer;color:inherit;font:inherit">🎓<h3>التعليم الرقمي</h3><p class="muted">دورات وشروحات احترافية</p></button>
<button class="modern-card" onclick="go('#/news')" style="cursor:pointer;color:inherit;font:inherit">📰<h3>أخبار التقنية</h3><p class="muted">آخر المستجدات والتحديثات</p></button></div>
 <div style="text-align:center;margin:18px 12px"><a href="#/stats" style="display:inline-block;padding:12px 22px;border-radius:999px;border:1px solid rgba(0,255,200,.45);background:rgba(255,255,255,.06);color:inherit;text-decoration:none;font-weight:800">📊 إحصائيات الموقع</a></div><div class="credit">إعداد وإدارة: عبدالله مصلح</div></header>`;window.scrollTo(0,0);startTyping()}
let typeTimer=null;
let typeGen=0;function startTyping(){const el=document.getElementById('typeBox');if(!el)return;el.setAttribute('data-no-translate','');const lang=window.__siteLang||document.documentElement.lang||'ar';const QS={ar:['ما هي البرمجة؟ 💻','كيف نشأت البرمجة؟ ✨','ما هي التقنية؟ 🚀','ما هو المجال الرقمي؟ 🌐','ما هو الذكاء الاصطناعي؟ 🤖'],en:['What is programming? 💻','How did programming begin? ✨','What is technology? 🚀','What is the digital field? 🌐','What is artificial intelligence? 🤖'],fa:['برنامه‌نویسی چیست؟ 💻','فناوری چیست؟ 🚀','هوش مصنوعی چیست؟ 🤖'],ur:['پروگرامنگ کیا ہے؟ 💻','ٹیکنالوجی کیا ہے؟ 🚀','مصنوعی ذہانت کیا ہے؟ 🤖']};const qs=QS[lang]||QS.ar;clearTimeout(typeTimer);const gen=++typeGen;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=qs[0];return;}let qi=0,ci=0,del=false;const tick=()=>{if(gen!==typeGen||!document.body.contains(el))return;const q=qs[qi];ci+=del?-1:1;if(ci<0)ci=0;if(ci>q.length)ci=q.length;el.textContent=q.slice(0,ci)+'▌';let wait=del?40:90;if(!del&&ci>=q.length){del=true;wait=1400;}else if(del&&ci<=0){del=false;qi=(qi+1)%qs.length;wait=350;}typeTimer=setTimeout(tick,wait);};el.textContent='▌';typeTimer=setTimeout(tick,300);}document.addEventListener('site-lang-change',()=>{clearTimeout(typeTimer);typeGen++;const el=document.getElementById('typeBox');if(el){el.textContent='';setTimeout(startTyping,50);}});
const SECTIONS=[['#/stats','📊 إحصائيات الموقع','إحصائيات الموقع للمالك: الزيارات والزوار الفريدون والمشتركون والنقرات والتقييمات والأدوات'],
 ['#/tools','🤖 أدوات الذكاء الاصطناعي','90 أداة مصنفة حسب الاستخدام: اسمها وشركتها ووصفها وسعرها ودعمها للعربية ورابطها الرسمي.'],
 ['#/news','📰 أخبار الذكاء الاصطناعي','آخر أخبار الذكاء الاصطناعي بالعربية: نماذج وأدوات جديدة وإعلانات الشركات، مع رابط المصدر، وتتحدث تلقائياً.'],
 ['#/english','🇬🇧 اللغة الإنجليزية','من الصفر تماماً كطالب أول ابتدائي: الحروف كباراً وصغاراً والأصوات والمفردات والألعاب، كل قسم في صفحته، ومسار سنة كاملة إلى B2.'],
 ['#/dictionary','📖 قاموس المصطلحات التقنية','مصطلحات عربي إنجليزي مع النطق والشرح والبحث'],
 ['#/languages','💻 تعلّم البرمجة','18 لغة: شرح كل لغة وعملها ومؤسسها وسنة ظهورها ومثال كود'],
 ['#/it','💻 تقنية المعلومات IT','تخصص تقنية المعلومات من الألف إلى الياء: فروعه ومهاراته ووظائفه وخارطة تعلمه.'],
 ['#/ai','🧠 تعلّم الذكاء الاصطناعي','ما هو الذكاء الاصطناعي وكيف يتعلم، وفروعه، وخارطة طريق عملية تبدأ بها من الصفر.'],
 ['#/cs','🖥️ علوم الحاسوب','العلم الذي يقف خلف كل برنامج: الخوارزميات وهياكل البيانات والأمن وغيرها.'],
 ['#/programming','❓ ما هي البرمجة؟','ما هي البرمجة وكيف نشأت وما هي أدواتها'],
 ['#/about-programming','🌱 تعرّف عن البرمجة','تاريخها وأنواعها ومهنها وكيف تبدأ'],
 ['#/digital','🌐 المجال الرقمي كاملاً','كل التقنية في مكان واحد: أمن سيبراني، تطوير ويب وتطبيقات، بيانات وسحابة، شبكات، تصميم، تسويق، عمل حر، أجهزة، ألعاب، بلوكتشين، روبوتات وواقع افتراضي.'],
 ['#/cyber','🛡️ الأمن السيبراني','ما هو الأمن السيبراني وكيف تدرسه ولغاته وأدواته ومختبراته وشهاداته، كاملاً من الصفر من الألف إلى الياء.'],
 ['#/modern','🛠️ الأدوات الحديثة للمبرمج','18 أداة: شرحها ومؤسسها وطريقة العمل بها وفائدتها'],['#/github','🐙 GitHub كاملاً','ما هو GitHub وكيف يعمل وأقسامه وكيف تستخدمه من الصفر: المستودعات والفروع وطلبات الدمج وكل شيء.']];
const SEC_COLORS=['linear-gradient(135deg,#0f766e,#2dd4bf)','linear-gradient(135deg,#c2410c,#f59e0b)','linear-gradient(135deg,#1e3a8a,#4f46e5)','linear-gradient(135deg,#0e7490,#22d3ee)','linear-gradient(135deg,#1d4ed8,#38bdf8)','linear-gradient(135deg,#86198f,#d946ef)','linear-gradient(135deg,#581c87,#9333ea)','linear-gradient(135deg,#4d7c0f,#eab308)','linear-gradient(135deg,#166534,#22c55e)','linear-gradient(135deg,#0f766e,#14b8a6)','linear-gradient(135deg,#991b1b,#ea580c)','linear-gradient(135deg,#334155,#0ea5e9)'];
const SEC_LINK=['#0d9488','#c2410c','#3730a3','#0e7490','#1d4ed8','#a21caf','#7e22ce','#65a30d','#16a34a','#0d9488','#b91c1c','#0369a1'];
function indexCards(){return `<div class="grid">${SECTIONS.map((s,i)=>{const sp=s[1].indexOf(' ');const icon=s[1].slice(0,sp),title=s[1].slice(sp+1);return `<div class="card" onclick="go('${s[0]}')"><div class="sec-icon" style="background:${SEC_COLORS[i%12]}">${icon}</div><h3>${title}</h3><p class="muted">${s[2]}</p><span class="open-link" style="color:${SEC_LINK[i%12]}">افتح القسم ←</span></div>`}).join('')}</div>`}
function exploreCard(){return `<div class="explore"><h3>🚀 أكمل الاستكشاف</h3><p>أقسام أخرى في الموقع تكمل ما قرأته هنا:</p><button class="btn" onclick="go('#/tools')">🤖 جرّب أدوات الذكاء الاصطناعي ←</button><button class="btn" onclick="go('#/languages')">💻 تعلّم البرمجة وبايثون ←</button><button class="btn ghost" onclick="go('#/index')">📋 فهرس الموقع</button></div>`}
function indexCompact(){window.idxFilter=function(){var q=document.getElementById('idxSearch').value.trim();var any=false;document.querySelectorAll('.idx-card').forEach(function(c){var s=!q||c.getAttribute('data-search').indexOf(q)>-1;c.style.display=s?'flex':'none';if(s)any=true});document.getElementById('idxNone').style.display=any?'none':'block'};window.idxOpen=function(){var f=[].slice.call(document.querySelectorAll('.idx-card')).find(function(c){return c.style.display!=='none'});if(f)location.hash=f.getAttribute('data-href')};setTimeout(function(){fetch('/api/news').then(function(r){return r.json()}).then(function(d){var el=document.getElementById('idxNews');if(!el)return;var items=(d.news||d.items||[]).slice(0,3);el.innerHTML=items.length?items.map(function(n){return '<a class="idx-news" href="'+esc(n.url)+'" target="_blank" rel="noopener"><b>'+esc(n.title)+'</b><span>'+esc(n.source||'')+(n.publishedAt?' · '+new Date(n.publishedAt).toLocaleDateString('ar-SA'):'')+'</span></a>'}).join(''):'<p class="idx-sub">لا توجد أخبار متاحة الآن</p>'}).catch(function(){var el=document.getElementById('idxNews');if(el)el.innerHTML='<p class="idx-sub">تعذر تحميل الأخبار الآن</p>'})},0);return `<style>.pagehead{padding:7px 12px!important;min-height:0!important}.pagehead h2{font-size:17px!important;margin:0!important}.pagehead .homebtn{width:34px!important;height:34px!important}#phonesHome,#laptopsHome{display:none!important}.idx{max-width:760px;margin:0 auto;padding:8px 4px 10px}.idx-title{text-align:center;font-size:21px;line-height:1.35;margin:4px 0 2px}.idx-sub{text-align:center;font-size:12.5px;line-height:1.6;opacity:.82;margin:0}.idx-line{height:3px;width:110px;margin:7px auto 9px;border-radius:99px;background:linear-gradient(90deg,#2dd4bf,#f5b544)}.idx-search{display:flex;gap:7px;align-items:center;padding:9px;border:1px solid var(--line,#334155);border-radius:15px;background:var(--surface,rgba(255,255,255,.05));margin-bottom:9px}.idx-search input{flex:1;min-width:0;margin:0;padding:8px 11px;border-radius:11px;font-size:13.5px}.idx-search button{margin:0;padding:8px 14px;border-radius:11px;font-size:13.5px;white-space:nowrap;width:auto!important;max-width:none!important;flex:0 0 auto}.idx-topchips{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:0 0 10px}.idx-topchips button{padding:6px 12px;border-radius:999px;border:1px solid rgba(0,255,200,.45);background:rgba(0,30,35,.55);color:#eafffb;font:inherit;font-size:13px;font-weight:800;cursor:pointer}.idx-intro{margin:0 0 10px;padding:12px 14px;border-radius:18px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);font-size:13.5px;line-height:1.9}.idx-field{padding:12px}.idx-field .idx-body h3{font-size:15px}.idx-cats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:0 0 14px}.idx-cat{padding:11px 8px;border-radius:18px;border:1px solid rgba(255,255,255,.14);background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));color:inherit;font:inherit;cursor:pointer;text-align:center;min-height:0}.idx-cat .ic{display:block;font-size:24px;line-height:1.2}.idx-cat h3{margin:3px 0 2px;font-size:14px;line-height:1.35}.idx-cat p{margin:0;font-size:11.5px;line-height:1.45;opacity:.75}@media(min-width:640px){.idx-cats{grid-template-columns:repeat(4,1fr)}}.idx-grid{display:grid;grid-template-columns:1fr;gap:8px}@media(min-width:640px){.idx-grid{grid-template-columns:1fr 1fr}.idx-wide{grid-column:1/-1}}.idx-card{position:relative;display:flex;gap:9px;align-items:flex-start;padding:10px 11px;border:1px solid var(--line,#334155);border-radius:15px;background:var(--surface,rgba(255,255,255,.05));text-decoration:none;color:inherit;min-width:0}.idx-num{flex:0 0 auto;width:21px;height:21px;border-radius:50%;background:#0f766e;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-top:1px}.idx-ic{flex:0 0 auto;font-size:22px;line-height:1.15}.idx-body{flex:1;min-width:0}.idx-card h3{font-size:15.5px;line-height:1.4;margin:0 0 1px}.idx-card p{font-size:12px;line-height:1.55;margin:0;opacity:.85}.idx-open{display:inline-block;margin-top:5px;font-size:12px;font-weight:800;color:#2dd4bf;text-decoration:none}.idx-chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}.idx-chips a{font-size:11.5px;line-height:1.4;padding:2px 9px;border-radius:99px;border:1px solid var(--line,#334155);color:inherit;text-decoration:none}.idx-h{font-size:16.5px;margin:15px 0 7px}.idx-news{display:block;padding:9px 11px;margin-bottom:7px;border:1px solid var(--line,#334155);border-radius:13px;background:var(--surface,rgba(255,255,255,.05));color:inherit;text-decoration:none}.idx-news b{display:block;font-size:13.5px;line-height:1.55}.idx-news span{display:block;font-size:11.5px;opacity:.75;margin-top:2px}.idx-about{display:flex;gap:10px;align-items:center;padding:11px;border:1px solid var(--line,#334155);border-radius:15px;background:var(--surface,rgba(255,255,255,.05))}.idx-about img{width:46px;height:46px;border-radius:50%;object-fit:cover;flex:0 0 auto}.idx-about h3{font-size:15.5px;margin:0 0 2px}.idx-about p{font-size:12px;line-height:1.6;margin:0;opacity:.85}.idx-foot{text-align:center;padding:14px 0 4px}.idx-social{display:flex;justify-content:center;gap:8px;margin-bottom:7px}.idx-social a{font-size:12.5px;font-weight:700;padding:6px 13px;border-radius:99px;border:1px solid var(--line,#334155);color:inherit;text-decoration:none}.idx-space{height:72px}</style><div class="idx"><h2 class="idx-title">كل الأقسام في مكان واحد</h2><p class="idx-sub">أقسام الموقع مرتبة في صفحة واحدة خفيفة، اختر قسمك وابدأ مباشرة</p><div class="idx-line"></div><div class="idx-search"><input id="idxSearch" placeholder="ابحث في الأقسام… مثال: جوالات" oninput="idxFilter()" onkeydown="if(event.key==='Enter')idxOpen()"><button class="btn" onclick="idxOpen()">بحث</button></div><nav class="idx-topchips" aria-label="أقسام الموقع"><button onclick="go('#/tools')">🛠️ الأدوات</button><button onclick="go('#/news')">📰 الأخبار</button><button onclick="go('#/english')">🇬🇧 الإنجليزية</button><button onclick="go('#/cyber')">🛡️ الأمن السيبراني</button><button onclick="go('#/languages')">💻 البرمجة</button><button onclick="go('#/it')">🌐 تقنية المعلومات IT</button></nav><div class="idx-cats"><button class="idx-cat" onclick="go('#/tools')"><span class="ic">🎬</span><h3>صناعة المحتوى</h3><p>فيديو، صوت، صور</p></button><button class="idx-cat" onclick="go('#/languages')"><span class="ic">💻</span><h3>البرمجة والتطوير</h3><p>أكواد وأدوات المطورين</p></button><button class="idx-cat" onclick="go('#/it')"><span class="ic">🌐</span><h3>تقنية المعلومات</h3><p>شبكات وأنظمة</p></button><button class="idx-cat" onclick="go('#/index')"><span class="ic">👥</span><h3>المجتمع الرقمي</h3><p>شارك وتواصل</p></button><button class="idx-cat" onclick="go('#/ai')"><span class="ic">🤖</span><h3>الذكاء الاصطناعي</h3><p>ChatGPT وGemini</p></button><button class="idx-cat" onclick="go('#/tools')"><span class="ic">🛠️</span><h3>الأدوات الرقمية</h3><p>أدوات مفيدة ومتنوعة</p></button><button class="idx-cat" onclick="go('#/english')"><span class="ic">🎓</span><h3>التعليم واللغة</h3><p>دورات وشروحات احترافية</p></button><button class="idx-cat" onclick="go('#/news')"><span class="ic">📰</span><h3>الأخبار التقنية</h3><p>آخر المستجدات والتحديثات</p></button></div><div class="idx-grid"><a class="idx-card" data-href="#/tools" data-search="دليل الأدوات أدوات الذكاء الاصطناعي 92" href="#/tools"><span class="idx-num">1</span><span class="idx-ic">🤖</span><span class="idx-body"><h3>دليل الأدوات (${TOOLS.length||92})</h3><p>${TOOLS.length||92} أداة ذكاء اصطناعي مصنفة حسب الاستخدام مع وصفها وسعرها ورابطها الرسمي</p><span class="idx-open">افتح القسم ←</span></span></a><div class="idx-card" data-href="#/phones" data-search="الجوالات واللابتوبات هواتف لابتوبات أجهزة"><span class="idx-num">2</span><span class="idx-ic">📱</span><span class="idx-body"><h3>الجوالات واللابتوبات</h3><p>دليل الشركات وأحدث الطرازات ومواصفاتها وفيديوهاتها الرسمية ودليل الشراء</p><span class="idx-chips"><a href="#/phones">📱 افتح قسم الجوالات</a><a href="#/laptops">💻 افتح قسم اللابتوبات</a></span></span></div><div class="idx-card idx-wide" data-href="#/languages" data-search="التعليم من الصفر تعلم إنجليزية برمجة ذكاء اصطناعي أمن سيبراني تقنية معلومات"><span class="idx-num">3</span><span class="idx-ic">🎓</span><span class="idx-body"><h3>التعليم من الصفر</h3><p>مسارات تعليمية مبسطة من البداية، اختر المجال الذي تريد تعلمه</p><span class="idx-chips"><a href="#/english">🇬🇧 الإنجليزية</a><a href="#/languages">💻 البرمجة</a><a href="#/ai">🧠 الذكاء الاصطناعي</a><a href="#/cyber">🛡️ الأمن السيبراني</a><a href="#/it">🚀 تقنية المعلومات</a><a href="#/dictionary">📖 القاموس</a></span><a class="idx-open" href="#/languages">افتح القسم ←</a></span></div><a class="idx-card" data-href="#/news" data-search="الأخبار أخبار التقنية الذكاء الاصطناعي" href="#/news"><span class="idx-num">4</span><span class="idx-ic">📰</span><span class="idx-body"><h3>الأخبار</h3><p>آخر أخبار الذكاء الاصطناعي والتقنية بالعربية مع رابط المصدر</p><span class="idx-open">افتح القسم ←</span></span></a><a class="idx-card" data-href="#/stats" data-search="الإحصائيات إحصائيات الموقع زيارات" href="#/stats"><span class="idx-num">5</span><span class="idx-ic">📊</span><span class="idx-body"><h3>الإحصائيات</h3><p>إحصائيات الموقع: الزيارات والزوار والمشتركون والنقرات والتقييمات</p><span class="idx-open">افتح القسم ←</span></span></a></div><p id="idxNone" class="idx-sub" style="display:none;padding:12px">لا توجد أقسام مطابقة لبحثك</p><h3 class="idx-h">🌐 الدخول إلى العالم الرقمي — المجال الرقمي كاملاً</h3><div class="idx-intro">المجال الرقمي عالم واسع من ${TECH_DIGITAL.length} مجالاً مترابطاً. لا تحتاج إتقانها كلها؛ افهم خريطتها، اختر مجالاً يناسب ميولك، وتعمّق فيه، وستجد أن بقية المجالات تتقاطع معك كلما تقدمت. اضغط أي بطاقة لفتح صفحتها الكاملة: الشرح والفروع وخارطة الطريق والوظائف والنصائح.</div><div class="idx-grid">${TECH_DIGITAL.map(function(f,i){return '<a class="idx-card idx-field" href="#/digital/'+i+'" data-href="#/digital/'+i+'" data-search="'+esc(f.t+' '+f.d)+'" onclick="return idxGo(this)"><span class="idx-num">'+(i+1)+'</span><span class="idx-body"><h3>'+esc(f.t)+'</h3><p>'+esc(f.d)+'</p><span class="idx-open">فتح المجال ←</span></span></a>'}).join('')}</div><h3 class="idx-h">أحدث أخبار التقنية</h3><div id="idxNews" style="min-height:120px"><p class="idx-sub">جارٍ تحميل أحدث الأخبار…</p></div><a class="idx-open" href="#/news">كل الأخبار ←</a><h3 class="idx-h">من أنا</h3><div class="idx-about"><img src="/logo.webp" alt="عبدالله مصلح"><div><h3>عبدالله مصلح</h3><p>صاحب الموقع ومشرفه، أجمع لك أدوات الذكاء الاصطناعي وأدلة الأجهزة ومسارات التعليم من الصفر في مكان واحد بالعربية.</p></div></div><footer class="idx-foot"><div class="idx-social"><a href="https://www.youtube.com/@MathaLawB" target="_blank" rel="noopener">▶ يوتيوب</a><a href="https://www.facebook.com/abdullahmusloh" target="_blank" rel="noopener">f فيسبوك</a><a href="https://wa.me/966535264774" target="_blank" rel="noopener">✆ واتساب</a></div><p class="idx-sub">أدوات الذكاء الاصطناعي — تحت إدارة عبدالله مصلح</p></footer><div class="idx-space"></div></div>`}function indexPage(){app.innerHTML=topbar('فهرس الموقع')+`<div class="wrap">${indexCompact()}
 <h3>اشترك بتنبيه الأدوات الجديدة</h3><input id="subEmail" placeholder="بريدك الإلكتروني"><button class="btn" onclick="subscribe()">اشترك</button><p id="subMsg"></p></div>`}
async function subscribe(){const email=document.getElementById('subEmail').value;const r=await fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})});const d=await r.json();document.getElementById('subMsg').textContent=r.ok?'تم الاشتراك ✅':(d.error||'حدث خطأ')}
function toolsPage(){app.innerHTML=topbar('أدوات الذكاء الاصطناعي')+`<div class="wrap">
 <h3>ابحث عن أداة</h3><input placeholder="ابحث باسم الأداة أو الشركة..." value="${esc(query)}" oninput="query=this.value;renderTools()">
 <details class="card" style="margin:10px auto;max-width:980px;padding:12px 16px"><summary style="cursor:pointer;font-weight:900;text-align:center">وصف مختصر للأدوات</summary><div class="boxes" style="margin-top:12px"><button class="box ${cat==='all'?'on':''}" onclick="cat='all';toolsPage()">كل الأدوات (${TOOLS.length})</button>
 ${CATS.map(c=>`<button class="box ${cat===c.id?'on':''}" onclick="cat='${c.id}';toolsPage()">${esc(c.title)} (${TOOLS.filter(t=>t.category===c.id).length})</button>`).join('')}
 </div></details><div class="boxes"><button class="box ${favOnly?'on':''}" onclick="favOnly=!favOnly;toolsPage()">⭐ مفضلتي (${favs.size})</button></div>
 <div id="toolGrid"></div>
 <div id="ownerAdd" style="display:none"><h3>أضف أداة جديدة (لصاحب الموقع فقط)</h3>
 <input id="ntName" placeholder="اسم الأداة"><input id="ntCompany" placeholder="الشركة">
 <select id="ntCat">${CATS.map(c=>`<option value="${c.id}">${esc(c.title)}</option>`).join('')}</select>
 <textarea id="ntDesc" placeholder="وصف الأداة"></textarea><input id="ntPrice" placeholder="السعر / المجاني">
 <input id="ntArabic" placeholder="دعم العربية"><input id="ntUrl" placeholder="رابط الموقع الرسمي">
 <input id="ntPass" type="password" placeholder="كلمة مرور صاحب الموقع">
 <button class="btn" onclick="addTool()">أضف أداة</button><p id="addMsg"></p></div></div>`;renderTools();if(location.search.includes("owner=1"))document.getElementById("ownerAdd").style.display="block"}
function visibleTools(){return TOOLS.filter(t=>(cat==='all'||t.category===cat)&&(!favOnly||favs.has(String(t.id)))&&(!query||(t.name+' '+t.company+' '+t.description).toLowerCase().includes(query.toLowerCase())))}
function renderTools(){const list=visibleTools();const g=document.getElementById('toolGrid');if(!g)return;
 g.innerHTML=`<p class="muted">يظهر الآن ${list.length} من ${TOOLS.length} أداة</p><div class="grid">${list.map(t=>`
 <div class="card tool" role="button" tabindex="0" style="cursor:pointer" onclick="go('#/tool/${t.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();go('#/tool/${t.id}')} "><div style="height:110px;border-radius:16px;margin-bottom:12px;background:linear-gradient(135deg,#06303d,#0a5a4d);display:flex;align-items:center;justify-content:center"><img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(t.url).hostname)}&sz=128" alt="${esc(t.name)}" style="width:72px;height:72px;border-radius:18px;background:#fff;padding:8px;object-fit:contain" onerror="this.style.display='none'"></div><h3 onclick="go('#/tool/${t.id}')">${esc(t.name)}</h3>
 <span class="badge">${esc(catName(t.category))}</span>${t.hasFree?'<span class="badge">فيه مجاني</span>':''}${t.strongArabic?'<span class="badge">عربية قوية</span>':''}</div>`).join('')}</div>`;
 }
function toggleFav(id){id=String(id);favs.has(id)?favs.delete(id):favs.add(id);localStorage.setItem('favs',JSON.stringify([...favs]));if(location.hash.startsWith('#/tool/'))toolPage(id);else toolsPage()}
function clickTool(id){fetch('/api/click',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({toolId:id})}).catch(()=>{})}
async function addTool(){const body={name:ntName.value,company:ntCompany.value,category:ntCat.value,description:ntDesc.value,pricing:ntPrice.value,arabic:ntArabic.value,url:ntUrl.value,hasFree:/مجاني/.test(ntPrice.value)};
 const r=await fetch('/api/tools',{method:'POST',headers:{'Content-Type':'application/json','x-admin-password':ntPass.value},body:JSON.stringify(body)});
 const d=await r.json();addMsg.textContent=r.ok?'أُضيفت الأداة ✅ حدّث الصفحة':(d.error||'حدث خطأ')}
let myRating=0;
async function shareTool(id){const url=location.origin+location.pathname+'#/tool/'+encodeURIComponent(id);let ok=false;try{await navigator.clipboard.writeText(url);ok=true}catch(e){try{const ta=document.createElement('textarea');ta.value=url;document.body.appendChild(ta);ta.select();ok=document.execCommand('copy');ta.remove()}catch(_){}}const m=document.getElementById('shareMsg');if(m)m.textContent=ok?'تم نسخ الرابط ✓':url;} function toolDetailHTML(t){const fav=favs.has(String(t.id));const letter=(String(t.name||'?').trim()[0]||'?').toUpperCase();return `<div class="wrap" style="max-width:900px;padding-bottom:10px"><button class="btn ghost" onclick="go('#/tools')">↩️ رجوع إلى كل الأدوات</button><div class="card" style="margin-top:14px;text-align:center"><div style="width:96px;height:96px;margin:6px auto 12px;border-radius:24px;display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:900;background:linear-gradient(135deg,#06303d,#0a5a4d);border:2px solid gold;overflow:hidden"><img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(t.url).hostname)}&sz=128" alt="${esc(t.name)}" style="width:80px;height:80px;border-radius:18px;background:#fff;padding:8px;object-fit:contain" onerror="this.outerHTML='<span>${esc(letter)}</span>'"></div><h1 style="margin:6px 0">${esc(t.name)}</h1><p class="muted">${esc(t.company)} • ${esc(catName(t.category))}</p><p><span class="badge">${t.hasFree?'مجاني':'مدفوع'}</span> <span class="badge">${esc(catName(t.category))}</span> <span class="badge">${esc(t.arabic)}</span></p><button type="button" class="box" aria-pressed="${fav}" style="min-width:190px;${fav?'background:#f5c542;color:#111;border-color:#f5c542;font-weight:800':''}" onclick="toggleFav('${t.id}')">${fav?'⭐ في المفضلة ✓':'☆ مفضلة'}</button></div><section class="card" style="margin-top:14px"><h2>📖 وصف كامل</h2><p style="line-height:1.9">${esc(t.description)}</p><p style="line-height:1.9">${esc(t.name)} من ${esc(t.company)}، وهي ضمن قسم ${esc(catName(t.category))}. تساعدك على إنجاز مهامك في هذا المجال بسرعة أكبر، ويمكنك تجربتها مباشرة من موقعها الرسمي ثم حفظها في مفضلتك للرجوع إليها لاحقًا.</p></section><section class="card" style="margin-top:14px"><h2>✨ المميزات</h2><ul style="line-height:2"><li>${t.hasFree?'تتوفر خطة مجانية للبدء والتجربة':'خطة مدفوعة بمزايا متقدمة'}</li><li>دعم اللغة العربية: ${esc(t.arabic)}</li><li>مناسبة لأعمال ${esc(catName(t.category))}</li><li>مطوّرة من ${esc(t.company)} ومتاحة عبر الموقع الرسمي</li></ul></section><section class="card" style="margin-top:14px"><h2>🆓 الخطة المجانية والسعر</h2><p>${t.hasFree?'نعم، تتوفر خطة مجانية يمكنك البدء بها دون دفع.':'لا تتوفر خطة مجانية مؤكدة لهذه الأداة حاليًا.'}</p><p class="muted">${esc(t.pricing)}</p></section><section class="card" style="margin-top:14px"><h2>🚀 طريقة البدء</h2><ol style="line-height:2"><li>افتح الموقع الرسمي من الزر بالأسفل.</li><li>أنشئ حسابًا جديدًا أو سجّل دخولك إن كان لديك حساب.</li><li>اختر الخطة المناسبة وابدأ باستخدام ${esc(t.name)} في مهمتك الأولى.</li></ol></section><section class="card" style="margin-top:14px"><h2>💡 مثال استخدام</h2><p style="line-height:1.9">جرّب استخدام ${esc(t.name)} في مهمة صغيرة من مهام ${esc(catName(t.category))} أولًا، ولاحظ النتيجة مقارنة بطريقتك الحالية من حيث الوقت والجودة، ثم وسّع الاستخدام تدريجيًا في أعمالك اليومية.</p></section><a class="btn" style="display:block;text-align:center;margin-top:16px;padding:16px;font-size:19px" href="${esc(t.url)}" target="_blank" rel="noopener" onclick="clickTool('${t.id}')">🌐 الموقع الرسمي</a>${(t.extraLinks||[]).map(l=>`<a class="btn ghost" style="display:block;text-align:center;margin-top:10px" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}<button type="button" class="btn ghost" style="display:block;width:100%;margin-top:12px;padding:15px;font-size:17px" onclick="shareTool('${t.id}')">🔗 مشاركة الأداة</button><p id="shareMsg" class="muted" style="text-align:center;word-break:break-all"></p></div>`;} async function toolPage(id){id=String(id);const t=TOOLS.find(x=>String(x.id)===id);if(!t){app.innerHTML=topbar('وصف الأداة')+'<div class="wrap"><p>لم يتم العثور على الأداة.</p><button class="btn" onclick="go(\'#/tools\')">رجوع إلى كل الأدوات</button></div>';return}clickTool(id);
 const rel=TOOLS.filter(x=>x.category===t.category&&String(x.id)!==id).slice(0,4);
 app.innerHTML=topbar('وصف الأداة')+toolDetailHTML(t)+`<div class="wrap" style="max-width:900px"><h3>قيّم الأداة</h3><div class="stars">${[1,2,3,4,5].map(n=>`<button onclick="myRating=${n};toolPage(${id})" class="${n<=myRating?'on':''}">★</button>`).join('')}</div>
 <textarea id="comment" placeholder="تعليقك (اختياري)"></textarea><button class="btn" onclick="rate(${id})">انشر التقييم</button><p id="rateMsg"></p>
 <h3>التعليقات</h3><div id="comments">جارٍ التحميل...</div>
 <h3>أدوات من نفس الفئة</h3><div class="grid">${rel.map(x=>`<div class="card tool"><h3 onclick="go('#/tool/${x.id}')">${esc(x.name)}</h3><p><span class="badge">${esc(catName(x.category))}</span>${x.hasFree?' <span class="badge">مجاني</span>':''}</p></div>`).join('')}</div></div>`;
 const r=await fetch('/api/comments?toolId='+id);const d=await r.json();
 document.getElementById('comments').innerHTML=d.comments.length?d.comments.map(c=>`<div class="msg">${'★'.repeat(c.rating)} ${esc(c.comment)}</div>`).join(''):'<p class="muted">لا تعليقات بعد</p>'}
async function rate(id){if(!myRating){rateMsg.textContent='اختر عدد النجوم أولاً';return}
 const r=await fetch('/api/rate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({toolId:id,visitorId,rating:myRating,comment:document.getElementById('comment').value})});
 const d=await r.json();rateMsg.textContent=r.ok?'شكراً، نُشر تقييمك ✅':(d.error||'حدث خطأ');if(r.ok)toolPage(id)}
function page(title,html){app.innerHTML=topbar(title)+`<div class="wrap">${html}</div>`;window.scrollTo(0,0)}
const LANGS=[['HTML','هيكل صفحات الويب','تيم بيرنرز لي',1993,'سهلة'],['CSS','تنسيق وألوان الصفحات','هاكون فيوم لي',1996,'سهلة'],['JavaScript','تفاعل المواقع والتطبيقات','بريندان آيك',1995,'متوسطة'],['TypeScript','JavaScript بأنواع آمنة','أندرس هيلسبرغ / Microsoft',2012,'متوسطة'],['Python','ذكاء اصطناعي وبيانات وأتمتة ومواقع','غيدو فان روسوم',1991,'سهلة'],['Java','تطبيقات كبيرة وأندرويد','جيمس غوسلينغ',1995,'متوسطة'],['C','أنظمة تشغيل وأجهزة','دينيس ريتشي',1972,'صعبة'],['C++','ألعاب وبرامج سريعة','بيارن ستروستروب',1985,'صعبة'],['C#','تطبيقات ويندوز وألعاب Unity','أندرس هيلسبرغ / Microsoft',2000,'متوسطة'],['SQL','قواعد البيانات','دونالد تشامبرلين وريموند بويس',1974,'سهلة'],['PHP','مواقع ووردبريس','راسموس ليردورف',1995,'سهلة'],['Go','خوادم سريعة','روبرت غريسيمر وفريق Google',2009,'متوسطة'],['Rust','أنظمة آمنة وسريعة','غرايدون هور / Mozilla',2010,'صعبة'],['Kotlin','تطبيقات أندرويد','JetBrains',2011,'متوسطة'],['Swift','تطبيقات آيفون','كريس لاتنر / Apple',2014,'متوسطة'],['Dart','تطبيقات Flutter','لارس باك / Google',2011,'سهلة'],['Ruby','مواقع سريعة البناء','يوكيهيرو ماتسوموتو',1995,'سهلة'],['R','إحصاء وتحليل بيانات','روس إيهاكا وروبرت جنتلمان',1993,'متوسطة']];
function languagesPage(){page('تعلّم البرمجة',`<p>18 لغة مشهورة، كل لغة مع عملها ومؤسسها وسنة ظهورها. ابدأ بـ HTML ثم CSS ثم JavaScript إن كان هدفك المواقع.</p>
 <div class="grid">${LANGS.map(l=>`<div class="card"><h3>${l[0]}</h3><p>${l[1]}</p><p class="muted">المؤسس: ${l[2]} · ${l[3]} · الصعوبة: ${l[4]}</p></div>`).join('')}</div>`)}
function programmingPage(){page('ما هي البرمجة؟',`<p>البرمجة هي كتابة تعليمات واضحة يفهمها الحاسوب وينفّذها خطوة خطوة، مثل وصفة طبخ دقيقة: مدخلات، خطوات، ونتيجة.</p>
 <h3>كيف يفهم الحاسوب كلامك؟</h3><p>تكتب بلغة برمجة قريبة من الإنجليزية، فيترجمها المترجم أو المفسّر إلى لغة الآلة (أصفار وواحدات) التي ينفّذها المعالج.</p>
 <h3>المفاهيم الأساسية</h3><p>المتغيرات لحفظ البيانات، الشروط لاتخاذ القرار، الحلقات للتكرار، والدوال لإعادة استخدام الخطوات.</p>
 <h3>ما هي أدوات البرمجة؟</h3><div class="grid">${['محرر الكود VS Code','لغة البرمجة','المترجم والمفسّر','المتصفح','الطرفية Terminal','Git وGitHub','المكتبات والأطر','قواعد البيانات','مساعدات الذكاء الاصطناعي'].map(x=>`<div class="card"><h3>${x}</h3></div>`).join('')}</div>
 <button class="btn" onclick="go('#/modern')">الأدوات الحديثة للمبرمج بالتفصيل</button>`)}
const FIELDS=[['الأمن السيبراني','حماية الأجهزة والحسابات والبيانات من الاختراق'],['تطوير الويب والتطبيقات','بناء المواقع وتطبيقات الجوال'],['البيانات والحوسبة السحابية','تخزين البيانات وتحليلها وتشغيل الخدمات'],['الشبكات','ربط الأجهزة ونقل البيانات'],['التصميم الرقمي','واجهات وهوية بصرية ومحتوى'],['التسويق الرقمي','الوصول للجمهور عبر الإنترنت'],['العمل الحر','تقديم خدمات تقنية للعملاء'],['الهواتف والأجهزة','العتاد وأنظمة التشغيل'],['الألعاب','تطوير الألعاب ومحركاتها'],['البلوكتشين','سجلات موزعة وعملات رقمية'],['الروبوتات وإنترنت الأشياء','أجهزة ذكية متصلة'],['الواقع الافتراضي والمعزز','عوالم رقمية غامرة'],['الذكاء الاصطناعي','نماذج تتعلم من البيانات']];
function digitalPage(){return page("العالم الرقمي",'<p><a class="btn" href="#/home">← عودة</a></p>');/* content moved to #/index; empty for later additions */page('المجال الرقمي كاملاً',`<div class="grid">${FIELDS.map(f=>`<div class="card"><h3>${f[0]}</h3><p>${f[1]}</p><p class="muted">خارطة التعلم: الأساسيات، ثم التطبيق بمشروع صغير، ثم التخصص وبناء معرض أعمال.</p></div>`).join('')}</div>`)}
function aiPage(){page('تعلّم الذكاء الاصطناعي',`<p>الذكاء الاصطناعي برامج تتعلم من البيانات لتتنبأ أو تولّد نصاً وصوراً وصوتاً.</p><h3>خارطة الطريق</h3><ol><li>Python وأساسيات البرمجة</li><li>الرياضيات: جبر خطي واحتمالات</li><li>تعلم الآلة: تصنيف وتنبؤ</li><li>التعلم العميق والشبكات العصبية</li><li>النماذج اللغوية وبناء تطبيقات بها</li><li>مشروع كامل تنشره</li></ol>`)}
function csPage(){page('علوم الحاسوب',`<p>دراسة الحوسبة: الخوارزميات، هياكل البيانات، أنظمة التشغيل، الشبكات، وقواعد البيانات.</p><p>ابدأ بفهم كيف يخزّن الحاسوب البيانات بالأصفار والواحدات، ثم كيف ينفّذ المعالج التعليمات، ثم كيف تتواصل الأجهزة عبر الإنترنت بعناوين IP وبروتوكولات HTTP.</p>`)}
async function newsPage(){page('أخبار الذكاء الاصطناعي','<p>جارٍ التحميل...</p>');
 const r=await fetch('/api/news');const d=await r.json();
 page('أخبار الذكاء الاصطناعي',d.news.length?`<div class="grid">${d.news.map(n=>`<div class="card"><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><p class="muted">${esc(n.source)} ${n.publishedAt?'· '+new Date(n.publishedAt).toLocaleDateString('ar'):''}</p>${n.url?`<a href="${esc(n.url)}" target="_blank" rel="noopener">المصدر</a>`:''}</div>`).join('')}</div>`:'<p>لا أخبار محفوظة بعد. تُضاف الأخبار إلى جدول news_items في قاعدة البيانات.</p>')}
function englishPage(){const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
 page('اللغة الإنجليزية',`<h3>مدرسة الإنجليزية من الصفر: الحروف</h3><p>اضغط أي حرف لتسمع نطقه.</p>
 <div class="letters">${letters.map(l=>`<div class="letter" onclick="speak('${l}')">${l}${l.toLowerCase()}</div>`).join('')}</div>
 <h3>مسار سنة كاملة</h3><div class="grid">${[['A1','الحروف والتحية والكلمات الأولى','الشهر 1-3'],['A2','جمل يومية وماضٍ ومستقبل','الشهر 4-6'],['B1','محادثة وسفر وعمل','الشهر 7-9'],['B2','طلاقة ونقاش وكتابة','الشهر 10-12']].map(l=>`<div class="card"><h3>${l[0]}</h3><p>${l[1]}</p><p class="muted">${l[2]}</p></div>`).join('')}</div>
 <h3>قنوات يوتيوب للشرح</h3><p><a href="https://www.youtube.com/@zamericanenglish" target="_blank" rel="noopener">ذا أمريكان إنجلش</a> · <a href="https://www.youtube.com/@BBC_Learning_English" target="_blank" rel="noopener">BBC Learning English</a> · <a href="https://www.youtube.com/@rachelsenglish" target="_blank" rel="noopener">Rachel's English</a></p>`)}
function speak(t){try{const s=window.speechSynthesis;if(!s){alert('النطق غير مدعوم في هذا المتصفح، جرّب Chrome');return;}s.cancel();const u=new SpeechSynthesisUtterance(String(t));u.lang='en-US';u.rate=.85;u.pitch=1;const vs=s.getVoices();const v=vs.find(x=>/en[-_]US/i.test(x.lang))||vs.find(x=>/^en/i.test(x.lang));if(v)u.voice=v;s.resume();s.speak(u);setTimeout(()=>{if(s.paused)s.resume();},250);}catch(e){alert('تعذر تشغيل النطق، ارفع صوت الجوال وجرّب مرة ثانية');}}
if(window.speechSynthesis){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices();}
const TERMS=[['Prompt','برومبت','الأمر أو السؤال الذي تكتبه للذكاء الاصطناعي'],['Server','سيرفر','الخادم الذي يستضيف الموقع ويرد على الزوار'],['Database','داتابيس','قاعدة بيانات تخزّن المعلومات منظمة'],['API','إيه بي آي','واجهة تربط برنامجاً ببرنامج آخر'],['Cloud','كلاود','حوسبة سحابية على خوادم الإنترنت'],['Bug','بَق','خطأ في الكود'],['Framework','فريم وورك','إطار عمل جاهز يسرّع البناء'],['Deploy','ديبلوي','نشر الموقع على الإنترنت'],['Domain','دومين','اسم الموقع على الإنترنت'],['Hosting','هوستينق','استضافة ملفات الموقع'],['Encryption','إنكربشن','تشفير لحماية البيانات'],['Algorithm','ألغوريثم','خوارزمية: خطوات حل مشكلة']];
function dictionaryPage(){page('قاموس المصطلحات التقنية',`<input placeholder="ابحث عن مصطلح..." oninput="document.querySelectorAll('.term').forEach(e=>e.style.display=e.textContent.toLowerCase().includes(this.value.toLowerCase())?'':'none')">
 <div class="grid">${TERMS.map(t=>`<div class="card term"><h3>${t[0]} <button class="box" onclick="speak('${t[0]}')">🔊</button></h3><p class="muted">النطق: ${t[1]}</p><p>${t[2]}</p></div>`).join('')}</div>`)}
function cyberPage(){page('الأمن السيبراني',`<p>الأمن السيبراني حماية الأجهزة والحسابات والبيانات من الاختراق والسرقة، وأركانه: السرية والسلامة والتوفر.</p>
 <h3>كيف تدرسه من الصفر؟</h3><ol><li>أساسيات الحاسوب والشبكات: IP وDNS وHTTP</li><li>لينكس وأوامر الطرفية</li><li>Python للبرمجة والأتمتة</li><li>أنواع الهجمات: تصيد، برمجيات خبيثة، حقن SQL، XSS</li><li>التشفير وكلمات المرور والتحقق بخطوتين</li><li>التدريب في مختبرات قانونية مثل TryHackMe</li><li>التخصص: دفاعي أو هجومي أخلاقي بإذن مكتوب</li><li>شهادات مثل Security+</li></ol>
 <h3>اللغات والأدوات</h3><p>Python وباش وباورشل وجافا سكربت وSQL، وأدوات مثل Wireshark وNmap على أجهزتك أو المختبرات القانونية فقط.</p>
 <p><strong>تنبيه:</strong> لا تجرب أي أداة اختراق على حسابات أو أجهزة ناس آخرين بدون إذنهم.</p>`)}
const MODERN=[['VS Code','محرر الكود الأشهر','Microsoft'],['GitHub','حفظ المشروع والعمل الجماعي','توم بريستون ويرنر وآخرون'],['Docker','تشغيل المشروع في حاويات','سولومون هايكس'],['Supabase','قاعدة بيانات وخدمات جاهزة','بول كوبلستون وآنت ويلسون'],['Render','نشر الموقع على الإنترنت','أنوراغ غويل'],['Figma','تصميم الواجهات','ديلان فيلد وإيفان والاس'],['Postman','اختبار واجهات API','أبيناف أستانا'],['npm','حزم جافا سكربت','إسحاق شلويتر']];
function modernPage(){page('الأدوات الحديثة للمبرمج',`<div class="grid">${MODERN.map(m=>`<div class="card"><h3>${m[0]}</h3><p>${m[1]}</p><p class="muted">المؤسس: ${m[2]}</p><p>طريقة العمل: ثبّتها، جرّبها على مشروع صغير، ثم اعتمدها في عملك اليومي لتوفير الوقت.</p></div>`).join('')}</div>`)}
function githubPage(){page('🐙 GitHub كاملاً',`
<p><b>GitHub</b> (غيت هَب) موقع لحفظ مشاريع البرمجة على الإنترنت والعمل عليها مع الآخرين. فكرته: ملفات مشروعك محفوظة بنسخ متتابعة، كل تعديل له سجل، فتقدر ترجع لأي نسخة قديمة وتتعاون دون أن تضيع الشغل.</p>
<h3>كيف يعمل؟</h3><p>يعتمد على أداة <b>Git</b> (غيت) التي تسجل كل تغيير في ملفاتك. ترفع نسختك إلى GitHub، فيراها فريقك، يقترحون تعديلات، وتُدمج بعد مراجعتها. موقع عبدالله نفسه محفوظ في GitHub ويُنشر منه تلقائياً.</p>
<h3>أقسامه الأساسية</h3>
<div class="grid">
<div class="card"><h3>📁 Repository المستودع</h3><p>مجلد المشروع كاملاً: ملفاته وسجل تعديلاته. لكل مشروع مستودع.</p></div>
<div class="card"><h3>🌿 Branch الفرع</h3><p>نسخة جانبية تجرب فيها تعديلاً دون لمس النسخة الأساسية main.</p></div>
<div class="card"><h3>✅ Commit الالتزام</h3><p>حفظ تعديل مع رسالة تشرح ماذا غيّرت، مثل نقطة حفظ في لعبة.</p></div>
<div class="card"><h3>🔀 Pull Request طلب الدمج</h3><p>طلب إدخال تعديلات فرعك إلى الأساسي بعد مراجعتها والموافقة عليها.</p></div>
<div class="card"><h3>🐛 Issues القضايا</h3><p>قائمة المهام والأخطاء والأفكار التي تناقشها مع فريقك.</p></div>
<div class="card"><h3>⚙️ Actions الإجراءات</h3><p>أتمتة: اختبار ونشر تلقائي كلما رفعت تعديلاً.</p></div>
<div class="card"><h3>📄 README ملف التعريف</h3><p>واجهة المشروع التي تشرح ما هو وكيف يُشغّل.</p></div>
<div class="card"><h3>⭐ Star وFork</h3><p>النجمة إعجاب وحفظ، والنسخ Fork أخذ نسخة من مشروع غيرك لتطويرها.</p></div>
</div>
<h3>كيف تستخدمه من الصفر؟</h3><ol>
<li>أنشئ حساباً مجانياً في github.com</li>
<li>أنشئ مستودعاً جديداً باسم مشروعك</li>
<li>ارفع ملفاتك من زر Upload أو بأوامر Git</li>
<li>عدّل واعمل Commit لكل تغيير برسالة واضحة</li>
<li>للتجربة الآمنة اعمل Branch ثم Pull Request</li>
<li>شارك رابط المستودع مع من تريد</li></ol>
<h3>أهم أوامر Git</h3>
<pre>git clone رابط-المستودع
git add .
git commit -m "رسالة التعديل"
git push
git pull</pre>
<p>Clone نسخ المشروع لجهازك، وAdd تجهيز التعديلات، وCommit حفظها، وPush رفعها، وPull جلب أحدث نسخة.</p>
<h3>🤖 أشهر أدوات الذكاء الاصطناعي في GitHub</h3><div class="grid"><div class="card"><img src="https://www.google.com/s2/favicons?domain=github.com&sz=64" style="width:44px;height:44px;border-radius:12px;background:#fff;padding:6px"><h3>Ollama</h3><p>تشغيل نماذج الذكاء الاصطناعي على جهازك</p><a class="btn" href="https://github.com/ollama/ollama" target="_blank" rel="noopener">افتح في GitHub</a></div><div class="card"><img src="https://www.google.com/s2/favicons?domain=github.com&sz=64" style="width:44px;height:44px;border-radius:12px;background:#fff;padding:6px"><h3>LangChain</h3><p>بناء تطبيقات بالنماذج اللغوية</p><a class="btn" href="https://github.com/langchain-ai/langchain" target="_blank" rel="noopener">افتح في GitHub</a></div><div class="card"><img src="https://www.google.com/s2/favicons?domain=github.com&sz=64" style="width:44px;height:44px;border-radius:12px;background:#fff;padding:6px"><h3>Stable Diffusion</h3><p>توليد الصور بالذكاء الاصطناعي</p><a class="btn" href="https://github.com/Stability-AI/stablediffusion" target="_blank" rel="noopener">افتح في GitHub</a></div><div class="card"><img src="https://www.google.com/s2/favicons?domain=github.com&sz=64" style="width:44px;height:44px;border-radius:12px;background:#fff;padding:6px"><h3>Whisper</h3><p>تحويل الصوت إلى نص من OpenAI</p><a class="btn" href="https://github.com/openai/whisper" target="_blank" rel="noopener">افتح في GitHub</a></div><div class="card"><img src="https://www.google.com/s2/favicons?domain=github.com&sz=64" style="width:44px;height:44px;border-radius:12px;background:#fff;padding:6px"><h3>n8n</h3><p>أتمتة المهام وربط التطبيقات</p><a class="btn" href="https://github.com/n8n-io/n8n" target="_blank" rel="noopener">افتح في GitHub</a></div><div class="card"><img src="https://www.google.com/s2/favicons?domain=github.com&sz=64" style="width:44px;height:44px;border-radius:12px;background:#fff;padding:6px"><h3>OpenHands</h3><p>وكيل برمجة ذكي مفتوح المصدر</p><a class="btn" href="https://github.com/All-Hands-AI/OpenHands" target="_blank" rel="noopener">افتح في GitHub</a></div><div class="card"><img src="https://www.google.com/s2/favicons?domain=github.com&sz=64" style="width:44px;height:44px;border-radius:12px;background:#fff;padding:6px"><h3>ComfyUI</h3><p>واجهة توليد صور بالعقد</p><a class="btn" href="https://github.com/comfyanonymous/ComfyUI" target="_blank" rel="noopener">افتح في GitHub</a></div><div class="card"><img src="https://www.google.com/s2/favicons?domain=github.com&sz=64" style="width:44px;height:44px;border-radius:12px;background:#fff;padding:6px"><h3>Transformers</h3><p>مكتبة نماذج Hugging Face</p><a class="btn" href="https://github.com/huggingface/transformers" target="_blank" rel="noopener">افتح في GitHub</a></div></div><h3>لماذا هو مهم؟</h3><p>معرض أعمالك كمبمج، ونسخة احتياطية لمشاريعك، وباب للعمل الجماعي والوظائف، ومكتبة ضخمة لمشاريع مفتوحة المصدر تتعلم منها.</p>
<p><a class="btn" href="https://github.com" target="_blank" rel="noopener">افتح GitHub الرسمي</a></p>`)}

async function statsPage(){app.innerHTML=topbar('📊 إحصائيات الموقع')+'<div class="wrap"><div class="box" style="text-align:center;padding:28px">جارٍ تحميل الإحصائيات…</div></div>';window.scrollTo(0,0);try{const r=await fetch('/api/stats');if(!r.ok)throw new Error('stats');const s=await r.json();if(location.hash!=='#/stats')return;const cards=[['👁️','إجمالي الزيارات',s.visits],['🧑‍🤝‍🧑','زوار فريدون',s.uniqueVisitors],['📅','زيارات اليوم',s.visitsToday],['✉️','المشتركون',s.subscribers],['🖱️','النقرات',s.clicks],['⭐','التقييمات',s.ratings],['🛠️','الأدوات',s.tools]];app.innerHTML=topbar('📊 إحصائيات الموقع')+`<style>@keyframes statsFade{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}.stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:14px}.modern-card{border-radius:26px;background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.03));border:1px solid rgba(0,255,200,.35);box-shadow:0 18px 40px rgba(0,0,0,.35)}.stats-card{text-align:center;padding:22px 12px;animation:statsFade .5s ease both}@media(max-width:480px){.stats-grid{grid-template-columns:repeat(2,1fr);gap:10px}.stats-card{padding:16px 8px}}</style><div class="wrap"><div class="stats-grid">${cards.map((c,i)=>`<div class="modern-card stats-card" style="animation-delay:${i*70}ms"><div style="font-size:30px">${c[0]}</div><div style="font-size:32px;font-weight:900;margin:8px 0 4px">${Number(c[2]||0).toLocaleString('ar-EG')}</div><div class="muted">${c[1]}</div></div>`).join('')}</div><p class="muted" style="text-align:center;margin-top:18px">آخر تحديث: ${new Date().toLocaleString('ar-EG')}</p></div>`;}catch(e){if(location.hash!=='#/stats')return;app.innerHTML=topbar('📊 إحصائيات الموقع')+'<div class="wrap"><div class="box" style="text-align:center;padding:28px"><p>تعذّر تحميل الإحصائيات الآن.</p><button class="hero-btn teal" onclick="statsPage()">إعادة المحاولة</button></div></div>';}}function route(){const h=location.hash||'#/';const mb=document.getElementById('menuBtn');if(mb)mb.style.display=(h==='#/'||h==='#')?'none':'block';
 if(h==='#/'||h==='#')home();
 else if(h==='#/index')indexPage();else if(h==='#/stats')statsPage();
 else if(h==='#/tools')toolsPage();
 else if(h.startsWith('#/tool/'))toolPage(decodeURIComponent(h.split('/')[2]||''));
 else if(h==='#/languages')languagesPage();
 else if(h==='#/programming')programmingPage();
 else if(h==='#/digital')digitalPage();
 else if(h==='#/it')itPage();
 else if(h==='#/ai')aiPage();
 else if(h==='#/cs')csPage();
 else if(h==='#/news')newsPage();
 else if(h==='#/english')englishPage();
 else if(h==='#/dictionary')dictionaryPage();
 else if(h==='#/cyber')cyberPage();
 else if(h==='#/modern')modernPage();
 else if(h==='#/github')githubPage();
 else if(h==='#/about-programming')aboutProgrammingPage();
 else if(typeof englishRoute==='function'&&englishRoute(h)){}
 else if(h.startsWith('#/cyber/')&&typeof cyberRoute==='function'){cyberRoute(h)}
 else if(typeof digitalRoute==='function'&&digitalRoute(h)){}
 else if(typeof modernRoute==='function'&&modernRoute(h)){}
 else home()}
window.addEventListener('hashchange',route);
load().catch(()=>{app.innerHTML='<div class="wrap"><h2>تعذر تحميل الأدوات</h2><p>حدّث الصفحة بعد قليل.</p></div>'});

/* ===== Expanded full-site content ===== */
// ===== أخبار الذكاء الاصطناعي =====
async function newsPage(){
 page('أخبار الذكاء الاصطناعي','<p>جارٍ تحميل أحدث الأخبار المحفوظة...</p>');
 let news=[];
 try{const r=await fetch('/api/news');const d=await r.json();news=d.news||[]}catch(e){}
 const cats=['الكل','نماذج جديدة','شركات','أدوات','بحث علمي','سياسات'];
 const render=(list)=>list.length?`<div class="grid">${list.map(n=>`<div class="card"><span class="badge">${esc(n.category||'أخبار')}</span><h3>${esc(n.title)}</h3><p>${esc(n.summary||'')}</p><p class="muted">${esc(n.source||'')}${n.publishedAt?' · '+new Date(n.publishedAt).toLocaleDateString('ar-EG'):''}</p>${n.url?`<a href="${esc(n.url)}" target="_blank" rel="noopener">اقرأ من المصدر ↗</a>`:''}</div>`).join('')}</div>`
  :`<div class="card"><h3>لا أخبار محفوظة بعد في قاعدة البيانات</h3><p>قسم الأخبار جاهز: عند ربط قاعدة البيانات وإضافة عناوين إلى جدول الأخبار ستظهر هنا بعناوين عربية وملخص ومصدر وتاريخ ورابط، مع تصفية حسب النوع وبحث.</p><p class="muted">حتى ذلك الحين تابع أحدث التحديثات من المصادر الرسمية:</p><p><a href="https://openai.com/news/" target="_blank" rel="noopener">أخبار OpenAI</a> · <a href="https://blog.google/technology/ai/" target="_blank" rel="noopener">أخبار Google AI</a> · <a href="https://www.anthropic.com/news" target="_blank" rel="noopener">أخبار Anthropic</a> · <a href="https://ai.meta.com/blog/" target="_blank" rel="noopener">أخبار Meta AI</a></p></div>`;
 page('أخبار الذكاء الاصطناعي',`
 <p>عناوين عربية حقيقية من مصادرها، مع ملخص ومصدر وتاريخ ورابط كل خبر.</p>
 <input id="newsQ" placeholder="ابحث في الأخبار..." oninput="filterNews()">
 <div class="boxes">${cats.map((c,i)=>`<button class="box ${i===0?'on':''}" onclick="newsCat='${c}';document.querySelectorAll('.ncat').forEach(b=>b.classList.remove('on'));this.classList.add('on');filterNews()" >${c}</button>`).join('')}</div>
 <button class="box" onclick="newsPage()">🔄 تحديث</button>
 <div id="newsList" style="margin-top:14px">${render(news)}</div>`);
 window._news=news;window._renderNews=render;window.newsCat='الكل';
 document.querySelectorAll('#app .boxes .box').forEach(b=>b.classList.add('ncat'));
}
function filterNews(){const q=(document.getElementById('newsQ')?.value||'').toLowerCase();
 const list=(window._news||[]).filter(n=>(window.newsCat==='الكل'||(n.category||'').includes(window.newsCat))&&(!q||(n.title+' '+(n.summary||'')).toLowerCase().includes(q)));
 document.getElementById('newsList').innerHTML=window._renderNews(list)}
// ===== English School: from zero to B2 (Arabic RTL) =====
// Uses existing globals: page(title, html), esc(s), speak(t), go(hash)
// CSS classes used: card, grid, box, btn, badge, muted, letters, letter

function engQ(s) {
  return "'" + String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;") + "'";
}
function engSpeakBtn(t, label) {
  return '<button class="btn" type="button" onclick="speak(' + engQ(t) + ')">🔊 ' + esc(label || "استمع") + "</button>";
}
function engNavBtn(label, hash) {
  return '<button class="btn" type="button" onclick="go(' + engQ(hash) + ')">' + esc(label) + "</button>";
}
function engBack() {
  return '<p>' + engNavBtn("⬅️ العودة لقسم الإنجليزية", "#/english") + "</p>";
}

// ---------- Data: Letters ----------
// [Upper, lower, Arabic name, pronunciation in Arabic, sound, example, example Arabic]
const EN_LETTERS = [
  ["A","a","إيه","آ / أَ","a","Apple","تفاحة"],
  ["B","b","بي","ب","b","Book","كتاب"],
  ["C","c","سي","ك / س","k","Cat","قطة"],
  ["D","d","دي","د","d","Dog","كلب"],
  ["E","e","إي","إ / ي","e","Egg","بيضة"],
  ["F","f","إف","ف","f","Fish","سمكة"],
  ["G","g","جي","ج / غ","g","Goat","ماعز"],
  ["H","h","إتش","هـ","h","Hat","قبعة"],
  ["I","i","آي","إ / آي","i","Ice","ثلج"],
  ["J","j","جيه","ج","j","Juice","عصير"],
  ["K","k","كيه","ك","k","Key","مفتاح"],
  ["L","l","إل","ل","l","Lion","أسد"],
  ["M","m","إم","م","m","Moon","قمر"],
  ["N","n","إن","ن","n","Nose","أنف"],
  ["O","o","أو","أو / أُ","o","Orange","برتقالة"],
  ["P","p","بي","ب خفيفة","p","Pen","قلم"],
  ["Q","q","كيو","ك","kw","Queen","ملكة"],
  ["R","r","آر","ر","r","Rain","مطر"],
  ["S","s","إس","س","s","Sun","شمس"],
  ["T","t","تي","ت","t","Tree","شجرة"],
  ["U","u","يو","أَ / يو","u","Umbrella","مظلة"],
  ["V","v","في","ڤ","v","Van","شاحنة صغيرة"],
  ["W","w","دبل يو","و","w","Water","ماء"],
  ["X","x","إكس","كس","ks","Box","صندوق"],
  ["Y","y","واي","ي","y","Yellow","أصفر"],
  ["Z","z","زد / زي","ز","z","Zebra","حمار وحشي"]
];
const EN_VOWELS = ["A","E","I","O","U"];

// ---------- Data: Sounds ----------
// [sound, Arabic explanation, examples]
const EN_SOUNDS = [
  ["a / æ","صوت قصير بين الفتحة والألف، مثل «كات»","cat, apple, bag"],
  ["e","صوت قصير مثل الكسرة الخفيفة","egg, pen, red"],
  ["i","صوت قصير خفيف، لا تطوّله","sit, fish, milk"],
  ["o","صوت قصير مستدير الشفاه","dog, box, hot"],
  ["u / ʌ","صوت قصير من الحلق مثل فتحة خفيفة","cup, sun, bus"],
  ["ee / ea","صوت طويل «يي»","see, tea, eat"],
  ["oo","صوت طويل «أوو»","moon, food, school"],
  ["ai / ay","صوت «إي» ممتد","rain, day, name"],
  ["ow / ou","صوت «آو»","now, house, out"],
  ["th (ذ)","طرف اللسان بين الأسنان مع اهتزاز، مثل ذ","this, that, mother"],
  ["th (ث)","طرف اللسان بين الأسنان بدون اهتزاز، مثل ث","think, three, bath"],
  ["sh","صوت «ش»","she, fish, shop"],
  ["ch","صوت «تش»","chair, chicken, teacher"],
  ["j / g","صوت «ج»","juice, job, gym"],
  ["ph","تُنطق «ف»","phone, photo, elephant"],
  ["ck","تُنطق «ك»","back, clock, duck"],
  ["ng","صوت «نغ» من الأنف في آخر الكلمة","king, sing, morning"],
  ["wh","تُنطق غالباً «و»","what, where, white"],
  ["kn","حرف k صامت، تُنطق «ن»","know, knife, knee"],
  ["wr","حرف w صامت، تُنطق «ر»","write, wrong, wrist"],
  ["-ed","نهاية الماضي: تُنطق t أو d أو id حسب الحرف قبلها","worked, played, wanted"],
  ["-s / -es","نهاية الجمع أو الفعل: تُنطق s أو z أو iz","books, dogs, watches"]
];

// ---------- Data: Vocabulary (12 topics x 10 words = 120) ----------
// words: [English, Arabic meaning, pronunciation in Arabic]
const EN_VOCAB = [
  { topic: "التحيات والأساسيات", icon: "👋", words: [
    ["Hello","مرحباً","هيلو"],["Goodbye","وداعاً","قود باي"],["Please","من فضلك","بليز"],
    ["Thank you","شكراً لك","ثانك يو"],["Sorry","آسف","سوري"],["Yes","نعم","يس"],
    ["No","لا","نو"],["Welcome","أهلاً وسهلاً","ويلكم"],["Friend","صديق","فرند"],["Name","اسم","نيم"]
  ]},
  { topic: "العائلة والناس", icon: "👨‍👩‍👧", words: [
    ["Father","أب","فاذر"],["Mother","أم","ماذر"],["Brother","أخ","براذر"],
    ["Sister","أخت","سيستر"],["Son","ابن","صن"],["Daughter","ابنة","دوتر"],
    ["Man","رجل","مان"],["Woman","امرأة","وومان"],["Child","طفل","تشايلد"],["Family","عائلة","فاميلي"]
  ]},
  { topic: "الجسم", icon: "🧍", words: [
    ["Head","رأس","هيد"],["Eye","عين","آي"],["Ear","أذن","إير"],
    ["Nose","أنف","نوز"],["Mouth","فم","ماوث"],["Hand","يد","هاند"],
    ["Foot","قدم","فوت"],["Heart","قلب","هارت"],["Hair","شعر","هير"],["Face","وجه","فيس"]
  ]},
  { topic: "الطعام والشراب", icon: "🍎", words: [
    ["Water","ماء","ووتر"],["Bread","خبز","بريد"],["Rice","أرز","رايس"],
    ["Meat","لحم","ميت"],["Chicken","دجاج","تشيكن"],["Fish","سمك","فيش"],
    ["Apple","تفاحة","آبل"],["Banana","موز","بنانا"],["Milk","حليب","ميلك"],["Tea","شاي","تي"]
  ]},
  { topic: "البيت", icon: "🏠", words: [
    ["House","بيت / منزل","هاوس"],["Room","غرفة","روم"],["Door","باب","دور"],
    ["Window","نافذة","ويندو"],["Table","طاولة","تيبل"],["Chair","كرسي","تشير"],
    ["Bed","سرير","بيد"],["Kitchen","مطبخ","كيتشن"],["Key","مفتاح","كي"],["Light","ضوء / نور","لايت"]
  ]},
  { topic: "المدرسة والتعلم", icon: "📚", words: [
    ["Book","كتاب","بوك"],["Pen","قلم","بين"],["School","مدرسة","سكول"],
    ["Teacher","معلم","تيتشر"],["Student","طالب","ستيودنت"],["Lesson","درس","ليسن"],
    ["Question","سؤال","كويستشن"],["Answer","جواب","آنسر"],["Word","كلمة","وورد"],["Language","لغة","لانقوج"]
  ]},
  { topic: "العمل والمهن", icon: "💼", words: [
    ["Doctor","طبيب","دكتور"],["Engineer","مهندس","إنجينير"],["Driver","سائق","درايفر"],
    ["Farmer","مزارع","فارمر"],["Worker","عامل","ووركر"],["Office","مكتب","أوفيس"],
    ["Money","مال","ماني"],["Job","وظيفة","جوب"],["Shop","محل / متجر","شوب"],["Market","سوق","ماركت"]
  ]},
  { topic: "الطبيعة والطقس", icon: "🌤️", words: [
    ["Sun","شمس","صن"],["Moon","قمر","مون"],["Rain","مطر","رين"],
    ["Sea","بحر","سي"],["Mountain","جبل","ماونتن"],["Tree","شجرة","تري"],
    ["Sky","سماء","سكاي"],["Wind","رياح","ويند"],["Fire","نار","فاير"],["Earth","أرض","إيرث"]
  ]},
  { topic: "الحيوانات", icon: "🦁", words: [
    ["Cat","قطة","كات"],["Dog","كلب","دوق"],["Horse","حصان","هورس"],
    ["Cow","بقرة","كاو"],["Sheep","خروف / غنم","شيب"],["Bird","طائر","بيرد"],
    ["Lion","أسد","لاين"],["Camel","جمل","كامل"],["Goat","ماعز","قوت"],["Chicken","دجاجة","تشيكن"]
  ]},
  { topic: "السفر والمواصلات", icon: "✈️", words: [
    ["Car","سيارة","كار"],["Bus","حافلة","بص"],["Plane","طائرة","بلين"],
    ["Road","طريق","رود"],["City","مدينة","سيتي"],["Village","قرية","فيليج"],
    ["Airport","مطار","إيربورت"],["Ticket","تذكرة","تيكت"],["Map","خريطة","ماب"],["Hotel","فندق","هوتيل"]
  ]},
  { topic: "التسوق والألوان", icon: "🛍️", words: [
    ["Price","سعر","برايس"],["Cheap","رخيص","تشيب"],["Expensive","غالٍ","إكسبينسف"],
    ["Red","أحمر","ريد"],["Blue","أزرق","بلو"],["Green","أخضر","قرين"],
    ["Black","أسود","بلاك"],["White","أبيض","وايت"],["Yellow","أصفر","يلو"],["Bag","حقيبة","باق"]
  ]},
  { topic: "المشاعر والصفات", icon: "😊", words: [
    ["Happy","سعيد","هابي"],["Sad","حزين","ساد"],["Tired","متعب","تايرد"],
    ["Hungry","جائع","هانقري"],["Big","كبير","بيق"],["Small","صغير","سمول"],
    ["Good","جيد","قود"],["Bad","سيئ","باد"],["Fast","سريع","فاست"],["Slow","بطيء","سلو"]
  ]}
];

// ---------- Data: Numbers, time, days, months ----------
const EN_NUM_0_20 = [
  ["zero","صفر","زيرو"],["one","واحد","وان"],["two","اثنان","تو"],["three","ثلاثة","ثري"],
  ["four","أربعة","فور"],["five","خمسة","فايف"],["six","ستة","سيكس"],["seven","سبعة","سيفن"],
  ["eight","ثمانية","إيت"],["nine","تسعة","ناين"],["ten","عشرة","تين"],["eleven","أحد عشر","إليفن"],
  ["twelve","اثنا عشر","تويلف"],["thirteen","ثلاثة عشر","ثيرتين"],["fourteen","أربعة عشر","فورتين"],
  ["fifteen","خمسة عشر","فيفتين"],["sixteen","ستة عشر","سيكستين"],["seventeen","سبعة عشر","سيفنتين"],
  ["eighteen","ثمانية عشر","إيتين"],["nineteen","تسعة عشر","ناينتين"],["twenty","عشرون","توينتي"]
];
const EN_TENS = [
  [20,"twenty","عشرون","توينتي"],[30,"thirty","ثلاثون","ثيرتي"],[40,"forty","أربعون","فورتي"],
  [50,"fifty","خمسون","فيفتي"],[60,"sixty","ستون","سيكستي"],[70,"seventy","سبعون","سيفنتي"],
  [80,"eighty","ثمانون","إيتي"],[90,"ninety","تسعون","ناينتي"],[100,"one hundred","مئة","وان هندرد"]
];
const EN_DAYS = [
  ["Monday","الاثنين","ماندي"],["Tuesday","الثلاثاء","تيوزدي"],["Wednesday","الأربعاء","وينزدي"],
  ["Thursday","الخميس","ثيرزدي"],["Friday","الجمعة","فرايدي"],["Saturday","السبت","ساتردي"],
  ["Sunday","الأحد","صندي"]
];
const EN_MONTHS = [
  ["January","يناير"],["February","فبراير"],["March","مارس"],["April","أبريل"],
  ["May","مايو"],["June","يونيو"],["July","يوليو"],["August","أغسطس"],
  ["September","سبتمبر"],["October","أكتوبر"],["November","نوفمبر"],["December","ديسمبر"]
];
const EN_TIME = [
  ["What time is it?","كم الساعة؟"],["It is seven o'clock.","الساعة السابعة تماماً."],
  ["It is half past seven.","الساعة السابعة والنصف."],["It is quarter past seven.","الساعة السابعة والربع."],
  ["It is quarter to eight.","الساعة الثامنة إلا ربعاً."],["morning","صباح"],["afternoon","بعد الظهر"],
  ["evening","مساء"],["night","ليل"],["today","اليوم"],["tomorrow","غداً"],["yesterday","أمس"]
];

// ---------- Data: Sentences & conversation ----------
const EN_SENTENCES = [
  { title: "التعارف", items: [
    ["Hello, my name is Abdullah.","مرحباً، اسمي عبدالله."],
    ["What is your name?","ما اسمك؟"],
    ["Nice to meet you.","سعيد بلقائك."],
    ["Where are you from?","من أين أنت؟"],
    ["I am from Yemen.","أنا من اليمن."],
    ["How are you?","كيف حالك؟"],
    ["I am fine, thank you.","أنا بخير، شكراً لك."]
  ]},
  { title: "في السوق والمطعم", items: [
    ["How much is this?","بكم هذا؟"],
    ["It is too expensive.","هذا غالٍ جداً."],
    ["I want this one, please.","أريد هذا، من فضلك."],
    ["Can I have some water?","هل يمكنني الحصول على بعض الماء؟"],
    ["The bill, please.","الحساب، من فضلك."],
    ["I am hungry.","أنا جائع."],
    ["It is delicious.","إنه لذيذ."]
  ]},
  { title: "السفر والاتجاهات", items: [
    ["Where is the airport?","أين المطار؟"],
    ["Turn left.","انعطف يساراً."],
    ["Turn right.","انعطف يميناً."],
    ["Go straight.","امضِ مباشرة."],
    ["I am lost.","أنا تائه."],
    ["Can you help me?","هل يمكنك مساعدتي؟"],
    ["I need a taxi.","أحتاج إلى سيارة أجرة."]
  ]},
  { title: "عبارات يومية مهمة", items: [
    ["I don't understand.","لا أفهم."],
    ["Please speak slowly.","تحدث ببطء من فضلك."],
    ["Can you repeat that?","هل يمكنك تكرار ذلك؟"],
    ["I am learning English.","أنا أتعلم الإنجليزية."],
    ["Just a moment.","لحظة واحدة."],
    ["See you tomorrow.","أراك غداً."],
    ["Good luck!","حظاً موفقاً!"]
  ]}
];

// ---------- Data: Grammar ----------
const EN_GRAMMAR = [
  { title: "الضمائر (Pronouns)", explain: "الضمير يحل محل الاسم: I أنا، You أنت، He هو، She هي، It لغير العاقل، We نحن، They هم.",
    examples: [["I am a student.","أنا طالب."],["She is my sister.","هي أختي."],["They are friends.","هم أصدقاء."]] },
  { title: "فعل الكينونة (Verb to be)", explain: "نستخدم am مع I، و is مع he/she/it، و are مع you/we/they. معناه: يكون.",
    examples: [["I am happy.","أنا سعيد."],["He is a doctor.","هو طبيب."],["We are ready.","نحن جاهزون."]] },
  { title: "المضارع البسيط (Present Simple)", explain: "للعادات والحقائق. مع he/she/it نضيف s لآخر الفعل: He plays.",
    examples: [["I drink tea every day.","أشرب الشاي كل يوم."],["She works in a school.","هي تعمل في مدرسة."],["The sun rises in the east.","تشرق الشمس من الشرق."]] },
  { title: "الماضي البسيط (Past Simple)", explain: "لحدث انتهى في الماضي. غالباً نضيف ed للفعل: play → played، وبعض الأفعال شاذة: go → went.",
    examples: [["I visited my friend yesterday.","زرت صديقي أمس."],["She went to the market.","ذهبت إلى السوق."],["We watched a film.","شاهدنا فيلماً."]] },
  { title: "المستقبل (Future with will)", explain: "نضع will قبل الفعل للدلالة على المستقبل: I will travel = سأسافر.",
    examples: [["I will learn English.","سأتعلم الإنجليزية."],["They will come tomorrow.","سيأتون غداً."],["It will rain today.","ستمطر اليوم."]] },
  { title: "الأسئلة (Questions)", explain: "نبدأ بـ Do/Does في المضارع و Did في الماضي، أو بكلمات سؤال: What ماذا، Where أين، When متى، Why لماذا، How كيف.",
    examples: [["Do you speak English?","هل تتكلم الإنجليزية؟"],["Where do you live?","أين تسكن؟"],["Did you sleep well?","هل نمت جيداً؟"]] },
  { title: "النفي (Negatives)", explain: "ننفي بـ do not (don't) و does not (doesn't) في المضارع، و did not (didn't) في الماضي، وبعدها الفعل بصورته الأصلية.",
    examples: [["I don't like coffee.","لا أحب القهوة."],["He doesn't work here.","هو لا يعمل هنا."],["We didn't go yesterday.","لم نذهب أمس."]] },
  { title: "الاستمرار (Present Continuous)", explain: "لحدث يحدث الآن: am/is/are + فعل ينتهي بـ ing.",
    examples: [["I am studying now.","أنا أذاكر الآن."],["She is cooking.","هي تطبخ."],["They are playing football.","هم يلعبون كرة القدم."]] }
];

// ---------- Data: Learning path A1-B2 (48 lessons) ----------
// each level: 12 lessons [title, brief Arabic explanation, task]
const EN_PATH = [
  { level: "A1", label: "المبتدئ", lessons: [
    ["الحروف والأصوات","تعلم الحروف الستة والعشرين ونطق كل حرف.","اكتب الحروف كبيرة وصغيرة وانطقها بصوت عالٍ."],
    ["التحيات والتعارف","Hello و Good morning وكيف تقدم نفسك.","سجل صوتك وأنت تعرف بنفسك في ٣ جمل."],
    ["الضمائر وفعل be","I am / He is / They are.","اكتب ٥ جمل عنك وعن عائلتك."],
    ["الأرقام والوقت","الأرقام من صفر إلى مئة والسؤال عن الساعة.","عدّ من ١ إلى ١٠٠ بصوت عالٍ."],
    ["العائلة والجسم","كلمات العائلة وأعضاء الجسم الأساسية.","صف أفراد عائلتك بجملة لكل واحد."],
    ["الطعام والشراب","أسماء الأطعمة وطلب الطعام بأدب.","اطلب وجبة كاملة بالإنجليزية بصوت عالٍ."],
    ["المضارع البسيط","العادات اليومية وإضافة s مع he/she.","اكتب روتينك اليومي في ٦ جمل."],
    ["الأسئلة والنفي","Do you...? و I don't...","اكتب ٥ أسئلة و٥ جمل منفية."],
    ["البيت والأماكن","غرف البيت والأماكن في المدينة.","صف بيتك في ٥ جمل."],
    ["الألوان والصفات","الألوان وصفات مثل big و small.","صف ٥ أشياء حولك بلونها وحجمها."],
    ["الأيام والشهور","أيام الأسبوع وشهور السنة والتواريخ.","قل تاريخ اليوم كاملاً بالإنجليزية."],
    ["محادثة A1 كاملة","مراجعة شاملة بمحادثة تعارف وطلب وشراء.","مثّل محادثة شراء من السوق كاملة."]
  ]},
  { level: "A2", label: "الأساسي", lessons: [
    ["الماضي البسيط المنتظم","إضافة ed للأفعال لوصف أحداث منتهية.","اكتب ماذا فعلت أمس في ٦ جمل."],
    ["الأفعال الشاذة الشائعة","go/went و see/saw و eat/ate وغيرها.","احفظ ٢٠ فعلاً شاذاً واستخدمها في جمل."],
    ["المستقبل بـ will و going to","خطط المستقبل القريب والقرارات.","اكتب خططك للأسبوع القادم."],
    ["المقارنة والتفضيل","bigger than و the biggest.","قارن بين مدينتين أو هاتفين."],
    ["Can و Could للقدرة والطلب","التعبير عن القدرة والطلب بأدب.","اكتب ٥ أشياء تستطيع فعلها و٥ طلبات مهذبة."],
    ["حروف الجر للمكان والزمان","in و on و at و under و between.","صف مكان ٥ أشياء في غرفتك."],
    ["العمل والمهن","الحديث عن وظيفتك ومهامك اليومية.","تحدث عن عملك أو عمل تتمناه في دقيقة."],
    ["السفر والاتجاهات","السؤال عن الطريق وحجز تذكرة وفندق.","اسأل عن طريق المطار ومثّل الحوار."],
    ["الصحة والجسم","وصف الألم وزيارة الطبيب.","مثّل حواراً مع طبيب عن صداع."],
    ["التسوق والمال","الأسعار والمقاسات والتفاوض البسيط.","مثّل شراء قميص من محل ملابس."],
    ["المضارع المستمر","am/is/are + ing لأحداث تحدث الآن.","صف ما يفعله أفراد عائلتك الآن."],
    ["محادثة A2 كاملة","حكاية رحلة في الماضي وخطط للمستقبل.","احكِ رحلة قمت بها في ٨ جمل."]
  ]},
  { level: "B1", label: "المتوسط", lessons: [
    ["المضارع التام","have/has + التصريف الثالث لتجارب الحياة.","اكتب ٥ تجارب قمت بها في حياتك."],
    ["الماضي المستمر","was/were + ing لحدث كان جارياً في الماضي.","صف ماذا كنت تفعل أمس الساعة ٨."],
    ["الجمل الشرطية الأولى","If + مضارع، will + فعل لاحتمالات حقيقية.","اكتب ٥ جمل شرطية عن خططك."],
    ["المبني للمجهول البسيط","is made / was built للتركيز على الحدث.","حوّل ٥ جمل إلى المبني للمجهول."],
    ["الكلام المنقول الأساسي","نقل كلام الآخرين: He said that...","انقل ٥ جمل قالها صديقك."],
    ["الروابط وتنظيم الكلام","because و although و however و finally.","اكتب فقرة من ٨ جمل بروابط متنوعة."],
    ["التعبير عن الرأي","I think / In my opinion / I agree.","عبّر عن رأيك في تعلم الإنجليزية أونلاين."],
    ["العمل والمقابلات","السيرة الذاتية وأسئلة مقابلة العمل.","أجب عن: Tell me about yourself."],
    ["الأخبار والقصص","فهم عناوين الأخبار وحكاية قصة قصيرة.","لخّص خبراً قصيراً في ٥ جمل."],
    ["الأفعال المركبة الشائعة","look for و turn on و give up وغيرها.","استخدم ١٠ أفعال مركبة في جمل."],
    ["كتابة إيميل رسمي","هيكل الإيميل المهذب وطلب المعلومات.","اكتب إيميل استفسار عن دورة."],
    ["مناظرة B1 قصيرة","الدفاع عن رأي بأسباب وأمثلة.","تحدث دقيقتين عن أهمية الهاتف."]
  ]},
  { level: "B2", label: "فوق المتوسط", lessons: [
    ["الماضي التام","had + التصريف الثالث لحدث قبل حدث ماضٍ.","اكتب قصة قصيرة بماضيين مرتبين."],
    ["الجمل الشرطية الثانية والثالثة","تخيلات وندم على الماضي: If I had...","اكتب ٥ جمل عن ماذا لو كنت غنياً."],
    ["المبني للمجهول المتقدم","جميع الأزمنة في المبني للمجهول.","حوّل فقرة أخبار إلى مبني للمجهول."],
    ["الكلام المنقول المتقدم","نقل الأسئلة والأوامر والطلبات.","انقل حواراً كاملاً بين شخصين."],
    ["الجمل الوصفية","who و which و that لربط المعلومات.","صف ٥ أشخاص وأشياء بجمل وصفية."],
    ["المصدر و ing","decide to go مقابل enjoy going.","اكتب ١٠ جمل بأفعال من النوعين."],
    ["التعابير الاصطلاحية","once in a blue moon وأمثال شائعة.","استخدم ٨ تعابير في فقرة."],
    ["الكتابة الأكاديمية","مقال رأي بمقدمة وحجج وخاتمة.","اكتب مقالاً من ٢٠٠ كلمة."],
    ["العروض التقديمية","تقديم موضوع أمام جمهور بثقة.","قدّم عرضاً من ٣ دقائق عن مشروعك."],
    ["فهم اللهجات والسرعة","الاستماع لناطقين بسرعة طبيعية.","استمع لفيديو ٥ دقائق ولخّصه."],
    ["الإنجليزية للأعمال","اجتماعات وتفاوض وعروض أسعار.","مثّل اجتماع عمل قصيراً."],
    ["مشروع التخرج B2","محادثة وكتابة واستماع شاملة.","سجل فيديو ٥ دقائق تتحدث فيه بحرية."]
  ]}
];

const EN_CHANNELS = [
  ["ذا أمريكان إنجلش (إبراهيم عادل)","شرح بالعربية من الصفر بأسلوب بسيط وممتع.","https://www.youtube.com/results?search_query=" + encodeURIComponent("ذا أمريكان إنجلش")],
  ["طليق (Taleek)","دروس إنجليزية بالعربية بمستويات منظمة.","https://www.youtube.com/results?search_query=" + encodeURIComponent("طليق تعلم الإنجليزية")],
  ["BBC Learning English","دروس قصيرة موثوقة من بي بي سي لكل المستويات.","https://www.youtube.com/@bbclearningenglish"],
  ["Rachel's English","أفضل قناة لنطق الإنجليزية الأمريكية بدقة.","https://www.youtube.com/@rachelsenglish"],
  ["English with Lucy","إنجليزية بريطانية واضحة ومفردات يومية.","https://www.youtube.com/@EnglishwithLucy"],
  ["Learn English with Emma","قواعد ومفردات بأسلوب مدرسي واضح.","https://www.youtube.com/results?search_query=" + encodeURIComponent("Learn English with Emma engVid")],
  ["English Addict with Mr Duncan","دروس مباشرة ممتعة لممارسة الاستماع.","https://www.youtube.com/results?search_query=" + encodeURIComponent("English Addict Mr Duncan")],
  ["VOA Learning English","أخبار بإنجليزية مبسطة وبطيئة للمبتدئين.","https://www.youtube.com/results?search_query=" + encodeURIComponent("VOA Learning English")]
];

// ---------- Hub page ----------
function englishPage() {
  const totalWords = EN_VOCAB.reduce(function (n, t) { return n + t.words.length; }, 0);
  const totalLessons = EN_PATH.reduce(function (n, l) { return n + l.lessons.length; }, 0);
  const sections = [
    ["🔤", "الحروف من الصفر", "26 حرفاً كبيراً وصغيراً مع النطق ومثال صوتي.", "#/english/letters"],
    ["🗣️", "الأصوات والنطق", "أصوات الحروف المركبة مثل th و sh و ch.", "#/english/sounds"],
    ["📖", "المفردات", totalWords + " كلمة في 12 موضوعاً مع بحث فوري ونطق.", "#/english/vocab"],
    ["🔢", "الأرقام والوقت", "من 0 إلى 100، والساعة والأيام والشهور.", "#/english/numbers"],
    ["💬", "أول الجمل والمحادثة", "عبارات جاهزة للتعارف والسوق والسفر.", "#/english/sentences"],
    ["🧩", "القواعد الأساسية", "الضمائر والأزمنة والأسئلة والنفي بأمثلة.", "#/english/grammar"],
    ["🎮", "ألعاب واختبارات", "اختبار حروف واختبار كلمات مع نقاط فورية.", "#/english/games"],
    ["🗺️", "خطة التعلم A1 - B2", totalLessons + " درساً مرتباً + أفضل قنوات يوتيوب.", "#/english/path"]
  ];
  let html = '<div class="box"><h2>🏫 مدرسة الإنجليزية من الصفر</h2>' +
    '<p class="muted">ابدأ من الحروف، ثم الكلمات والجمل والقواعد، حتى تصل إلى مستوى B2. كل كلمة وجملة فيها زر استماع 🔊 لتسمع النطق الصحيح.</p></div>';
  html += '<div class="grid">';
  sections.forEach(function (s) {
    html += '<div class="card"><h3>' + esc(s[0] + " " + s[1]) + '</h3><p class="muted">' + esc(s[2]) + '</p>' +
      engNavBtn("ابدأ الآن ←", s[3]) + "</div>";
  });
  html += "</div>";
  page("تعلم الإنجليزية من الصفر", html);
}

// ---------- Letters ----------
function englishLettersPage() {
  let html = engBack();
  html += '<div class="box"><h2>🔤 الحروف الإنجليزية الـ26</h2>' +
    '<p class="muted">الحروف المتحركة (Vowels) هي: A E I O U، وباقي الحروف ساكنة (Consonants). اضغط 🔊 لتسمع اسم الحرف وكلمة المثال.</p>' +
    '<p><button class="btn" type="button" onclick="engLettersFilter(\'all\')">الكل</button> ' +
    '<button class="btn" type="button" onclick="engLettersFilter(\'vowel\')">المتحركة فقط</button> ' +
    '<button class="btn" type="button" onclick="engLettersFilter(\'consonant\')">الساكنة فقط</button></p></div>';
  html += '<div class="letters" id="engLettersGrid">';
  EN_LETTERS.forEach(function (L) {
    const isVowel = EN_VOWELS.indexOf(L[0]) !== -1;
    html += '<div class="letter card" data-kind="' + (isVowel ? "vowel" : "consonant") + '">' +
      '<div style="font-size:2rem;font-weight:bold" dir="ltr">' + esc(L[0]) + " " + esc(L[1]) + "</div>" +
      (isVowel ? '<span class="badge">متحرك</span>' : '<span class="badge">ساكن</span>') +
      "<p>اسم الحرف: <b>" + esc(L[2]) + "</b><br>ينطق: <b>" + esc(L[3]) + "</b></p>" +
      '<p dir="ltr"><b>' + esc(L[5]) + "</b> = " + esc(L[6]) + "</p>" +
      engSpeakBtn(L[0], "الحرف") + " " + engSpeakBtn(L[5], "الكلمة") +
      "</div>";
  });
  html += "</div>";
  page("الحروف الإنجليزية", html);
}
function engLettersFilter(kind) {
  const cards = document.querySelectorAll("#engLettersGrid .letter");
  cards.forEach(function (c) {
    c.style.display = (kind === "all" || c.getAttribute("data-kind") === kind) ? "" : "none";
  });
}

// ---------- Sounds ----------
function englishSoundsPage() {
  let html = engBack();
  html += '<div class="box"><h2>🗣️ أصوات الإنجليزية</h2>' +
    '<p class="muted">الإنجليزية لا تُقرأ كما تُكتب دائماً. تعلّم هذه الأصوات المركبة وستقرأ أغلب الكلمات بثقة. اضغط 🔊 لسماع الأمثلة.</p></div>';
  html += '<div class="grid">';
  EN_SOUNDS.forEach(function (s) {
    html += '<div class="card"><h3 dir="ltr">' + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p>" +
      '<p class="muted" dir="ltr">' + esc(s[2]) + "</p>" + engSpeakBtn(s[2].replace(/, /g, ". "), "استمع للأمثلة") + "</div>";
  });
  html += "</div>";
  page("أصوات الإنجليزية", html);
}

// ---------- Vocabulary ----------
function englishVocabPage() {
  const total = EN_VOCAB.reduce(function (n, t) { return n + t.words.length; }, 0);
  let html = engBack();
  html += '<div class="box"><h2>📖 المفردات (' + total + ' كلمة)</h2>' +
    '<p class="muted">ابحث بالإنجليزية أو العربية أو النطق، واضغط 🔊 لسماع أي كلمة.</p>' +
    '<input type="search" id="engVocabSearch" placeholder="🔎 ابحث عن كلمة... مثال: water أو ماء" ' +
    'oninput="engVocabFilter(this.value)" style="width:100%;padding:.7rem;border-radius:.6rem;font-size:1rem"></div>';
  EN_VOCAB.forEach(function (t) {
    html += '<div class="box eng-vocab-topic"><h3>' + esc(t.icon + " " + t.topic) + '</h3><div class="grid">';
    t.words.forEach(function (w) {
      const searchText = (w[0] + " " + w[1] + " " + w[2]).toLowerCase();
      html += '<div class="card eng-vocab-word" data-search="' + esc(searchText) + '">' +
        '<div dir="ltr" style="font-size:1.3rem;font-weight:bold">' + esc(w[0]) + "</div>" +
        "<p>" + esc(w[1]) + '<br><span class="muted">تنطق: ' + esc(w[2]) + "</span></p>" +
        engSpeakBtn(w[0]) + "</div>";
    });
    html += "</div></div>";
  });
  html += '<p class="muted" id="engVocabEmpty" style="display:none">لا توجد كلمات مطابقة لبحثك، جرّب كلمة أخرى.</p>';
  page("مفردات إنجليزية", html);
}
function engVocabFilter(q) {
  q = String(q || "").trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll(".eng-vocab-word").forEach(function (el) {
    const hit = !q || el.getAttribute("data-search").indexOf(q) !== -1;
    el.style.display = hit ? "" : "none";
    if (hit) visible++;
  });
  document.querySelectorAll(".eng-vocab-topic").forEach(function (topic) {
    let any = false;
    topic.querySelectorAll(".eng-vocab-word").forEach(function (el) {
      if (el.style.display !== "none") any = true;
    });
    topic.style.display = any ? "" : "none";
  });
  const empty = document.getElementById("engVocabEmpty");
  if (empty) empty.style.display = visible === 0 ? "" : "none";
}

// ---------- Numbers / time / days / months ----------
function englishNumbersPage() {
  let html = engBack();
  html += '<div class="box"><h2>🔢 الأرقام من 0 إلى 20</h2><p class="muted">احفظ هذه أولاً، فباقي الأرقام تُبنى عليها.</p><div class="grid">';
  EN_NUM_0_20.forEach(function (n, i) {
    html += '<div class="card"><div style="font-size:1.6rem;font-weight:bold">' + i + '</div>' +
      '<p dir="ltr"><b>' + esc(n[0]) + "</b></p><p>" + esc(n[1]) + '<br><span class="muted">' + esc(n[2]) + "</span></p>" +
      engSpeakBtn(n[0]) + "</div>";
  });
  html += "</div></div>";

  html += '<div class="box"><h2>🔟 العشرات وقاعدة بناء الأرقام</h2>' +
    '<p>من 21 إلى 99: قل العشرات ثم الآحاد بينهما شرطة، مثال: 21 = <b dir="ltr">twenty-one</b>، و 45 = <b dir="ltr">forty-five</b>، و 99 = <b dir="ltr">ninety-nine</b>.</p><div class="grid">';
  EN_TENS.forEach(function (t) {
    html += '<div class="card"><div style="font-size:1.6rem;font-weight:bold">' + t[0] + '</div>' +
      '<p dir="ltr"><b>' + esc(t[1]) + "</b></p><p>" + esc(t[2]) + '<br><span class="muted">' + esc(t[3]) + "</span></p>" +
      engSpeakBtn(t[1]) + "</div>";
  });
  html += "</div><p>أمثلة سريعة: ";
  [21, 32, 45, 58, 67, 74, 89, 100].forEach(function (n) {
    html += engSpeakBtn(engNumberName(n), n + " " + engNumberName(n)) + " ";
  });
  html += "</p></div>";

  html += '<div class="box"><h2>🕐 الوقت</h2><div class="grid">';
  EN_TIME.forEach(function (t) {
    html += '<div class="card"><p dir="ltr"><b>' + esc(t[0]) + "</b></p><p>" + esc(t[1]) + "</p>" + engSpeakBtn(t[0]) + "</div>";
  });
  html += "</div></div>";

  html += '<div class="box"><h2>📅 أيام الأسبوع</h2><div class="grid">';
  EN_DAYS.forEach(function (d) {
    html += '<div class="card"><p dir="ltr"><b>' + esc(d[0]) + "</b></p><p>" + esc(d[1]) +
      '<br><span class="muted">' + esc(d[2]) + "</span></p>" + engSpeakBtn(d[0]) + "</div>";
  });
  html += "</div></div>";

  html += '<div class="box"><h2>🗓️ شهور السنة</h2><div class="grid">';
  EN_MONTHS.forEach(function (m, i) {
    html += '<div class="card"><span class="badge">' + (i + 1) + '</span><p dir="ltr"><b>' + esc(m[0]) +
      "</b></p><p>" + esc(m[1]) + "</p>" + engSpeakBtn(m[0]) + "</div>";
  });
  html += "</div></div>";
  page("الأرقام والوقت", html);
}
function engNumberName(n) {
  if (n <= 20) return EN_NUM_0_20[n][0];
  if (n === 100) return "one hundred";
  const tens = Math.floor(n / 10) * 10;
  const ones = n % 10;
  const tensName = EN_TENS.filter(function (t) { return t[0] === tens; })[0][1];
  return ones === 0 ? tensName : tensName + "-" + EN_NUM_0_20[ones][0];
}

// ---------- Sentences ----------
function englishSentencesPage() {
  let html = engBack();
  html += '<div class="box"><h2>💬 أول الجمل والمحادثة</h2>' +
    '<p class="muted">احفظ الجملة كاملة كما هي، واسمعها وكررها بصوت عالٍ حتى تصبح تلقائية.</p></div>';
  EN_SENTENCES.forEach(function (cat) {
    html += '<div class="box"><h3>' + esc(cat.title) + '</h3><div class="grid">';
    cat.items.forEach(function (s) {
      html += '<div class="card"><p dir="ltr" style="font-size:1.1rem"><b>' + esc(s[0]) + "</b></p><p>" +
        esc(s[1]) + "</p>" + engSpeakBtn(s[0]) + "</div>";
    });
    html += "</div></div>";
  });
  page("جمل ومحادثة", html);
}

// ---------- Grammar ----------
function englishGrammarPage() {
  let html = engBack();
  html += '<div class="box"><h2>🧩 القواعد الأساسية</h2>' +
    '<p class="muted">قاعدة واحدة في كل مرة، مع أمثلة صوتية. لا تحفظ القاعدة، بل استخدمها في جملة من عندك.</p></div>';
  EN_GRAMMAR.forEach(function (g) {
    html += '<div class="card"><h3>' + esc(g.title) + "</h3><p>" + esc(g.explain) + '</p><div class="grid">';
    g.examples.forEach(function (ex) {
      html += '<div class="box"><p dir="ltr"><b>' + esc(ex[0]) + "</b></p><p>" + esc(ex[1]) + "</p>" +
        engSpeakBtn(ex[0]) + "</div>";
    });
    html += "</div></div>";
  });
  page("قواعد الإنجليزية", html);
}

// ---------- Games ----------
let engGameState = { type: null, score: 0, round: 0, total: 10, answer: null, locked: false };

function englishGamesPage() {
  const html = engBack() +
    '<div class="box"><h2>🎮 ألعاب واختبارات</h2>' +
    '<p class="muted">اختر لعبة، وأجب عن 10 أسئلة، واجمع النقاط. كل إجابة صحيحة = 10 نقاط.</p>' +
    '<p><button class="btn" type="button" onclick="engGameStart(\'letters\')">🔤 لعبة الحروف</button> ' +
    '<button class="btn" type="button" onclick="engGameStart(\'words\')">📖 لعبة معاني الكلمات</button></p></div>' +
    '<div id="engGameArea" class="box"><p class="muted">اضغط على إحدى اللعبتين للبدء 👆</p></div>';
  page("ألعاب إنجليزية", html);
}
function engShuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}
function engGameStart(type) {
  engGameState = { type: type, score: 0, round: 0, total: 10, answer: null, locked: false };
  engGameNext();
}
function engGameNext() {
  const area = document.getElementById("engGameArea");
  if (!area) return;
  if (engGameState.round >= engGameState.total) {
    const msg = engGameState.score >= 80 ? "🏆 ممتاز! أنت نجم الإنجليزية" :
      engGameState.score >= 50 ? "👏 جيد جداً، واصل التدريب" : "💪 بداية طيبة، راجع الدروس وحاول مجدداً";
    area.innerHTML = "<h3>" + esc(msg) + "</h3><p>نتيجتك: <b>" + engGameState.score + " / " +
      (engGameState.total * 10) + '</b></p><button class="btn" type="button" onclick="engGameStart(' +
      engQ(engGameState.type) + ')">🔄 العب مرة أخرى</button>';
    return;
  }
  engGameState.round++;
  engGameState.locked = false;
  let questionHtml = "", options = [], correct = "";
  if (engGameState.type === "letters") {
    const picked = engShuffle(EN_LETTERS).slice(0, 4);
    const target = picked[0];
    correct = target[0] + " " + target[1];
    questionHtml = "<p>ما هو الحرف الذي اسمه <b>" + esc(target[2]) + "</b> ويبدأ كلمة " +
      '<b dir="ltr">' + esc(target[5]) + "</b> (" + esc(target[6]) + ")؟</p>" + engSpeakBtn(target[5], "استمع للكلمة");
    options = engShuffle(picked.map(function (L) { return L[0] + " " + L[1]; }));
  } else {
    const all = [];
    EN_VOCAB.forEach(function (t) { t.words.forEach(function (w) { all.push(w); }); });
    const picked = engShuffle(all).slice(0, 4);
    const target = picked[0];
    correct = target[1];
    questionHtml = '<p>ما معنى كلمة <b dir="ltr" style="font-size:1.4rem">' + esc(target[0]) + "</b>؟</p>" +
      engSpeakBtn(target[0], "استمع للكلمة");
    options = engShuffle(picked.map(function (w) { return w[1]; }));
  }
  engGameState.answer = correct;
  let html = '<p><span class="badge">السؤال ' + engGameState.round + " / " + engGameState.total +
    '</span> <span class="badge">النقاط: ' + engGameState.score + "</span></p>" + questionHtml + '<div class="grid">';
  options.forEach(function (opt) {
    html += '<button class="btn" type="button" onclick="engGameAnswer(this,' + engQ(opt) + ')">' + esc(opt) + "</button>";
  });
  html += '</div><p id="engGameFeedback"></p>';
  area.innerHTML = html;
}
function engGameAnswer(btn, choice) {
  if (engGameState.locked) return;
  engGameState.locked = true;
  const feedback = document.getElementById("engGameFeedback");
  const isRight = choice === engGameState.answer;
  if (isRight) {
    engGameState.score += 10;
    btn.style.background = "#2e7d32";
    btn.style.color = "#fff";
    if (feedback) feedback.innerHTML = "✅ أحسنت! إجابة صحيحة (+10 نقاط)";
  } else {
    btn.style.background = "#c62828";
    btn.style.color = "#fff";
    if (feedback) feedback.innerHTML = "❌ ليست الإجابة الصحيحة. الصحيحة هي: <b>" + esc(engGameState.answer) + "</b>";
  }
  setTimeout(engGameNext, 1400);
}

// ---------- Learning path ----------
function englishPathPage() {
  const total = EN_PATH.reduce(function (n, l) { return n + l.lessons.length; }, 0);
  let html = engBack();
  html += '<div class="box"><h2>🗺️ خطة التعلم من A1 إلى B2</h2>' +
    '<p class="muted">' + total + ' درساً مرتباً (12 درساً في كل مستوى). ادرس درساً واحداً يومياً، ونفّذ مهمته قبل الانتقال لما بعده، وستصل إلى B2 في نحو شهرين.</p></div>';
  EN_PATH.forEach(function (lvl) {
    html += '<div class="box"><h3><span class="badge">' + esc(lvl.level) + "</span> مستوى " + esc(lvl.label) + '</h3><div class="grid">';
    lvl.lessons.forEach(function (lesson, i) {
      html += '<div class="card"><span class="badge">الدرس ' + (i + 1) + "</span><h4>" + esc(lesson[0]) +
        "</h4><p>" + esc(lesson[1]) + '</p><p class="muted">✍️ المهمة: ' + esc(lesson[2]) + "</p></div>";
    });
    html += "</div></div>";
  });
  html += '<div class="box"><h3>📺 أفضل قنوات يوتيوب لتعلم الإنجليزية</h3><div class="grid">';
  EN_CHANNELS.forEach(function (ch) {
    html += '<div class="card"><h4>' + esc(ch[0]) + "</h4><p class=\"muted\">" + esc(ch[1]) + '</p>' +
      '<a class="btn" href="' + esc(ch[2]) + '" target="_blank" rel="noopener">▶️ افتح القناة</a></div>';
  });
  html += "</div></div>";
  page("خطة تعلم الإنجليزية A1-B2", html);
}

// ---------- Router ----------
function englishRoute(h) {
  const hash = String(h || "").split("?")[0];
  switch (hash) {
    case "#/english":
    case "#/english/":
      englishPage();
      return true;
    case "#/english/letters":
      englishLettersPage();
      return true;
    case "#/english/sounds":
      englishSoundsPage();
      return true;
    case "#/english/vocab":
      englishVocabPage();
      return true;
    case "#/english/numbers":
      englishNumbersPage();
      return true;
    case "#/english/sentences":
      englishSentencesPage();
      return true;
    case "#/english/grammar":
      englishGrammarPage();
      return true;
    case "#/english/games":
      englishGamesPage();
      return true;
    case "#/english/path":
      englishPathPage();
      return true;
    default:
      return false;
  }
}
/* tech.js — أقسام تعليمية عربية RTL: لغات البرمجة، البرمجة وأدواتها، الذكاء الاصطناعي، علوم الحاسوب، المجال الرقمي، الأدوات الحديثة.
   يعتمد على الدوال العامة: page(title, html) و esc و speak و go. */
function techE(s){return typeof esc==="function"?esc(String(s==null?"":s)):String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function techSpeakBtn(text,label){return '<button class="btn" type="button" onclick="speak(\''+techE(String(text).replace(/'/g,""))+'\')">'+techE(label||"🔊 اسمع النطق")+"</button>";}
function techList(items){return "<ul>"+items.map(function(x){return "<li>"+x+"</li>";}).join("")+"</ul>";}
function techSteps(items){return "<ol>"+items.map(function(x){return "<li>"+x+"</li>";}).join("")+"</ol>";}

/* ================= تعلّم البرمجة: 18 لغة ================= */
var TECH_LANGS=[
{n:"HTML",p:"إتش تي إم إل",f:"web",d:"لغة ترميز تبني هيكل صفحات الويب: العناوين والفقرات والصور والروابط والأزرار. هي أول ما يتعلمه أي مطوّر ويب، وليست لغة برمجة بالمعنى الكامل لأنها تصف المحتوى ولا تنفّذ منطقاً.",u:"بناء صفحات ومواقع الويب، هيكل المتاجر والمدونات وصفحات الهبوط. عملها: مطوّر واجهات أمامية (Front-End).",fo:"تيم بيرنرز-لي (Tim Berners-Lee)",y:1993,lv:"سهلة جداً — بداية مثالية",c:'<h1>مرحباً بالعالم</h1>\n<p>هذه أول صفحة لي</p>',url:"https://developer.mozilla.org/en-US/docs/Web/HTML"},
{n:"CSS",p:"سي إس إس",f:"web",d:"لغة تنسيق تتحكم في شكل صفحات الويب: الألوان والخطوط والمسافات والتخطيط والحركات، وتجعل الموقع جميلاً ومتجاوباً مع الجوال والحاسوب.",u:"تصميم واجهات المواقع والتطبيقات، التجاوب مع الشاشات، الرسوم المتحركة. عملها: مطوّر واجهات ومصمم ويب.",fo:"هاكون فيوم لي (Håkon Wium Lie)",y:1996,lv:"سهلة إلى متوسطة",c:"h1 {\n  color: teal;\n  text-align: center;\n}",url:"https://developer.mozilla.org/en-US/docs/Web/CSS"},
{n:"JavaScript",p:"جافا سكربت",f:"web mobile",d:"لغة البرمجة الأساسية للويب؛ تجعل الصفحات تفاعلية: الأزرار والقوائم والخرائط والألعاب، وتعمل أيضاً على الخوادم بـ Node.js وفي تطبيقات الجوال.",u:"مواقع تفاعلية، تطبيقات ويب وجوال، خوادم، ألعاب متصفح. عملها: مطوّر ويب شامل (Full Stack).",fo:"بريندان آيك (Brendan Eich)",y:1995,lv:"متوسطة — الأهم للويب",c:'const name = "عبدالله";\nconsole.log("مرحباً " + name);',url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript"},
{n:"Python",p:"بايثون",f:"web data systems",d:"لغة سهلة القراءة تشبه الإنجليزية البسيطة، وهي الأشهر في الذكاء الاصطناعي وتحليل البيانات والأتمتة، ومناسبة جداً للمبتدئين.",u:"ذكاء اصطناعي، تحليل بيانات، أتمتة، مواقع، سكربتات. عملها: مهندس بيانات وذكاء اصطناعي ومطوّر.",fo:"غيدو فان روسوم (Guido van Rossum)",y:1991,lv:"سهلة — أفضل بداية للمنطق",c:'name = "عبدالله"\nprint("مرحباً", name)',url:"https://www.python.org"},
{n:"Java",p:"جافا",f:"mobile systems web",d:"لغة قوية تعمل على كل الأنظمة بمبدأ «اكتب مرة وشغّل في أي مكان»، وتُستخدم في تطبيقات أندرويد والأنظمة البنكية والحكومية الضخمة.",u:"تطبيقات أندرويد، أنظمة بنوك وشركات، خوادم. عملها: مطوّر أندرويد وأنظمة مؤسسات.",fo:"جيمس غوسلينغ (James Gosling)",y:1995,lv:"متوسطة إلى صعبة",c:'public class Main {\n  public static void main(String[] args) {\n    System.out.println("مرحباً");\n  }\n}',url:"https://www.java.com"},
{n:"C",p:"سي",f:"systems",d:"أمّ لغات البرمجة الحديثة؛ قريبة من عتاد الحاسوب وسريعة جداً، وبُنيت بها أنظمة التشغيل مثل لينكس، وتعلّمها يفهمك كيف يعمل الحاسوب من الداخل.",u:"أنظمة تشغيل، برامج مدمجة، متحكمات دقيقة، محركات. عملها: مهندس أنظمة وبرمجيات مدمجة.",fo:"دينيس ريتشي (Dennis Ritchie)",y:1972,lv:"صعبة — لكنها الأساس",c:'#include <stdio.h>\nint main() {\n  printf("مرحباً\\n");\n  return 0;\n}',url:"https://en.cppreference.com/w/c"},
{n:"C++",p:"سي بلس بلس",f:"systems mobile",d:"تطوير للغة C أضاف البرمجة كائنية التوجه، وهي لغة الأداء العالي: الألعاب الكبيرة والمتصفحات وأنظمة التداول.",u:"ألعاب، محركات رسومية، متصفحات، أنظمة سريعة. عملها: مطوّر ألعاب وأنظمة.",fo:"بيارنه ستروستروب (Bjarne Stroustrup)",y:1985,lv:"صعبة",c:'#include <iostream>\nint main() {\n  std::cout << "مرحباً";\n}',url:"https://isocpp.org"},
{n:"C#",p:"سي شارب",f:"web mobile systems",d:"لغة مايكروسوفت الحديثة، سهلة نسبياً وقوية، تُستخدم في تطبيقات ويندوز والويب وألعاب Unity الشهيرة.",u:"ألعاب Unity، تطبيقات ويندوز وويب، أنظمة شركات. عملها: مطوّر ألعاب و .NET.",fo:"أندرس هيلسبرغ (Anders Hejlsberg)",y:2000,lv:"متوسطة",c:'using System;\nConsole.WriteLine("مرحباً");',url:"https://learn.microsoft.com/en-us/dotnet/csharp/"},
{n:"PHP",p:"بي إتش بي",f:"web",d:"لغة خوادم الويب التي تشغّل نسبة ضخمة من مواقع الإنترنت، ومنها ووردبريس، وسهلة البدء لصنع مواقع ديناميكية مع قواعد بيانات.",u:"مواقع ومتاجر، ووردبريس، لوحات تحكم. عملها: مطوّر خلفيات ويب (Back-End).",fo:"راسموس ليردورف (Rasmus Lerdorf)",y:1995,lv:"سهلة إلى متوسطة",c:'<?php\necho "مرحباً بالعالم";\n?>',url:"https://www.php.net"},
{n:"TypeScript",p:"تايب سكربت",f:"web mobile",d:"نسخة مطوّرة من JavaScript تضيف «الأنواع» فتكتشف الأخطاء قبل التشغيل، وهي اختيار الشركات الكبيرة لبناء تطبيقات ويب ضخمة بأمان.",u:"تطبيقات ويب كبيرة، Angular وReact، خوادم Node. عملها: مطوّر ويب محترف.",fo:"أندرس هيلسبرغ (Anders Hejlsberg) في مايكروسوفت",y:2012,lv:"متوسطة — بعد JavaScript",c:'const name: string = "عبدالله";\nconsole.log("مرحباً " + name);',url:"https://www.typescriptlang.org"},
{n:"Go",p:"غو (غولانغ)",f:"systems web",d:"لغة من غوغل سريعة وبسيطة، مصممة للخوادم والخدمات السحابية التي تخدم ملايين المستخدمين، وبها بُنيت أدوات مثل Docker.",u:"خوادم، خدمات سحابية، أدوات شبكات. عملها: مهندس خلفيات وبنية تحتية.",fo:"روبرت غريسيمر وروب بايك وكين تومسون (Robert Griesemer, Rob Pike, Ken Thompson)",y:2009,lv:"متوسطة",c:'package main\nimport "fmt"\nfunc main() {\n  fmt.Println("مرحباً")\n}',url:"https://go.dev"},
{n:"Rust",p:"راست",f:"systems",d:"لغة حديثة تجمع سرعة C++ مع أمان عالٍ يمنع كثيراً من الأخطاء والثغرات، ويحبها المبرمجون لبناء أنظمة موثوقة.",u:"أنظمة تشغيل، متصفحات، أدوات سريعة، بلوك تشين. عملها: مهندس أنظمة وأمن.",fo:"غرايدون هور (Graydon Hoare)",y:2010,lv:"صعبة",c:'fn main() {\n    println!("مرحباً");\n}',url:"https://www.rust-lang.org"},
{n:"Swift",p:"سويفت",f:"mobile",d:"لغة آبل الرسمية لبناء تطبيقات آيفون وآيباد وماك، حديثة وآمنة وسهلة نسبياً مقارنة بسابقتها Objective-C.",u:"تطبيقات iOS وmacOS وساعات آبل. عملها: مطوّر آيفون.",fo:"كريس لاتنر (Chris Lattner) في آبل",y:2014,lv:"متوسطة",c:'let name = "عبدالله"\nprint("مرحباً \\(name)")',url:"https://www.swift.org"},
{n:"Kotlin",p:"كوتلن",f:"mobile web",d:"اللغة المفضلة رسمياً لتطبيقات أندرويد من غوغل، مختصرة وآمنة وتعمل مع Java، وتُستخدم أيضاً في الخوادم.",u:"تطبيقات أندرويد، خوادم، تطبيقات مشتركة. عملها: مطوّر أندرويد.",fo:"أندريه بريسلاف وفريق JetBrains (Andrey Breslav, JetBrains)",y:2011,lv:"متوسطة",c:'fun main() {\n    println("مرحباً")\n}',url:"https://kotlinlang.org"},
{n:"Dart",p:"دارت",f:"mobile web",d:"لغة غوغل التي يعمل بها إطار Flutter لبناء تطبيق واحد يعمل على أندرويد وآيفون والويب معاً من كود واحد.",u:"تطبيقات جوال عبر Flutter، ويب، سطح مكتب. عملها: مطوّر تطبيقات Flutter.",fo:"لارس باك وكاسبر لوند (Lars Bak, Kasper Lund)",y:2011,lv:"سهلة إلى متوسطة",c:'void main() {\n  print("مرحباً");\n}',url:"https://dart.dev"},
{n:"Ruby",p:"روبي",f:"web",d:"لغة أنيقة صُممت لسعادة المبرمج، اشتهرت بإطار Ruby on Rails الذي يبني المواقع والمتاجر بسرعة كبيرة.",u:"مواقع ومتاجر سريعة التطوير، شركات ناشئة. عملها: مطوّر ويب Rails.",fo:"يوكيهيرو ماتسوموتو (Yukihiro Matsumoto)",y:1995,lv:"سهلة إلى متوسطة",c:'name = "عبدالله"\nputs "مرحباً #{name}"',url:"https://www.ruby-lang.org"},
{n:"SQL",p:"إس كيو إل (سيكول)",f:"data web",d:"لغة التعامل مع قواعد البيانات: تخزين البيانات واسترجاعها وتعديلها وتحليلها، ولا غنى عنها لأي مطوّر أو محلل بيانات.",u:"قواعد بيانات المواقع والتطبيقات، تقارير وتحليل. عملها: محلل بيانات ومطوّر خلفيات.",fo:"دونالد تشامبرلين وريموند بويس (Donald Chamberlin, Raymond Boyce)",y:1974,lv:"سهلة إلى متوسطة",c:"SELECT name, city\nFROM users\nWHERE city = 'الرياض';",url:"https://www.iso.org/standard/76583.html"},
{n:"R",p:"آر",f:"data",d:"لغة متخصصة في الإحصاء وتحليل البيانات ورسم الرسوم البيانية، يحبها الباحثون ومحللو البيانات في الجامعات والشركات.",u:"إحصاء، تحليل بيانات، أبحاث، تصوير بيانات. عملها: محلل وعالم بيانات.",fo:"روس إيهاكا وروبرت جنتلمان (Ross Ihaka, Robert Gentleman)",y:1993,lv:"متوسطة",c:'x <- c(10, 20, 30)\nprint(mean(x))',url:"https://www.r-project.org"}
];
var techLangField="all", techLangQuery="";
function techLangCards(){
  var list=TECH_LANGS.filter(function(L){
    var okF=techLangField==="all"||(" "+L.f+" ").indexOf(" "+techLangField+" ")>-1;
    var q=techLangQuery.trim().toLowerCase();
    var okQ=!q||(L.n+" "+L.p+" "+L.d+" "+L.u+" "+L.fo).toLowerCase().indexOf(q)>-1;
    return okF&&okQ;
  });
  if(!list.length)return '<div class="box">لا توجد لغة مطابقة لبحثك. جرّب كلمة أخرى أو اختر «الكل».</div>';
  return '<div class="grid">'+list.map(function(L){
    return '<div class="card"><h3 dir="ltr" style="text-align:right">'+techE(L.n)+' <span class="badge">'+techE(L.p)+'</span></h3>'
    +'<p>'+techE(L.d)+'</p>'
    +'<p><b>استخداماتها وعملها:</b> '+techE(L.u)+'</p>'
    +'<p><b>المؤسس:</b> '+techE(L.fo)+'<br><b>سنة الظهور:</b> '+L.y+'<br><b>الصعوبة:</b> '+techE(L.lv)+'</p>'
    +'<p class="muted">مثال صغير:</p><pre dir="ltr" style="text-align:left;overflow:auto">'+techE(L.c)+'</pre>'
    +'<p>'+techSpeakBtn(L.p,"🔊 نطق الاسم")+' <a class="btn" href="'+techE(L.url)+'" target="_blank" rel="noopener">الموقع الرسمي</a></p></div>';
  }).join("")+"</div>";
}
function techSetLangField(f){techLangField=f;var el=document.getElementById("techLangList");if(el)el.innerHTML=techLangCards();}
function techSearchLang(v){techLangQuery=v;var el=document.getElementById("techLangList");if(el)el.innerHTML=techLangCards();}
function languagesPage(){
  techLangField="all";techLangQuery="";
  var html='<div class="box"><p>هنا <b>'+TECH_LANGS.length+' لغة</b> هي الأشهر في سوق العمل. لا تتعلمها كلها! اختر لغة واحدة حسب هدفك: للويب ابدأ بـ HTML ثم CSS ثم JavaScript، وللبيانات والذكاء الاصطناعي ابدأ بـ Python، وللجوال اختر Dart مع Flutter أو Kotlin أو Swift. ابحث بالاسم أو صفِّ حسب المجال:</p>'
  +'<p><input type="search" placeholder="ابحث عن لغة… مثال: بايثون أو Python" oninput="techSearchLang(this.value)" style="width:100%;padding:10px;border-radius:10px"></p>'
  +'<p><button class="btn" onclick="techSetLangField(\'all\')">الكل</button> <button class="btn" onclick="techSetLangField(\'web\')">🌐 ويب</button> <button class="btn" onclick="techSetLangField(\'mobile\')">📱 جوال</button> <button class="btn" onclick="techSetLangField(\'systems\')">⚙️ أنظمة</button> <button class="btn" onclick="techSetLangField(\'data\')">📊 بيانات</button></p></div>'
  +'<div id="techLangList">'+techLangCards()+"</div>";
  return page("تعلّم البرمجة — لغات البرمجة",html);
}

/* ================= ما هي البرمجة وأدواتها ================= */
var TECH_TOOLS9=[
{n:"محرر الأكواد VS Code",d:"البرنامج الذي تكتب فيه الكود، مثل «دفتر ذكي» يلوّن الكلمات وينبّهك للأخطاء ويقترح الإكمال. مجاني من مايكروسوفت وهو الأشهر عالمياً.",h:"ثبّته من موقعه، افتح مجلد مشروعك، أنشئ ملفاً مثل index.html وابدأ الكتابة؛ الإضافات (Extensions) تضيف دعم كل لغة."},
{n:"المتصفح وأدوات المطوّر DevTools",d:"كروم أو إيدج لعرض موقعك، وداخله أدوات فحص (F12) ترى بها الأخطاء وتجرّب تعديل الشكل مباشرة قبل تثبيته في الكود.",h:"افتح صفحتك واضغط F12: تبويب Console يعرض الأخطاء، وElements يفحص العناصر والتنسيقات."},
{n:"الطرفية Terminal",d:"نافذة أوامر نصية تأمر بها الحاسوب مباشرة: تشغيل البرامج وتثبيت الحزم وإدارة الملفات بسرعة أكبر من الفأرة.",h:"أوامر البداية: cd للتنقل بين المجلدات، ls أو dir للعرض، mkdir لإنشاء مجلد، ثم تشغيل ملفك بأمر لغته."},
{n:"Git — إدارة النسخ",d:"نظام يحفظ تاريخ مشروعك خطوة بخطوة، فتستطيع الرجوع لأي نسخة سابقة وتجربة أفكار جديدة دون خوف من إفساد العمل.",h:"git init لبدء المشروع، git add . لتجهيز التغييرات، git commit -m \"وصف\" لحفظ نسخة، وgit log لعرض التاريخ."},
{n:"GitHub — منصة المشاريع",d:"موقع يستضيف مشاريع Git على الإنترنت: نسخة احتياطية، مشاركة مع فريق، ومعرض أعمال يراه أصحاب العمل عند التوظيف.",h:"أنشئ حساباً ومستودعاً (Repository)، اربطه بمشروعك بـ git remote، ثم git push لرفع عملك."},
{n:"Node.js ومدير الحزم npm",d:"Node يشغّل JavaScript خارج المتصفح على الخوادم وحاسوبك، وnpm مكتبة ضخمة تحمّل منها أدوات جاهزة بأمر واحد بدل كتابتها من الصفر.",h:"ثبّت Node من موقعه، ثم npm init لبدء مشروع وnpm install اسم-الحزمة لإضافة مكتبة."},
{n:"مفسّر Python وبيئاته",d:"المفسّر هو من يقرأ كود بايثون وينفّذه سطراً سطراً، وpip مدير حزمه لتحميل مكتبات الذكاء الاصطناعي والبيانات.",h:"ثبّت Python من python.org مع تفعيل خيار PATH، شغّل ملفك بـ python main.py، وحمّل المكتبات بـ pip install."},
{n:"قواعد البيانات (SQLite / MySQL)",d:"مكان منظم لحفظ بيانات موقعك: المستخدمون والمنتجات والطلبات، بدل ضياعها في ملفات مبعثرة. SQLite خفيفة للبداية وMySQL للمواقع الكبيرة.",h:"صمّم جداول (مستخدمون، منتجات)، وتعامل معها بلغة SQL: إدخال INSERT واستعلام SELECT وتعديل UPDATE."},
{n:"Postman — اختبار الواجهات API",d:"أداة ترسل طلبات لخوادم وواجهات برمجية (API) وتفحص ردودها، لتتأكد أن موقعك أو تطبيقك يتحدث مع الخادم بشكل صحيح قبل ربط الواجهة.",h:"اختر نوع الطلب GET أو POST، ضع الرابط، اضغط Send، واقرأ الرد بصيغة JSON وحالة النجاح 200."}
];
function programmingPage(){
  var html=""
  +'<div class="box"><h3>ما هي البرمجة ببساطة؟</h3><p>البرمجة هي كتابة تعليمات دقيقة ومرتبة يفهمها الحاسوب لينفّذ مهمة: فتح صفحة، حساب مجموع، إرسال رسالة، أو تشغيل لعبة. أنت «المترجم» بين فكرة الإنسان ولغة الآلة: تفكّر في الحل خطوة خطوة (خوارزمية)، ثم تكتبه بلغة برمجة، فينفّذه الحاسوب بسرعة ودقة دون أن يملّ أو ينسى. كل تطبيق في جوالك وكل موقع وماكينة صراف وسيارة حديثة يعمل ببرامج كتبها مبرمجون.</p>'
  +'<p><b>مثال من الحياة:</b> وصفة الطبخ تشبه البرنامج: مقادير (بيانات)، وخطوات مرتبة (تعليمات)، وشروط «إذا غلى الماء أضف الملح» (شرط)، وتكرار «قلّب حتى ينضج» (حلقة تكرار). البرمجة هي تحويل أي مهمة إلى وصفة بهذا الوضوح.</p></div>'
  +'<div class="box"><h3>كيف يفهم الحاسوب كلامنا؟</h3>'+techSteps([
    "<b>تكتب الكود</b> بلغة يفهمها الإنسان مثل Python أو JavaScript.",
    "<b>المترجم أو المفسّر</b> يحوّل كودك إلى لغة الآلة: أصفار وواحدات (النظام الثنائي Binary) لأن دوائر الحاسوب الكهربائية تفهم حالتين فقط: تيار موجود (1) أو غير موجود (0).",
    "<b>المعالج CPU</b> ينفّذ التعليمات واحدة تلو الأخرى مليارات المرات في الثانية، ويخزّن النتائج المؤقتة في الذاكرة RAM.",
    "<b>النتيجة تظهر لك</b> على الشاشة أو تُحفظ في ملف أو قاعدة بيانات. وإذا أخطأت في تعليمة ظهر «خطأ برمجي Bug» وهو أمر طبيعي يصلحه كل مبرمج يومياً."
  ])+'</div>'
  +'<div class="box"><h3>المفاهيم الأساسية في كل لغة</h3><div class="grid">'
  +[["المتغيرات Variables","صناديق تخزّن قيماً: الاسم والعمر والسعر، وتتغير أثناء التشغيل."],
     ["أنواع البيانات","نصوص وأرقام وقيم منطقية (صح/خطأ) وقوائم، ولكل نوع تعامل مختلف."],
     ["الشروط if / else","اتخاذ قرار: إذا تحقق الشرط نفّذ هذا، وإلا نفّذ ذاك."],
     ["حلقات التكرار Loops","تكرار عمل مرات كثيرة دون إعادة كتابته، مثل طباعة أسماء ألف طالب."],
     ["الدوال Functions","قطع كود لها اسم تستدعيها عند الحاجة، فلا تكرر نفسك."],
     ["القوائم والمصفوفات","تخزين عناصر كثيرة مرتبة: أسماء، أسعار، منتجات."],
     ["الكائنات والكلاسات OOP","تنظيم الكود كأشياء لها خصائص وأفعال: سيارة لها لون وتتحرك."],
     ["الخوارزمية Algorithm","خطة الحل خطوة خطوة قبل كتابة أي كود؛ هي قلب البرمجة الحقيقي."]]
    .map(function(c){return '<div class="card"><h4>'+c[0]+"</h4><p>"+c[1]+"</p></div>";}).join("")
  +'</div></div>'
  +'<h3>أدوات المبرمج التسع الأساسية</h3><div class="grid">'
  +TECH_TOOLS9.map(function(t,i){return '<div class="card"><h4>'+(i+1)+". "+techE(t.n)+'</h4><p>'+techE(t.d)+'</p><p><b>كيف تبدأ بها:</b> '+techE(t.h)+"</p></div>";}).join("")
  +'</div>'
  +'<div class="box"><h3>عدّة المبتدئ: خطوات البدء العملية</h3>'+techSteps([
    "اختر هدفاً واحداً واضحاً (موقع شخصي، تطبيق جوال، تحليل بيانات) ولغة واحدة تناسبه من قسم «تعلّم البرمجة».",
    "ثبّت محرر VS Code ومتصفحاً حديثاً، وأنشئ مجلداً لمشاريعك.",
    "تعلّم الأساسيات بالترتيب: المتغيرات، الشروط، الحلقات، الدوال، القوائم — مع تطبيق صغير بعد كل درس.",
    "ابنِ مشروعاً صغيراً كاملاً (آلة حاسبة، صفحة شخصية، قائمة مهام) فالمشاريع تثبّت التعلم أكثر من المشاهدة.",
    "أنشئ حساب GitHub وارفع مشاريعك أولاً بأول؛ هذا معرض أعمالك المستقبلي.",
    "تدرّب ساعة يومياً بانتظام خير من عشر ساعات مرة في الشهر، ودوّن أخطاءك وحلولها.",
    "شارك في مجتمع مبرمجين واسأل بذكاء: اشرح المشكلة وما جرّبته ورسالة الخطأ كاملة."
  ])+'<p class="muted">تذكّر: لا تحتاج حاسوباً غالياً للبداية؛ أي جهاز عادي أو حتى جوال مع محرر أكواد يكفي لأشهرك الأولى.</p></div>';
  return page("ما هي البرمجة وأدواتها",html);
}

/* ================= تعرّف عن البرمجة ================= */
function aboutProgrammingPage(){
  var timeline=[
    ["1843","آدا لوفلايس (Ada Lovelace) تكتب أول خوارزمية في التاريخ لآلة تحليلية لم تُبنَ بعد، فتُلقَّب بأول مبرمجة."],
    ["1936","آلان تورينغ (Alan Turing) يضع الأساس النظري للحاسوب الحديث وآلة تورينغ."],
    ["1957","ظهور FORTRAN أول لغة برمجة عالية المستوى واسعة الانتشار للحسابات العلمية."],
    ["1969–1973","ولادة نظام يونكس ولغة C في مختبرات بل، وهما أساس معظم الأنظمة حتى اليوم."],
    ["1989–1991","تيم بيرنرز-لي يخترع الويب وHTML، وغيدو فان روسوم يطلق Python."],
    ["1995","عام الانفجار: Java وJavaScript وPHP تظهر وتبدأ ثورة الإنترنت."],
    ["2007–2008","الآيفون ثم متاجر التطبيقات تفتح باب برمجة الجوال لملايين المطورين."],
    ["2012–اليوم","الذكاء الاصطناعي العميق والحوسبة السحابية ومساعدات البرمجة الذكية تغيّر المهنة بسرعة."]
  ];
  var types=[
    ["برمجة الويب","مواقع ومتاجر وتطبيقات متصفح: واجهات أمامية وخلفيات وقواعد بيانات."],
    ["برمجة الجوال","تطبيقات أندرويد وآيفون أصلية أو مشتركة بـ Flutter وReact Native."],
    ["برمجة الأنظمة","أنظمة تشغيل ومتصفحات وأدوات سريعة قريبة من العتاد."],
    ["الذكاء الاصطناعي والبيانات","نماذج تتعلم من البيانات: تنبؤ وتصنيف وتوليد نصوص وصور."],
    ["برمجة الألعاب","محركات مثل Unity وUnreal: رسوم وفيزياء وذكاء شخصيات."],
    ["البرمجيات المدمجة وإنترنت الأشياء","برمجة الأجهزة: سيارات وطائرات وأجهزة منزلية ذكية وحساسات."],
    ["الأمن السيبراني","حماية الأنظمة واكتشاف الثغرات واختبار الاختراق الأخلاقي."],
    ["الأتمتة والسكربتات","برامج صغيرة تنجز مهام متكررة: تقارير ونسخ احتياطي وتنبيهات."]
  ];
  var careers=[
    ["مطوّر واجهات أمامية","يبني ما يراه المستخدم في الموقع والتطبيق."],
    ["مطوّر خلفيات","يبني الخوادم وقواعد البيانات والواجهات البرمجية API."],
    ["مطوّر شامل Full Stack","يجمع الواجهات والخلفيات معاً."],
    ["مطوّر تطبيقات جوال","أندرويد وآيفون وFlutter."],
    ["مهندس بيانات / عالم بيانات","يجمع البيانات وينظّفها ويحلّلها ويبني نماذج تنبؤ."],
    ["مهندس ذكاء اصطناعي","يبني ويدرّب نماذج التعلم الآلي واللغة."],
    ["مهندس DevOps وسحابة","ينشر التطبيقات ويدير الخوادم والأتمتة."],
    ["مهندس أمن سيبراني","يحمي الأنظمة ويختبر ثغراتها."],
    ["مختبر جودة QA","يختبر البرامج ويكتشف الأخطاء قبل المستخدم."],
    ["عمل حر Freelance","مشاريع لعملاء عبر منصات أو مباشرة، من أي مكان."]
  ];
  var myths=[
    ["«البرمجة للعباقرة فقط»","خرافة: هي مهارة تُبنى بالممارسة اليومية مثل أي حرفة، وأغلب المبرمجين بدأوا من الصفر."],
    ["«لازم أكون قوياً في الرياضيات»","تحتاج منطقاً وحساباً أساسياً في معظم المجالات؛ الرياضيات المتقدمة لمجالات محددة كالذكاء الاصطناعي والألعاب."],
    ["«أتعلم كل اللغات لأنجح»","الصحيح: أتقن لغة واحدة ومفاهيمها، وستتعلم غيرها في أيام لأن المفاهيم واحدة."],
    ["«الذكاء الاصطناعي سيستبدل المبرمجين»","هو أداة تسرّع المبرمج الذي يفهم الأساسيات ويراجع الناتج؛ الفهم والتصميم وحل المشكلات تبقى بشرية."],
    ["«أحتاج شهادة جامعية حتماً»","الشهادة تساعد، لكن سوق البرمجة يحكم على المشاريع والمهارة العملية ومعرض الأعمال."],
    ["«سأصبح محترفاً في شهر»","الأساسيات في أسابيع، والاحتراف رحلة أشهر وسنوات من المشاريع الحقيقية."]
  ];
  var html='<div class="box"><p>البرمجة ليست مجرد كتابة أكواد؛ هي مهنة العصر التي تبني كل ما حولك الرقمي، وباب واسع للعمل الحر والوظائف عن بُعد وبناء منتجاتك الخاصة. هنا قصتها وأنواعها وفرصها وكيف تبدأها بلا أوهام.</p></div>'
  +'<h3>خط زمني: تاريخ البرمجة</h3><div class="grid">'+timeline.map(function(t){return '<div class="card"><span class="badge">'+t[0]+"</span><p>"+t[1]+"</p></div>";}).join("")+"</div>"
  +'<h3>أنواع البرمجة ومجالاتها</h3><div class="grid">'+types.map(function(t){return '<div class="card"><h4>'+t[0]+"</h4><p>"+t[1]+"</p></div>";}).join("")+"</div>"
  +'<h3>الوظائف والمسارات المهنية</h3><div class="grid">'+careers.map(function(t){return '<div class="card"><h4>'+t[0]+"</h4><p>"+t[1]+"</p></div>";}).join("")+"</div>"
  +'<h3>خرافات شائعة وحقيقتها</h3><div class="grid">'+myths.map(function(t){return '<div class="card"><h4>'+t[0]+"</h4><p>"+t[1]+"</p></div>";}).join("")+"</div>"
  +'<div class="box"><h3>كيف تبدأ من الصفر؟ خطة واقعية</h3>'+techSteps([
    "<b>الشهر الأول:</b> أساسيات لغة واحدة (HTML/CSS/JavaScript للويب أو Python للبيانات) مع تمارين يومية قصيرة.",
    "<b>الشهر الثاني:</b> مشاريع صغيرة كاملة: صفحة شخصية، آلة حاسبة، قائمة مهام، ورفعها على GitHub.",
    "<b>الشهر الثالث:</b> أدوات المهنة: Git وGitHub وقواعد البيانات وواجهات API، ومشروع أكبر يجمعها.",
    "<b>بعدها:</b> اختر تخصصاً (ويب/جوال/بيانات/أمن) وتعمّق فيه، وابنِ معرض أعمال من 3–5 مشاريع حقيقية.",
    "<b>ثم:</b> قدّم على تدريب أو مشاريع حرة صغيرة، واستمر في التعلم؛ فالمجال يتجدد دائماً."
  ])+'<p>القاعدة الذهبية: <b>ساعة تطبيق يومياً</b> تصنع مبرمجاً، ومشاهدة الدروس وحدها لا تصنع شيئاً.</p></div>';
  return page("تعرّف عن البرمجة",html);
}

/* ================= تعلّم الذكاء الاصطناعي ================= */
function aiPage(){
  var stages=[
    ["المرحلة 0: الأساس قبل الذكاء","لغة Python جيداً (متغيرات، دوال، قوائم، ملفات)، ورياضيات خفيفة عملية: جبر خطي (مصفوفات ومتجهات)، احتمالات وإحصاء، ومشتقات بفكرة عامة. لا تغرق في النظري؛ تعلّم ما تحتاجه أثناء التطبيق.","مشروع: سكربت بايثون يحلّل درجات طلاب ويحسب المتوسط والأعلى والأدنى."],
    ["المرحلة 1: التعامل مع البيانات","مكتبات NumPy للأرقام والمصفوفات، وPandas لجداول البيانات وتنظيفها، وMatplotlib للرسوم البيانية. البيانات النظيفة نصف نجاح أي نموذج.","مشروع: تحليل ملف مبيعات CSV واستخراج أكثر المنتجات مبيعاً ورسمه بيانياً."],
    ["المرحلة 2: التعلم الآلي ML","تعليم الحاسوب من أمثلة بدل قواعد جاهزة: التصنيف (هل الرسالة مزعجة؟)، والانحدار (توقع سعر)، والتجميع (تقسيم العملاء). أداتك: Scikit-learn.","مشروع: نموذج يتوقع سعر منزل من مساحته وموقعه، وآخر يصنّف رسائل مزعجة."],
    ["المرحلة 3: التعلم العميق DL","شبكات عصبية بطبقات كثيرة تتعلم من الصور والصوت والنصوص. أدواتك: PyTorch أو TensorFlow، وفهم الشبكات الالتفافية CNN للصور والمتكررة للنصوص.","مشروع: نموذج يتعرف على أرقام مكتوبة بخط اليد أو يميّز صور القطط والكلاب."],
    ["المرحلة 4: نماذج اللغة الكبيرة LLM","نماذج مثل GPT وClaude وGemini تدرّبت على نصوص ضخمة فتفهم وتكتب وتبرمج. تعلّم: كتابة الأوامر Prompting، واستدعاء الواجهات API، وبناء روبوتات محادثة، وتقنية RAG لربط النموذج بملفاتك الخاصة.","مشروع: مساعد ذكي يجيب عن أسئلة من ملف PDF خاص بك باستخدام RAG."],
    ["المرحلة 5: النشر والاحتراف","تحويل النموذج إلى منتج: واجهة ويب بـ Streamlit أو FastAPI، نشر على السحابة، مراقبة الجودة والتكلفة، وأخلاقيات الذكاء الاصطناعي وخصوصية البيانات.","مشروع: نشر نموذجك كصفحة ويب يستخدمها الناس فعلياً ومشاركة رابطها."]
  ];
  var concepts=[
    ["الذكاء الاصطناعي AI","المظلة الكبيرة: أي نظام يحاكي ذكاء الإنسان في الفهم والقرار والتوليد."],
    ["التعلم الآلي ML","فرع يتعلم فيه النموذج أنماطاً من البيانات بدل برمجته بقواعد يدوية."],
    ["التعلم العميق DL","فرع من ML يستخدم شبكات عصبية عميقة، وهو محرك ثورة الصور والصوت واللغة."],
    ["نماذج اللغة LLM","نماذج عميقة ضخمة متخصصة في النصوص: محادثة وكتابة وترجمة وبرمجة."],
    ["البيانات والتدريب","النموذج يتدرب على أمثلة كثيرة فيضبط «أوزانه» حتى تقل أخطاؤه؛ جودة البيانات تحدد جودة الناتج."],
    ["الذكاء التوليدي","إنتاج محتوى جديد: نصوص وصور وفيديو وأكواد، بدل التصنيف فقط."],
    ["الهلوسة Hallucination","قد يخترع النموذج معلومات بثقة؛ لذلك راجع المخرجات المهمة دائماً ولا تثق عمياء."],
    ["الوكلاء Agents","أنظمة ذكية تخطط وتنفّذ خطوات متعددة بأدوات خارجية لإنجاز مهمة كاملة."]
  ];
  var tools=[
    ["Python + Jupyter","بيئة التجريب التفاعلية الأشهر لعلماء البيانات."],
    ["Scikit-learn","مكتبة التعلم الآلي الكلاسيكي للمبتدئين والمحترفين."],
    ["PyTorch","إطار التعلم العميق المفضل في البحث والشركات."],
    ["Hugging Face","منصة النماذج الجاهزة المفتوحة: تحميل وتجربة آلاف النماذج."],
    ["Google Colab","حاسوب سحابي مجاني ببطاقة رسومية لتجربة النماذج من المتصفح."],
    ["LangChain","بناء تطبيقات فوق نماذج اللغة وربطها ببياناتك وأدواتك."],
    ["Streamlit","تحويل نموذجك إلى صفحة ويب تفاعلية بسطور بايثون قليلة."],
    ["Kaggle","منصة مسابقات ومجموعات بيانات للتدرب والمنافسة عالمياً."]
  ];
  var projects=["مصنّف رسائل مزعجة (Spam) من نص الرسالة.","متوقّع أسعار سيارات أو منازل من مواصفاتها.","متعرّف على الوجوه أو الأرقام المكتوبة بخط اليد.","روبوت محادثة يجيب عن أسئلة قناتك أو متجرك من ملفاتك (RAG).","ملخّص مقالات وفيديوهات طويلة تلقائياً.","مولّد عناوين وأوصاف لفيديوهات يوتيوب بأسلوبك.","نظام توصية يقترح فيديوهات أو منتجات حسب ذوق المستخدم.","مترجم ومصحّح نصوص عربي فوري بواجهة ويب."];
  var html='<style>.modern{border-radius:28px;padding:22px;background:linear-gradient(135deg,rgba(0,255,200,.16),rgba(0,140,255,.12),rgba(255,200,0,.10));border:1px solid rgba(0,255,200,.45);box-shadow:0 18px 45px rgba(0,0,0,.35);backdrop-filter:blur(10px)}.modern-card{border-radius:26px;padding:20px;background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.03));border:1px solid rgba(0,255,200,.35);box-shadow:0 14px 35px rgba(0,0,0,.30);transition:.25s}.modern-card:hover{border-color:gold;box-shadow:0 0 0 1px rgba(245,197,66,.35),0 14px 35px rgba(0,0,0,.30)}</style><div class="modern"><div>✨ ما هو الذكاء الاصطناعي؟</div><div id="aiType" style="min-height:76px;font-size:24px;font-weight:900;line-height:1.9"></div><p class="muted">اقرأ الكتابة وهي تُكتب أمامك… ثم أكمل الخارطة تحتها</p></div><div class="modern" style="margin-top:16px"><p>الذكاء الاصطناعي ليس سحراً ولا يحتاج عبقرية؛ هو <b>برمجة + بيانات + رياضيات عملية</b>، ويُبنى مرحلة فوق مرحلة. هذه خارطة طريق مفصلة من الصفر حتى نشر منتج ذكي حقيقي، وكل مرحلة تنتهي بمشروع تطبّقه بيدك.</p></div>'
  +'<h3>خارطة الطريق مرحلة مرحلة</h3><div class="grid">'+stages.map(function(s){return '<div class="modern-card"><h4>'+s[0]+"</h4><p>"+s[1]+'</p><p><b>'+s[2]+"</b></p></div>";}).join("")+"</div>"
  +'<h3>المفاهيم التي يجب أن تفهمها: ML وDL وLLM</h3><div class="grid">'+concepts.map(function(c){return '<div class="modern-card"><h4>'+c[0]+"</h4><p>"+c[1]+"</p></div>";}).join("")+"</div>"
  +'<div class="box"><h3>الفرق باختصار</h3><p>الذكاء الاصطناعي هو الهدف الكبير، والتعلم الآلي ML طريقته الأشهر، والتعلم العميق DL نسخته الأقوى بالشبكات العصبية، ونماذج اللغة LLM تطبيقها الأبرز اليوم في النصوص والمحادثة. كلما كبرت البيانات والنموذج زادت القدرة… وزادت الحاجة لحاسوب أقوى ومراجعة بشرية أدق.</p></div>'
  +'<h3>أدواتك في الرحلة</h3><div class="grid">'+tools.map(function(t){return '<div class="modern-card"><h4>'+t[0]+"</h4><p>"+t[1]+"</p></div>";}).join("")+"</div>"
  +'<div class="box"><h3>مشاريع تطبيقية تصنع معرض أعمالك</h3>'+techList(projects)+'<p class="muted">نصيحة: مشروع صغير منشور يستخدمه الناس خير من عشر دورات منتهية بلا تطبيق. وثّق كل مشروع على GitHub بشرح عربي واضح.</p></div>';
  page("تعلّم الذكاء الاصطناعي",html);startAiTyping();
}
function startAiTyping(){var el=document.getElementById("aiType");if(!el)return;var qs=["ما هو الذكاء الاصطناعي؟ 🤖","برامج تتعلم من البيانات…","تفهم وتكتب وتصمم وتبرمج ✨","وكيف يتعلم الإنسان الآلة؟","ابدأ من الصفر مرحلة مرحلة 🚀"];var qi=0,ci=0,del=false;clearInterval(window._aiTimer);window._aiTimer=setInterval(function(){if(!document.body.contains(el)){clearInterval(window._aiTimer);return;}var q=qs[qi];ci+=del?-1:1;el.textContent=q.slice(0,ci)+"▌";if(!del&&ci>=q.length){del=true;ci=q.length+14;}else if(del&&ci<=0){del=false;qi=(qi+1)%qs.length;ci=0;}},90);}


function itPage(){
 var fields=[["💻 البرمجة وتطوير البرمجيات","بناء المواقع والتطبيقات والأنظمة بلغات مثل Python وJavaScript وJava."],["🌐 الشبكات","ربط الأجهزة والإنترنت والسيرفرات، وفهم IP وDNS والراوترات."],["🛡️ الأمن السيبراني","حماية الحسابات والبيانات والشبكات من الاختراق والفيروسات."],["🗄️ قواعد البيانات","حفظ البيانات وتنظيمها واسترجاعها بـSQL وMySQL وPostgreSQL."],["☁️ الحوسبة السحابية","تشغيل المواقع والخدمات على AWS وGoogle Cloud وAzure بدل جهاز واحد."],["🤖 الذكاء الاصطناعي والبيانات","تحليل البيانات وبناء نماذج تتعلم وتتنبأ وتولّد المحتوى."],["🖥️ الدعم الفني والأنظمة","إصلاح الأجهزة وتثبيت الأنظمة ومساعدة المستخدمين وحل المشاكل."],["🎨 تصميم تجربة المستخدم UX/UI","تصميم شكل التطبيقات وسهولة استخدامها قبل برمجتها."]];
 var roadmap=["أساسيات الكمبيوتر والإنترنت وكيف يعمل الويب","لغة برمجة أولى: Python أو JavaScript","HTML وCSS وبناء أول موقع","قواعد البيانات وSQL","الشبكات وأساسيات الأمن السيبراني","Git وGitHub وحفظ المشاريع","مشروع كامل تنشره على الإنترنت","اختر تخصصك: برمجة أو شبكات أو أمن أو بيانات أو سحابة"];
 var jobs=["مبرمج مواقع وتطبيقات","مهندس شبكات","مختص أمن سيبراني","محلل بيانات","مدير قواعد بيانات","مهندس سحابة","دعم فني IT","مصمم UX/UI"];
 var html='<style>.modern{border-radius:28px;padding:22px;background:linear-gradient(135deg,rgba(0,255,200,.16),rgba(0,140,255,.12),rgba(255,200,0,.10));border:1px solid rgba(0,255,200,.45);box-shadow:0 18px 45px rgba(0,0,0,.35)}.modern-card{border-radius:26px;padding:20px;background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.03));border:1px solid rgba(0,255,200,.35);transition:.25s}.modern-card:hover{border-color:gold;box-shadow:0 0 0 1px rgba(245,197,66,.35),0 14px 35px rgba(0,0,0,.30)}</style>'
 +'<div class="modern"><img src="/logo.webp" alt="تقنية المعلومات" style="width:110px;height:110px;border-radius:50%;object-fit:cover;border:3px solid gold;display:block;margin:auto"><div style="text-align:center">🌐 تخصص تقنية المعلومات IT</div><div id="itType" style="min-height:76px;font-size:24px;font-weight:900;line-height:1.9;text-align:center"></div><p class="muted" style="text-align:center">IT = Information Technology = تقنية المعلومات: كل ما يتعلق بالكمبيوتر والبرمجة والشبكات والبيانات والإنترنت.</p></div>'
 +'<h3>فروع التخصص من الألف إلى الياء</h3><div class="grid">'+fields.map(function(f){return '<div class="modern-card"><h4>'+f[0]+'</h4><p>'+f[1]+'</p></div>'}).join('')+'</div>'
 +'<div class="modern" style="margin-top:16px"><h3>خارطة تعلم IT خطوة خطوة</h3><ol>'+roadmap.map(function(r){return '<li>'+r+'</li>'}).join('')+'</ol></div>'
 +'<h3>وظائف تقنية المعلومات</h3><div class="grid">'+jobs.map(function(j){return '<div class="modern-card"><h4>💼 '+j+'</h4></div>'}).join('')+'</div>'
 +'<div class="modern" style="margin-top:16px"><h3>كيف تبدأ؟</h3><p>ابدأ بساعة يومياً: أساسيات، ثم لغة برمجة، ثم مشروع صغير. لا تتعلم كل الفروع دفعة واحدة؛ جرّب، ثم اختر فرعاً واحداً وتعمق فيه، ووثّق مشاريعك على GitHub.</p><button class="btn" onclick="go(\'#/languages\')">ابدأ تعلّم البرمجة ←</button> <button class="btn" onclick="go(\'#/cyber\')">الأمن السيبراني ←</button></div>';
 page('تقنية المعلومات IT',html);startItTyping();
}
function startItTyping(){var el=document.getElementById('itType');if(!el)return;var qs=['ما هو تخصص IT؟ 💻','تقنية المعلومات من الألف إلى الياء 🌐','برمجة وشبكات وأمن وبيانات ✨','اختر فرعك وابدأ رحلتك 🚀'];var qi=0,ci=0,del=false;clearInterval(window._itTimer);window._itTimer=setInterval(function(){if(!document.body.contains(el)){clearInterval(window._itTimer);return;}var q=qs[qi];ci+=del?-1:1;el.textContent=q.slice(0,ci)+'▌';if(!del&&ci>=q.length){del=true;ci=q.length+14;}else if(del&&ci<=0){del=false;qi=(qi+1)%qs.length;ci=0;}},90);}

/* ================= علوم الحاسوب ================= */
function csPage(){
  var topics=[
    ["الخوارزميات Algorithms","خطوات حل المشكلة بكفاءة: البحث (خطي وثنائي)، والفرز (فقاعي وسريع ودمجي)، وقياس الكفاءة بترميز Big O الذي يخبرك كيف يبطأ الحل كلما كبرت البيانات. مثال: البحث الثنائي في قائمة مرتبة من مليون اسم يحتاج نحو 20 خطوة فقط بدل مليون."],
    ["هياكل البيانات Data Structures","طرق تنظيم البيانات لتسهيل الوصول إليها: المصفوفة والقائمة المرتبطة والمكدّس (آخر داخل أول خارج) والطابور (أول داخل أول خارج) والشجرة والرسم البياني وجدول التجزئة Hash. اختيار الهيكل الصحيح قد يحوّل برنامجاً بطيئاً إلى فوري."],
    ["أنظمة التشغيل Operating Systems","المدير الخفي لحاسوبك (ويندوز ولينكس وأندرويد): يدير المعالج والذاكرة والملفات والعمليات، ويوزّع الموارد بين البرامج حتى لا تتصارع، ويحمي كل برنامج من عبث الآخر."],
    ["الشبكات Networks","كيف تتحدث الأجهزة: عناوين IP، وبروتوكولات TCP/IP لنقل البيانات بحزم، وHTTP للويب، وDNS الذي يترجم أسماء المواقع إلى عناوين، ونموذج طبقات يشرح رحلة طلبك من المتصفح إلى الخادم وعودته."],
    ["قواعد البيانات Databases","تخزين منظم وآمن للبيانات بجداول وعلاقات ولغة SQL، مع مفاهيم: المفتاح الأساسي، والفهارس لتسريع البحث، والمعاملات Transactions لضمان عدم ضياع نصف العملية عند الانقطاع."],
    ["النظام الثنائي والمنطق Binary","لغة الحاسوب الأصلية: بتات 0 و1، والبايت 8 بتات، وبوابات منطقية AND وOR وNOT تبني كل الحسابات، وتمثيل الأرقام والنصوص والصور والأصوات كأرقام ثنائية في النهاية."],
    ["البرمجة كائنية التوجه OOP","تنظيم البرامج الكبيرة ككائنات لها خصائص وأفعال، بمفاهيم: الكلاس والوراثة والتغليف وتعدد الأشكال، وهي أسلوب Java وC# وPython في المشاريع الكبيرة."],
    ["أمن المعلومات أساساً","التشفير لحماية البيانات، وكلمات المرور والتجزئة، والفرق بين التشفير المتماثل وغير المتماثل، ولماذا لا تخزّن كلمات مرور المستخدمين نصاً صريحاً أبداً."]
  ];
  var roadmap=[
    "<b>الأساس:</b> لغة برمجة واحدة جيداً + النظام الثنائي والمنطق وكيف يعمل الحاسوب.",
    "<b>قلب التخصص:</b> هياكل البيانات ثم الخوارزميات مع حل مسائل تدريبية أسبوعياً.",
    "<b>الأنظمة:</b> أنظمة التشغيل والشبكات وقواعد البيانات بالتوازي مع مشاريع صغيرة.",
    "<b>التعمق:</b> OOP وأنماط التصميم وأمن المعلومات ومبادئ هندسة البرمجيات.",
    "<b>التخصص:</b> اختر اتجاهك: ذكاء اصطناعي، أمن سيبراني، تطوير أنظمة، أو علم بيانات.",
    "<b>الاحتراف:</b> مشاريع كبيرة، مساهمة في مشاريع مفتوحة المصدر، ومتابعة مستمرة للجديد."
  ];
  var html='<div class="box"><p>علوم الحاسوب هي <b>العلم خلف البرمجة</b>: البرمجة حرفة كتابة الكود، وعلوم الحاسوب فهم لماذا يعمل الحل وكيف نجعله أسرع وأأمن وأذكى. من يتقنها يتعلم أي لغة أو تقنية جديدة بسرعة، ويجتاز مقابلات الشركات الكبيرة.</p></div>'
  +'<h3>المواضيع الأساسية بالتفصيل</h3><div class="grid">'+topics.map(function(t){return '<div class="card"><h4>'+t[0]+"</h4><p>"+t[1]+"</p></div>";}).join("")+"</div>"
  +'<div class="box"><h3>مثال يوضح قيمة الخوارزميات</h3><p>للبحث عن اسم في دليل من مليون اسم مرتب أبجدياً: البحث واحداً واحداً قد يحتاج مليون خطوة، أما البحث الثنائي (اقسم القائمة نصفين كل مرة) فيحتاج نحو <b>20 خطوة فقط</b>. نفس النتيجة… وفرق هائل في السرعة. هذا هو جوهر علوم الحاسوب.</p><pre dir="ltr" style="text-align:left;overflow:auto">'+techE("def binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1")+"</pre></div>"
  +'<div class="box"><h3>خارطة تعلّم علوم الحاسوب</h3>'+techSteps(roadmap)+'<p class="muted">مصادر عربية وعالمية مشهورة: دورة CS50 من هارفارد (مجانية)، وكتاب «الخوارزميات» المصور Grokking Algorithms، ومنصة LeetCode للتدرب على المسائل.</p></div>';
  return page("علوم الحاسوب",html);
}

/* ================= المجال الرقمي كاملاً: 13 مجالاً ================= */
var TECH_DIGITAL=[
{t:"تطوير الويب",d:"بناء المواقع وتطبيقات المتصفح التي يستخدمها العالم يومياً: متاجر ومدونات ومنصات ولوحات تحكم، من الصفحة البسيطة إلى منصات بملايين المستخدمين.",b:["واجهات أمامية Front-End","خلفيات Back-End","تطوير شامل Full Stack","ووردبريس والمتاجر الجاهزة"],r:["HTML وCSS وبناء صفحات متجاوبة","JavaScript والتفاعل مع المستخدم","إطار حديث مثل React أو Vue","خلفيات وقواعد بيانات وواجهات API","نشر الموقع واستضافته وقياس أدائه"],j:["مطوّر ويب","مطوّر شامل","مطوّر متاجر إلكترونية","عمل حر ببناء مواقع للعملاء"],tips:["ابنِ مواقع حقيقية من أول شهر ولا تنتظر الإتقان.","معرض أعمالك على GitHub أهم من شهاداتك.","تعلّم أساسيات SEO وسرعة التحميل فهي ما يهم العميل."]},
{t:"تطبيقات الجوال",d:"بناء تطبيقات أندرويد وآيفون: متاجر وخدمات وألعاب وأدوات يومية، إما بلغة كل نظام أصلية أو بكود واحد مشترك عبر Flutter.",b:["أندرويد أصلي Kotlin","آيفون أصلي Swift","مشترك Flutter/Dart","مشترك React Native"],r:["اختر مساراً: Flutter للبداية السريعة المشتركة","أساسيات اللغة وبناء الواجهات","التعامل مع API وقواعد البيانات","النشر على متجري Google Play وApp Store","التحديثات وقياس استخدام التطبيق"],j:["مطوّر تطبيقات","مطوّر Flutter","عمل حر بتطبيقات للشركات الناشئة"],tips:["انشر تطبيقاً بسيطاً على المتجر مبكراً لتتعلم دورة النشر كاملة.","صمّم للجوال أولاً: أزرار كبيرة ونصوص واضحة.","اختبر على أجهزة حقيقية مختلفة الأحجام."]},
{t:"الذكاء الاصطناعي",d:"بناء أنظمة تتعلم من البيانات وتفهم النصوص والصور وتولّد المحتوى وتساعد في القرار، وهو أسرع المجالات نمواً وطلباً في العالم.",b:["تعلم آلي ML","تعلم عميق DL","نماذج لغة LLM وروبوتات محادثة","رؤية حاسوبية","معالجة لغة طبيعية NLP"],r:["Python ورياضيات عملية خفيفة","بيانات: NumPy وPandas وتنظيفها","تعلم آلي بـ Scikit-learn ومشاريع تصنيف وتنبؤ","تعلم عميق بـ PyTorch","نماذج لغة وواجهاتها وبناء RAG ثم النشر"],j:["مهندس ذكاء اصطناعي","مهندس تعلم آلي","مطوّر روبوتات محادثة","مستشار أتمتة ذكية للشركات"],tips:["البيانات النظيفة أهم من النموذج المعقد.","انشر مشاريع صغيرة يستخدمها الناس فعلياً.","راجع مخرجات النماذج دائماً فهي قد تهلوس بثقة."]},
{t:"علم البيانات وتحليلها",d:"تحويل الأرقام الخام إلى قرارات: جمع البيانات وتنظيفها وتحليلها وتصويرها في تقارير ولوحات متابعة تشرح ماذا يحدث ولماذا.",b:["تحليل بيانات","هندسة بيانات","تصوير بيانات ولوحات متابعة","إحصاء تطبيقي"],r:["Excel وSQL لاستخراج البيانات","Python ومكتبات Pandas وMatplotlib","إحصاء وصفي واستنتاجي عملي","أدوات لوحات: Power BI أو Tableau","سرد القصة بالبيانات وعرضها للإدارة"],j:["محلل بيانات","عالم بيانات","مهندس بيانات","محلل أعمال BI"],tips:["اسأل سؤال العمل أولاً ثم ابحث في البيانات.","الرسم الواضح الواحد خير من عشرة معقدة.","وثّق مصدر كل رقم وطريقة حسابه."]},
{t:"الأمن السيبراني",d:"حماية الأنظمة والشبكات والبيانات من الاختراق والابتزاز وتسريب المعلومات، واكتشاف الثغرات قبل المهاجمين وإصلاحها.",b:["أمن شبكات","اختبار اختراق أخلاقي","أمن تطبيقات ويب","تحليل جنائي رقمي","حوكمة وامتثال"],r:["أساسيات شبكات وأنظمة تشغيل ولينكس","برمجة Python وسكربتات أتمتة","مفاهيم التشفير والثغرات الشهيرة OWASP","مختبرات تدريب آمنة مثل TryHackMe","شهادات مهنية وبناء مختبر منزلي"],j:["محلل أمن سيبراني","مختبر اختراق","مهندس أمن شبكات","مسؤول أمن معلومات"],tips:["تدرّب فقط على أنظمة تملكها أو بإذن صريح؛ الاختراق غير المصرح جريمة.","افهم كيف تُبنى الأنظمة قبل أن تحميها.","وثّق كل تجربة: ماذا وجدت وكيف يُصلَح."]},
{t:"الحوسبة السحابية",d:"تشغيل المواقع والتطبيقات وقواعد البيانات على خوادم شركات عملاقة (AWS وAzure وGoogle Cloud) بدل شراء أجهزة، مع توسّع ودفع حسب الاستخدام.",b:["خدمات AWS","خدمات Azure","خدمات Google Cloud","خوادم افتراضية وتخزين سحابي","دوال بلا خوادم Serverless"],r:["مفاهيم الشبكات والخوادم ونطاقات DNS","منصة سحابية واحدة بعمق أولاً","نشر موقع وقاعدة بيانات على السحابة","أمن سحابي وصلاحيات IAM","مراقبة التكلفة والأداء والنسخ الاحتياطي"],j:["مهندس سحابة","مهندس بنية تحتية","مستشار ترحيل سحابي"],tips:["راقب الفاتورة من أول يوم؛ التجارب المنسية تكلّف.","ابدأ بالطبقة المجانية وتعلّم حدودها.","الأمن والصلاحيات قبل أي خدمة أخرى."]},
{t:"DevOps والأتمتة",d:"الجسر بين المطوّر والتشغيل: أتمتة بناء التطبيقات واختبارها ونشرها ومراقبتها بحيث تصل التحديثات للمستخدمين بسرعة وأمان ودون توقف.",b:["CI/CD النشر المستمر","حاويات Docker وKubernetes","بنية تحتية ككود IaC","مراقبة وتنبيهات"],r:["لينكس وسطر الأوامر وGit بعمق","Docker وتغليف التطبيقات في حاويات","خطوط CI/CD بـ GitHub Actions","Kubernetes لإدارة الحاويات على نطاق واسع","مراقبة وسجلات وتنبيهات أعطال"],j:["مهندس DevOps","مهندس موثوقية مواقع SRE","مهندس أتمتة نشر"],tips:["أتمت ما تكرره ثلاث مرات.","كل نشر يجب أن يكون قابلاً للتراجع فوراً.","المراقبة قبل الإطلاق لا بعده."]},
{t:"تصميم واجهات وتجربة المستخدم UI/UX",d:"تصميم شكل التطبيقات والمواقع وسهولة استخدامها: كيف يشعر المستخدم وكيف يصل لهدفه بأقل خطوات، قبل كتابة أي كود.",b:["تصميم واجهات UI","تجربة مستخدم UX وبحث مستخدمين","هوية بصرية وشعارات","نماذج تفاعلية Prototyping"],r:["مبادئ التصميم: ألوان وخطوط ومسافات وتباين","أداة Figma من الصفر حتى النماذج التفاعلية","بحث مستخدمين وخرائط رحلة العميل","اختبار قابلية الاستخدام مع أشخاص حقيقيين","بناء معرض أعمال بدراسات حالة كاملة"],j:["مصمم UI/UX","مصمم منتجات رقمية","مصمم هوية بصرية","عمل حر بتصميم واجهات"],tips:["التصميم الجميل الصعب الاستخدام تصميم فاشل.","اشرح قراراتك في معرضك: لماذا هذا اللون وهذا الترتيب؟","اختبر تصميمك على جوال حقيقي بيد واحدة."]},
{t:"التسويق الرقمي",d:"جلب العملاء وبناء العلامات عبر الإنترنت: محركات البحث ومنصات التواصل والإعلانات والبريد والمحتوى، وقياس كل خطوة بالأرقام.",b:["تحسين محركات بحث SEO","إعلانات مدفوعة","تسويق محتوى وسوشيال ميديا","تسويق بالبريد","تحليل وقياس أداء"],r:["فهم الجمهور والمنتج والسوق أولاً","SEO وكتابة محتوى يجيب عن أسئلة الناس","إدارة منصات تواصل وبناء مجتمع","إعلانات ممولة بميزانيات صغيرة للتجربة","تحليل النتائج وتحسين الحملات باستمرار"],j:["أخصائي تسويق رقمي","مدير سوشيال ميديا","أخصائي SEO","مدير حملات إعلانية"],tips:["المحتوى المفيد المنتظم يتفوق على الإعلانات وحده.","قس كل شيء: من أين جاء العميل وكم كلف؟","ابنِ قائمة بريدية فهي أصل تملكه لا تستأجره."]},
{t:"التجارة الإلكترونية",d:"بيع المنتجات والخدمات عبر الإنترنت: متاجر إلكترونية وبوابات دفع وشحن وتسويق وخدمة عملاء، من متجر فردي صغير إلى منصات ضخمة.",b:["متاجر جاهزة: سلة وزد وShopify","متاجر مخصصة بالبرمجة","دروب شيبينغ","منتجات رقمية"],r:["اختر منتجاً وسوقاً واضحاً وابحث عن المنافسين","أنشئ المتجر بمنصة جاهزة للبداية السريعة","بوابات دفع وشحن وسياسات استرجاع واضحة","تسويق: محتوى وإعلانات وتحسين SEO للمنتجات","خدمة عملاء سريعة وتحليل مبيعات وتطوير مستمر"],j:["صاحب متجر إلكتروني","مدير تجارة إلكترونية","أخصائي متاجر سلة وزد وشوبيفاي"],tips:["صور منتج واضحة ووصف صادق يبيعان أكثر من الزخرفة.","سرعة الشحن والرد تصنع سمعة المتجر.","ابدأ بمنتجات قليلة ممتازة لا بمئات عشوائية."]},
{t:"تطوير الألعاب",d:"صناعة ألعاب الجوال والحاسوب: تصميم مراحل وشخصيات ورسوم وفيزياء وبرمجة تفاعل، بمحركات جاهزة مثل Unity وUnreal وGodot.",b:["ألعاب جوال","ألعاب حاسوب ومنصات","تصميم ألعاب ومراحل","رسوم وتحريك ثلاثي الأبعاد"],r:["محرك واحد: Unity مع C# أو Godot للبداية","أساسيات برمجة ورياضيات حركة بسيطة","لعبة صغيرة كاملة من البداية للنهاية","رسوم وصوتيات ومراحل متدرجة الصعوبة","نشر على المتاجر وقياس تفاعل اللاعبين"],j:["مطوّر ألعاب","مصمم مراحل","فنان ألعاب ثلاثي الأبعاد"],tips:["أنهِ لعبة صغيرة كاملة بدل مشروع ضخم لا ينتهي.","المتعة في أول 30 ثانية تحدد مصير لعبتك.","العب ألعاباً وحلّل لماذا هي ممتعة."]},
{t:"البلوك تشين والعملات الرقمية",d:"تقنية سجلات موزعة لا مركزية تبني العملات الرقمية والعقود الذكية والتطبيقات اللامركزية، مع مخاطر مالية وتنظيمية يجب فهمها جيداً.",b:["عقود ذكية Solidity","تطبيقات لامركزية DApps","تداول وتحليل أسواق","أمن محافظ رقمية"],r:["افهم البلوك تشين والمحافظ والمفاتيح الخاصة أولاً","أساسيات برمجة ثم لغة Solidity للعقود الذكية","شبكات تجريبية Testnet قبل أي مال حقيقي","أمن العقود الذكية وثغراتها الشهيرة","القوانين والضرائب في بلدك قبل أي استثمار"],j:["مطوّر عقود ذكية","مطوّر تطبيقات لامركزية","محلل أسواق رقمية"],tips:["لا تستثمر مالاً لا تتحمل خسارته؛ السوق شديد التقلب.","مفتاحك الخاص هو مالك؛ لا تشاركه مع أحد أبداً.","احذر وعود الربح السريع فأغلبها احتيال."]},
{t:"إنترنت الأشياء IoT",d:"ربط الأجهزة المادية بالإنترنت: حساسات ومصابيح وسيارات وأجهزة منزلية ذكية تجمع البيانات وتُتحكم بها عن بُعد وتتخذ قرارات تلقائية.",b:["أنظمة مدمجة ومتحكمات","حساسات وقياس","منازل ذكية","IoT صناعي وزراعي"],r:["إلكترونيات أساسية ولوحات Arduino وESP32","برمجة C أو MicroPython للمتحكمات","حساسات: حرارة ورطوبة وحركة وموقع","إرسال البيانات للسحابة وعرضها بلوحة متابعة","أمن الأجهزة وتحديثاتها عن بُعد"],j:["مهندس أنظمة مدمجة","مهندس إنترنت أشياء","فني أتمتة منازل ومصانع"],tips:["ابدأ بمشروع صغير: قياس حرارة غرفتك وعرضه على جوالك.","الأمن أولاً؛ جهاز ذكي ضعيف الحماية باب مفتوح لشبكتك.","وثّق توصيلاتك بالصور قبل فك أي شيء."]}
];
function digitalPage(){return page("العالم الرقمي",'<p><a class="btn" href="#/home">← عودة</a></p>');/* content moved to #/index; empty for later additions */
  var html='<div class="box"><p>المجال الرقمي عالم واسع من <b>'+TECH_DIGITAL.length+' مجالاً</b> مترابطاً. لا تحتاج إتقانها كلها؛ افهم خريطتها، اختر مجالاً يناسب ميولك، وتعمّق فيه، وستجد أن بقية المجالات تتقاطع معك كلما تقدمت. اضغط أي بطاقة لفتح صفحتها الكاملة: الشرح والفروع وخارطة الطريق والوظائف والنصائح.</p></div>'
  +'<div class="grid">'+TECH_DIGITAL.map(function(f,i){
    return '<div class="card"><h3>'+(i+1)+". "+techE(f.t)+'</h3><p>'+techE(f.d)+'</p><p><a class="btn" href="#/digital/'+i+'">افتح المجال كاملاً ←</a></p></div>';
  }).join("")+"</div>";
  return page("المجال الرقمي كاملاً",html);
}
function digitalRoute(h){
  var m=String(h||"").match(/digital\/(\d+)/);
  if(!m)return false;
  var i=parseInt(m[1],10),f=TECH_DIGITAL[i];
  if(!f){digitalPage();return true;}
  var html='<p><a class="btn" href="#/index">← عودة إلى فهرس الموقع</a></p>'
  +'<div class="box"><h3>'+techE(f.t)+'</h3><p>'+techE(f.d)+"</p>"+techSpeakBtn(f.t+". "+f.d,"🔊 اسمع الشرح")+"</div>"
  +'<div class="box"><h3>فروع المجال وتخصصاته</h3>'+techList(f.b.map(techE))+"</div>"
  +'<div class="box"><h3>خارطة الطريق خطوة خطوة</h3>'+techSteps(f.r.map(techE))+"</div>"
  +'<div class="box"><h3>الوظائف وفرص العمل</h3>'+techList(f.j.map(techE))+"</div>"
  +'<div class="box"><h3>نصائح ذهبية للبداية</h3>'+techList(f.tips.map(techE))+"</div>"
  +'<p>'+(i>0?'<a class="btn" href="#/digital/'+(i-1)+'">المجال السابق</a> ':"")+(i<TECH_DIGITAL.length-1?'<a class="btn" href="#/digital/'+(i+1)+'">المجال التالي ←</a>':"")+"</p>";
  page("المجال الرقمي — "+f.t,html);
  return true;
}

/* ================= الأدوات الحديثة: 18 أداة في 6 فئات ================= */
var TECH_MODERN_CATS=["محررات وبيئات تطوير","ذكاء اصطناعي للبرمجة","تعاون وإدارة مشاريع","قواعد بيانات وسحابة","تصميم وواجهات","اختبار ونشر"];
var TECH_MODERN=[
{n:"Visual Studio Code",c:0,d:"محرر الأكواد الأشهر عالمياً: خفيف ومجاني وإضافاته تغطي كل اللغات، مع تلوين واكتشاف أخطاء وطرفية مدمجة.",w:"كتابة وتحرير كود أي مشروع ويب أو تطبيق أو سكربت.",fo:"مايكروسوفت وفريق إريك غاما (Microsoft, Erich Gamma)",y:2015,s:["حمّله من موقعه وثبّته على جهازك.","افتح مجلد مشروعك من File ثم Open Folder.","أنشئ ملفاتك واكتب الكود مع الإكمال الذكي.","ثبّت إضافات لغتك من قسم Extensions.","شغّل مشروعك من الطرفية المدمجة أسفل الشاشة."],ben:"بيئة واحدة لكل لغاتك ومشاريعك، وتوفّر عليك وقتاً كبيراً بالإكمال والتنبيه الفوري للأخطاء.",ex:"تكتب index.html فيقترح عليك الوسوم ويغلقها تلقائياً ويعرض النتيجة عبر إضافة Live Server.",url:"https://code.visualstudio.com"},
{n:"Cursor",c:0,d:"محرر أكواد مبني على VS Code ومدعوم بالذكاء الاصطناعي: يفهم مشروعك كاملاً ويقترح تعديلات ويجيب عن أسئلة حول كودك.",w:"برمجة أسرع بمساعدة ذكاء اصطناعي داخل المحرر نفسه.",fo:"شركة أنيسفير، مايكل ترويل وفريقه (Anysphere, Michael Truell)",y:2023,s:["حمّله وثبّته واستورد إعدادات VS Code إن وجدت.","افتح مشروعك وحدّد أي كود واضغط اختصار المحادثة لسؤاله عنه.","اطلب منه كتابة دالة أو إصلاح خطأ بلغة طبيعية.","راجع التعديل المقترح سطراً سطراً قبل قبوله.","استخدم الإكمال التلقائي الذكي أثناء الكتابة."],ben:"يختصر كتابة الكود المتكرر وشرح الأخطاء، بشرط أن تراجع ناتجه بعقلك لا أن تنسخه أعمى.",ex:"تطلب: «أضف زر بحث يفلتر المنتجات» فيقترح التعديلات في ملفات المشروع المناسبة.",url:"https://cursor.com"},
{n:"IntelliJ IDEA",c:0,d:"بيئة تطوير احترافية قوية من JetBrains، الأفضل للغة Java وKotlin، بفهم عميق للكود وإعادة هيكلة آمنة وأدوات اختبار مدمجة.",w:"بناء تطبيقات Java وأندرويد وأنظمة شركات كبيرة.",fo:"شركة جيت برينز (JetBrains)",y:2001,s:["حمّل النسخة المجانية Community وثبّتها.","أنشئ مشروع Java أو افتح مشروعاً قائماً.","اكتب الكود مع اقتراحات ذكية وفحص فوري.","شغّل واختبر من أزرار التشغيل الخضراء.","استخدم أدوات إعادة التسمية والهيكلة بأمان."],ben:"يمنع أخطاء كثيرة قبل التشغيل ويسهّل صيانة المشاريع الضخمة طويلة العمر.",ex:"عند تغيير اسم دالة يحدّث كل أماكن استخدامها في المشروع تلقائياً.",url:"https://www.jetbrains.com/idea/"},
{n:"GitHub Copilot",c:1,d:"مساعد برمجة ذكي داخل محررك يقترح أسطراً ودوال كاملة أثناء الكتابة، متدرب على كمية ضخمة من الأكواد العامة.",w:"إكمال الكود واقتراح الحلول وكتابة الاختبارات بسرعة.",fo:"غيت هب ومايكروسوفت (GitHub, Microsoft)",y:2021,s:["فعّل الاشتراك أو الفترة التجريبية من GitHub.","ثبّت إضافة Copilot في VS Code وسجّل دخولك.","اكتب تعليقاً يشرح ما تريد وانتظر الاقتراح.","اقبل الاقتراح بزر Tab أو اطلب بدائل.","راجع الكود المقترح واختبره قبل اعتماده."],ben:"يسرّع الكود النمطي المتكرر ويقترح حلولاً قد لا تخطر لك، ويفيد أكثر من يفهم أساسياته.",ex:"تكتب تعليقاً «دالة تتحقق من صحة البريد» فيقترح الدالة كاملة.",url:"https://github.com/features/copilot"},
{n:"ChatGPT",c:1,d:"مساعد ذكاء اصطناعي محادثاتي من OpenAI يشرح المفاهيم ويكتب الأكواد ويصلح الأخطاء ويولّد الأفكار والنصوص.",w:"تعلم البرمجة، شرح الأخطاء، توليد أمثلة، صياغة محتوى.",fo:"أوبن إيه آي، سام ألتمان وفريقه (OpenAI, Sam Altman)",y:2022,s:["أنشئ حساباً وافتح المحادثة.","اسأل بدقة: اشرح هدفك ولغتك ومستواك.","الصق رسالة الخطأ كاملة واطلب سببها وحلها.","اطلب أمثلة صغيرة ثم طبّقها بنفسك وعدّلها.","تحقق من المعلومات المهمة من مصادر رسمية."],ben:"معلّم متاح دائماً يشرح بصبر وبأسلوب يناسب مستواك، إذا سألته أسئلة دقيقة.",ex:"«اشرح حلقات التكرار في بايثون بمثال من متجر إلكتروني وبعربية بسيطة».",url:"https://chatgpt.com"},
{n:"Windsurf",c:1,d:"محرر برمجة ذكي من Codeium بوكيل Cascade الذي يخطط وينفّذ تعديلات متعددة الملفات بناءً على وصفك للمهمة.",w:"بناء ميزات كاملة وإصلاح أخطاء عبر ملفات متعددة بمساعدة وكيل ذكي.",fo:"شركة كوديوم، فارون موهان ودوغلاس تشين (Codeium, Varun Mohan, Douglas Chen)",y:2024,s:["حمّل المحرر وثبّته وسجّل حسابك.","افتح مشروعك وافتح لوحة الوكيل Cascade.","صف المهمة بوضوح: ما المطلوب وأين.","راجع خطة الوكيل والتعديلات المقترحة.","اقبل ما يصح وارفض أو عدّل الباقي ثم اختبر."],ben:"ينجز مهام متعددة الخطوات بسرعة، ويبقى دورك التوجيه والمراجعة والفهم.",ex:"«أضف صفحة تسجيل دخول واربطها بقاعدة البيانات» فينشئ الملفات ويربطها.",url:"https://windsurf.com"},
{n:"GitHub",c:2,d:"منصة استضافة مشاريع Git: نسخ احتياطي ومشاركة وتعاون ومراجعة كود ومعرض أعمال يراه أصحاب العمل.",w:"حفظ مشاريعك ومشاركتها والعمل الجماعي وعرض أعمالك.",fo:"توم بريستون-فيرنر وكريس وانستراث وبي جي هييت (Tom Preston-Werner, Chris Wanstrath, PJ Hyett)",y:2008,s:["أنشئ حساباً ومستودعاً جديداً Repository.","اربط مجلد مشروعك بالمستودع من الطرفية.","احفظ نسخاً بـ git commit وارفعها بـ git push.","اكتب ملف README يشرح مشروعك بالصور.","شارك الرابط في سيرتك ومعرض أعمالك."],ben:"يحمي عملك من الضياع ويحوّل مشاريعك إلى دليل مهارة أمام العملاء والشركات.",ex:"ترفع موقعك الشخصي فيراه أي صاحب عمل ويتصفح كودك وتطورك.",url:"https://github.com"},
{n:"GitLab",c:2,d:"منصة متكاملة لإدارة المشاريع البرمجية: مستودعات ومراجعة كود وخطوط نشر CI/CD مدمجة، وتُستخدم كثيراً داخل الشركات.",w:"إدارة دورة تطوير البرمجيات كاملة من الكود حتى النشر.",fo:"دميتري زابوروجيتس وفاليري سيزوف (Dmitry Zaporozhets, Valery Sizov)",y:2011,s:["أنشئ حساباً أو استخدم نسخة شركتك الداخلية.","أنشئ مشروعاً وارفع كودك إليه.","نظّم المهام في لوحات Issues.","فعّل خط CI/CD لاختبار ونشر تلقائي.","راجع طلبات الدمج Merge Requests مع فريقك."],ben:"كل أدوات الفريق في مكان واحد، خاصة النشر التلقائي الآمن.",ex:"كلما دفعت كوداً جديداً اختبره GitLab ونشره تلقائياً إن نجح.",url:"https://gitlab.com"},
{n:"Jira",c:2,d:"أداة إدارة مهام ومشاريع فرق البرمجيات بمنهجية أجايل: قصص مستخدمين وسباقات عمل ولوحات متابعة وتقارير تقدم.",w:"تنظيم مهام الفريق وتتبع الأخطاء وخطط الإصدارات.",fo:"شركة أتلاسيان، مايك كانون-بروكس وسكوت فاركوهار (Atlassian, Mike Cannon-Brookes, Scott Farquhar)",y:2002,s:["أنشئ مشروعاً واختر قالب Scrum أو Kanban.","قسّم العمل إلى مهام صغيرة واضحة.","اسحب المهام بين الأعمدة: للتنفيذ، قيد العمل، تم.","اربط كل مهمة بمسؤول وموعد وتقدير.","راجع تقارير التقدم أسبوعياً مع الفريق."],ben:"يرى كل فرد ما عليه وما أنجز، فلا تضيع المهام في المحادثات.",ex:"لوحة فريقك تعرض مهام هذا الأسبوع ومن يعمل على ماذا الآن.",url:"https://www.atlassian.com/software/jira"},
{n:"Supabase",c:3,d:"منصة خلفيات جاهزة مفتوحة المصدر: قاعدة بيانات PostgreSQL وتسجيل دخول وتخزين ملفات وواجهات API فورية دون بناء خادم من الصفر.",w:"خلفيات تطبيقات ومواقع: بيانات ومستخدمون وملفات بسرعة.",fo:"بول كوبلستون وأنت ويلسون (Paul Copplestone, Ant Wilson)",y:2020,s:["أنشئ حساباً ومشروعاً جديداً.","صمّم جداولك من محرر الجداول المرئي.","فعّل تسجيل الدخول بالبريد أو غوغل.","اربط موقعك بمكتبة Supabase ومفاتيح المشروع.","فعّل صلاحيات الصفوف RLS لحماية بيانات المستخدمين."],ben:"تطلق تطبيقاً حقيقياً بمستخدمين وبيانات في أيام بدل أسابيع من بناء الخوادم.",ex:"متجرك يحفظ المنتجات والطلبات في Supabase ويعرضها فوراً لكل الزوار.",url:"https://supabase.com"},
{n:"Firebase",c:3,d:"منصة غوغل لخلفيات التطبيقات: قاعدة بيانات لحظية وتسجيل دخول وإشعارات واستضافة وتحليلات، مشهورة في تطبيقات الجوال.",w:"تطبيقات جوال وويب تحتاج بيانات لحظية وإشعارات ومستخدمين.",fo:"جيمس تامبلين وأندرو لي، ثم استحوذت عليها غوغل (James Tamplin, Andrew Lee, Google)",y:2011,s:["أنشئ مشروعاً في وحدة تحكم Firebase.","سجّل تطبيقك وحمّل ملف الإعدادات.","فعّل Authentication لتسجيل الدخول.","استخدم Firestore لحفظ البيانات ومزامنتها لحظياً.","أرسل إشعارات للجوال من Cloud Messaging."],ben:"مزامنة فورية بين الأجهزة وإشعارات جاهزة دون إدارة خوادم.",ex:"رسالة محادثة تظهر عند الطرف الآخر لحظياً دون تحديث الصفحة.",url:"https://firebase.google.com"},
{n:"MongoDB Atlas",c:3,d:"قاعدة بيانات سحابية من نوع NoSQL تخزّن البيانات كمستندات مرنة تشبه JSON، مناسبة للبيانات المتغيرة والتطبيقات السريعة النمو.",w:"تخزين بيانات تطبيقات الويب والجوال بمرونة وسرعة.",fo:"شركة مونغو دي بي، ديوايت ميريمان وإليوت هورويتز وكيفن ريان (MongoDB Inc., Dwight Merriman, Eliot Horowitz, Kevin Ryan)",y:2016,s:["أنشئ حساباً وعنقوداً مجانياً Cluster.","أنشئ مستخدم قاعدة بيانات واسمح لعنوانك بالاتصال.","انسخ رابط الاتصال وضعه في إعدادات مشروعك سراً.","أنشئ مجموعات Collections وأدخل مستنداتك.","راقب الأداء والنسخ الاحتياطي من اللوحة."],ben:"مرونة في شكل البيانات وتوسّع سحابي جاهز دون إدارة أجهزة.",ex:"منتجات متجر بمواصفات مختلفة تُحفظ كمستندات دون جداول جامدة.",url:"https://www.mongodb.com/atlas"},
{n:"Figma",c:4,d:"أداة تصميم واجهات تعاونية في المتصفح: يصمم فيها الفريق معاً شاشات التطبيقات والمواقع ونماذج تفاعلية قبل البرمجة.",w:"تصميم واجهات UI ونماذج أولية وهويات بصرية تعاونياً.",fo:"ديلان فيلد وإيفان والاس (Dylan Field, Evan Wallace)",y:2016,s:["أنشئ حساباً وملف تصميم جديداً.","ارسم إطارات الشاشات بأحجام الجوال والحاسوب.","استخدم المكونات Components للعناصر المتكررة.","اربط الشاشات بنموذج تفاعلي Prototype.","شارك الرابط مع العميل أو المبرمج للتعليق والتنفيذ."],ben:"ترى شكل منتجك وتختبره قبل كتابة سطر كود، فتوفّر تعديلات مكلفة لاحقاً.",ex:"تصمم شاشات تطبيقك ويرسلها العميل بملاحظاته على نفس الرابط.",url:"https://www.figma.com"},
{n:"Canva",c:4,d:"منصة تصميم سهلة بقوالب جاهزة: منشورات وأغلفة وعروض وشعارات بسيطة دون خبرة تصميم احترافية.",w:"تصاميم سوشيال ميديا وأغلفة فيديو وعروض تقديمية سريعة.",fo:"ميلاني بيركنز وكليف أوبريخت وكاميرون آدامز (Melanie Perkins, Cliff Obrecht, Cameron Adams)",y:2013,s:["أنشئ حساباً واختر نوع التصميم ومقاسه.","اختر قالباً قريباً من ذوقك وعدّله.","غيّر النصوص والألوان وصورك الخاصة.","حمّل التصميم PNG أو JPG بجودة عالية.","احفظ قوالبك لتكرار الهوية نفسها كل مرة."],ben:"تصاميم جميلة في دقائق لغير المصممين، مثالية لصنّاع المحتوى.",ex:"غلاف فيديو يوتيوب بعنوان كبير وصورتك خلال عشر دقائق.",url:"https://www.canva.com"},
{n:"Framer",c:4,d:"أداة بناء مواقع تفاعلية بالتصميم المرئي دون كود تقريباً، تنتج مواقع سريعة بحركات أنيقة وصفحات هبوط احترافية.",w:"مواقع تعريفية وصفحات هبوط ومعارض أعمال دون برمجة عميقة.",fo:"كوين بوك وجرن فان دايك (Koen Bok, Jorn van Dijk)",y:2014,s:["أنشئ حساباً وابدأ من قالب أو صفحة فارغة.","صمّم الأقسام بالسحب والإفلات كأنك في Figma.","أضف حركات ظهور وتفاعلات عند التمرير.","اربط نطاقك الخاص واضغط Publish للنشر.","تابع زيارات موقعك من لوحة التحليلات."],ben:"موقع احترافي سريع بلا خادم ولا صيانة برمجية معقدة.",ex:"صفحة هبوط لمنتجك الرقمي جاهزة للنشر في يوم واحد.",url:"https://www.framer.com"},
{n:"Docker",c:5,d:"تقنية حاويات تغلّف تطبيقك مع كل احتياجاته في صندوق واحد يعمل بنفس الطريقة على أي جهاز أو خادم، فينتهي عذر «يعمل عندي».",w:"تشغيل ونشر التطبيقات ببيئة موحدة في التطوير والإنتاج.",fo:"سولومون هايكس (Solomon Hykes)",y:2013,s:["ثبّت Docker Desktop على جهازك.","اكتب ملف Dockerfile يصف بيئة تطبيقك.","ابنِ الصورة بأمر docker build.","شغّل الحاوية بـ docker run واختبر تطبيقك.","انشر الصورة وشاركها لتشغيلها على الخادم."],ben:"بيئة واحدة ثابتة من جهازك حتى الخادم، فتقل أعطال النشر المفاجئة.",ex:"تطبيقك يعمل على خادم العميل تماماً كما يعمل على جهازك.",url:"https://www.docker.com"},
{n:"Postman",c:5,d:"أداة اختبار واجهات API: ترسل طلبات للخوادم وتفحص الردود وتنظّم مجموعات اختبارات وتوثّق الواجهات لفريقك.",w:"اختبار وتوثيق واجهات برمجية قبل ربط الواجهات بها.",fo:"أبهيناف أستهانا وأنكت سوبتي وأبهيجيت كين (Abhinav Asthana, Ankit Sobti, Abhijit Kane)",y:2012,s:["حمّل التطبيق أو استخدم نسخة المتصفح.","أنشئ طلباً واختر نوعه GET أو POST.","ضع رابط الواجهة وبيانات الطلب واضغط Send.","اقرأ الرد JSON وحالة النجاح والزمن.","احفظ الطلبات في مجموعة وشاركها مع فريقك."],ben:"تكتشف أخطاء الخادم مبكراً وتفهم شكل البيانات قبل كتابة واجهتك.",ex:"تطلب قائمة المنتجات من API فترى شكلها الدقيق قبل عرضها بموقعك.",url:"https://www.postman.com"},
{n:"Vercel",c:5,d:"منصة نشر مواقع وتطبيقات ويب حديثة، خاصة Next.js: تربط مستودع GitHub فيُنشر موقعك تلقائياً مع كل تحديث وروابط معاينة لكل فرع.",w:"استضافة ونشر مواقع وتطبيقات ويب بسرعة عالمية.",fo:"غييرمو راوخ (Guillermo Rauch)",y:2015,s:["أنشئ حساباً واربطه بـ GitHub.","استورد مستودع مشروعك واضغط Deploy.","أضف متغيرات البيئة السرية من الإعدادات.","اربط نطاقك الخاص وفعّل شهادة الأمان.","كل دفع كود جديد ينشر تحديثاً تلقائياً."],ben:"نشر بضغطة واحدة وسرعة تحميل عالمية ومعاينة قبل الإطلاق.",ex:"تدفع تعديلاً على GitHub فيصبح حياً على موقعك خلال دقيقة.",url:"https://vercel.com"}
];
var techModernCat=-1, techModernQuery="";
function techModernCards(){
  var list=TECH_MODERN.map(function(t,i){return {t:t,i:i};}).filter(function(x){
    var okC=techModernCat<0||x.t.c===techModernCat;
    var q=techModernQuery.trim().toLowerCase();
    var okQ=!q||(x.t.n+" "+x.t.d+" "+x.t.w+" "+TECH_MODERN_CATS[x.t.c]).toLowerCase().indexOf(q)>-1;
    return okC&&okQ;
  });
  if(!list.length)return '<div class="box">لا توجد أداة مطابقة. جرّب كلمة أخرى أو اختر «الكل».</div>';
  return '<div class="grid">'+list.map(function(x){
    var t=x.t;
    return '<div class="card"><h3 dir="ltr" style="text-align:right">'+techE(t.n)+' <span class="badge">'+techE(TECH_MODERN_CATS[t.c])+'</span></h3>'
    +'<p>'+techE(t.d)+'</p><p><b>عملها:</b> '+techE(t.w)+'<br><b>المؤسس:</b> '+techE(t.fo)+'<br><b>سنة الظهور:</b> '+t.y+'</p>'
    +'<details><summary><b>طريقة العمل خطوة خطوة وفائدتها</b></summary>'
    +techSteps(t.s.map(techE))
    +'<p><b>فائدتها للمبرمج:</b> '+techE(t.ben)+'</p><p><b>مثال:</b> '+techE(t.ex)+'</p></details>'
    +'<p><a class="btn" href="#/modern/'+x.i+'">صفحة الأداة كاملة</a> <a class="btn" href="'+techE(t.url)+'" target="_blank" rel="noopener">الموقع الرسمي</a></p></div>';
  }).join("")+"</div>";
}
function techSetModernCat(c){techModernCat=c;var el=document.getElementById("techModernList");if(el)el.innerHTML=techModernCards();}
function techSearchModern(v){techModernQuery=v;var el=document.getElementById("techModernList");if(el)el.innerHTML=techModernCards();}
function modernPage(){
  techModernCat=-1;techModernQuery="";
  var btns='<button class="btn" onclick="techSetModernCat(-1)">الكل</button> '+TECH_MODERN_CATS.map(function(c,i){return '<button class="btn" onclick="techSetModernCat('+i+')">'+techE(c)+"</button>";}).join(" ");
  var html='<div class="box"><p>هنا <b>'+TECH_MODERN.length+' أداة حديثة</b> في <b>'+TECH_MODERN_CATS.length+' فئات</b> يستخدمها المبرمجون والمصممون وصنّاع المحتوى اليوم. ابحث بالاسم أو صفِّ حسب الفئة، وافتح «طريقة العمل خطوة خطوة» داخل أي بطاقة أو صفحتها الكاملة.</p>'
  +'<p><input type="search" placeholder="ابحث عن أداة… مثال: Docker أو تصميم" oninput="techSearchModern(this.value)" style="width:100%;padding:10px;border-radius:10px"></p>'
  +"<p>"+btns+"</p></div>"
  +'<div id="techModernList">'+techModernCards()+"</div>";
  return page("الأدوات الحديثة للمبرمج",html);
}
function modernRoute(h){
  var m=String(h||"").match(/modern\/(\d+)/);
  if(!m)return false;
  var i=parseInt(m[1],10),t=TECH_MODERN[i];
  if(!t){modernPage();return true;}
  var html='<p><a class="btn" href="#/modern">← عودة لكل الأدوات</a></p>'
  +'<div class="box"><h3 dir="ltr" style="text-align:right">'+techE(t.n)+' <span class="badge">'+techE(TECH_MODERN_CATS[t.c])+'</span></h3>'
  +'<p>'+techE(t.d)+'</p><p><b>عملها:</b> '+techE(t.w)+'<br><b>المؤسس:</b> '+techE(t.fo)+'<br><b>سنة الظهور:</b> '+t.y+'</p>'
  +techSpeakBtn(t.n,"🔊 نطق الاسم")+' <a class="btn" href="'+techE(t.url)+'" target="_blank" rel="noopener">الموقع الرسمي</a></div>'
  +'<div class="box"><h3>كيف تعمل بها خطوة خطوة</h3>'+techSteps(t.s.map(techE))+"</div>"
  +'<div class="box"><h3>فائدتها للمبرمج</h3><p>'+techE(t.ben)+'</p><h3>مثال عملي</h3><p>'+techE(t.ex)+"</p></div>"
  +'<p>'+(i>0?'<a class="btn" href="#/modern/'+(i-1)+'">الأداة السابقة</a> ':"")+(i<TECH_MODERN.length-1?'<a class="btn" href="#/modern/'+(i+1)+'">الأداة التالية ←</a>':"")+"</p>";
  page("أداة حديثة — "+t.n,html);
  return true;
}
// قاموس المصطلحات التقنية + الأمن السيبراني الكامل — يعتمد على globals: page(title,html), esc, speak, go
const DICT_FIELDS=[{"id": "ai", "name": "الذكاء الاصطناعي"}, {"id": "programming", "name": "البرمجة"}, {"id": "web", "name": "الويب والإنترنت"}, {"id": "data", "name": "البيانات والسحابة"}, {"id": "cyber", "name": "الأمن السيبراني"}, {"id": "devices", "name": "الأجهزة"}, {"id": "design", "name": "التصميم والمحتوى"}, {"id": "work", "name": "العمل والتسويق"}, {"id": "games", "name": "الألعاب"}, {"id": "general", "name": "عام"}];
const DICT_TERMS=[{"f": "ai", "e": "Artificial Intelligence", "a": "الذكاء الاصطناعي", "p": "آرتيفيشال إنتليجنس", "x": "تقنية تجعل الحاسوب يؤدي مهام تحتاج ذكاءً بشرياً.", "ex": "Artificial intelligence helps me write faster.", "exa": "يساعدني الذكاء الاصطناعي على الكتابة بسرعة أكبر."}, {"f": "ai", "e": "Machine Learning", "a": "تعلم الآلة", "p": "ماشين ليرنينغ", "x": "تعليم النموذج من البيانات بدل برمجة كل قاعدة يدوياً.", "ex": "Machine learning improves with more data.", "exa": "يتحسن تعلم الآلة مع زيادة البيانات."}, {"f": "ai", "e": "Deep Learning", "a": "التعلم العميق", "p": "ديب ليرنينغ", "x": "تعلم آلي بشبكات عصبية كبيرة وطبقات كثيرة.", "ex": "Deep learning powers image recognition.", "exa": "يشغّل التعلم العميق التعرف على الصور."}, {"f": "ai", "e": "Neural Network", "a": "الشبكة العصبية", "p": "نيورال نيتوورك", "x": "نموذج مستوحى من الدماغ يتكون من عقد وطبقات.", "ex": "The neural network found a pattern.", "exa": "وجدت الشبكة العصبية نمطاً."}, {"f": "ai", "e": "Model", "a": "النموذج", "p": "مودل", "x": "نظام مدرب يتنبأ أو يولد نتائج من مدخلات.", "ex": "This model answers questions well.", "exa": "يجيب هذا النموذج عن الأسئلة جيداً."}, {"f": "ai", "e": "Training", "a": "التدريب", "p": "ترينينغ", "x": "تعليم النموذج باستخدام أمثلة وبيانات.", "ex": "Training the model takes time.", "exa": "يستغرق تدريب النموذج وقتاً."}, {"f": "ai", "e": "Dataset", "a": "مجموعة البيانات", "p": "داتا سيت", "x": "مجموعة أمثلة تستخدم للتدريب أو الاختبار.", "ex": "The dataset contains one thousand images.", "exa": "تحتوي مجموعة البيانات على ألف صورة."}, {"f": "ai", "e": "Algorithm", "a": "الخوارزمية", "p": "ألغوريذم", "x": "خطوات منظمة لحل مشكلة أو تنفيذ مهمة.", "ex": "The algorithm sorts the names quickly.", "exa": "ترتب الخوارزمية الأسماء بسرعة."}, {"f": "ai", "e": "Prompt", "a": "الموجّه / الطلب", "p": "برومبت", "x": "النص الذي تكتبه للذكاء الاصطناعي ليرد عليك.", "ex": "Write a clear prompt.", "exa": "اكتب موجّهاً واضحاً."}, {"f": "ai", "e": "Chatbot", "a": "روبوت المحادثة", "p": "تشات بوت", "x": "برنامج يحاور المستخدم نصاً أو صوتاً.", "ex": "The chatbot replied instantly.", "exa": "رد روبوت المحادثة فوراً."}, {"f": "ai", "e": "Natural Language Processing", "a": "معالجة اللغة الطبيعية", "p": "ناتشرال لانغويج بروسيسينغ", "x": "فهم الحاسوب للغة البشر وتوليدها.", "ex": "Natural language processing understands Arabic text.", "exa": "تفهم معالجة اللغة الطبيعية النص العربي."}, {"f": "ai", "e": "Computer Vision", "a": "رؤية الحاسوب", "p": "كمبيوتر فيجن", "x": "تمكين الحاسوب من فهم الصور والفيديو.", "ex": "Computer vision detects faces.", "exa": "تكتشف رؤية الحاسوب الوجوه."}, {"f": "ai", "e": "Generative AI", "a": "الذكاء الاصطناعي التوليدي", "p": "جينيراتيف إيه آي", "x": "ذكاء ينتج نصاً أو صوراً أو صوتاً جديداً.", "ex": "Generative AI created this image.", "exa": "أنشأ الذكاء الاصطناعي التوليدي هذه الصورة."}, {"f": "ai", "e": "Overfitting", "a": "فرط التخصيص", "p": "أوفر فيتينغ", "x": "حفظ النموذج لبيانات التدريب وضعفه مع بيانات جديدة.", "ex": "Overfitting hurts real performance.", "exa": "يضر فرط التخصيص بالأداء الحقيقي."}, {"f": "ai", "e": "Accuracy", "a": "الدقة", "p": "أكيورسي", "x": "نسبة الإجابات الصحيحة من مجموع الإجابات.", "ex": "The accuracy reached ninety percent.", "exa": "وصلت الدقة إلى تسعين بالمئة."}, {"f": "programming", "e": "Variable", "a": "المتغير", "p": "فيريابل", "x": "اسم يخزن قيمة يمكن تغييرها.", "ex": "The variable stores the user name.", "exa": "يخزن المتغير اسم المستخدم."}, {"f": "programming", "e": "Function", "a": "الدالة", "p": "فانكشن", "x": "كتلة كود تنفذ مهمة ويمكن إعادة استخدامها.", "ex": "Call the function again.", "exa": "استدعِ الدالة مرة أخرى."}, {"f": "programming", "e": "Loop", "a": "الحلقة التكرارية", "p": "لوب", "x": "تكرار تنفيذ الكود عدة مرات.", "ex": "The loop prints ten numbers.", "exa": "تطبع الحلقة عشرة أرقام."}, {"f": "programming", "e": "Condition", "a": "الشرط", "p": "كونديشن", "x": "قرار يعتمد على صحة عبارة أو خطئها.", "ex": "The condition checks the age.", "exa": "يتحقق الشرط من العمر."}, {"f": "programming", "e": "Array", "a": "المصفوفة", "p": "أراي", "x": "قائمة قيم مرتبة تحت اسم واحد.", "ex": "The array contains five colors.", "exa": "تحتوي المصفوفة على خمسة ألوان."}, {"f": "programming", "e": "Object", "a": "الكائن", "p": "أوبجكت", "x": "مجموعة خصائص وقيم تصف شيئاً واحداً.", "ex": "The object has a name and age.", "exa": "للكائن اسم وعمر."}, {"f": "programming", "e": "Class", "a": "الصنف", "p": "كلاس", "x": "قالب لإنشاء كائنات متشابهة.", "ex": "Create a class for students.", "exa": "أنشئ صنفاً للطلاب."}, {"f": "programming", "e": "Bug", "a": "الخطأ البرمجي", "p": "بَغ", "x": "خلل يسبب سلوكاً غير متوقع في البرنامج.", "ex": "We fixed the bug today.", "exa": "أصلحنا الخطأ البرمجي اليوم."}, {"f": "programming", "e": "Debugging", "a": "تصحيح الأخطاء", "p": "ديباغينغ", "x": "البحث عن الأخطاء وإصلاحها خطوة بخطوة.", "ex": "Debugging requires patience.", "exa": "يتطلب تصحيح الأخطاء الصبر."}, {"f": "programming", "e": "Compiler", "a": "المترجم البرمجي", "p": "كومبايلر", "x": "يحول الكود إلى لغة يفهمها الحاسوب.", "ex": "The compiler reported an error.", "exa": "أبلغ المترجم البرمجي عن خطأ."}, {"f": "programming", "e": "Syntax", "a": "بنية اللغة / الصياغة", "p": "سينتاكس", "x": "قواعد كتابة الكود في لغة برمجة.", "ex": "Check the syntax carefully.", "exa": "تحقق من الصياغة بعناية."}, {"f": "programming", "e": "Framework", "a": "إطار العمل", "p": "فريم وورك", "x": "هيكل جاهز يساعد على بناء التطبيقات بسرعة.", "ex": "This framework speeds up development.", "exa": "يسرّع إطار العمل هذا التطوير."}, {"f": "programming", "e": "Library", "a": "المكتبة البرمجية", "p": "لايبرري", "x": "كود جاهز تستدعيه بدل كتابته من الصفر.", "ex": "Use a library for charts.", "exa": "استخدم مكتبة للرسوم البيانية."}, {"f": "programming", "e": "Version Control", "a": "التحكم في الإصدارات", "p": "فيرجن كونترول", "x": "تتبع تغييرات الكود والرجوع لنسخ سابقة.", "ex": "Version control protects our code.", "exa": "يحمي التحكم في الإصدارات كودنا."}, {"f": "programming", "e": "Open Source", "a": "مفتوح المصدر", "p": "أوبن سورس", "x": "برنامج كوده متاح للاطلاع والتعديل وفق ترخيصه.", "ex": "Open source tools are popular.", "exa": "الأدوات مفتوحة المصدر شائعة."}, {"f": "web", "e": "Internet", "a": "الإنترنت", "p": "إنترنت", "x": "شبكة عالمية تربط الأجهزة والخدمات.", "ex": "The internet connects the world.", "exa": "يربط الإنترنت العالم."}, {"f": "web", "e": "Website", "a": "الموقع الإلكتروني", "p": "ويب سايت", "x": "مجموعة صفحات على الإنترنت تحت نطاق واحد.", "ex": "Visit our website today.", "exa": "زُر موقعنا الإلكتروني اليوم."}, {"f": "web", "e": "Browser", "a": "المتصفح", "p": "براوزر", "x": "برنامج لعرض صفحات الويب مثل كروم.", "ex": "Open the link in your browser.", "exa": "افتح الرابط في متصفحك."}, {"f": "web", "e": "Server", "a": "الخادم", "p": "سيرفر", "x": "حاسوب يقدم البيانات والخدمات للأجهزة الأخرى.", "ex": "The server is very fast.", "exa": "الخادم سريع جداً."}, {"f": "web", "e": "Client", "a": "العميل", "p": "كلاينت", "x": "جهاز أو برنامج يطلب خدمة من الخادم.", "ex": "The client sent a request.", "exa": "أرسل العميل طلباً."}, {"f": "web", "e": "Domain", "a": "النطاق", "p": "دومين", "x": "اسم الموقع الذي يكتبه الزائر مثل example.com.", "ex": "Choose a short domain.", "exa": "اختر نطاقاً قصيراً."}, {"f": "web", "e": "Hosting", "a": "الاستضافة", "p": "هوستينغ", "x": "خدمة تخزين ملفات الموقع وتشغيلها على خادم.", "ex": "Hosting keeps the site online.", "exa": "تبقي الاستضافة الموقع متصلاً."}, {"f": "web", "e": "URL", "a": "رابط / عنوان الويب", "p": "يو آر إل", "x": "العنوان الكامل لصفحة أو ملف على الويب.", "ex": "Copy the URL and share it.", "exa": "انسخ الرابط وشاركه."}, {"f": "web", "e": "HTTP", "a": "بروتوكول نقل النص التشعبي", "p": "إتش تي تي بي", "x": "قواعد تبادل صفحات الويب بين المتصفح والخادم.", "ex": "HTTP transfers web pages.", "exa": "ينقل بروتوكول HTTP صفحات الويب."}, {"f": "web", "e": "HTTPS", "a": "بروتوكول الويب الآمن", "p": "إتش تي تي بي إس", "x": "نسخة مشفرة وآمنة من HTTP.", "ex": "Always prefer HTTPS sites.", "exa": "فضّل دائماً مواقع HTTPS."}, {"f": "web", "e": "HTML", "a": "لغة ترميز النص التشعبي", "p": "إتش تي إم إل", "x": "لغة بناء هيكل صفحات الويب وعناصرها.", "ex": "HTML builds the page structure.", "exa": "تبني HTML هيكل الصفحة."}, {"f": "web", "e": "CSS", "a": "أوراق الأنماط المتتالية", "p": "سي إس إس", "x": "لغة تنسيق الألوان والخطوط وتخطيط الصفحة.", "ex": "CSS makes the page beautiful.", "exa": "تجعل CSS الصفحة جميلة."}, {"f": "web", "e": "JavaScript", "a": "جافا سكريبت", "p": "جافا سكريبت", "x": "لغة تضيف التفاعل والحركة لصفحات الويب.", "ex": "JavaScript makes buttons interactive.", "exa": "تجعل جافا سكريبت الأزرار تفاعلية."}, {"f": "web", "e": "Frontend", "a": "الواجهة الأمامية", "p": "فرونت إند", "x": "الجزء الذي يراه المستخدم ويتفاعل معه.", "ex": "The frontend looks clean.", "exa": "تبدو الواجهة الأمامية نظيفة."}, {"f": "web", "e": "Backend", "a": "الخلفية / جانب الخادم", "p": "باك إند", "x": "المنطق وقواعد البيانات خلف الواجهة.", "ex": "The backend saves user data.", "exa": "تحفظ الخلفية بيانات المستخدم."}, {"f": "data", "e": "Database", "a": "قاعدة البيانات", "p": "داتا بيس", "x": "نظام منظم لحفظ البيانات واسترجاعها.", "ex": "The database stores customer records.", "exa": "تحفظ قاعدة البيانات سجلات العملاء."}, {"f": "data", "e": "Table", "a": "الجدول", "p": "تيبل", "x": "صفوف وأعمدة تنظم البيانات داخل القاعدة.", "ex": "The table has ten rows.", "exa": "في الجدول عشرة صفوف."}, {"f": "data", "e": "Query", "a": "الاستعلام", "p": "كويري", "x": "طلب لاسترجاع بيانات أو تعديلها.", "ex": "The query returned five results.", "exa": "أعاد الاستعلام خمس نتائج."}, {"f": "data", "e": "SQL", "a": "لغة الاستعلامات البنيوية", "p": "إس كيو إل", "x": "لغة التعامل مع قواعد البيانات العلائقية.", "ex": "Learn SQL to query data.", "exa": "تعلم SQL لاستعلام البيانات."}, {"f": "data", "e": "Cloud Computing", "a": "الحوسبة السحابية", "p": "كلاود كمبيوتينغ", "x": "استخدام خوادم وخدمات عبر الإنترنت بدل جهازك.", "ex": "Cloud computing scales easily.", "exa": "تتوسع الحوسبة السحابية بسهولة."}, {"f": "data", "e": "Backup", "a": "النسخة الاحتياطية", "p": "باك أب", "x": "نسخة إضافية لحماية البيانات من الفقدان.", "ex": "Make a backup every week.", "exa": "اصنع نسخة احتياطية كل أسبوع."}, {"f": "data", "e": "Storage", "a": "التخزين", "p": "ستورج", "x": "مساحة حفظ الملفات والبيانات.", "ex": "My phone storage is full.", "exa": "مساحة تخزين هاتفي ممتلئة."}, {"f": "data", "e": "Big Data", "a": "البيانات الضخمة", "p": "بيغ داتا", "x": "بيانات هائلة تحتاج أدوات خاصة لتحليلها.", "ex": "Big data reveals trends.", "exa": "تكشف البيانات الضخمة الاتجاهات."}, {"f": "data", "e": "Data Analysis", "a": "تحليل البيانات", "p": "داتا أناليسيس", "x": "فحص البيانات لاستخراج معنى وقرارات.", "ex": "Data analysis guides decisions.", "exa": "يوجّه تحليل البيانات القرارات."}, {"f": "data", "e": "Spreadsheet", "a": "جدول البيانات", "p": "سبريد شيت", "x": "ملف جداول للحساب والتنظيم مثل إكسل.", "ex": "Put the numbers in a spreadsheet.", "exa": "ضع الأرقام في جدول بيانات."}, {"f": "data", "e": "File", "a": "الملف", "p": "فايل", "x": "وحدة بيانات محفوظة مثل صورة أو مستند.", "ex": "Send me the file please.", "exa": "أرسل لي الملف من فضلك."}, {"f": "data", "e": "Folder", "a": "المجلد", "p": "فولدر", "x": "حاوية تنظم الملفات داخل الجهاز.", "ex": "Create a new folder.", "exa": "أنشئ مجلداً جديداً."}, {"f": "data", "e": "Download", "a": "التنزيل", "p": "داون لود", "x": "جلب ملف من الإنترنت إلى جهازك.", "ex": "Download the application now.", "exa": "نزّل التطبيق الآن."}, {"f": "data", "e": "Upload", "a": "الرفع", "p": "أب لود", "x": "إرسال ملف من جهازك إلى الإنترنت.", "ex": "Upload your video today.", "exa": "ارفع فيديوك اليوم."}, {"f": "data", "e": "Cache", "a": "ذاكرة التخزين المؤقت", "p": "كاش", "x": "نسخ مؤقتة لتسريع الوصول للبيانات المتكررة.", "ex": "Clear the cache to fix it.", "exa": "امسح ذاكرة التخزين المؤقت لإصلاحه."}, {"f": "cyber", "e": "Password", "a": "كلمة المرور", "p": "باس وورد", "x": "سر تستخدمه لإثبات هويتك عند الدخول.", "ex": "Use a strong password.", "exa": "استخدم كلمة مرور قوية."}, {"f": "cyber", "e": "Phishing", "a": "التصيد الاحتيالي", "p": "فيشينغ", "x": "رسائل خادعة تسرق بياناتك بانتحال جهة موثوقة.", "ex": "Phishing emails steal passwords.", "exa": "تسرق رسائل التصيد كلمات المرور."}, {"f": "cyber", "e": "Malware", "a": "البرمجيات الخبيثة", "p": "مال وير", "x": "برامج ضارة تسرق أو تدمر أو تتجسس.", "ex": "Malware infected the computer.", "exa": "أصابت البرمجيات الخبيثة الحاسوب."}, {"f": "cyber", "e": "Virus", "a": "الفيروس", "p": "فايروس", "x": "برنامج خبيث ينتشر بإصابة ملفات أخرى.", "ex": "The virus spread through files.", "exa": "انتشر الفيروس عبر الملفات."}, {"f": "cyber", "e": "Firewall", "a": "جدار الحماية", "p": "فاير وول", "x": "حاجز يراقب حركة الشبكة ويمنع غير المسموح.", "ex": "The firewall blocked the attack.", "exa": "منع جدار الحماية الهجوم."}, {"f": "cyber", "e": "Encryption", "a": "التشفير", "p": "إنكريبشن", "x": "تحويل البيانات لصيغة لا يقرأها إلا صاحب المفتاح.", "ex": "Encryption protects private messages.", "exa": "يحمي التشفير الرسائل الخاصة."}, {"f": "cyber", "e": "Hacker", "a": "المخترق / الهاكر", "p": "هاكر", "x": "شخص يخترق الأنظمة؛ قد يكون أخلاقياً بإذن أو مجرماً بلا إذن.", "ex": "An ethical hacker helps companies.", "exa": "يساعد الهاكر الأخلاقي الشركات."}, {"f": "cyber", "e": "Vulnerability", "a": "الثغرة الأمنية", "p": "فالنرابيليتي", "x": "ضعف يمكن استغلاله لاختراق نظام.", "ex": "Patch the vulnerability quickly.", "exa": "أصلح الثغرة الأمنية بسرعة."}, {"f": "cyber", "e": "Authentication", "a": "المصادقة", "p": "أوثينتيكيشن", "x": "التحقق من هوية المستخدم قبل منحه الدخول.", "ex": "Authentication failed twice.", "exa": "فشلت المصادقة مرتين."}, {"f": "cyber", "e": "Two-Factor Authentication", "a": "المصادقة الثنائية", "p": "تو فاكتور أوثينتيكيشن", "x": "خطوة تحقق إضافية بعد كلمة المرور.", "ex": "Enable two-factor authentication.", "exa": "فعّل المصادقة الثنائية."}, {"f": "cyber", "e": "Antivirus", "a": "مضاد الفيروسات", "p": "أنتي فايروس", "x": "برنامج يكشف البرمجيات الخبيثة ويزيلها.", "ex": "Update your antivirus regularly.", "exa": "حدّث مضاد الفيروسات بانتظام."}, {"f": "cyber", "e": "Ransomware", "a": "برمجيات الفدية", "p": "رانسوم وير", "x": "خبيث يشفر ملفاتك ويطلب مالاً لفكها.", "ex": "Ransomware locked the files.", "exa": "أقفلت برمجيات الفدية الملفات."}, {"f": "cyber", "e": "Privacy", "a": "الخصوصية", "p": "برايفسي", "x": "حقك في التحكم ببياناتك الشخصية.", "ex": "Protect your privacy online.", "exa": "احمِ خصوصيتك على الإنترنت."}, {"f": "cyber", "e": "Security Update", "a": "التحديث الأمني", "p": "سيكيوريتي أبديت", "x": "إصلاح رسمي يسد ثغرات مكتشفة.", "ex": "Install the security update now.", "exa": "ثبّت التحديث الأمني الآن."}, {"f": "cyber", "e": "Penetration Testing", "a": "اختبار الاختراق", "p": "بينتريشن تيستينغ", "x": "محاكاة هجوم مصرح بها لاكتشاف الثغرات.", "ex": "Penetration testing needs written permission.", "exa": "يحتاج اختبار الاختراق إذناً مكتوباً."}, {"f": "devices", "e": "Computer", "a": "الحاسوب", "p": "كمبيوتر", "x": "جهاز يعالج البيانات وينفذ البرامج.", "ex": "My computer is new.", "exa": "حاسوبي جديد."}, {"f": "devices", "e": "Laptop", "a": "الحاسوب المحمول", "p": "لابتوب", "x": "حاسوب خفيف بشاشة وبطارية مدمجة.", "ex": "I study on my laptop.", "exa": "أدرس على حاسوبي المحمول."}, {"f": "devices", "e": "Smartphone", "a": "الهاتف الذكي", "p": "سمارت فون", "x": "هاتف بشاشة لمس وتطبيقات وإنترنت.", "ex": "Charge your smartphone tonight.", "exa": "اشحن هاتفك الذكي الليلة."}, {"f": "devices", "e": "Processor", "a": "المعالج", "p": "بروسيسر", "x": "عقل الجهاز الذي ينفذ العمليات والحسابات.", "ex": "A fast processor improves speed.", "exa": "يحسّن المعالج السريع السرعة."}, {"f": "devices", "e": "Memory", "a": "الذاكرة", "p": "ميموري", "x": "مساحة مؤقتة للبيانات أثناء تشغيل البرامج.", "ex": "More memory helps multitasking.", "exa": "تساعد ذاكرة أكبر على تعدد المهام."}, {"f": "devices", "e": "Hard Drive", "a": "القرص الصلب", "p": "هارد درايف", "x": "وحدة التخزين الدائم للملفات والبرامج.", "ex": "The hard drive is almost full.", "exa": "القرص الصلب ممتلئ تقريباً."}, {"f": "devices", "e": "Screen", "a": "الشاشة", "p": "سكرين", "x": "سطح عرض الصور والنصوص في الجهاز.", "ex": "The screen is very bright.", "exa": "الشاشة ساطعة جداً."}, {"f": "devices", "e": "Keyboard", "a": "لوحة المفاتيح", "p": "كي بورد", "x": "أزرار لكتابة الحروف والأوامر.", "ex": "Type with the keyboard.", "exa": "اكتب بلوحة المفاتيح."}, {"f": "devices", "e": "Mouse", "a": "الفأرة", "p": "ماوس", "x": "أداة لتحريك المؤشر والنقر على الشاشة.", "ex": "Click with the mouse.", "exa": "انقر بالفأرة."}, {"f": "devices", "e": "Battery", "a": "البطارية", "p": "باتري", "x": "مصدر طاقة الجهاز القابل للشحن.", "ex": "The battery lasts all day.", "exa": "تدوم البطارية طوال اليوم."}, {"f": "devices", "e": "Camera", "a": "الكاميرا", "p": "كاميرا", "x": "جهاز أو عدسة لالتقاط الصور والفيديو.", "ex": "The camera quality is excellent.", "exa": "جودة الكاميرا ممتازة."}, {"f": "devices", "e": "Printer", "a": "الطابعة", "p": "برينتر", "x": "جهاز يطبع المستندات والصور على ورق.", "ex": "The printer needs paper.", "exa": "تحتاج الطابعة ورقاً."}, {"f": "devices", "e": "Router", "a": "الموجّه / الراوتر", "p": "راوتر", "x": "جهاز يوزع الإنترنت على أجهزة المنزل.", "ex": "Restart the router please.", "exa": "أعد تشغيل الراوتر من فضلك."}, {"f": "devices", "e": "Operating System", "a": "نظام التشغيل", "p": "أوبريتينغ سيستم", "x": "برنامج يدير الجهاز مثل ويندوز وأندرويد.", "ex": "Update the operating system.", "exa": "حدّث نظام التشغيل."}, {"f": "devices", "e": "Application", "a": "التطبيق", "p": "أبليكيشن", "x": "برنامج يؤدي مهمة للمستخدم على جهازه.", "ex": "Download the application for free.", "exa": "نزّل التطبيق مجاناً."}, {"f": "design", "e": "Design", "a": "التصميم", "p": "ديزاين", "x": "ترتيب العناصر بصرياً لهدف واضح وجميل.", "ex": "Good design attracts attention.", "exa": "يجذب التصميم الجيد الانتباه."}, {"f": "design", "e": "Logo", "a": "الشعار", "p": "لوغو", "x": "علامة بصرية تمثل شركة أو قناة.", "ex": "Design a simple logo.", "exa": "صمم شعاراً بسيطاً."}, {"f": "design", "e": "Color", "a": "اللون", "p": "كَلر", "x": "عنصر بصري يؤثر في المشاعر والهوية.", "ex": "Blue is my favorite color.", "exa": "الأزرق لوني المفضل."}, {"f": "design", "e": "Font", "a": "الخط", "p": "فونت", "x": "شكل الحروف المستخدم في النصوص.", "ex": "Choose a clear font.", "exa": "اختر خطاً واضحاً."}, {"f": "design", "e": "Image", "a": "الصورة", "p": "إميج", "x": "عنصر بصري ثابت مثل رسم أو لقطة.", "ex": "Upload a clear image.", "exa": "ارفع صورة واضحة."}, {"f": "design", "e": "Video", "a": "الفيديو", "p": "فيديو", "x": "صور متحركة مع صوت غالباً.", "ex": "Watch the new video.", "exa": "شاهد الفيديو الجديد."}, {"f": "design", "e": "Thumbnail", "a": "الصورة المصغرة", "p": "ثامبنيل", "x": "غلاف الفيديو الذي يجذب المشاهد للنقر.", "ex": "The thumbnail must be bold.", "exa": "يجب أن تكون الصورة المصغرة جريئة."}, {"f": "design", "e": "Editing", "a": "المونتاج / التحرير", "p": "إديتينغ", "x": "قص المحتوى وترتيبه وتحسينه قبل النشر.", "ex": "Editing takes two hours.", "exa": "يستغرق المونتاج ساعتين."}, {"f": "design", "e": "Animation", "a": "الرسوم المتحركة", "p": "أنيميشن", "x": "تحريك عناصر أو شخصيات إطاراً بعد إطار.", "ex": "Animation makes learning fun.", "exa": "تجعل الرسوم المتحركة التعلم ممتعاً."}, {"f": "design", "e": "Template", "a": "القالب", "p": "تيمبليت", "x": "تصميم جاهز تعدّله بدل البدء من الصفر.", "ex": "Use this template for covers.", "exa": "استخدم هذا القالب للأغلفة."}, {"f": "design", "e": "Layout", "a": "التخطيط / التوزيع", "p": "لاي آوت", "x": "ترتيب العناصر داخل الصفحة أو التصميم.", "ex": "The layout is balanced.", "exa": "التوزيع متوازن."}, {"f": "design", "e": "Icon", "a": "الأيقونة", "p": "آيكون", "x": "رمز صغير يمثل إجراءً أو قسماً.", "ex": "Click the settings icon.", "exa": "انقر أيقونة الإعدادات."}, {"f": "design", "e": "Content", "a": "المحتوى", "p": "كونتنت", "x": "ما تقدمه للجمهور من فيديو أو نص أو صورة.", "ex": "Valuable content grows channels.", "exa": "ينمّي المحتوى القيّم القنوات."}, {"f": "design", "e": "Creator", "a": "صانع المحتوى", "p": "كرييتر", "x": "شخص ينتج محتوى وينشره للجمهور.", "ex": "Every creator needs consistency.", "exa": "يحتاج كل صانع محتوى إلى الاستمرارية."}, {"f": "design", "e": "Audience", "a": "الجمهور", "p": "أودينس", "x": "الناس الذين يتابعون محتواك أو منتجك.", "ex": "Know your audience well.", "exa": "اعرف جمهورك جيداً."}, {"f": "work", "e": "Marketing", "a": "التسويق", "p": "ماركتينغ", "x": "الترويج لمنتج أو خدمة وجذب العملاء.", "ex": "Marketing builds trust.", "exa": "يبني التسويق الثقة."}, {"f": "work", "e": "Brand", "a": "العلامة التجارية", "p": "براند", "x": "هوية وسمعة تميز منتجاً أو شركة.", "ex": "Build a strong brand.", "exa": "ابنِ علامة تجارية قوية."}, {"f": "work", "e": "Customer", "a": "العميل / الزبون", "p": "كاستمر", "x": "شخص يشتري منتجك أو يستخدم خدمتك.", "ex": "The customer is happy.", "exa": "العميل سعيد."}, {"f": "work", "e": "Product", "a": "المنتج", "p": "برودكت", "x": "شيء يقدم للبيع أو الاستخدام.", "ex": "Our product solves a problem.", "exa": "يحل منتجنا مشكلة."}, {"f": "work", "e": "Service", "a": "الخدمة", "p": "سيرفس", "x": "عمل يقدم للعميل مقابل أجر أو مجاناً.", "ex": "We offer fast service.", "exa": "نقدم خدمة سريعة."}, {"f": "work", "e": "Advertisement", "a": "الإعلان", "p": "أدفرتايزمنت", "x": "رسالة مدفوعة للترويج لمنتج أو خدمة.", "ex": "The advertisement reached millions.", "exa": "وصل الإعلان إلى الملايين."}, {"f": "work", "e": "Social Media", "a": "وسائل التواصل الاجتماعي", "p": "سوشال ميديا", "x": "منصات تفاعل ونشر مثل يوتيوب وفيسبوك.", "ex": "Social media spreads news fast.", "exa": "تنشر وسائل التواصل الأخبار بسرعة."}, {"f": "work", "e": "Email", "a": "البريد الإلكتروني", "p": "إيميل", "x": "رسائل ترسل عبر الإنترنت لعنوان بريدي.", "ex": "Check your email inbox.", "exa": "تحقق من صندوق بريدك الإلكتروني."}, {"f": "work", "e": "Meeting", "a": "الاجتماع", "p": "ميتينغ", "x": "لقاء لمناقشة عمل واتخاذ قرارات.", "ex": "The meeting starts at nine.", "exa": "يبدأ الاجتماع في التاسعة."}, {"f": "work", "e": "Project", "a": "المشروع", "p": "بروجكت", "x": "عمل له هدف وخطوات وموعد إنجاز.", "ex": "Finish the project this week.", "exa": "أنهِ المشروع هذا الأسبوع."}, {"f": "work", "e": "Deadline", "a": "الموعد النهائي", "p": "ديد لاين", "x": "آخر وقت مسموح لإنجاز مهمة.", "ex": "The deadline is tomorrow.", "exa": "الموعد النهائي غداً."}, {"f": "work", "e": "Freelance", "a": "العمل الحر", "p": "فري لانس", "x": "عمل مستقل لعملاء مختلفين دون وظيفة ثابتة.", "ex": "Freelance work needs discipline.", "exa": "يحتاج العمل الحر انضباطاً."}, {"f": "work", "e": "Business", "a": "العمل / التجارة", "p": "بيزنس", "x": "نشاط بيع منتجات أو خدمات لتحقيق دخل.", "ex": "Start a small business.", "exa": "ابدأ عملاً صغيراً."}, {"f": "work", "e": "Sales", "a": "المبيعات", "p": "سيلز", "x": "عمليات بيع المنتجات أو الخدمات.", "ex": "Sales increased this month.", "exa": "زادت المبيعات هذا الشهر."}, {"f": "work", "e": "Strategy", "a": "الاستراتيجية", "p": "ستراتيجي", "x": "خطة طويلة لتحقيق هدف محدد.", "ex": "We need a clear strategy.", "exa": "نحتاج استراتيجية واضحة."}, {"f": "games", "e": "Game", "a": "اللعبة", "p": "غيم", "x": "نشاط ترفيهي بقواعد وهدف للفوز.", "ex": "This game is exciting.", "exa": "هذه اللعبة مثيرة."}, {"f": "games", "e": "Player", "a": "اللاعب", "p": "بلاير", "x": "الشخص الذي يلعب اللعبة.", "ex": "The player won the match.", "exa": "فاز اللاعب بالمباراة."}, {"f": "games", "e": "Level", "a": "المرحلة / المستوى", "p": "ليفل", "x": "جزء من اللعبة أو درجة تقدم اللاعب.", "ex": "Reach level ten today.", "exa": "صِل إلى المستوى العاشر اليوم."}, {"f": "games", "e": "Score", "a": "النقاط / النتيجة", "p": "سكور", "x": "عدد نقاط اللاعب أو نتيجة المباراة.", "ex": "My score is very high.", "exa": "نقاطي عالية جداً."}, {"f": "games", "e": "Character", "a": "الشخصية", "p": "كاركتر", "x": "بطل أو كائن تتحكم به داخل اللعبة.", "ex": "Choose your character.", "exa": "اختر شخصيتك."}, {"f": "games", "e": "Mission", "a": "المهمة", "p": "ميشن", "x": "هدف يجب إنجازه داخل اللعبة.", "ex": "Complete the mission quickly.", "exa": "أكمل المهمة بسرعة."}, {"f": "games", "e": "Enemy", "a": "العدو", "p": "إنمي", "x": "خصم يحاول منعك من الفوز.", "ex": "Defeat the enemy boss.", "exa": "اهزم زعيم الأعداء."}, {"f": "games", "e": "Weapon", "a": "السلاح", "p": "ويبن", "x": "أداة قتال داخل اللعبة.", "ex": "Upgrade your weapon.", "exa": "طوّر سلاحك."}, {"f": "games", "e": "Map", "a": "الخريطة", "p": "ماب", "x": "رسم يوضح أماكن عالم اللعبة.", "ex": "Open the map to navigate.", "exa": "افتح الخريطة للتنقل."}, {"f": "games", "e": "Multiplayer", "a": "متعدد اللاعبين", "p": "مالتي بلاير", "x": "لعب جماعي مع أشخاص آخرين.", "ex": "Multiplayer mode is fun.", "exa": "وضع متعدد اللاعبين ممتع."}, {"f": "games", "e": "Graphics", "a": "الرسوميات", "p": "غرافيكس", "x": "جودة الصور والمشاهد داخل اللعبة.", "ex": "The graphics look realistic.", "exa": "تبدو الرسوميات واقعية."}, {"f": "games", "e": "Controller", "a": "يد التحكم", "p": "كونترولر", "x": "أداة للتحكم باللعبة بالأزرار والعصي.", "ex": "Connect the controller first.", "exa": "صِل يد التحكم أولاً."}, {"f": "games", "e": "Achievement", "a": "الإنجاز", "p": "أتشيفمنت", "x": "جائزة افتراضية عند تحقيق هدف صعب.", "ex": "Unlock a new achievement.", "exa": "افتح إنجازاً جديداً."}, {"f": "games", "e": "Leaderboard", "a": "لوحة الصدارة", "p": "ليدر بورد", "x": "ترتيب أفضل اللاعبين حسب النقاط.", "ex": "Climb the leaderboard.", "exa": "اصعد لوحة الصدارة."}, {"f": "games", "e": "Avatar", "a": "الشخصية الافتراضية", "p": "أفاتار", "x": "تمثيل بصري للاعب داخل العالم الرقمي.", "ex": "Customize your avatar.", "exa": "خصّص شخصيتك الافتراضية."}, {"f": "general", "e": "Technology", "a": "التقنية", "p": "تكنولوجي", "x": "أدوات وأنظمة تسهل الحياة والعمل.", "ex": "Technology changes quickly.", "exa": "تتغير التقنية بسرعة."}, {"f": "general", "e": "Digital", "a": "رقمي", "p": "ديجيتال", "x": "يعمل بالحاسوب والبيانات الإلكترونية.", "ex": "We live in a digital age.", "exa": "نعيش في عصر رقمي."}, {"f": "general", "e": "Online", "a": "متصل / عبر الإنترنت", "p": "أون لاين", "x": "متاح أو نشط على شبكة الإنترنت.", "ex": "The lesson is online.", "exa": "الدرس عبر الإنترنت."}, {"f": "general", "e": "Offline", "a": "غير متصل", "p": "أوف لاين", "x": "يعمل دون اتصال بالإنترنت.", "ex": "Download it for offline use.", "exa": "نزّله للاستخدام دون اتصال."}, {"f": "general", "e": "Account", "a": "الحساب", "p": "أكاونت", "x": "ملفك الشخصي في خدمة أو موقع.", "ex": "Create a free account.", "exa": "أنشئ حساباً مجانياً."}, {"f": "general", "e": "Settings", "a": "الإعدادات", "p": "سيتينغز", "x": "خيارات ضبط الجهاز أو التطبيق.", "ex": "Open settings to change language.", "exa": "افتح الإعدادات لتغيير اللغة."}, {"f": "general", "e": "Notification", "a": "الإشعار", "p": "نوتيفيكيشن", "x": "تنبيه يصلك عن حدث جديد.", "ex": "Turn off noisy notifications.", "exa": "أوقف الإشعارات المزعجة."}, {"f": "general", "e": "Link", "a": "الرابط", "p": "لينك", "x": "عنوان ينقلك لصفحة أو ملف آخر.", "ex": "Click the link below.", "exa": "انقر الرابط بالأسفل."}, {"f": "general", "e": "Search", "a": "البحث", "p": "سيرش", "x": "الاستعلام للعثور على معلومة أو شيء.", "ex": "Search for the answer.", "exa": "ابحث عن الإجابة."}, {"f": "general", "e": "Share", "a": "المشاركة", "p": "شير", "x": "إرسال محتوى لآخرين أو نشره.", "ex": "Share the video with friends.", "exa": "شارك الفيديو مع الأصدقاء."}, {"f": "general", "e": "Like", "a": "الإعجاب", "p": "لايك", "x": "زر يعبر عن تقديرك للمحتوى.", "ex": "Press like if you enjoyed it.", "exa": "اضغط إعجاب إن استمتعت."}, {"f": "general", "e": "Comment", "a": "التعليق", "p": "كومنت", "x": "رأي تكتبه أسفل محتوى منشور.", "ex": "Leave a kind comment.", "exa": "اترك تعليقاً لطيفاً."}, {"f": "general", "e": "Follow", "a": "المتابعة", "p": "فولو", "x": "الاشتراك في تحديثات شخص أو صفحة.", "ex": "Follow the page for updates.", "exa": "تابع الصفحة للتحديثات."}, {"f": "general", "e": "Subscribe", "a": "الاشتراك", "p": "سبسكرايب", "x": "التسجيل لتلقي جديد قناة أو خدمة.", "ex": "Subscribe to the channel.", "exa": "اشترك في القناة."}, {"f": "general", "e": "User", "a": "المستخدم", "p": "يوزر", "x": "الشخص الذي يستعمل جهازاً أو خدمة.", "ex": "The user needs help.", "exa": "يحتاج المستخدم مساعدة."}];
let dictField='all',dictQuery='';
let dictQuizState=null,cyberQuizState=null;
function dictFieldName(id){const f=DICT_FIELDS.find(x=>x.id===id);return f?f.name:id;}
function dictFiltered(){const q=dictQuery.trim().toLowerCase();return DICT_TERMS.filter(t=>(dictField==='all'||t.f===dictField)&&(!q||t.e.toLowerCase().includes(q)||t.a.includes(dictQuery.trim())||t.p.includes(dictQuery.trim())||t.x.includes(dictQuery.trim())));}
function dictTermCard(t){return `<div class="card"><span class="badge">${esc(dictFieldName(t.f))}</span><h3 dir="ltr" style="text-align:right">${esc(t.e)} <button class="btn" data-s="${esc(t.e)}" onclick="speak(this.dataset.s)" aria-label="استمع للنطق">🔊 نطق</button></h3><p><b>${esc(t.a)}</b> — النطق: ${esc(t.p)}</p><p>${esc(t.x)}</p><div class="box"><p dir="ltr" style="text-align:right">${esc(t.ex)} <button class="btn" data-s="${esc(t.ex)}" onclick="speak(this.dataset.s)">🔊</button></p><p class="muted">${esc(t.exa)}</p></div></div>`;}
function dictListHtml(){const list=dictFiltered();if(!list.length)return `<div class="msg">لا توجد نتائج مطابقة. جرّب كلمة أخرى بالعربية أو الإنجليزية أو النطق.</div>`;return `<p class="muted">عدد النتائج: ${list.length} من ${DICT_TERMS.length} مصطلحاً</p><div class="grid">${list.map(dictTermCard).join('')}</div>`;}
function dictSearch(v){dictQuery=v||'';const el=document.getElementById('dictList');if(el)el.innerHTML=dictListHtml();}
function dictFilter(f){dictField=f;document.querySelectorAll('[data-dict-field]').forEach(b=>{b.style.opacity=b.dataset.dictField===f?'1':'.65';});const el=document.getElementById('dictList');if(el)el.innerHTML=dictListHtml();}
function dictShuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function dictQuizStart(){const qs=dictShuffle(DICT_TERMS).slice(0,10).map(t=>{const wrong=dictShuffle(DICT_TERMS.filter(x=>x.e!==t.e)).slice(0,3);return{term:t,options:dictShuffle([t].concat(wrong))};});dictQuizState={qs:qs,i:0,score:0,answered:false};dictQuizRender();}
function dictQuizRender(){const el=document.getElementById('dictQuiz');if(!el||!dictQuizState)return;const s=dictQuizState;if(s.i>=s.qs.length){el.innerHTML=`<div class="msg">انتهى الاختبار! نتيجتك: <b>${s.score} / ${s.qs.length}</b></div><button class="btn" onclick="dictQuizStart()">اختبار جديد</button>`;return;}const q=s.qs[s.i];el.innerHTML=`<p class="muted">السؤال ${s.i+1} من ${s.qs.length} — النقاط: ${s.score}</p><h3>ما معنى <span dir="ltr">${esc(q.term.e)}</span> (${esc(q.term.p)})؟ <button class="btn" data-s="${esc(q.term.e)}" onclick="speak(this.dataset.s)">🔊</button></h3><div class="grid">${q.options.map((o,idx)=>`<button class="btn" onclick="dictQuizAnswer(${idx})">${esc(o.a)}</button>`).join('')}</div><div id="dictQuizMsg"></div>`;}
function dictQuizAnswer(idx){const s=dictQuizState;if(!s||s.answered)return;s.answered=true;const q=s.qs[s.i];const ok=q.options[idx].e===q.term.e;if(ok)s.score++;const m=document.getElementById('dictQuizMsg');if(m)m.innerHTML=`<div class="msg">${ok?'✅ إجابة صحيحة!':'❌ خطأ. الصحيح: '+esc(q.term.a)} — ${esc(q.term.x)}</div><button class="btn" onclick="dictQuizNext()">${s.i+1>=s.qs.length?'عرض النتيجة':'السؤال التالي'}</button>`;}
function dictQuizNext(){if(!dictQuizState)return;dictQuizState.i++;dictQuizState.answered=false;dictQuizRender();}
function dictionaryPage(){const day=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/86400000);const tod=DICT_TERMS[day%DICT_TERMS.length];return page('قاموس المصطلحات التقنية',`<div dir="rtl"><p class="muted">أكثر من 150 مصطلحاً في 10 مجالات: المعنى والنطق بالعربي وشرح مختصر ومثال بالإنجليزية مع ترجمته وزر نطق لكل مصطلح.</p><div class="box"><h2>⭐ مصطلح اليوم</h2>${dictTermCard(tod)}</div><div class="box"><label>ابحث بالعربية أو الإنجليزية أو النطق: <input type="search" placeholder="مثال: phishing أو تصيد أو فيشينغ" oninput="dictSearch(this.value)" style="width:100%;padding:10px"></label><details class="card" style="margin:10px auto;max-width:980px;padding:12px 16px"><summary style="cursor:pointer;font-weight:900;text-align:center">المصطلحات</summary><p style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center"><button class="btn" data-dict-field="all" onclick="dictFilter('all')">الكل (${DICT_TERMS.length})</button> ${DICT_FIELDS.map(f=>`<button class="btn" data-dict-field="${f.id}" onclick="dictFilter('${f.id}')">${esc(f.name)} (${DICT_TERMS.filter(t=>t.f===f.id).length})</button>`).join(' ')}</p></details></div><div id="dictList">${dictListHtml()}</div><div class="box"><h2>🎯 اختبار المصطلحات</h2><p class="muted">10 أسئلة، 4 خيارات لكل سؤال، مع حساب النقاط.</p><div id="dictQuiz"><button class="btn" onclick="dictQuizStart()">ابدأ الاختبار</button></div></div></div>`);}
// ===== الأمن السيبراني الكامل: 8 أقسام =====
const CYBER_SECTIONS=[
{n:1,t:'ما هو الأمن السيبراني؟',d:'التعريف ومثلث CIA وأنواع الهجمات وفروع المجال العشرة'},
{n:2,t:'كيف تدرسه؟ خارطة الطريق',d:'8 مراحل بمهام عملية وخانات تقدم تحفظ في جهازك'},
{n:3,t:'لغات البرمجة للأمن السيبراني',d:'9 لغات: لماذا تحتاجها ومثال كود لكل لغة'},
{n:4,t:'أدوات الأمن السيبراني',d:'20 أداة مصنفة مع روابطها الرسمية وبحث فوري'},
{n:5,t:'مختبرات قانونية للتدريب',d:'منصات آمنة ومصرح بها لتطبيق ما تتعلمه'},
{n:6,t:'الشهادات والوظائف',d:'أشهر الشهادات والمسميات الوظيفية ومهامها'},
{n:7,t:'حماية نفسك',d:'قائمة عملية لحماية حساباتك وأجهزتك اليوم'},
{n:8,t:'اختبر نفسك',d:'10 أسئلة تفاعلية مع النتيجة الفورية'}];
const CYBER_LEGAL='<div class="msg">⚠️ <b>تنبيه قانوني:</b> كل ما هنا للتعلم والدفاع فقط. لا تختبر أي نظام أو شبكة أو حساب لا تملكه إلا بإذن مكتوب صريح من صاحبه، وتدرّب فقط في المختبرات القانونية المخصصة لذلك. الاختراق دون إذن جريمة يعاقب عليها القانون.</div>';
function cyberNav(cur){return '<p>'+CYBER_SECTIONS.map(s=>`<a class="btn" href="#/cyber/${s.n}" style="${s.n===cur?'font-weight:bold;opacity:1':'opacity:.75'}">${s.n}. ${esc(s.t)}</a>`).join(' ')+' <a class="btn" href="#/cyber">القائمة الرئيسية</a></p>';}
function cyberPage(){return page('الأمن السيبراني الكامل',`<div dir="rtl"><p class="muted">دليلك العربي الكامل من الصفر: افهم المجال، اتبع خارطة الطريق، تعلّم اللغات والأدوات، تدرّب قانونياً، ثم اختبر نفسك.</p>${CYBER_LEGAL}<div class="grid">${CYBER_SECTIONS.map(s=>`<div class="card"><span class="badge">القسم ${s.n}</span><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><a class="btn" href="#/cyber/${s.n}">افتح القسم</a></div>`).join('')}</div></div>`);}
function cyberRoute(h){const m=String(h||'').match(/cyber\/?([1-8])?\b/);const n=m&&m[1]?parseInt(m[1],10):0;if(!n)return cyberPage();const fn=[null,cyber1,cyber2,cyber3,cyber4,cyber5,cyber6,cyber7,cyber8][n];return fn?fn():cyberPage();}
function cyberShell(n,title,html){return page(title,`<div dir="rtl">${cyberNav(n)}${html}${CYBER_LEGAL}</div>`);}
function cyber1(){
const attacks=[['التصيد Phishing','رسائل ومواقع مزيفة تنتحل جهة موثوقة لسرقة كلمات المرور والبيانات.'],['البرمجيات الخبيثة Malware','فيروسات وأحصنة طروادة وبرامج تجسس تضر الجهاز أو تسرق البيانات.'],['برمجيات الفدية Ransomware','تشفير ملفات الضحية وطلب مال مقابل فك التشفير.'],['هجوم حجب الخدمة DDoS','إغراق موقع بطلبات هائلة حتى يتوقف عن العمل.'],['حقن SQL','إدخال أوامر خبيثة في حقول موقع لسرقة قاعدة بياناته.'],['البرمجة عبر المواقع XSS','حقن سكريبت خبيث في صفحة يراها زوار آخرون.'],['هجوم الوسيط MitM','اعتراض الاتصال بين طرفين للتجسس أو التعديل، خاصة على Wi-Fi عام.'],['الهندسة الاجتماعية','خداع الإنسان نفسه للحصول على معلومات أو صلاحيات.'],['هجوم القوة الغاشمة Brute Force','تجربة كلمات مرور كثيرة آلياً حتى تنجح واحدة.'],['استغلال ثغرة يوم الصفر Zero-Day','هجوم يستغل ثغرة لا يعرفها المطوّر بعد ولا يوجد لها إصلاح.']];
const branches=[['أمن الشبكات','حماية الشبكات والخوادم والجدران النارية.'],['أمن التطبيقات والويب','اكتشاف ثغرات المواقع والتطبيقات وإصلاحها.'],['أمن المعلومات والحوكمة GRC','السياسات وإدارة المخاطر والامتثال.'],['العمليات الأمنية SOC','مراقبة التنبيهات والاستجابة للحوادث على مدار الساعة.'],['اختبار الاختراق Red Team','محاكاة هجوم مصرح بها لقياس قوة الدفاع.'],['الدفاع والتحصين Blue Team','بناء الدفاعات وكشف الهجمات وإيقافها.'],['الاستجابة للحوادث IR','احتواء الاختراق والتحقيق وإعادة الأنظمة للعمل.'],['الأدلة الرقمية الجنائية Forensics','جمع الأدلة الرقمية وتحليلها بعد الحوادث.'],['أمن السحابة Cloud Security','حماية الحسابات والخدمات على AWS وAzure وGoogle Cloud.'],['أمن الأجهزة المحمولة وIoT','حماية الهواتف والأجهزة الذكية المتصلة.']];
return cyberShell(1,'ما هو الأمن السيبراني؟',`
<div class="box"><h2>التعريف</h2><p>الأمن السيبراني هو حماية الأجهزة والشبكات والبرامج والبيانات من الهجمات الرقمية والوصول غير المصرح به والسرقة والتدمير. هو مزيج من التقنية والعمليات ووعي الإنسان، وهدفه أن تعمل الأنظمة بأمان وأن تبقى البيانات سرية وسليمة ومتاحة لأصحابها فقط.</p></div>
<div class="box"><h2>مثلث CIA — الأهداف الثلاثة</h2><div class="grid">
<div class="card"><span class="badge">C</span><h3>السرية Confidentiality</h3><p>لا يصل للمعلومة إلا المصرح لهم. أدواتها: التشفير، كلمات المرور القوية، المصادقة الثنائية، صلاحيات الوصول.</p></div>
<div class="card"><span class="badge">I</span><h3>السلامة Integrity</h3><p>البيانات صحيحة ولم تُعدّل خفية. أدواتها: البصمات الرقمية Hash، التوقيع الرقمي، النسخ الاحتياطية.</p></div>
<div class="card"><span class="badge">A</span><h3>التوفر Availability</h3><p>الخدمة تعمل وقت الحاجة. أدواتها: الحماية من DDoS، الخوادم الاحتياطية، خطط التعافي من الكوارث.</p></div>
</div></div>
<div class="box"><h2>أشهر أنواع الهجمات</h2><div class="grid">${attacks.map(a=>`<div class="card"><h3>${esc(a[0])}</h3><p>${esc(a[1])}</p></div>`).join('')}</div></div>
<div class="box"><h2>فروع الأمن السيبراني العشرة</h2><div class="grid">${branches.map((b,i)=>`<div class="card"><span class="badge">${i+1}</span><h3>${esc(b[0])}</h3><p>${esc(b[1])}</p></div>`).join('')}</div>
<p class="muted">ابدأ بالأساسيات ثم اختر فرعاً واحداً تتعمق فيه. الخطوة التالية: <a class="btn" href="#/cyber/2">خارطة الطريق</a></p></div>`);}
const CYBER_ROADMAP=[
['أساسيات الحاسوب وتقنية المعلومات','كيف يعمل الحاسوب ونظام التشغيل والملفات والصلاحيات.',['تعلم مكونات الحاسوب ونظامي Windows وLinux أساساً','تدرب على أوامر الطرفية الأساسية: التنقل والملفات والصلاحيات','ثبّت نظام Linux في آلة افتراضية وتدرب عليه أسبوعياً']],
['أساسيات الشبكات','TCP/IP والعناوين والمنافذ والبروتوكولات وDNS وHTTP.',['افهم نموذج OSI وTCP/IP وعناوين IP والمنافذ الشائعة','تتبع طلب موقع من المتصفح حتى الخادم خطوة بخطوة','حلّل حركة شبكتك المنزلية بـWireshark']],
['أساسيات الأمن والمفاهيم','مثلث CIA والتشفير والمصادقة وأنواع الهجمات.',['ادرس مثلث CIA وأنواع الهجمات في القسم الأول','افهم الفرق بين التشفير والبصمة Hash والتوقيع الرقمي','فعّل المصادقة الثنائية على حساباتك ووثّق ما تعلمته']],
['البرمجة والأتمتة','Python أولاً ثم Bash وJavaScript حسب مسارك.',['أكمل أساسيات Python: متغيرات وحلقات ودوال وملفات','اكتب سكريبت يفحص منافذ جهازك أنت فقط','اقرأ كود صفحات ويب وافهم HTML وJavaScript']],
['أدوات الأمن والتحليل','Wireshark وNmap وأدوات فحص الويب والسجلات.',['أتقن Wireshark وNmap على شبكتك ومختبرك فقط','تدرّب على Burp Suite في مختبرات PortSwigger القانونية','تعلم قراءة سجلات النظام والتنبيهات الأمنية']],
['التدريب العملي القانوني','مختبرات وتحديات CTF لبناء مهارة حقيقية.',['أكمل مساراً للمبتدئين في TryHackMe','حل تحديات PicoCTF ووثّق حلولك','ابنِ مختبرك المنزلي بآلات افتراضية معزولة']],
['التخصص والشهادة','اختر دفاعاً SOC أو اختبار اختراق أو سحابة، وشهادة مناسبة.',['اختر تخصصاً واحداً بناءً على تجربتك في المختبرات','جهّز لشهادة مبتدئين معترف بها وادرس منهجها الرسمي','ابنِ ملف أعمال: تقارير مختبرات ومشاريع موثقة']],
['الوظيفة والتطوير المستمر','سيرة ذاتية ومقابلات وتعلم لا يتوقف.',['جهّز سيرة ذاتية تركز على مهاراتك ومختبراتك','تدرّب على أسئلة مقابلات SOC والمبتدئين','تابع أخبار الثغرات والتحديثات الأمنية أسبوعياً']]];
function cyberProgress(){try{return JSON.parse(localStorage.getItem('cyberProgress')||'{}');}catch(e){return{};}}
function cyberProgressToggle(el){const p=cyberProgress();p[el.dataset.k]=el.checked;try{localStorage.setItem('cyberProgress',JSON.stringify(p));}catch(e){}cyberProgressShow();}
function cyberProgressShow(){const boxes=document.querySelectorAll('[data-cyber-task]');let done=0;boxes.forEach(b=>{if(b.checked)done++;});const el=document.getElementById('cyberProgressMsg');if(el)el.textContent='تقدمك: '+done+' من '+boxes.length+' مهمة ('+(boxes.length?Math.round(done*100/boxes.length):0)+'٪) — يحفظ تلقائياً في جهازك.';}
function cyber2(){const p=cyberProgress();const html=CYBER_ROADMAP.map((s,i)=>`<div class="card"><span class="badge">المرحلة ${i+1} من 8</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p>${s[2].map((t,j)=>{const k='s'+(i+1)+'t'+(j+1);return `<p><label><input type="checkbox" data-cyber-task data-k="${k}" ${p[k]?'checked':''} onchange="cyberProgressToggle(this)"> ${esc(t)}</label></p>`;}).join('')}</div>`).join('');
return cyberShell(2,'كيف تدرس الأمن السيبراني؟',`<p class="muted">خارطة من 8 مراحل بالترتيب. علّم على كل مهمة تنجزها وسيُحفظ تقدمك في متصفحك (localStorage).</p><div class="msg" id="cyberProgressMsg">تقدمك: ${Object.values(p).filter(Boolean).length} من 24 مهمة — يحفظ تلقائياً في جهازك.</div><div class="grid">${html}</div>`);}
function cyber3(){
const langs=[
['Python','بايثون','اللغة الأولى للأتمتة والسكريبتات وتحليل البيانات وكتابة أدواتك الخاصة.','print("Hello, security!")\nfor port in [22, 80, 443]:\n    print("Check port", port)'],
['JavaScript','جافا سكريبت','ضرورية لفهم ثغرات الويب مثل XSS وكيف تعمل المواقع من الداخل.','document.querySelector("button")\n  .addEventListener("click", () => {\n    alert("Clicked!");\n  });'],
['Bash','باش','لغة سطر أوامر Linux لأتمتة المهام وإدارة الخوادم والتحليل السريع.','#!/bin/bash\nfor ip in 192.168.1.{1..5}; do\n  ping -c1 "$ip"\ndone'],
['PowerShell','باور شيل','إدارة وأتمتة أنظمة Windows وتحليل سجلاتها في بيئات الشركات.','Get-Process | Sort-Object CPU -Descending |\n  Select-Object -First 5'],
['C','سي','تفهم بها الذاكرة والمؤشرات وثغرات تجاوز المخزن Buffer Overflow.','#include <stdio.h>\nint main() {\n  printf("Hello C\\n");\n  return 0;\n}'],
['C++','سي بلس بلس','برامج سريعة وأدوات أمنية وتحليل برمجيات خبيثة على مستوى منخفض.','#include <iostream>\nint main() {\n  std::cout << "Hello C++";\n}'],
['Java','جافا','تطبيقات شركات وأندرويد كثيرة مبنية بها؛ مهمة لأمن التطبيقات.','public class Main {\n  public static void main(String[] a) {\n    System.out.println("Hello Java");\n  }\n}'],
['Go','غو','لغة حديثة سريعة لبناء أدوات شبكية وأمنية تعمل على كل الأنظمة.','package main\nimport "fmt"\nfunc main() {\n  fmt.Println("Hello Go")\n}'],
['SQL','إس كيو إل','لغة قواعد البيانات؛ فهمها يحميك من حقن SQL ويعلمك كيف تُسرق البيانات.','SELECT name, email FROM users\nWHERE id = 1;']];
return cyberShell(3,'لغات البرمجة للأمن السيبراني',`<p class="muted">لا تتعلمها كلها دفعة واحدة: ابدأ بـPython وBash، ثم JavaScript وSQL للويب، والباقي حسب تخصصك.</p><div class="grid">${langs.map(l=>`<div class="card"><h3 dir="ltr" style="text-align:right">${esc(l[0])} <button class="btn" data-s="${esc(l[0])}" onclick="speak(this.dataset.s)">🔊</button></h3><p><b>النطق:</b> ${esc(l[1])}</p><p>${esc(l[2])}</p><div class="box" dir="ltr" style="text-align:left"><pre>${esc(l[3])}</pre></div></div>`).join('')}</div>`);}
const CYBER_TOOLS=[
['Wireshark','تحليل الشبكات','التقاط حزم الشبكة وتحليلها لاكتشاف المشاكل والهجمات.','https://www.wireshark.org'],
['Nmap','تحليل الشبكات','اكتشاف الأجهزة والمنافذ والخدمات على شبكة مصرح لك بفحصها.','https://nmap.org'],
['tcpdump','تحليل الشبكات','التقاط حركة الشبكة من سطر الأوامر في Linux.','https://www.tcpdump.org'],
['Snort','الدفاع وكشف التسلل','نظام كشف ومنع تسلل يراقب حركة الشبكة.','https://www.snort.org'],
['Suricata','الدفاع وكشف التسلل','محرك كشف تهديدات سريع للشبكات الحديثة.','https://suricata.io'],
['Burp Suite','أمن الويب','فحص تطبيقات الويب واعتراض طلباتها في المختبرات المصرح بها.','https://portswigger.net/burp'],
['OWASP ZAP','أمن الويب','ماسح ثغرات ويب مجاني ومفتوح المصدر من OWASP.','https://www.zaproxy.org'],
['Nikto','أمن الويب','فحص خوادم الويب بحثاً عن إعدادات خطرة وملفات مكشوفة.','https://cirt.net/Nikto2'],
['SQLMap','أمن الويب','أتمتة اكتشاف حقن SQL في مختبرات مصرح بها فقط.','https://sqlmap.org'],
['Metasploit','اختبار الاختراق','إطار اختبار اختراق لاستغلال الثغرات في بيئات مصرح بها.','https://www.metasploit.com'],
['Kali Linux','اختبار الاختراق','توزيعة Linux تجمع أدوات الأمن والاختبار في مكان واحد.','https://www.kali.org'],
['Hydra','اختبار الاختراق','اختبار قوة كلمات المرور على خدماتك ومختبرك فقط.','https://github.com/vanhauser-thc/thc-hydra'],
['John the Ripper','كلمات المرور','فحص قوة كلمات المرور وكسر البصمات في مختبرك.','https://www.openwall.com/john'],
['Hashcat','كلمات المرور','أداة سريعة لاستعادة كلمات المرور من بصماتها بمعالج الرسوميات.','https://hashcat.net'],
['Aircrack-ng','الواي فاي','تحليل أمن الشبكات اللاسلكية التي تملكها.','https://www.aircrack-ng.org'],
['Nessus','فحص الثغرات','ماسح ثغرات شامل للأجهزة والخدمات.','https://www.tenable.com/products/nessus'],
['Greenbone OpenVAS','فحص الثغرات','ماسح ثغرات مفتوح المصدر لإدارة نقاط الضعف.','https://www.greenbone.net'],
['Autopsy','الأدلة الرقمية','تحليل الأقراص والملفات في التحقيقات الرقمية.','https://www.sleuthkit.org/autopsy'],
['Volatility','الأدلة الرقمية','تحليل ذاكرة RAM لاكتشاف البرمجيات الخبيثة.','https://www.volatilityfoundation.org'],
['CyberChef','أدوات مساعدة','فك ترميز وتحويل البيانات في المتصفح كأنه سكين سويسرية رقمية.','https://gchq.github.io/CyberChef']];
function cyberToolSearch(v){const q=(v||'').trim().toLowerCase();let shown=0;document.querySelectorAll('[data-cyber-tool]').forEach(c=>{const ok=!q||c.dataset.cyberTool.toLowerCase().includes(q)||c.textContent.includes((v||'').trim());c.style.display=ok?'':'none';if(ok)shown++;});const m=document.getElementById('cyberToolMsg');if(m)m.textContent='الأدوات الظاهرة: '+shown+' من '+CYBER_TOOLS.length;}
function cyber4(){const cats=[...new Set(CYBER_TOOLS.map(t=>t[1]))];
return cyberShell(4,'أدوات الأمن السيبراني',`<p class="muted">20 أداة في ${cats.length} تصنيفات: ${cats.map(esc).join('، ')}. الروابط رسمية — حمّل دائماً من المصدر الرسمي فقط، واستخدم الأدوات على أجهزتك ومختبرك أو بإذن مكتوب.</p><div class="box"><label>ابحث عن أداة أو تصنيف: <input type="search" placeholder="مثال: Wireshark أو ويب" oninput="cyberToolSearch(this.value)" style="width:100%;padding:10px"></label><p class="muted" id="cyberToolMsg">الأدوات الظاهرة: ${CYBER_TOOLS.length} من ${CYBER_TOOLS.length}</p></div><div class="grid">${CYBER_TOOLS.map(t=>`<div class="card" data-cyber-tool="${esc(t[0]+' '+t[1])}"><span class="badge">${esc(t[1])}</span><h3 dir="ltr" style="text-align:right">${esc(t[0])}</h3><p>${esc(t[2])}</p><a class="btn" href="${esc(t[3])}" target="_blank" rel="noopener">الموقع الرسمي</a></div>`).join('')}</div>`);}
function cyber5(){
const labs=[
['TryHackMe','مسارات تفاعلية للمبتدئين بغرف تدريب موجهة خطوة بخطوة.','https://tryhackme.com'],
['Hack The Box','آلات وتحديات اختراق قانونية بمستويات متدرجة.','https://www.hackthebox.com'],
['PortSwigger Web Security Academy','أكاديمية مجانية لثغرات الويب مع مختبرات عملية من صانعي Burp.','https://portswigger.net/web-security'],
['OWASP Juice Shop','متجر ويب ضعيف عمداً تتدرب عليه محلياً بأمان.','https://owasp.org/www-project-juice-shop'],
['DVWA','تطبيق ويب ضعيف عمداً لتعلم ثغرات الويب على جهازك.','https://github.com/digininja/DVWA'],
['PicoCTF','تحديات CTF تعليمية من جامعة كارنيغي ميلون للمبتدئين.','https://picoctf.org'],
['OverTheWire','ألعاب حرب تعلمك Linux والأمن عبر مستويات متدرجة.','https://overthewire.org'],
['VulnHub','آلات افتراضية ضعيفة عمداً تحملها وتتدرب عليها محلياً.','https://www.vulnhub.com'],
['CyberDefenders','تحديات دفاعية زرقاء: تحليل حوادث وأدلة رقمية.','https://cyberdefenders.org'],
['Blue Team Labs Online','مختبرات دفاع وتحقيق في حوادث للمحللين الأمنيين.','https://blueteamlabs.online']];
return cyberShell(5,'مختبرات قانونية للتدريب',`<p class="muted">هذه بيئات مصممة للتدريب ومصرح بها صراحة — هنا تطبق ما تتعلمه بأمان وقانونية، لا على مواقع أو شبكات حقيقية لا تملكها.</p><div class="grid">${labs.map(l=>`<div class="card"><h3 dir="ltr" style="text-align:right">${esc(l[0])}</h3><p>${esc(l[1])}</p><a class="btn" href="${esc(l[2])}" target="_blank" rel="noopener">افتح المنصة</a></div>`).join('')}</div><div class="box"><h2>قواعد المختبر الآمن</h2><p>• اعزل آلات التدريب الافتراضية عن شبكتك المنزلية قدر الإمكان.<br>• لا تستخدم أدوات الهجوم خارج المختبر أو دون إذن مكتوب.<br>• وثّق كل تجربة: ماذا فعلت وماذا تعلمت — هذا ملف أعمالك لاحقاً.</p></div>`);}
function cyber6(){
const certs=[
['Google Cybersecurity Certificate','مبتدئ','مدخل عملي من Google لمفاهيم الأمن وأدواته ووظائف المبتدئين.'],
['ISC2 Certified in Cybersecurity (CC)','مبتدئ','أساسيات الأمن من منظمة ISC2 لمن يبدأ المجال.'],
['CompTIA Security+','مبتدئ إلى متوسط','شهادة شاملة مشهورة في الشبكات والتهديدات وإدارة الهوية.'],
['CompTIA Network+','مبتدئ','أساس شبكات قوي يسبق التخصص الأمني.'],
['eJPT','مبتدئ عملي','اختبار اختراق عملي للمبتدئين بأسلوب تطبيقي.'],
['CEH','متوسط','مفاهيم وأدوات الهاكر الأخلاقي من EC-Council.'],
['CompTIA CySA+','متوسط دفاعي','تحليل أمني وكشف تهديدات لفرق SOC.'],
['OSCP','متقدم عملي','اختبار اختراق عملي صعب ومعترف به بقوة في السوق.'],
['CISSP','متقدم إداري','قيادة وإدارة برامج الأمن للخبراء والمديرين.']];
const jobs=[
['محلل مركز عمليات أمنية SOC Analyst','مراقبة التنبيهات والتحقيق الأولي في الحوادث.'],
['مختبر اختراق Penetration Tester','محاكاة هجمات مصرح بها ورفع تقارير الثغرات.'],
['مهندس أمن Security Engineer','بناء الحمايات والجدران وأنظمة الكشف وصيانتها.'],
['محلل أدلة رقمية Forensics Analyst','التحقيق في الأجهزة والبيانات بعد الحوادث.'],
['مهندس أمن سحابة Cloud Security Engineer','حماية الحسابات والخدمات السحابية وإعداداتها.'],
['مستشار حوكمة ومخاطر GRC Consultant','السياسات والامتثال وإدارة المخاطر الأمنية.'],
['صياد تهديدات Threat Hunter','البحث الاستباقي عن مهاجمين مختبئين في الشبكة.'],
['مدير أمن معلومات CISO','قيادة استراتيجية الأمن في المنظمة كلها.']];
return cyberShell(6,'الشهادات والوظائف',`<p class="muted">الشهادة تفتح الباب والمهارة العملية تبقيك في الوظيفة. تحقق دائماً من المنهج والمتطلبات من الجهة الرسمية المانحة قبل التسجيل.</p><div class="box"><h2>الشهادات</h2><div class="grid">${certs.map(c=>`<div class="card"><span class="badge">${esc(c[1])}</span><h3 dir="ltr" style="text-align:right">${esc(c[0])}</h3><p>${esc(c[2])}</p></div>`).join('')}</div></div><div class="box"><h2>الوظائف</h2><div class="grid">${jobs.map(j=>`<div class="card"><h3>${esc(j[0])}</h3><p>${esc(j[1])}</p></div>`).join('')}</div></div>`);}
function cyber7(){
const items=['كلمة مرور طويلة وفريدة لكل حساب، واحفظها في مدير كلمات مرور موثوق.','فعّل المصادقة الثنائية (2FA) على البريد والحسابات المهمة أولاً.','حدّث نظام التشغيل والتطبيقات والمتصفح فور صدور التحديثات الأمنية.','لا تضغط روابط الرسائل المشبوهة؛ ادخل الموقع الرسمي بنفسك وتحقق من المرسل.','حمّل البرامج من مواقعها الرسمية فقط وتجنب النسخ المقرصنة.','انسخ ملفاتك المهمة احتياطياً في مكانين أحدهما غير متصل دائماً.','استخدم VPN موثوقاً على شبكات Wi-Fi العامة ولا تدخل حسابات بنكية عليها.','راجع صلاحيات التطبيقات والجلسات المفتوحة في حساباتك دورياً.','اقفل هاتفك وحاسوبك ببصمة أو رمز قوي وفعّل التشفير والبحث عن الجهاز.','لا تشارك رموز التحقق مع أي شخص مهما ادعى أنه من الدعم الفني.','احذر من يطلب تحويل مال عاجلاً — تحقق بصوت صاحب الحساب نفسه.','راجع إعدادات الخصوصية في حسابات التواصل وقلل ما يظهر للعامة.'];
let saved={};try{saved=JSON.parse(localStorage.getItem('cyberProtect')||'{}');}catch(e){}
return cyberShell(7,'حماية نفسك',`<p class="muted">قائمة عملية من ${items.length} خطوة. علّم على ما أنجزته وسيُحفظ في جهازك.</p><div class="box">${items.map((t,i)=>`<p><label><input type="checkbox" data-protect="${i}" ${saved[i]?'checked':''} onchange="cyberProtectToggle(this)"> ${esc(t)}</label></p>`).join('')}<div class="msg" id="cyberProtectMsg">أنجزت ${Object.values(saved).filter(Boolean).length} من ${items.length} خطوات حماية.</div></div>`);}
function cyberProtectToggle(el){let p={};try{p=JSON.parse(localStorage.getItem('cyberProtect')||'{}');}catch(e){}p[el.dataset.protect]=el.checked;try{localStorage.setItem('cyberProtect',JSON.stringify(p));}catch(e){}cyberProtectShow();}
function cyberProtectShow(){const b=document.querySelectorAll('[data-protect]');let d=0;b.forEach(x=>{if(x.checked)d++;});const m=document.getElementById('cyberProtectMsg');if(m)m.textContent='أنجزت '+d+' من '+b.length+' خطوات حماية.'+(d===b.length?' ممتاز، حساباتك محمية جيداً! 🛡️':' أكمل الباقي اليوم.');}
const CYBER_QUIZ=[
['ماذا يعني حرف C في مثلث CIA؟',['السرية','السرعة','التكلفة','التحكم'],0,'السرية Confidentiality: لا يصل للمعلومة إلا المصرح لهم.'],
['رسالة تنتحل بنكك وتطلب كلمة المرور تسمى؟',['تصيداً احتيالياً','تحديثاً أمنياً','نسخاً احتياطياً','تشفيراً'],0,'هذا تصيد Phishing؛ البنوك لا تطلب كلمة المرور بالرسائل.'],
['أقوى حماية إضافية بعد كلمة المرور هي؟',['المصادقة الثنائية','اسم مستخدم طويل','صورة ملف شخصي','وضع الطيران'],0,'المصادقة الثنائية 2FA توقف أغلب سرقات الحسابات.'],
['ماذا يفعل جدار الحماية Firewall؟',['يراقب حركة الشبكة ويمنع غير المسموح','يسرّع الإنترنت دائماً','يحذف الفيروسات من الصور','يشحن البطارية'],0,'الجدار الناري يفلتر الاتصالات الداخلة والخارجة.'],
['برمجية تشفر ملفاتك وتطلب مالاً هي؟',['برمجيات الفدية','مضاد الفيروسات','المتصفح','النسخة الاحتياطية'],0,'Ransomware؛ والنسخ الاحتياطي أفضل دفاع ضدها.'],
['متى يجوز اختبار اختراق نظام؟',['بإذن مكتوب من صاحبه أو في مختبر قانوني','عندما يكون الموقع ضعيفاً','في الليل فقط','إذا لم يلاحظ أحد'],0,'دون إذن مكتوب يعد الاختراق جريمة مهما كانت النية.'],
['أي أداة تحلل حزم الشبكة؟',['Wireshark','Photoshop','Excel','Word'],0,'Wireshark أشهر أداة لالتقاط الحزم وتحليلها.'],
['التشفير Encryption هدفه الأساسي؟',['جعل البيانات غير مقروءة لغير صاحب المفتاح','تصغير حجم الملف','تسريع الجهاز','حذف البيانات'],0,'التشفير يحقق السرية حتى لو سُرقت البيانات.'],
['أفضل مكان للتدرب على الاختراق قانونياً؟',['مختبرات مثل TryHackMe وHack The Box','مواقع حقيقية عشوائية','شبكة الجيران','حسابات الأصدقاء'],0,'المختبرات القانونية مصرح بها ومصممة للتدريب.'],
['أول لغة ينصح بها المبتدئ في الأمن السيبراني غالباً؟',['Python','Assembly','COBOL','Fortran'],0,'Python سهلة وقوية للأتمتة والأدوات الأمنية.']];
function cyberQuizStart(){cyberQuizState={i:0,score:0,answered:false};cyberQuizRender();}
function cyberQuizRender(){const el=document.getElementById('cyberQuiz');if(!el||!cyberQuizState)return;const s=cyberQuizState;if(s.i>=CYBER_QUIZ.length){el.innerHTML=`<div class="msg">انتهى الاختبار! نتيجتك: <b>${s.score} / ${CYBER_QUIZ.length}</b> ${s.score>=8?'🏆 ممتاز!':s.score>=5?'👍 جيد، راجع الأقسام السابقة.':'📚 ابدأ من القسم الأول وخارطة الطريق.'}</div><button class="btn" onclick="cyberQuizStart()">إعادة الاختبار</button>`;return;}const q=CYBER_QUIZ[s.i];el.innerHTML=`<p class="muted">السؤال ${s.i+1} من ${CYBER_QUIZ.length} — النقاط: ${s.score}</p><h3>${esc(q[0])}</h3><div class="grid">${q[1].map((o,idx)=>`<button class="btn" onclick="cyberQuizAnswer(${idx})">${esc(o)}</button>`).join('')}</div><div id="cyberQuizMsg"></div>`;}
function cyberQuizAnswer(idx){const s=cyberQuizState;if(!s||s.answered)return;s.answered=true;const q=CYBER_QUIZ[s.i];const ok=idx===q[2];if(ok)s.score++;const m=document.getElementById('cyberQuizMsg');if(m)m.innerHTML=`<div class="msg">${ok?'✅ صحيح!':'❌ خطأ. الصحيح: '+esc(q[1][q[2]])} ${esc(q[3])}</div><button class="btn" onclick="cyberQuizNext()">${s.i+1>=CYBER_QUIZ.length?'عرض النتيجة':'السؤال التالي'}</button>`;}
function cyberQuizNext(){if(!cyberQuizState)return;cyberQuizState.i++;cyberQuizState.answered=false;cyberQuizRender();}
function cyber8(){return cyberShell(8,'اختبر نفسك في الأمن السيبراني',`<div class="box"><p class="muted">10 أسئلة من كل أقسام الدليل، مع شرح بعد كل إجابة وحساب فوري للنقاط.</p><div id="cyberQuiz"><button class="btn" onclick="cyberQuizStart()">ابدأ الاختبار</button></div></div>`);}

/* Homepage redesign 2026: space navy, teal glow, gold headings */
(()=>{if(window.__rdHome)return;window.__rdHome=1;const st=document.createElement('style');st.textContent=`
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;800;900&family=Tajawal:wght@400;500;700;800&display=swap');
html,body{overflow-x:hidden!important;max-width:100%}body{font-family:'Tajawal',Arial,sans-serif;background:radial-gradient(900px 500px at 85% -5%,rgba(0,229,195,.22),transparent 60%),radial-gradient(800px 500px at 10% 25%,rgba(0,140,255,.16),transparent 60%),linear-gradient(180deg,#01040d,#041126 45%,#020713)!important;color:#eaf6ff}
.hero{width:100%;max-width:100%;min-height:auto!important;padding:20px 14px 42px!important;box-sizing:border-box;background:linear-gradient(180deg,rgba(1,5,18,.78),rgba(3,14,38,.92)),url('/hero.webp') center/cover!important}
.hero-top,.hero-badge,.admin,.credit{width:min(980px,100%);margin-inline:auto;box-sizing:border-box}.hero-top{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.hero h1{font-family:Cairo,Tajawal,sans-serif;font-size:clamp(44px,11vw,76px)!important;line-height:1.15;color:#ffd94d!important;text-shadow:0 0 24px rgba(0,229,195,.45),0 4px 18px #000;margin:18px auto 4px}.hero .en{color:#5ff5d2!important;font-size:clamp(20px,5vw,32px);letter-spacing:1px}.hero-badge{background:linear-gradient(90deg,rgba(0,229,195,.18),rgba(255,217,77,.16));border:1px solid rgba(255,217,77,.65);border-radius:999px;padding:14px 18px;color:#fff;font-weight:800;box-shadow:0 0 28px rgba(0,229,195,.22)}
.admin{color:#ffe98a!important;font-size:20px;font-weight:800;margin-top:12px}.hero .box,.modern-card{background:linear-gradient(160deg,rgba(7,28,64,.96),rgba(3,13,36,.96))!important;border:1.5px solid rgba(255,217,77,.55)!important;border-radius:24px!important;box-shadow:0 14px 36px rgba(0,0,0,.45),0 0 24px rgba(0,229,195,.14);color:#eaf6ff!important;box-sizing:border-box}.hero .box{width:min(860px,100%);margin:22px auto;padding:24px}.modern-card{min-height:128px;padding:20px!important}.modern-card h3{color:#ffd94d!important;font-family:Cairo,sans-serif;font-size:21px}.modern-card p{color:#c8dcf2!important;line-height:1.8}
.hero-btn,.rd-btn{min-height:56px;border-radius:999px!important;border:1.5px solid #ffe98a!important;background:linear-gradient(90deg,#00c9a7,#00e5c3 45%,#ffd94d)!important;color:#031126!important;font-family:Cairo,sans-serif;font-weight:900;font-size:18px;padding:14px 28px;cursor:pointer;box-shadow:0 10px 28px rgba(0,229,195,.28);max-width:100%}.chips{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;width:min(980px,100%);margin:16px auto}.chips button{min-height:50px;border-radius:999px;padding:11px 18px;font-family:Cairo,sans-serif;font-weight:800;background:rgba(5,24,56,.92);color:#dff8ff;border:1px solid rgba(95,245,210,.55)}
.hero input{width:100%;min-height:58px;border-radius:18px!important;border:1.5px solid rgba(95,245,210,.65)!important;background:rgba(2,12,32,.94)!important;color:#fff!important;font-size:18px;padding:14px 18px;box-sizing:border-box}.hero img{max-width:100%;height:auto;border-radius:24px;border:1px solid rgba(255,217,77,.4);box-shadow:0 0 34px rgba(0,229,195,.18)}
.rd-sec{width:min(980px,100%);margin:34px auto 8px;text-align:center;box-sizing:border-box}.rd-sec h2{font-family:Cairo,sans-serif;color:#ffd94d;font-size:clamp(28px,7vw,42px);margin:0 0 8px;text-shadow:0 0 20px rgba(0,229,195,.35)}.rd-sec>p{color:#bcd7f2}.rd-grid,.rd-stats{display:grid;grid-template-columns:1fr;gap:16px;margin:18px 0}.rd-card{display:flex;flex-direction:column;gap:9px;text-align:right;text-decoration:none;width:100%;box-sizing:border-box;background:linear-gradient(160deg,rgba(8,31,70,.97),rgba(3,13,36,.97));border:1.5px solid rgba(255,217,77,.48);border-radius:24px;padding:21px;color:#eaf6ff;font-family:Tajawal,sans-serif;box-shadow:0 14px 34px rgba(0,0,0,.42),0 0 22px rgba(0,229,195,.12);cursor:pointer}.rd-card b{font-family:Cairo,sans-serif;color:#ffe98a;font-size:21px;line-height:1.5}.rd-card span{color:#c8dcf2;line-height:1.85}.rd-card small{color:#5ff5d2;font-weight:700}.rd-stats{grid-template-columns:repeat(2,1fr)}.rd-stat{align-items:center;text-align:center}.rd-stat b{font-size:38px;color:#ffd94d}
footer{background:linear-gradient(180deg,#041126,#01040d)!important;border-top:1.5px solid rgba(255,217,77,.55);color:#dff2ff!important}footer .social a{border:1px solid rgba(95,245,210,.65);box-shadow:0 0 16px rgba(0,229,195,.2)}
[data-theme=light] body{background:linear-gradient(180deg,#eef9ff,#fff8dc)!important;color:#071a38}.light .rd-card,body.light .rd-card{background:#fff;color:#071a38}.light .rd-card span,body.light .rd-card span{color:#38506f}
@media(min-width:700px){.rd-grid{grid-template-columns:repeat(2,1fr)}.rd-stats{grid-template-columns:repeat(3,1fr)}.hero{padding-inline:28px}}
@media(min-width:1000px){.rd-grid{grid-template-columns:repeat(3,1fr)}}
@media(max-width:520px){.hero{padding:16px 12px 36px!important}.hero-top{justify-content:center;text-align:center}.hero .box{padding:19px 15px}.rd-stats{gap:11px}.rd-card{padding:18px 16px}.hero-btn,.rd-btn{width:100%}}
`;document.head.appendChild(st);
const origHome=home;
async function enhance(){const hero=document.querySelector('.hero');if(!hero||hero.dataset.rd)return;hero.dataset.rd='1';const search=hero.querySelector('input');const searchBox=search?search.parentElement:null;const chips=hero.querySelector('.chips');const grid=chips?chips.nextElementSibling:null;
if(searchBox){const h=document.createElement('section');h.className='rd-sec';h.innerHTML='<h2>🧰 قسم الأدوات الذكية</h2><p>ابحث عن أداة أو اختر أحد الأقسام التالية</p>';searchBox.before(h);}
const wrap=document.createElement('div');wrap.innerHTML=`<section class="rd-sec"><h2>📰 أحدث أخبار التقنية</h2><div id="rdNews" class="rd-grid"><div class="rd-card">جارٍ تحميل الأخبار…</div></div><button class="rd-btn" onclick="go('#/news')">كل الأخبار</button></section><section class="rd-sec"><h2>✨ الأدوات الجديدة والمميزة</h2><div id="rdLatest" class="rd-grid"></div><button class="rd-btn" onclick="go('#/tools')">تصفح كل الأدوات</button></section><section class="rd-sec"><h2>📊 إحصائيات الموقع</h2><div id="rdStats" class="rd-stats"><div class="rd-card">جارٍ تحميل الإحصائيات…</div></div><button class="rd-btn" onclick="go('#/stats')">صفحة الإحصائيات</button></section>`;
if(grid)grid.after(wrap);else hero.appendChild(wrap);
try{const latest=[...TOOLS].sort((a,b)=>b.id-a.id).slice(0,6);document.getElementById('rdLatest').innerHTML=latest.map(t=>`<button class="rd-card" onclick="go('#/tool/${t.id}')"><b>${esc(t.name)}</b><span>${esc(t.description||'')}</span><small>${esc(catName(t.category))}${t.hasFree?' • مجاني':''}</small></button>`).join('');}catch(e){}
try{const d=await(await fetch('/api/news')).json();const n=(d.news||[]).slice(0,6);document.getElementById('rdNews').innerHTML=n.map(x=>`<a class="rd-card" href="${esc(x.url||'#/news')}" target="_blank" rel="noopener"><b>${esc(x.title)}</b><span>${esc(x.summary||'')}</span><small>${esc(x.source||'')} ${esc(x.publishedAt||'')}</small></a>`).join('')||'<div class="rd-card">لا أخبار حاليًا</div>';}catch(e){const el=document.getElementById('rdNews');if(el)el.innerHTML='<div class="rd-card">تعذر تحميل الأخبار الآن</div>';}
try{const s=await(await fetch('/api/stats')).json();document.getElementById('rdStats').innerHTML=[[s.tools,'أداة ذكية'],[s.categories,'قسمًا'],[s.freeTools,'أداة مجانية'],[s.news,'خبرًا تقنيًا'],[s.visitors,'زائر'],[s.visits,'زيارة']].map(x=>`<div class="rd-card rd-stat"><b>${x[0]??'—'}</b><span>${x[1]}</span></div>`).join('');}catch(e){}}
home=function(){origHome();enhance();};window.home=home;
if(!location.hash||location.hash==='#/'||location.hash==='#')home();
})();

/* Fix homepage title contrast and live stats keys */
(()=>{const s=document.createElement('style');s.textContent=".hero h1 .w{color:#fff!important;-webkit-text-fill-color:#fff!important;background:none!important}.hero h1 .g{color:#ffd94d!important;-webkit-text-fill-color:#ffd94d!important;background:none!important}.admin{text-align:center}.hero .box,.hero .box *{color:#eaf6ff}";document.head.appendChild(s);async function fix(){const el=document.getElementById('rdStats');if(!el)return;try{const x=await(await fetch('/api/stats')).json();const free=TOOLS.filter(t=>t.hasFree).length;el.innerHTML=[[x.tools,'أداة ذكية'],[CATS.length,'قسمًا'],[free,'أداة مجانية'],[x.uniqueVisitors,'زائر'],[x.visits,'زيارة'],[x.subscribers,'مشترك']].map(y=>`<div class="rd-card rd-stat"><b>${y[0]??'—'}</b><span>${y[1]}</span></div>`).join('');}catch(e){}}setTimeout(fix,1200);window.addEventListener('hashchange',()=>setTimeout(fix,1200));})();

(()=>{let n=0;const iv=setInterval(async()=>{const el=document.getElementById('rdStats');if(el&&!el.textContent.includes('مشترك')){try{const x=await(await fetch('/api/stats')).json();el.innerHTML=[[x.tools,'أداة ذكية'],[CATS.length,'قسمًا'],[TOOLS.filter(t=>t.hasFree).length,'أداة مجانية'],[x.uniqueVisitors,'زائر'],[x.visits,'زيارة'],[x.subscribers,'مشترك']].map(y=>`<div class="rd-card rd-stat"><b>${y[0]??'—'}</b><span>${y[1]}</span></div>`).join('');}catch(e){}}if(++n>8)clearInterval(iv);},1500);})();


/* Hacker education section: ethical, defensive, Arabic A-Z (#/hacker) */
(()=>{if(window.__hackerEdu)return;window.__hackerEdu=1;
function hackerPage(){page('🎩 تعليم الهاكر الأخلاقي',`
<style>.hk-card,.hk-step{animation:hkUp .6s ease both}.hk-hero{text-align:center;padding:28px 18px}.hk-warn{border:2px solid #f59e0b;line-height:1.9}.hk-list{line-height:2.1;text-align:right;padding-inline-start:22px}.hk-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}@keyframes hkUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}@media(max-width:600px){.hk-hero{padding:20px 12px}.hk-hero h2{font-size:26px;line-height:1.5}}</style>
<div class="box hk-hero"><div style="font-size:56px">🎩</div><h2>الهاكر الأخلاقي من الألف إلى الياء</h2><p class="muted">دليلك العربي الكامل لفهم عالم الهاكر: ما هو، وأنواعه، ومجالاته، وخارطة طريق تعلّمه خطوة بخطوة، وكيف تحمي نفسك والأنظمة — بتعليم ودفاع فقط، وبشكل قانوني وآمن.</p><div class="hk-chips"><span class="badge">أخلاقي</span><span class="badge">قانوني</span><span class="badge">دفاعي</span><span class="badge">للمبتدئين</span></div></div>
<div class="msg hk-warn">⚠️ <b>تنبيه قانوني وأخلاقي:</b> لا تختبر أي نظام أو موقع أو شبكة أو حساب لا تملكه، إلا بإذن مكتوب وصريح من صاحبه يحدد النطاق والوقت والقواعد. التعلّم والتجربة يكونان فقط في مختبرك الخاص أو منصات التدريب القانونية المصممة لذلك. أي دخول أو عبث دون إذن قد يعرّضك للمساءلة القانونية حتى لو كانت نيتك حسنة.</div>
<div class="box"><h3>🕵️ ما هو الهاكر؟</h3><p class="muted">الهاكر في الأصل شخص فضولي يفهم كيف تعمل الأنظمة بعمق، ويبحث عن نقاط الضعف وطرق غير متوقعة لعمل الأشياء. كلمة «هاكر» لا تعني مجرماً بالضرورة؛ الذي يحدد الحكم هو <b>الإذن والهدف</b>: من يختبر بإذن ليكشف الثغرات ويساعد على إصلاحها يمارس الهاكر الأخلاقي أو اختبار الاختراق، ومن يدخل دون إذن لسرقة أو تخريب يرتكب جريمة إلكترونية. هدف هذا القسم أن تفهم عقلية المهاجم لتبني دفاعاً أقوى، لا أن تؤذي أحداً.</p><ul class="hk-list"><li><b>الثغرة:</b> نقطة ضعف في برنامج أو إعداد أو تصرف بشري يمكن استغلالها.</li><li><b>اختبار الاختراق:</b> محاكاة مصرح بها لهجوم حقيقي لاكتشاف الثغرات قبل المجرمين، ثم توثيقها وإصلاحها.</li><li><b>مثلث CIA:</b> السرية (لا يصل للبيانات إلا المخوّل)، والسلامة (لا تُعدَّل دون علم)، والتوافر (الخدمة تعمل عند الحاجة).</li><li><b>الإفصاح المسؤول:</b> إبلاغ صاحب النظام بالثغرة بسرية ومنحه وقتاً للإصلاح قبل أي نشر.</li></ul></div>
<div class="box"><h3>🎩 أنواع الهاكر</h3><div class="grid">
<div class="card hk-card"><h3>🤍 القبعة البيضاء White Hat</h3><p class="muted">الهاكر الأخلاقي: يختبر بإذن مكتوب، يوثّق الثغرات، ويساعد على إصلاحها. هذا هو المسار المهني والقانوني الذي نعلّمه هنا.</p></div>
<div class="card hk-card"><h3>🖤 القبعة السوداء Black Hat</h3><p class="muted">يدخل دون إذن لسرقة البيانات أو الابتزاز أو التخريب. هذا سلوك إجرامي، وندرس أساليبه فقط لنفهم كيف نصدّها.</p></div>
<div class="card hk-card"><h3>🩶 القبعة الرمادية Grey Hat</h3><p class="muted">قد يختبر دون إذن ثم يبلّغ صاحب النظام. رغم حسن النية أحياناً، غياب الإذن يجعله مخالفاً للقانون؛ لا تقلّده.</p></div>
<div class="card hk-card"><h3>❤️ الفريق الأحمر Red Team</h3><p class="muted">فريق مصرح له يحاكي هجوماً واقعياً متقدماً لاختبار جاهزية المنظمة كلها: تقنية وبشراً وإجراءات.</p></div>
<div class="card hk-card"><h3>💙 الفريق الأزرق Blue Team</h3><p class="muted">فريق الدفاع: يراقب السجلات والتنبيهات، يصد الهجمات، ويستجيب للحوادث ويحقق فيها.</p></div>
<div class="card hk-card"><h3>💜 الفريق البنفسجي Purple Team</h3><p class="muted">تعاون الأحمر والأزرق معاً: هجوم مصرح به ثم تحليل مشترك لتحسين الكشف والدفاع فوراً.</p></div>
</div></div>
<div class="box"><h3>🧭 مجالات الهاكر الأخلاقي والأمن</h3><div class="grid">
<div class="card hk-card"><h3>🌐 أمن الويب</h3><p class="muted">حماية المواقع والتطبيقات: التحقق من المدخلات، إدارة الجلسات، الصلاحيات، وحماية واجهات API. مرجعك التعليمي الأشهر: OWASP.</p></div>
<div class="card hk-card"><h3>🛜 أمن الشبكات</h3><p class="muted">فهم البروتوكولات وحركة البيانات، الجدران النارية، تقسيم الشبكة، ومراقبة الحركة الشاذة والدفاع عنها.</p></div>
<div class="card hk-card"><h3>📱 أمن الجوال</h3><p class="muted">حماية تطبيقات أندرويد وiOS: التخزين الآمن، الأذونات، الاتصال المشفر، وحماية البيانات على الجهاز.</p></div>
<div class="card hk-card"><h3>☁️ أمن السحابة</h3><p class="muted">ضبط صلاحيات الحسابات السحابية، منع التخزين المكشوف، التشفير، ومراقبة السجلات في AWS وAzure وGoogle Cloud.</p></div>
<div class="card hk-card"><h3>🎭 الهندسة الاجتماعية — دفاعياً</h3><p class="muted">فهم حيل التصيد والانتحال والضغط النفسي التي تستهدف الإنسان، لتدريب نفسك وفريقك على كشفها ورفضها والإبلاغ عنها.</p></div>
<div class="card hk-card"><h3>🛡️ الدفاع والاستجابة</h3><p class="muted">مراكز العمليات الأمنية SOC، تحليل السجلات، الأدلة الرقمية، والاستجابة للحوادث واستعادة الأنظمة.</p></div>
</div></div>
<div class="box"><h3>🗺️ خارطة الطريق من الصفر</h3><div class="grid">
<div class="box hk-step"><span class="badge">الخطوة 1</span><h3>أساسيات الحاسوب</h3><p class="muted">كيف يعمل الحاسوب ونظام التشغيل والملفات والأذونات، ومهارات بحث وتوثيق جيدة وإنجليزية تقنية أساسية.</p></div>
<div class="box hk-step"><span class="badge">الخطوة 2</span><h3>لينكس Linux</h3><p class="muted">تعلّم سطر الأوامر وإدارة المستخدمين والخدمات في جهاز افتراضي خاص بك؛ لينكس هو بيئة عمل أغلب مختصي الأمن.</p></div>
<div class="box hk-step"><span class="badge">الخطوة 3</span><h3>الشبكات</h3><p class="muted">عناوين IP والمنافذ وDNS وHTTP وTCP/IP ونموذج OSI، وكيف تنتقل البيانات بين جهازك والخادم.</p></div>
<div class="box hk-step"><span class="badge">الخطوة 4</span><h3>البرمجة</h3><p class="muted">ابدأ بـ Python للأتمتة وتحليل البيانات، وJavaScript لفهم الويب. البرمجة تجعلك تفهم الثغرة وتصلحها لا أن تنسخ أدوات فقط.</p></div>
<div class="box hk-step"><span class="badge">الخطوة 5</span><h3>أمن الويب</h3><p class="muted">كيف تعمل المواقع وقواعد البيانات والجلسات، ومفاهيم OWASP Top 10 من زاوية الفهم والإصلاح والدفاع.</p></div>
<div class="box hk-step"><span class="badge">الخطوة 6</span><h3>أدوات المختبر</h3><p class="muted">تعرّف غرض أدوات مهنية مثل Wireshark لتحليل حركة شبكتك، وBurp Suite وOWASP ZAP لفحص تطبيقاتك المصرح بها، وNmap لجرد أجهزتك. الأداة بلا إذن وفهم لا تصنع مختصاً.</p></div>
<div class="box hk-step"><span class="badge">الخطوة 7</span><h3>مختبرات قانونية</h3><p class="muted">تدرّب فقط في بيئات مصممة لذلك: TryHackMe وHack The Box وPortSwigger Web Security Academy، أو تطبيقات تدريبية معزولة على جهازك مثل OWASP Juice Shop.</p></div>
<div class="box hk-step"><span class="badge">الخطوة 8</span><h3>التقارير والمسار المهني</h3><p class="muted">وثّق كل تجربة: ماذا وجدت، وما أثره، وكيف يُصلَح. ثم فكّر في شهادات ومسارات مثل Security+ وCEH وOSCP بحسب هدفك، وابنِ سمعة مهنية نظيفة.</p></div>
</div></div>
<div class="box"><h3>⚖️ قواعد العمل الأخلاقي والقانوني</h3><ul class="hk-list"><li>إذن مكتوب قبل أي اختبار، يحدد الأنظمة المشمولة (النطاق Scope) والوقت والأساليب الممنوعة.</li><li>لا تلمس بيانات حقيقية ولا تعطّل خدمة ولا تتجاوز النطاق المتفق عليه، وتوقف فوراً عند أي خطر.</li><li>وثّق النتائج بأمانة، واحفظ الأدلة بسرية، وسلّم التقرير لصاحب النظام فقط.</li><li>وجدت ثغرة صدفة؟ لا تستغلها؛ أبلغ صاحبها عبر قناة الإفصاح المسؤول وانتظر إصلاحها.</li><li>في مختبرك المنزلي: أجهزة افتراضية معزولة ولقطات استعادة Snapshots وشبكة منفصلة عن أجهزتك الشخصية.</li></ul></div>
<div class="box"><h3>🛡️ احمِ نفسك ومنظمتك</h3><div class="grid">
<div class="card hk-card"><h3>🔑 الحسابات</h3><p class="muted">كلمات مرور طويلة وفريدة في مدير كلمات مرور، ومصادقة ثنائية MFA لكل حساب مهم.</p></div>
<div class="card hk-card"><h3>🔄 التحديثات</h3><p class="muted">حدّث النظام والمتصفح والتطبيقات فوراً؛ كثير من الاختراقات تستغل ثغرات أُصلحت منذ زمن.</p></div>
<div class="card hk-card"><h3>🎣 ضد التصيد</h3><p class="muted">تحقق من المرسل والرابط، ولا تدخل كلمة مرورك من رابط رسالة، وبلّغ عن الرسائل المشبوهة.</p></div>
<div class="card hk-card"><h3>💾 النسخ الاحتياطي</h3><p class="muted">قاعدة 3-2-1: ثلاث نسخ، على وسيطين مختلفين، وواحدة خارج المكان، مع اختبار الاستعادة.</p></div>
<div class="card hk-card"><h3>👥 أقل صلاحية</h3><p class="muted">امنح كل شخص وحساب أقل صلاحية يحتاجها فقط، وراجع الصلاحيات دورياً.</p></div>
<div class="card hk-card"><h3>📊 المراقبة والسجلات</h3><p class="muted">فعّل سجلات الدخول والتنبيهات وراجعها؛ ما لا تراه لا تستطيع الدفاع عنه.</p></div>
</div></div>
<div class="box"><h3>📖 قاموس سريع</h3><ul class="hk-list"><li><b>Malware:</b> برمجية خبيثة. <b>Ransomware:</b> برمجية فدية تشفر الملفات وتطلب مالاً.</li><li><b>Phishing:</b> تصيد احتيالي ينتحل جهة موثوقة لسرقة بياناتك.</li><li><b>Firewall:</b> جدار حماية يراقب حركة الشبكة ويمنع غير المسموح.</li><li><b>Encryption:</b> تشفير يجعل البيانات غير مقروءة لغير صاحب المفتاح.</li><li><b>Zero-Day:</b> ثغرة جديدة لم يُصدر لها إصلاح بعد. <b>Patch:</b> تحديث يصلح ثغرة.</li><li><b>Bug Bounty:</b> برنامج رسمي يكافئ من يبلّغ عن ثغرات ضمن قواعد ونطاق معلنين.</li></ul></div>
<div class="box" style="text-align:center"><h3>🚀 أكمل رحلتك في الموقع</h3><p class="muted">هذا القسم تعليمي ودفاعي فقط. تابع قسم الأمن السيبراني للحماية العملية، وقسم تقنية المعلومات للأساسيات، وقسم البرمجة لبناء مهارتك.</p><div class="hk-chips"><button class="btn" onclick="go('#/cyber')">🛡️ الأمن السيبراني</button><button class="btn" onclick="go('#/it')">💻 تقنية المعلومات</button><button class="btn" onclick="go('#/programming')">👨‍💻 البرمجة</button><button class="btn" onclick="go('#/index')">🗂️ فهرس الموقع</button></div></div>
`);}
try{if(typeof SECTIONS!=='undefined'&&!SECTIONS.some(s=>s[0]==='#/hacker'))SECTIONS.push(['#/hacker','🎩 تعليم الهاكر الأخلاقي','ما هو الهاكر وأنواعه البيضاء والسوداء والرمادية والحمراء والزرقاء والبنفسجية، ومجالاته وخارطة طريق تعلمه والدفاع عنه — قانونياً وآمناً.']);}catch(e){}
function injectHackerHome(){try{if(document.getElementById('hackerHomeCard'))return;const first=document.querySelector('.modern-card');if(!first||!first.parentElement)return;const b=document.createElement('button');b.id='hackerHomeCard';b.className='modern-card';b.style.cssText='cursor:pointer;color:inherit;font:inherit';b.onclick=function(){go('#/hacker');};b.innerHTML='<h3>🎩 تعليم الهاكر الأخلاقي</h3><p class="muted">أنواع الهاكر ومجالاته وخارطة الطريق والدفاع — تعليم قانوني وآمن</p>';first.parentElement.appendChild(b);}catch(e){}}
const prevRoute=route;
route=function(){if(location.hash==='#/hacker'){hackerPage();return;}prevRoute();if(!location.hash||location.hash==='#/'||location.hash==='#')injectHackerHome();};
window.hackerPage=hackerPage;
if(location.hash==='#/hacker')hackerPage();else if(!location.hash||location.hash==='#/'||location.hash==='#')injectHackerHome();
})();

/* Keep hacker card after homepage redesign rebuild + hacker page contrast */
setInterval(()=>{try{const h=location.hash;if((!h||h==='#/'||h==='#')&&!document.getElementById('hackerHomeCard')){const f=document.querySelector('.modern-card');if(f&&f.parentElement){const b=document.createElement('button');b.id='hackerHomeCard';b.className='modern-card';b.style.cssText='cursor:pointer;color:inherit;font:inherit';b.onclick=function(){go('#/hacker');};b.innerHTML='<h3>🎩 تعليم الهاكر الأخلاقي</h3><p class="muted">أنواع الهاكر ومجالاته وخارطة الطريق والدفاع — تعليم قانوني وآمن</p>';f.parentElement.appendChild(b);}}if(h==='#/hacker'&&!document.getElementById('hkContrast')){const s=document.createElement('style');s.id='hkContrast';s.textContent='.wrap .box,.wrap .card{color:#eaf6ff}.wrap .muted{color:#c3dcee}.wrap h2,.wrap h3{color:#fff}';document.head.appendChild(s);}}catch(e){}},700);
setInterval(()=>{try{if(location.hash!=='#/hacker'){const s=document.getElementById('hkContrast');if(s)s.remove();}}catch(e){}},700);
setInterval(()=>{try{if(location.hash==='#/hacker'&&window.hackerPage&&!document.querySelector('.hk-hero'))window.hackerPage();}catch(e){}},700);
