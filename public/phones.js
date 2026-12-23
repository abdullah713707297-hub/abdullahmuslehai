/* قسم الهواتف المحمولة — يُحمَّل بعد app.js */
(function(){
const PHONES=[
['آبل','Apple','apple.com','https://www.apple.com/iphone/','TNhX1uR2vO8','iPhone (العادية وPro وMax) وiPhone e الاقتصادية','نظام iOS سلس، تحديثات طويلة، فيديو ممتاز، منظومة متكاملة مع Mac وWatch، قيمة إعادة بيع عالية','تقريبًا 430–1600+ دولار','من يريد تجربة مستقرة طويلة الأمد وتصوير فيديو احترافي'],
['سامسونج','Samsung','samsung.com','https://www.samsung.com/global/galaxy/','-yoCeg3SkUQ','Galaxy S وS Ultra وZ Fold/Flip القابلة للطي وA المتوسطة وM الاقتصادية','شاشات AMOLED رائدة، كاميرات وزوم قوي، قلم S Pen في Ultra، ذكاء Galaxy AI، تحديثات طويلة','تقريبًا 100–1900+ دولار','من يريد أفضل شاشة وكاميرا وزوم أو هاتفًا قابلًا للطي'],
['شاومي','Xiaomi','mi.com','https://www.mi.com/global/','9bU65EtPtrc','Xiaomi (العادية وPro وUltra) وRedmi Note وRedmi وPOCO','مواصفات قوية مقابل السعر، شحن سريع جدًا، كاميرات Leica في الفئات العليا، خيارات لكل ميزانية','تقريبًا 90–1300+ دولار','من يريد أعلى مواصفات ممكنة بأقل سعر'],
['هواوي','Huawei','huawei.com','https://consumer.huawei.com/en/phones/','qe5dJCRWifo','Mate وPura وnova وMate X القابلة للطي','كاميرات ممتازة خاصة في Pura، تصميم فاخر، بطارية وشحن قويان — تنبيه: بدون خدمات Google رسميًا في الطرازات الحديثة','تقريبًا 150–1600+ دولار','عشاق التصوير الذين لا يعتمدون على خدمات Google'],
['هونر','Honor','hihonor.com','https://www.hihonor.com/global/phones/','_zGSfqGV0Ns','Magic (العادية وPro) وMagic V القابلة للطي وعدد (200/400) وX الاقتصادية','بطاريات كبيرة بتقنية السيليكون-كربون، شاشات مريحة للعين، كاميرات قوية، خدمات Google كاملة','تقريبًا 110–1400+ دولار','من يريد بطارية تدوم وكاميرا قوية بسعر متوازن'],
['أوبو','Oppo','oppo.com','https://www.oppo.com/en/smartphones/','1o8ODDXUZtw','Find X وFind N القابلة للطي وReno وA الاقتصادية','كاميرات Hasselblad في Find X، شحن SUPERVOOC سريع، تصميم أنيق، واجهة ColorOS سلسة','تقريبًا 110–1400+ دولار','محبو التصوير والشحن السريع والتصميم الأنيق'],
['فيفو','Vivo','vivo.com','https://www.vivo.com/en/products/','llt1F8_9uR0','X (العادية وPro وUltra) وV وY الاقتصادية وiQOO للألعاب','كاميرات ZEISS من الأفضل في التصوير الليلي والبورتريه، شحن سريع، iQOO قوية للألعاب','تقريبًا 110–1400+ دولار','من أولويته الكاميرا، خاصة البورتريه والليل'],
['ريلمي','Realme','realme.com','https://www.realme.com/global/','-o2f2NlYQ5w','GT الرائدة وعدد (Pro/Pro+) وC الاقتصادية','أداء قوي وشحن سريع جدًا بأسعار منافسة، شاشات سريعة، قيمة ممتازة في الفئة المتوسطة','تقريبًا 90–900+ دولار','الشباب ومحبو الألعاب بميزانية محدودة'],
['ون بلس','OnePlus','oneplus.com','https://www.oneplus.com/global','NxElM9IWwO8','OnePlus (العادية) وNord المتوسطة وOpen القابلة للطي','سرعة وسلاسة OxygenOS، شحن سريع جدًا، أداء رائد بسعر أقل من المنافسين غالبًا','تقريبًا 250–1200+ دولار','من يريد أداءً رائدًا سريعًا بدون دفع سعر الأعلى'],
['جوجل بكسل','Google Pixel','store.google.com','https://store.google.com/category/phones','OMVpP-Zam1A','Pixel (العادية وPro وPro XL وFold) وPixel a الاقتصادية','أفضل معالجة صور بالذكاء الاصطناعي، أندرويد خام وتحديثات فورية لسنوات، مزايا AI حصرية','تقريبًا 350–1400+ دولار','من يريد كاميرا ذكية وتجربة أندرويد نقية وتحديثات سريعة'],
['ناثنق','Nothing','nothing.tech','https://nothing.tech/','YWV2XjoRKhk','Phone (العادية وPro) وCMF by Nothing الاقتصادية','تصميم شفاف مميز مع إضاءة Glyph، واجهة نظيفة بدون إعلانات، تجربة مختلفة عن الجميع','تقريبًا 180–900+ دولار','من يريد تصميمًا فريدًا وتجربة نظيفة بسعر عادل'],
['إنفينكس','Infinix','infinixmobility.com','https://www.infinixmobility.com/','3PpgMr4F_VU','GT للألعاب وZero وNote وHot وSmart الاقتصادية','شاشات سريعة وبطاريات كبيرة وشحن سريع بأسعار اقتصادية جدًا، GT موجهة للألعاب','تقريبًا 80–550+ دولار','الميزانية المحدودة والألعاب الخفيفة والمتوسطة'],
['تكنو','Tecno','tecno-mobile.com','https://www.tecno-mobile.com/','AvI2RKkiUlc','Phantom الرائدة وCamon للكاميرا وSpark وPop الاقتصادية','كاميرات جيدة وبطاريات كبيرة في الفئات الاقتصادية، انتشار واسع وخدمة في أسواق كثيرة','تقريبًا 70–600+ دولار','من يريد أساسيات قوية وكاميرا مقبولة بأقل تكلفة']];
const fav=d=>'https://www.google.com/s2/favicons?domain='+d+'&sz=128';
function card(p){const[ar,en,dom,site,vid,series,str,price,best]=p;return `<div class="box" style="text-align:right;overflow:hidden">
<div class="phone-vid" data-vid="${vid}" role="button" tabindex="0" aria-label="تشغيل الفيديو الترويجي الرسمي لشركة ${en}" style="position:relative;cursor:pointer;border-radius:14px;overflow:hidden;aspect-ratio:16/9;background:#000">
<img src="https://i.ytimg.com/vi/${vid}/hqdefault.jpg" alt="صورة هاتف ${en} من الفيديو الترويجي الرسمي" loading="lazy" onerror="this.onerror=null;this.src='${fav(dom)}';this.style.objectFit='contain';this.style.background='#fff'" style="width:100%;height:100%;object-fit:cover;display:block">
<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><span style="background:rgba(200,0,0,.92);color:#fff;width:64px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px">▶</span></span></div>
<h3 style="display:flex;align-items:center;gap:10px;margin:14px 0 8px"><img src="${fav(dom)}" alt="شعار ${en}" loading="lazy" width="34" height="34" style="border-radius:8px;background:#fff;padding:3px">📱 ${ar} <span dir="ltr">${en}</span></h3>
<p><b>السلاسل:</b> ${series}</p><p><b>نقاط القوة:</b> ${str}</p>
<p><b>نطاق السعر التقريبي:</b> ${price} <small>(يختلف حسب البلد والنسخة والعروض)</small></p>
<p><b>الأنسب لـ:</b> ${best}</p>
<p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="${site}" target="_blank" rel="noopener">🌐 الموقع الرسمي</a><a class="btn" href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener">▶ الفيديو على يوتيوب</a></p></div>`}
function guide(t,items){return `<div class="box" style="text-align:right"><h3>${t}</h3><ul style="line-height:2;padding-inline-start:22px">${items.map(i=>'<li>'+i+'</li>').join('')}</ul></div>`}
window.phonesPage=function(){page('📱 الهواتف المحمولة | Mobile Phones',`
<div id="phonesPage" dir="rtl">
<div class="box" style="text-align:right"><h2>📱 دليل الهواتف المحمولة الشامل</h2>
<p>كل الشركات الكبرى في مكان واحد: السلاسل، نقاط القوة، نطاق السعر التقريبي، ولمن يناسب كل هاتف — مع <b>فيديو ترويجي رسمي</b> لكل شركة (اضغط زر التشغيل ▶ على الصورة) ورابط الموقع الرسمي.</p>
<p>⚠️ الأسعار <b>نطاقات تقريبية بالدولار</b> وليست أسعارًا دقيقة؛ تختلف حسب البلد والضرائب والنسخة والعروض. تحقق دائمًا من السعر والضمان عند البائع قبل الشراء.</p>
<p>🌍 <b>ملاحظة اللغات:</b> هذا القسم مكتوب بالعربية أصلًا، وأسماء الشركات والسلاسل تبقى بالإنجليزية كما هي عالميًا. <span dir="ltr">This section is written in Arabic; brand and series names stay in English.</span></p></div>
<div class="grid" style="margin-top:18px">${PHONES.map(card).join('')}</div>
<h2 style="margin:30px 0 6px">🧭 دليل الشراء: اختر حسب أولويتك</h2>
<div class="grid">
${guide('💰 حسب الميزانية',['<b>اقتصادية (حتى ~200$ تقريبًا):</b> Redmi وRealme C وInfinix Hot/Smart وTecno Spark وGalaxy A/M — ركّز على بطارية كبيرة وذاكرة 128GB على الأقل.','<b>متوسطة (~200–450$):</b> Redmi Note وGalaxy A5x وHonor X/عدد وRealme عدد وPixel a — أفضل توازن بين السعر والأداء.','<b>متوسطة عليا (~450–750$):</b> OnePlus وNothing وGalaxy S FE وXiaomi العادية وiPhone e — تجربة قريبة من الرائدة.','<b>رائدة (750$ فأكثر):</b> iPhone Pro وGalaxy Ultra وPixel Pro وXiaomi Ultra وFind X وvivo X Ultra — كاميرات وشاشات وأداء بلا تنازل.'])}
${guide('📷 لعشاق الكاميرا',['الأفضل عمومًا: <b>Pixel Pro</b> للذكاء الاصطناعي، <b>iPhone Pro</b> للفيديو، <b>Galaxy Ultra</b> للزوم، <b>vivo X Ultra / Oppo Find X / Xiaomi Ultra</b> للحساسات الكبيرة.','لا تنخدع بالميجابكسل: حجم الحساس وفتحة العدسة والتثبيت البصري OIS ومعالجة الصورة أهم.','اسأل عن: الكاميرا الواسعة جدًا، عدسة الزوم (تقريب بصري حقيقي)، تصوير الليل، ودقة/معدل إطارات الفيديو.'])}
${guide('🎮 للألعاب',['ابحث عن معالج رائد أو قوي (Snapdragon 8 / Dimensity 9 / Apple A Pro) وتبريد جيد وشاشة 120Hz على الأقل.','خيارات قوية: iPhone Pro وGalaxy Ultra وOnePlus وRealme GT وiQOO وInfinix GT للميزانية.','رام 12GB وتخزين سريع UFS 4 يساعدان في التحميل، والبطارية الكبيرة مع شحن سريع أهم من الشكل.'])}
${guide('🔋 للبطارية والشحن',['بطارية 5000mAh فأكثر وشاشة موفرة تعني يومًا كاملًا غالبًا؛ هواتف Honor وبعض Xiaomi/Realme تصل 6000mAh+.','الشحن السريع 65W فأكثر يملأ معظم البطارية في نصف ساعة تقريبًا — تأكد أن الشاحن متوافق ومرفق أو اشترِ الأصلي.','الشحن اللاسلكي والمغناطيسي مريح لكنه أبطأ؛ لا تجعله أولوية على حساب سعة البطارية.'])}
</div>
<h2 style="margin:30px 0 6px">⚖️ نصائح المقارنة قبل الشراء</h2>
<div class="grid">
${guide('✅ قارن بذكاء',['قارن <b>نفس الفئة السعرية</b> ونفس سعة التخزين والرام، فالسعر يتغير كثيرًا بين النسخ.','سنوات <b>التحديثات</b> (نظام + أمان) تصنع فرقًا كبيرًا في عمر الهاتف وقيمته.','تحقق من <b>الضمان المحلي</b> وتوفر قطع الغيار والإكسسوارات في بلدك، خاصة للنسخ المستوردة.','جرّب مسكة الهاتف ووزنه وحجمه في يدك إن أمكن، وراجع مراجعات بطارية وكاميرا حقيقية لا المواصفات فقط.','انتبه للفروق الإقليمية: نفس الاسم قد يختلف معالجه أو كاميراته بين بلد وآخر.'])}
${guide('📖 مصطلحات مهمة ببساطة',['<b>المعالج SoC:</b> عقل الهاتف؛ يحدد السرعة والألعاب وكفاءة البطارية.','<b>الرام RAM:</b> ذاكرة مؤقتة لتعدد المهام؛ 8GB جيدة و12GB مريحة لسنوات.','<b>التخزين:</b> 128GB حد أدنى اليوم، و256GB أفضل للصور والفيديو.','<b>AMOLED / OLED:</b> شاشة بألوان وتباين ممتازين واستهلاك أقل للأسود.','<b>Hz:</b> معدل تحديث الشاشة؛ 120Hz تعني تمريرًا وألعابًا أنعم.','<b>mAh:</b> سعة البطارية؛ الأكبر أفضل غالبًا مع معالج موفر.','<b>W:</b> قدرة الشحن بالواط؛ الأعلى أسرع إذا دعمه الهاتف والشاحن.','<b>OIS:</b> تثبيت بصري يقلل اهتزاز الصور والفيديو ويحسّن الليل.','<b>IP68:</b> مقاومة ماء وغبار بمعيار رسمي (ليست ضمانًا ضد كل تلف).','<b>eSIM:</b> شريحة إلكترونية مدمجة بدل الشريحة البلاستيكية.','<b>5G:</b> شبكة الجيل الخامس؛ تأكد من دعم ترددات مشغّلك.'])}
</div>
<div class="box" style="text-align:right;margin-top:18px"><h3>🎬 عن الفيديوهات والصور</h3><p>الصور المصغّرة والفيديوهات من القنوات الرسمية للشركات على يوتيوب وتُشغَّل داخل الصفحة عند الضغط عليها، مع شعار كل شركة كصورة بديلة عند الحاجة. الروابط الرسمية تقود لمواقع الشركات نفسها.</p></div>
</div>`);
 document.querySelectorAll('.phone-vid').forEach(v=>{const play=()=>{const id=v.dataset.vid;v.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="فيديو ترويجي رسمي" loading="lazy" allow="accelerometer;autoplay;encrypted-media;picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0;display:block"></iframe>'};v.addEventListener('click',play);v.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();play()}})})};
try{if(!SECTIONS.some(s=>s[0]==='#/phones'))SECTIONS.push(['#/phones','📱','الهواتف المحمولة','دليل الشركات والسلاسل والأسعار التقريبية مع فيديوهات رسمية ودليل شراء'])}catch(e){}
const oldRoute=route;route=function(){if(location.hash==='#/phones'){phonesPage();return}oldRoute()};
function inject(){const h=location.hash;
 if(h==='#/phones'&&!document.getElementById('phonesPage'))phonesPage();
 if((h===''||h==='#/'||h==='#/index')&&!document.getElementById('phonesHome')){
  const grid=document.querySelector('.grid');
  const a=document.createElement('a');a.id='phonesHome';a.href='#/phones';a.className='box modern-card';a.style.cssText='display:block;text-align:right;text-decoration:none;color:inherit;border:2px solid #d4af37';
  a.innerHTML='<img src="https://i.ytimg.com/vi/TNhX1uR2vO8/hqdefault.jpg" alt="الهواتف المحمولة — صورة من فيديو ترويجي رسمي" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px"><h3>📱 الهواتف المحمولة</h3><p>Apple وSamsung وXiaomi وكل الشركات الكبرى: سلاسل وأسعار تقريبية وفيديوهات رسمية ودليل شراء حسب الميزانية والكاميرا والألعاب والبطارية.</p><span class="btn">افتح قسم الهواتف ▶</span>';
  if(grid&&h==='#/index')grid.prepend(a);else{const hd=[...document.querySelectorAll('h2')].find(x=>x.textContent.includes('قسم الأدوات'));if(hd){a.style.maxWidth='760px';a.style.margin='18px auto';hd.before(a)}else if(grid)grid.prepend(a)}
  if(h===''||h==='#/'){const idx=[...document.querySelectorAll('button')].find(b=>(b.getAttribute('onclick')||'').includes('#/index'));
   if(idx&&!document.getElementById('phonesHero')){const b=document.createElement('button');b.id='phonesHero';b.className='hero-btn';b.textContent='📱 قسم الهواتف المحمولة — كل الشركات والفيديوهات الرسمية';b.onclick=()=>{location.hash='#/phones'};idx.after(b)}}}}
setInterval(inject,600);inject();
})();
