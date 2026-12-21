const app=document.getElementById('app');
let CATS=[],TOOLS=[],cat='all',query='',favOnly=false,compare=[];
const visitorId=localStorage.getItem('vid')||(()=>{const v='v'+Math.random().toString(36).slice(2);localStorage.setItem('vid',v);return v})();
const favs=new Set(JSON.parse(localStorage.getItem('favs')||'[]'));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const catName=id=>(CATS.find(c=>c.id===id)||{}).title||id;
async function load(){const r=await fetch('/api/tools');const d=await r.json();CATS=d.categories;TOOLS=d.tools;
 fetch('/api/visit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({visitorId})}).catch(()=>{});
 route();}
function topbar(title){return `<div class="wrap topbar"><button class="btn ghost" onclick="go('#/')">🏠 الرئيسية</button><h2>${title}</h2><button class="btn ghost" onclick="toggleTheme()">🌙</button></div>`}
function toggleTheme(){const h=document.documentElement;h.dataset.theme=h.dataset.theme==='dark'?'':'dark'}
function go(h){location.hash=h}
function home(){const free=TOOLS.filter(t=>t.hasFree).length;
 app.innerHTML=`<header class="hero"><div>🤖</div><h1>أدوات الذكاء الاصطناعي</h1><div class="admin">تحت إدارة عبدالله مصلح</div>
 <div class="stats"><span>${TOOLS.length} أداة</span><span>${CATS.length} فئة</span><span>${free} فيها مجاني</span></div>
 <button class="btn gold" onclick="go('#/programming')">💻 ما هي البرمجة؟</button><br>
 <button class="btn" onclick="go('#/index')">الدخول إلى الموقع</button></header>
 <div class="wrap"><h2>فهرس الموقع</h2>${indexCards()}</div>`;window.scrollTo(0,0)}
const SECTIONS=[
 ['#/tools','🤖 أدوات الذكاء الاصطناعي','90 أداة في 11 فئة مع بحث ومقارنة وتقييم'],
 ['#/languages','💻 تعلّم البرمجة','18 لغة: شرحها وعملها ومؤسسها'],
 ['#/ai','🧠 تعلّم الذكاء الاصطناعي','من الصفر إلى بناء النماذج'],
 ['#/cs','🖥️ علوم الحاسوب','كيف يعمل الحاسوب والإنترنت'],
 ['#/programming','❓ ما هي البرمجة؟','شرح مبسط وأدوات البرمجة'],
 ['#/digital','🌐 المجال الرقمي كاملاً','13 مجالاً تقنياً بشرح وخارطة تعلم'],
 ['#/news','📰 أخبار الذكاء الاصطناعي','أحدث العناوين بمصادرها'],
 ['#/english','🇬🇧 اللغة الإنجليزية','من الحروف إلى B2 في سنة'],
 ['#/dictionary','📖 قاموس المصطلحات التقنية','عربي إنجليزي مع النطق'],
 ['#/cyber','🔐 الأمن السيبراني','من الصفر من الألف إلى الياء'],
 ['#/modern','🛠️ الأدوات الحديثة للمبرمج','شرحها ومؤسسها وطريقة العمل بها']];
function indexCards(){return `<div class="grid">${SECTIONS.map(s=>`<div class="card" onclick="go('${s[0]}')"><h3>${s[1]}</h3><p class="muted">${s[2]}</p></div>`).join('')}</div>`}
function indexPage(){app.innerHTML=topbar('فهرس الموقع')+`<div class="wrap">${indexCards()}
 <h3>اشترك بتنبيه الأدوات الجديدة</h3><input id="subEmail" placeholder="بريدك الإلكتروني"><button class="btn" onclick="subscribe()">اشترك</button><p id="subMsg"></p></div>`}
async function subscribe(){const email=document.getElementById('subEmail').value;const r=await fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})});const d=await r.json();document.getElementById('subMsg').textContent=r.ok?'تم الاشتراك ✅':(d.error||'حدث خطأ')}
function toolsPage(){app.innerHTML=topbar('أدوات الذكاء الاصطناعي')+`<div class="wrap">
 <h3>ابحث عن أداة</h3><input placeholder="ابحث باسم الأداة أو الشركة..." value="${esc(query)}" oninput="query=this.value;renderTools()">
 <div class="boxes"><button class="box ${cat==='all'?'on':''}" onclick="cat='all';toolsPage()">كل الأدوات (${TOOLS.length})</button>
 ${CATS.map(c=>`<button class="box ${cat===c.id?'on':''}" onclick="cat='${c.id}';toolsPage()">${esc(c.title)} (${TOOLS.filter(t=>t.category===c.id).length})</button>`).join('')}
 <button class="box ${favOnly?'on':''}" onclick="favOnly=!favOnly;toolsPage()">⭐ مفضلتي (${favs.size})</button></div>
 <div id="compareBox"></div><div id="toolGrid"></div>
 <h3>أضف أداة جديدة (لصاحب الموقع فقط)</h3>
 <input id="ntName" placeholder="اسم الأداة"><input id="ntCompany" placeholder="الشركة">
 <select id="ntCat">${CATS.map(c=>`<option value="${c.id}">${esc(c.title)}</option>`).join('')}</select>
 <textarea id="ntDesc" placeholder="وصف الأداة"></textarea><input id="ntPrice" placeholder="السعر / المجاني">
 <input id="ntArabic" placeholder="دعم العربية"><input id="ntUrl" placeholder="رابط الموقع الرسمي">
 <input id="ntPass" type="password" placeholder="كلمة مرور صاحب الموقع">
 <button class="btn" onclick="addTool()">أضف أداة</button><p id="addMsg"></p></div>`;renderTools()}
function visibleTools(){return TOOLS.filter(t=>(cat==='all'||t.category===cat)&&(!favOnly||favs.has(t.id))&&(!query||(t.name+' '+t.company+' '+t.description).toLowerCase().includes(query.toLowerCase())))}
function renderTools(){const list=visibleTools();const g=document.getElementById('toolGrid');if(!g)return;
 g.innerHTML=`<p class="muted">يظهر الآن ${list.length} من ${TOOLS.length} أداة</p><div class="grid">${list.map(t=>`
 <div class="card tool"><h3 onclick="go('#/tool/${t.id}')">${esc(t.name)}</h3>
 <span class="badge">${esc(catName(t.category))}</span>${t.hasFree?'<span class="badge">فيه مجاني</span>':''}${t.strongArabic?'<span class="badge">عربية قوية</span>':''}
 <p>${esc(t.description)}</p><p class="muted">${esc(t.company)} · ${esc(t.pricing)}</p>
 <button class="box" onclick="toggleFav(${t.id})">${favs.has(t.id)?'⭐ في المفضلة':'☆ مفضلة'}</button>
 <button class="box" onclick="toggleCompare(${t.id})">⚖️ قارن</button>
 <a class="box" style="text-decoration:none" href="${esc(t.url)}" target="_blank" rel="noopener" onclick="clickTool(${t.id})">الموقع الرسمي</a></div>`).join('')}</div>`;
 renderCompare()}
function toggleFav(id){favs.has(id)?favs.delete(id):favs.add(id);localStorage.setItem('favs',JSON.stringify([...favs]));toolsPage()}
function toggleCompare(id){compare=compare.includes(id)?compare.filter(x=>x!==id):[...compare.slice(-1),id];renderCompare()}
function renderCompare(){const b=document.getElementById('compareBox');if(!b)return;if(compare.length<2){b.innerHTML=compare.length?'<p class="muted">اختر أداة ثانية للمقارنة</p>':'';return}
 const[a,c]=compare.map(id=>TOOLS.find(t=>t.id===id));
 b.innerHTML=`<h3>المقارنة</h3><table><tr><th></th><th>${esc(a.name)}</th><th>${esc(c.name)}</th></tr>
 ${[['الشركة','company'],['الوصف','description'],['السعر','pricing'],['العربية','arabic']].map(([l,k])=>`<tr><td>${l}</td><td>${esc(a[k])}</td><td>${esc(c[k])}</td></tr>`).join('')}</table>`}
function clickTool(id){fetch('/api/click',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({toolId:id})}).catch(()=>{})}
async function addTool(){const body={name:ntName.value,company:ntCompany.value,category:ntCat.value,description:ntDesc.value,pricing:ntPrice.value,arabic:ntArabic.value,url:ntUrl.value,hasFree:/مجاني/.test(ntPrice.value)};
 const r=await fetch('/api/tools',{method:'POST',headers:{'Content-Type':'application/json','x-admin-password':ntPass.value},body:JSON.stringify(body)});
 const d=await r.json();addMsg.textContent=r.ok?'أُضيفت الأداة ✅ حدّث الصفحة':(d.error||'حدث خطأ')}
let myRating=0;
async function toolPage(id){const t=TOOLS.find(x=>x.id===id);if(!t)return home();clickTool(id);
 const rel=TOOLS.filter(x=>x.category===t.category&&x.id!==id).slice(0,4);
 app.innerHTML=topbar(esc(t.name))+`<div class="wrap"><button class="btn ghost" onclick="go('#/tools')">رجوع إلى كل الأدوات</button>
 <h1>${esc(t.name)}</h1><p class="muted">${esc(t.company)} · ${esc(catName(t.category))}</p>
 <span class="badge">${t.hasFree?'فيه مجاني':'مدفوع'}</span><span class="badge">${esc(t.arabic)}</span>
 <h3>نبذة عن الأداة ومميزاتها</h3><p>${esc(t.description)}</p>
 <h3>كل المعلومات عنها</h3><p>السعر: ${esc(t.pricing)}</p>
 <a class="btn" href="${esc(t.url)}" target="_blank" rel="noopener">افتح الموقع الرسمي</a>
 ${(t.extraLinks||[]).map(l=>`<a class="btn ghost" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}
 <h3>قيّم الأداة</h3><div class="stars">${[1,2,3,4,5].map(n=>`<button onclick="myRating=${n};toolPage(${id})" class="${n<=myRating?'on':''}">★</button>`).join('')}</div>
 <textarea id="comment" placeholder="تعليقك (اختياري)"></textarea><button class="btn" onclick="rate(${id})">انشر التقييم</button><p id="rateMsg"></p>
 <h3>التعليقات</h3><div id="comments">جارٍ التحميل...</div>
 <h3>أدوات من نفس الفئة</h3><div class="grid">${rel.map(x=>`<div class="card tool"><h3 onclick="go('#/tool/${x.id}')">${esc(x.name)}</h3><p>${esc(x.description)}</p></div>`).join('')}</div></div>`;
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
function digitalPage(){page('المجال الرقمي كاملاً',`<div class="grid">${FIELDS.map(f=>`<div class="card"><h3>${f[0]}</h3><p>${f[1]}</p><p class="muted">خارطة التعلم: الأساسيات، ثم التطبيق بمشروع صغير، ثم التخصص وبناء معرض أعمال.</p></div>`).join('')}</div>`)}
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
function speak(t){const u=new SpeechSynthesisUtterance(t);u.lang='en-US';speechSynthesis.speak(u)}
const TERMS=[['Prompt','برومبت','الأمر أو السؤال الذي تكتبه للذكاء الاصطناعي'],['Server','سيرفر','الخادم الذي يستضيف الموقع ويرد على الزوار'],['Database','داتابيس','قاعدة بيانات تخزّن المعلومات منظمة'],['API','إيه بي آي','واجهة تربط برنامجاً ببرنامج آخر'],['Cloud','كلاود','حوسبة سحابية على خوادم الإنترنت'],['Bug','بَق','خطأ في الكود'],['Framework','فريم وورك','إطار عمل جاهز يسرّع البناء'],['Deploy','ديبلوي','نشر الموقع على الإنترنت'],['Domain','دومين','اسم الموقع على الإنترنت'],['Hosting','هوستينق','استضافة ملفات الموقع'],['Encryption','إنكربشن','تشفير لحماية البيانات'],['Algorithm','ألغوريثم','خوارزمية: خطوات حل مشكلة']];
function dictionaryPage(){page('قاموس المصطلحات التقنية',`<input placeholder="ابحث عن مصطلح..." oninput="document.querySelectorAll('.term').forEach(e=>e.style.display=e.textContent.toLowerCase().includes(this.value.toLowerCase())?'':'none')">
 <div class="grid">${TERMS.map(t=>`<div class="card term"><h3>${t[0]} <button class="box" onclick="speak('${t[0]}')">🔊</button></h3><p class="muted">النطق: ${t[1]}</p><p>${t[2]}</p></div>`).join('')}</div>`)}
function cyberPage(){page('الأمن السيبراني',`<p>الأمن السيبراني حماية الأجهزة والحسابات والبيانات من الاختراق والسرقة، وأركانه: السرية والسلامة والتوفر.</p>
 <h3>كيف تدرسه من الصفر؟</h3><ol><li>أساسيات الحاسوب والشبكات: IP وDNS وHTTP</li><li>لينكس وأوامر الطرفية</li><li>Python للبرمجة والأتمتة</li><li>أنواع الهجمات: تصيد، برمجيات خبيثة، حقن SQL، XSS</li><li>التشفير وكلمات المرور والتحقق بخطوتين</li><li>التدريب في مختبرات قانونية مثل TryHackMe</li><li>التخصص: دفاعي أو هجومي أخلاقي بإذن مكتوب</li><li>شهادات مثل Security+</li></ol>
 <h3>اللغات والأدوات</h3><p>Python وباش وباورشل وجافا سكربت وSQL، وأدوات مثل Wireshark وNmap على أجهزتك أو المختبرات القانونية فقط.</p>
 <p><strong>تنبيه:</strong> لا تجرب أي أداة اختراق على حسابات أو أجهزة ناس آخرين بدون إذنهم.</p>`)}
const MODERN=[['VS Code','محرر الكود الأشهر','Microsoft'],['GitHub','حفظ المشروع والعمل الجماعي','توم بريستون ويرنر وآخرون'],['Docker','تشغيل المشروع في حاويات','سولومون هايكس'],['Supabase','قاعدة بيانات وخدمات جاهزة','بول كوبلستون وآنت ويلسون'],['Render','نشر الموقع على الإنترنت','أنوراغ غويل'],['Figma','تصميم الواجهات','ديلان فيلد وإيفان والاس'],['Postman','اختبار واجهات API','أبيناف أستانا'],['npm','حزم جافا سكربت','إسحاق شلويتر']];
function modernPage(){page('الأدوات الحديثة للمبرمج',`<div class="grid">${MODERN.map(m=>`<div class="card"><h3>${m[0]}</h3><p>${m[1]}</p><p class="muted">المؤسس: ${m[2]}</p><p>طريقة العمل: ثبّتها، جرّبها على مشروع صغير، ثم اعتمدها في عملك اليومي لتوفير الوقت.</p></div>`).join('')}</div>`)}
function toggleChat(){const c=document.getElementById('chat');c.style.display=c.style.display==='block'?'none':'block'}
function ask(){const inp=document.getElementById('chatIn');const q=inp.value.trim();if(!q)return;inp.value='';
 const log=document.getElementById('chatLog');log.innerHTML+=`<div class="msg"><strong>أنت:</strong> ${esc(q)}</div>`;
 const words=q.toLowerCase().split(/\s+/).filter(w=>w.length>2);
 const scored=TOOLS.map(t=>({t,s:words.filter(w=>(t.name+' '+t.description+' '+t.category).toLowerCase().includes(w)).length})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,4);
 let ans='جرّب قسم الأدوات وابحث فيه، أو اسألني باسم أداة أو حاجة مثل: تعليق صوتي، فيديو، صور.';
 if(/انجليز|إنجليز/.test(q))ans='قسم اللغة الإنجليزية يبدأ من الحروف إلى B2. <button class="box" onclick="go(\'#/english\')">افتحه</button>';
 else if(/امن|أمن|سيبراني|اختراق/.test(q))ans='قسم الأمن السيبراني فيه خارطة من الصفر. <button class="box" onclick="go(\'#/cyber\')">افتحه</button>';
 else if(/برمج|لغه|لغة|بايثون/.test(q))ans='ابدأ بـ HTML ثم CSS ثم JavaScript، وقسم تعلّم البرمجة يشرح 18 لغة. <button class="box" onclick="go(\'#/languages\')">افتحه</button>';
 else if(scored.length)ans='أنسب الأدوات من موقعنا:<br>'+scored.map(x=>`<button class="box" onclick="go('#/tool/${x.t.id}')">${esc(x.t.name)}</button>`).join(' ');
 log.innerHTML+=`<div class="msg">${ans}</div>`;log.scrollTop=log.scrollHeight}
function route(){const h=location.hash||'#/';
 if(h==='#/'||h==='#')home();
 else if(h==='#/index')indexPage();
 else if(h==='#/tools')toolsPage();
 else if(h.startsWith('#/tool/'))toolPage(parseInt(h.split('/')[2],10));
 else if(h==='#/languages')languagesPage();
 else if(h==='#/programming')programmingPage();
 else if(h==='#/digital')digitalPage();
 else if(h==='#/ai')aiPage();
 else if(h==='#/cs')csPage();
 else if(h==='#/news')newsPage();
 else if(h==='#/english')englishPage();
 else if(h==='#/dictionary')dictionaryPage();
 else if(h==='#/cyber')cyberPage();
 else if(h==='#/modern')modernPage();
 else home()}
window.addEventListener('hashchange',route);
load().catch(()=>{app.innerHTML='<div class="wrap"><h2>تعذر تحميل الأدوات</h2><p>حدّث الصفحة بعد قليل.</p></div>'});
