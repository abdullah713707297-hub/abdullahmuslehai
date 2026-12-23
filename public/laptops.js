/* قسم اللابتوبات — يُحمَّل بعد phones.js | ديسمبر 2026 */
(function () {
const LAPTOPS = [
['آبل ماك بوك','Apple MacBook','apple.com','https://www.apple.com/mac/','URwVV5tTJIA','MacBook Air وMacBook Pro','شرائح Apple Silicon سريعة وموفرة، شاشات ممتازة، بطارية طويلة وتحديثات macOS لسنوات','من ~999$ إلى 4000$+','الطلاب والمبدعون ومن يريد بطارية وأداء ثابتًا'],
['ديل','Dell','dell.com','https://www.dell.com/en-us/shop/dell-laptops/sc/laptops','LeIuhounnLE','XPS وAlienware وInspiron وDell Pro','تصميم راقٍ في XPS، ألعاب قوية في Alienware، ودعم وخدمة أعمال واسعة','من ~500$ إلى 4500$+','الأعمال والمبدعون واللاعبون'],
['إتش بي','HP','hp.com','https://www.hp.com/us-en/laptops.html','474eMKJwR90','OmniBook وSpectre وPavilion وOMEN','تنوع كبير من الخفيف إلى الألعاب، شاشات OLED في الفئات العليا وخيارات 2-in-1','من ~450$ إلى 3500$+','الطلاب والأعمال والترفيه والألعاب'],
['لينوفو','Lenovo','lenovo.com','https://www.lenovo.com/us/en/laptops/','1ONDMzfQGkY','ThinkPad وYoga وLegion وIdeaPad','لوحات مفاتيح ممتازة في ThinkPad، مرونة Yoga وقوة Legion للألعاب','من ~400$ إلى 4000$+','الأعمال والبرمجة والطلاب واللاعبون'],
['أسوس','ASUS','asus.com','https://www.asus.com/laptops/','tLwcHZW7hS4','Zenbook وROG وTUF وProArt وVivobook','شاشات OLED رائدة، أجهزة ROG قوية للألعاب وProArt للمبدعين','من ~450$ إلى 4500$+','المبدعون واللاعبون ومحبو الشاشات الممتازة'],
['إيسر','Acer','acer.com','https://www.acer.com/us-en/laptops','FllwaSwPr-0','Swift وAspire وPredator وNitro','قيمة ممتازة مقابل السعر وخيارات خفيفة وألعاب بأسعار منافسة','من ~350$ إلى 4000$+','الميزانية المحدودة والطلاب واللاعبون'],
['إم إس آي','MSI','msi.com','https://www.msi.com/Laptops','ZvmS9yGHnAQ','Raider وStealth وPrestige وKatana وCreator','أقوى كروت شاشة وتبريد للألعاب وصناعة المحتوى وشاشات سريعة','من ~700$ إلى 5000$+','اللاعبون وصناع المحتوى والمهندسون'],
['سامسونج','Samsung','samsung.com','https://www.samsung.com/us/computing/galaxy-books/','OydUUWm25ek','Galaxy Book وGalaxy Book Pro و360','خفيفة وأنيقة، شاشات AMOLED وتكامل ممتاز مع هواتف Galaxy','من ~700$ إلى 3000$+','مستخدمو Galaxy والتنقل والعمل الخفيف'],
['إل جي','LG','lg.com','https://www.lg.com/us/laptops','pOyC8CqAcyM','LG gram وgram Pro وgram 360','من أخف اللابتوبات بشاشات كبيرة وبطارية طويلة ومتانة جيدة','من ~900$ إلى 3000$+','السفر والتنقل اليومي والشاشة الكبيرة الخفيفة'],
['مايكروسوفت سيرفس','Microsoft Surface','microsoft.com','https://www.microsoft.com/en-us/surface','hsles7xMMFA','Surface Laptop وSurface Pro وSurface Laptop Studio','تجربة Windows نقية، شاشات لمس وقلم ممتازة وتصميم راقٍ','من ~800$ إلى 3500$+','الكتابة والرسم والأعمال ومحبو Windows النقي'],
['ريزر','Razer','razer.com','https://www.razer.com/gaming-laptops','yxFBMtse8LA','Razer Blade 14 و16 و18','هيكل ألمنيوم فاخر نحيف مع أقوى أداء ألعاب وشاشات سريعة','من ~1800$ إلى 5000$+','اللاعبون والمبدعون الذين يريدون الفخامة والقوة'],
['هواوي','Huawei','huawei.com','https://consumer.huawei.com/en/laptops/','R-aowI_DuyE','MateBook X Pro وMateBook وMateBook D','شاشات ممتازة وتصميم خفيف وتكامل مع أجهزة Huawei','من ~600$ إلى 2500$+','الأعمال والطلاب ومستخدمو منظومة Huawei'],
['شاومي','Xiaomi','mi.com','https://www.mi.com/global/','4v5hF8oJ1Qg','Xiaomi Book Pro وRedmi Book Pro وRedmi Book','مواصفات قوية وشاشات جيدة بسعر منافس جدًا','من ~450$ إلى 1800$+','أفضل قيمة مقابل السعر للطلاب والأعمال']
];
const LMODELS = [
[['MacBook Air 13 M5','13.6 بوصة Liquid Retina 2560×1664 سطوع 500 شمعة','Apple M5 — CPU/GPU مدمج','16–32GB / 512GB–2TB SSD','2× Thunderbolt 4 + MagSafe + منفذ سماعة، Wi-Fi 6E','حتى ~18 ساعة فيديو','macOS','~1.24 كجم، ألمنيوم','~1099$+','صامت بدون مروحة، كاميرا 12MP Center Stage وبصمة'],['MacBook Pro 14 M6','14.2 بوصة Liquid Retina XDR 120Hz ProMotion','Apple M6 Pro/Max تقريبًا','24–128GB / 1–8TB SSD','3× Thunderbolt 5 + HDMI + SDXC + MagSafe','حتى ~24 ساعة','macOS','~1.55 كجم، ألمنيوم','~1999$+','أداء احترافي، سماعات ممتازة وشاشة HDR قوية'],['MacBook Air 15 M5','15.3 بوصة Liquid Retina','Apple M5','16–32GB / 512GB–2TB SSD','2× Thunderbolt 4 + MagSafe','حتى ~18 ساعة','macOS','~1.51 كجم','~1299$+','شاشة كبيرة خفيفة وسماعات أفضل من 13 بوصة']],
[['Dell XPS 14','14.5 بوصة OLED 3.2K 120Hz لمس اختياري','Intel Core Ultra حديث + Intel Arc / RTX اختياري','16–64GB / 512GB–4TB SSD','3× Thunderbolt 4 + microSD، Wi-Fi 7','~70Wh','Windows 11','~1.68 كجم، ألمنيوم وزجاج','~1699$+','تصميم فاخر وشاشة ممتازة للأعمال والإبداع'],['Dell XPS 16','16.3 بوصة OLED 4K+ 90Hz','Intel Core Ultra + RTX 50-series اختياري','16–64GB / 512GB–8TB SSD','3× Thunderbolt 4 + microSD','~99.5Wh','Windows 11','~2.13 كجم','~1999$+','قوة محطة عمل متنقلة بشاشة كبيرة'],['Alienware 16 Area-51','16 بوصة QHD+ 240Hz','Intel Core Ultra HX + RTX 5080/5090 تقريبًا','32–64GB / 1–4TB SSD','Thunderbolt 5 + HDMI 2.1 + Ethernet + USB-A','~96Wh','Windows 11','~3.4 كجم','~2999$+','تبريد ضخم وأداء ألعاب قصوى']],
[['HP OmniBook Ultra 14','14 بوصة OLED 2.8K 120Hz لمس','AMD Ryzen AI / Intel Core Ultra حديث','16–32GB / 512GB–2TB SSD','USB4 + USB-A + HDMI، Wi-Fi 7','~68Wh، حتى ~20 ساعة','Windows 11','~1.35 كجم','~1449$+','ذكاء اصطناعي Copilot+ وكاميرا ممتازة'],['HP OmniBook X Flip 14','14 بوصة OLED 3K 120Hz قابلة للقلب 360°','Intel Core Ultra حديث','16–32GB / 512GB–2TB SSD','Thunderbolt 4 + USB-A + HDMI + قلم','~59Wh','Windows 11','~1.35 كجم','~1299$+','2-in-1 للكتابة والعروض والعمل'],['OMEN MAX 16','16 بوصة QHD+ 240Hz','Intel Core Ultra HX + RTX 5080/5090 تقريبًا','32–64GB / 1–4TB SSD','Thunderbolt 5 + HDMI + Ethernet + USB-A','~83Wh','Windows 11','~2.7 كجم','~2799$+','تبريد Cryo Compound وأداء ألعاب عالٍ']],
[['ThinkPad X1 Carbon','14 بوصة IPS/OLED 2.8K 120Hz','Intel Core Ultra حديث','16–64GB / 512GB–2TB SSD','2× Thunderbolt 4 + 2× USB-A + HDMI','~57Wh','Windows 11 Pro','~0.99 كجم، كربون','~1799$+','أخف ThinkPad، لوحة مفاتيح أسطورية ومتانة عسكرية'],['Yoga Pro 9i 16','16 بوصة Mini-LED 3.2K 165Hz','Intel Core Ultra + RTX 5060/5070 تقريبًا','32–64GB / 1–2TB SSD','Thunderbolt 4 + HDMI + SD + USB-A','~84Wh','Windows 11','~2.3 كجم','~1999$+','شاشة ساطعة للمبدعين وسماعات قوية'],['Legion Pro 7i 16','16 بوصة OLED QHD+ 240Hz','Intel Core Ultra HX + RTX 5080/5090','32–64GB / 1–2TB SSD','Thunderbolt 5 + HDMI + Ethernet + USB-A','~99.9Wh','Windows 11','~2.7 كجم','~2899$+','تبريد ColdFront وأداء ألعاب احترافي']],
[['ASUS Zenbook S 14','14 بوصة OLED 3K 120Hz','Intel Core Ultra حديث','16–32GB / 512GB–1TB SSD','2× Thunderbolt 4 + USB-A + HDMI','~72Wh','Windows 11','~1.2 كجم، Ceraluminum','~1499$+','نحيف جدًا وشاشة OLED رائعة'],['ROG Zephyrus G14','14 بوصة OLED 3K 120Hz','AMD Ryzen AI + RTX 5060/5070/5080','16–64GB / 1–2TB SSD','USB4 + HDMI + microSD + USB-A','~73Wh','Windows 11','~1.5 كجم','~1999$+','ألعاب قوية في حجم صغير أنيق'],['ProArt P16','16 بوصة OLED 4K لمس','AMD Ryzen AI + RTX 5070/5080','32–64GB / 1–4TB SSD','USB4 + HDMI + SD Express + USB-A','~90Wh','Windows 11 Pro','~1.85 كجم','~2499$+','دقة ألوان احترافية وقرص تحكم للمبدعين']],
[['Acer Swift 14 AI','14 بوصة OLED 2.8K 90Hz','Intel Core Ultra / Snapdragon X حديث','16–32GB / 512GB–1TB SSD','2× Thunderbolt 4 + HDMI + USB-A','~65Wh','Windows 11','~1.26 كجم','~1199$+','خفيف وذكاء اصطناعي بسعر منافس'],['Predator Helios 16 AI','16 بوصة OLED QHD+ 240Hz','Intel Core Ultra HX + RTX 5070 Ti/5080','32–64GB / 1–2TB SSD','Thunderbolt 5 + HDMI + Ethernet','~90Wh','Windows 11','~2.65 كجم','~2499$+','شاشة ألعاب ممتازة وتبريد AeroBlade'],['Acer Swift Go 14','14 بوصة IPS/OLED 2.8K','Intel Core Ultra حديث','16–32GB / 512GB–1TB SSD','Thunderbolt 4 + HDMI + microSD','~65Wh','Windows 11','~1.32 كجم','~899$+','قيمة ممتازة للطلاب والأعمال']],
[['MSI Raider 18 HX AI','18 بوصة Mini-LED 4K 120Hz','Intel Core Ultra HX + RTX 5080/5090','32–128GB / 2–6TB SSD','Thunderbolt 5 + HDMI + Ethernet + SD','~99.9Wh','Windows 11 Pro','~3.6 كجم','~3999$+','أقوى أداء وشاشة ضخمة للألعاب والعمل'],['MSI Stealth 16 AI','16 بوصة OLED QHD+ 240Hz','Intel Core Ultra + RTX 5070/5080','32–64GB / 1–2TB SSD','Thunderbolt 5 + HDMI + microSD','~99.9Wh','Windows 11','~1.99 كجم','~2499$+','نحيف وقوي بهيكل مغنيسيوم'],['MSI Prestige 13 AI Evo','13.3 بوصة OLED 2.8K','Intel Core Ultra حديث','16–32GB / 512GB–1TB SSD','2× Thunderbolt 4 + HDMI + microSD','~75Wh، بطارية طويلة','Windows 11','~0.99 كجم','~1399$+','خفيف جدًا للأعمال والسفر']],
[['Galaxy Book6 Pro 16','16 بوصة AMOLED 3K 120Hz لمس','Intel Core Ultra حديث','16–32GB / 512GB–1TB SSD','2× Thunderbolt 4 + HDMI + microSD','~76Wh','Windows 11','~1.56 كجم','~1649$+','تكامل Galaxy AI وشاشة AMOLED رائعة'],['Galaxy Book6 Ultra','16 بوصة AMOLED 3K 120Hz','Intel Core Ultra + RTX 5060/5070 تقريبًا','32–64GB / 1–2TB SSD','Thunderbolt 4 + HDMI + microSD + USB-A','~76Wh','Windows 11','~1.79 كجم','~2399$+','أداء إبداعي وألعاب خفيفة بتصميم نحيف'],['Galaxy Book6 360','15.6 بوصة AMOLED لمس قابلة للقلب','Intel Core Ultra حديث','16–32GB / 512GB–1TB SSD','Thunderbolt 4 + HDMI + قلم S Pen','~68Wh','Windows 11','~1.46 كجم','~1399$+','كتابة ورسم بقلم S Pen']],
[['LG gram Pro 17','17 بوصة IPS WQXGA 144Hz','Intel Core Ultra + RTX اختياري','16–32GB / 512GB–2TB SSD','2× Thunderbolt 4 + HDMI + USB-A + microSD','~90Wh','Windows 11','~1.48 كجم','~1999$+','شاشة 17 بوصة بوزن لابتوب 14'],['LG gram 14','14 بوصة IPS WUXGA','Intel Core Ultra حديث','16–32GB / 512GB–1TB SSD','2× Thunderbolt 4 + HDMI + USB-A','~72Wh، حتى ~20 ساعة','Windows 11','~1.12 كجم','~1299$+','خفيف وبطارية طويلة للسفر'],['LG gram Pro 16','16 بوصة OLED WQXGA+ 120Hz','Intel Core Ultra حديث','16–32GB / 512GB–2TB SSD','Thunderbolt 4 + HDMI + USB-A','~77Wh','Windows 11','~1.19 كجم','~1799$+','OLED كبيرة وخفيفة جدًا']],
[['Surface Laptop','13.8/15 بوصة PixelSense 120Hz لمس','Snapdragon X / Intel Core Ultra حديث','16–64GB / 256GB–1TB SSD','2× USB-C Thunderbolt + USB-A + Surface Connect','حتى ~20 ساعة في نسخ Snapdragon','Windows 11','~1.34 كجم','~1299$+','تصميم راقٍ وبطارية ممتازة وCopilot+'],['Surface Pro','13 بوصة OLED 120Hz لمس','Snapdragon X / Intel Core Ultra حديث','16–32GB / 256GB–1TB SSD','2× USB-C + Surface Connect + قلم Slim Pen','حتى ~14 ساعة','Windows 11','~0.9 كجم بدون لوحة المفاتيح','~1199$+','تابلت ولابتوب 2-in-1 للرسم والملاحظات'],['Surface Laptop Studio 2','14.4 بوصة PixelSense Flow 120Hz لمس','Intel Core i7 + RTX 4050/4060','16–64GB / 512GB–2TB SSD','2× Thunderbolt 4 + USB-A + microSD','~58Wh','Windows 11','~1.98 كجم','~2399$+','شاشة تنثني للرسم وأداء إبداعي']],
[['Razer Blade 14','14 بوصة OLED QHD+ 240Hz','AMD Ryzen AI + RTX 5060/5070','16–64GB / 1–2TB SSD','USB4 + HDMI + USB-A','~72Wh','Windows 11','~1.63 كجم، ألمنيوم','~2299$+','أصغر Blade بقوة ألعاب عالية'],['Razer Blade 16','16 بوصة OLED QHD+ 240Hz','AMD Ryzen AI + RTX 5070 Ti/5080/5090','32–64GB / 1–4TB SSD','Thunderbolt 5 + HDMI + SD + USB-A','~90Wh','Windows 11','~2.14 كجم','~2999$+','نحيف وفاخر وأداء قصوى'],['Razer Blade 18','18 بوصة Mini-LED 4K 200Hz','Intel Core Ultra HX + RTX 5080/5090','32–64GB / 2–4TB SSD','Thunderbolt 5 + HDMI + Ethernet + SD','~99Wh','Windows 11','~3.1 كجم','~3699$+','بديل كمبيوتر مكتبي بشاشة ضخمة']],
[['HUAWEI MateBook X Pro','14.2 بوصة OLED 3.1K 120Hz لمس','Intel Core Ultra حديث','16–32GB / 1–2TB SSD','2× Thunderbolt 4 + USB-C','~70Wh','Windows 11','~0.98 كجم','~1699$+','من أخف وأجمل لابتوبات الأعمال'],['HUAWEI MateBook 14','14.2 بوصة OLED 2.8K 120Hz لمس','Intel Core Ultra حديث','16–32GB / 512GB–1TB SSD','Thunderbolt 4 + HDMI + USB-A','~70Wh','Windows 11','~1.31 كجم','~1099$+','شاشة ممتازة وقيمة جيدة'],['HUAWEI MateBook D 16','16 بوصة IPS FHD+','Intel Core حديث','16GB / 512GB–1TB SSD','USB-C + HDMI + USB-A','~70Wh','Windows 11','~1.72 كجم','~749$+','شاشة كبيرة للطلاب والأعمال بسعر مناسب']],
[['Xiaomi Book Pro 14','14 بوصة OLED 3.1K 120Hz','Intel Core Ultra حديث','16–32GB / 512GB–1TB SSD','Thunderbolt 4 + HDMI + USB-A','~72Wh','Windows 11','~1.47 كجم','~999$+','شاشة OLED ومواصفات قوية بسعر منافس'],['REDMI Book Pro 16','16 بوصة IPS 3.1K 165Hz','Intel Core Ultra + RTX اختياري','16–32GB / 512GB–1TB SSD','Thunderbolt 4 + HDMI + SD + USB-A','~99Wh','Windows 11','~1.88 كجم','~1099$+','شاشة كبيرة سريعة وبطارية ضخمة'],['REDMI Book 14','14 بوصة IPS 2.8K 120Hz','Intel Core حديث','16GB / 512GB–1TB SSD','USB-C + HDMI + USB-A','~56Wh','Windows 11','~1.35 كجم','~649$+','خيار اقتصادي ممتاز للدراسة والعمل']]
];
function fav(d) { return 'https://www.google.com/s2/favicons?domain=' + d + '&sz=128'; }
function card(p, i) {
  const ar = p[0], en = p[1], dom = p[2], site = p[3], vid = p[4], series = p[5], str = p[6], price = p[7], best = p[8];
  let models = '';
  LMODELS[i].forEach(function (m, mi) {
    models += '<button type="button" class="btn laptop-model" data-co="' + i + '" data-mi="' + mi + '" style="cursor:pointer">' + m[0] + '</button>';
  });
  return '<div class="box" style="text-align:right;overflow:hidden;border-radius:24px;padding:18px">'
    + '<div class="laptop-vid" data-vid="' + vid + '" role="button" tabindex="0" aria-label="تشغيل الفيديو الترويجي الرسمي لـ ' + en + '" style="position:relative;cursor:pointer;border-radius:14px;overflow:hidden;aspect-ratio:16/9;background:#000">'
    + '<img src="https://i.ytimg.com/vi/' + vid + '/hqdefault.jpg" alt="صورة لابتوب ' + en + ' من الفيديو الترويجي الرسمي" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block">'
    + '<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><span style="background:rgba(0,0,0,.65);color:#fff;border:2px solid #d4af37;width:62px;height:62px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px">▶</span></span></div>'
    + '<h3 style="display:flex;align-items:center;gap:10px;margin:14px 0 8px"><img src="' + fav(dom) + '" alt="شعار ' + en + '" width="28" height="28" style="border-radius:7px;background:#fff;padding:2px" loading="lazy"> ' + ar + ' <span dir="ltr">' + en + '</span></h3>'
    + '<p><b>السلاسل:</b> ' + series + '</p><p><b>نقاط القوة:</b> ' + str + '</p>'
    + '<div style="background:rgba(212,175,55,.08);border:1px solid rgba(212,175,55,.35);border-radius:14px;padding:12px;margin:12px 0"><b>💻 أحدث الطرازات — اضغط أي طراز للمواصفات الكاملة:</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' + models + '</div></div>'
    + '<p><b>نطاق السعر التقريبي:</b> ' + price + ' <small>(يختلف حسب البلد والنسخة والعروض)</small></p>'
    + '<p><b>الأنسب لـ:</b> ' + best + '</p>'
    + '<p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="' + site + '" target="_blank" rel="noopener">🌐 الموقع الرسمي</a><a class="btn" href="https://www.youtube.com/watch?v=' + vid + '" target="_blank" rel="noopener">▶️ الفيديو الرسمي</a></p></div>';
}
function guide(t, items) {
  let lis = '';
  items.forEach(function (x) { lis += '<li>' + x + '</li>'; });
  return '<div class="box" style="text-align:right"><h3>' + t + '</h3><ul style="line-height:2;padding-inline-start:20px">' + lis + '</ul></div>';
}
function frame(id, sound) {
  const src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&mute=' + (sound ? 0 : 1) + '&loop=1&playlist=' + id + '&playsinline=1&enablejsapi=1&origin=' + encodeURIComponent(location.origin) + '&rel=0&controls=1';
  return '<iframe src="' + src + '" title="فيديو ترويجي رسمي" allow="accelerometer;autoplay;encrypted-media;picture-in-picture" allowfullscreen playsinline style="width:100%;height:100%;border:0;display:block"></iframe>';
}
window.laptopsPage = function () {
  let cards = '';
  LAPTOPS.forEach(function (p, i) { cards += card(p, i); });
  const html = '<div id="laptopsPage" dir="rtl">'
    + '<div class="box" style="text-align:right;border:2px solid #d4af37;border-radius:24px"><h2>🎬 فيديو مميز — MacBook Air M5 الرسمي من Apple</h2>'
    + '<div style="position:relative;border-radius:16px;overflow:hidden;aspect-ratio:16/9;background:#000;margin-top:14px">'
    + '<div id="featuredVidL" data-vid="URwVV5tTJIA" style="position:absolute;inset:0"></div>'
    + '<button type="button" id="featuredSoundL" class="btn" style="position:absolute;bottom:12px;inset-inline-start:12px;z-index:2">🔊 تشغيل بالصوت</button></div>'
    + '<p><small>يبدأ الفيديو تلقائيًا بالصوت؛ إذا حظر المتصفح الصوت فسيعمل تلقائيًا عند أول لمس أو نقرة في الصفحة، أو اضغط زر الصوت.</small></p></div>'
    + '<div class="box" style="text-align:right;margin-top:18px"><h2>💻 دليل اللابتوبات الشامل</h2>'
    + '<p>كل الشركات الكبرى في مكان واحد: السلاسل، نقاط القوة، <b>أحدث الطرازات الرئيسية حتى ديسمبر 2026</b> مع مواصفات كاملة عند الضغط على أي طراز، وفيديو ترويجي رسمي لكل شركة يعمل داخل الصفحة عند الضغط على صورته.</p>'
    + '<p>⚠️ المواصفات والأسعار <b>عامة وتقريبية</b>؛ تختلف حسب البلد والنسخة والضرائب والعروض. تحقق دائمًا من الموقع الرسمي قبل الشراء.</p>'
    + '<p>🌍 <b>ملاحظة اللغات:</b> هذا القسم مكتوب بالعربية أصلًا، وأسماء الشركات والطرازات تبقى بالإنجليزية كما هي عالميًا.</p></div>'
    + '<div class="grid" style="margin-top:18px">' + cards + '</div>'
    + '<h2 style="margin:30px 0 6px">🧭 دليل الشراء: اختر حسب أولويتك</h2><div class="grid">'
    + guide('💰 حسب الميزانية', ['<b>اقتصادية (حتى ~600$):</b> Acer Aspire وLenovo IdeaPad وRedmi Book وHP Pavilion.', '<b>متوسطة (~700–1200$):</b> MacBook Air وZenbook وSwift وMateBook وGalaxy Book.', '<b>رائدة (1200$+):</b> XPS وThinkPad X1 وMacBook Pro وBlade وRaider.', 'لا تدفع زيادة في كرت شاشة قوي إذا كان عملك مكتبيًا فقط.'])
    + guide('🎮 للألعاب وصناعة المحتوى', ['كرت <b>RTX 5060</b> فأعلى لتشغيل حديث ممتاز، و5080/5090 للأقصى.', 'شاشة 165Hz فأعلى + تبريد جيد أهم من الشكل النحيف.', 'الأفضل: <b>Legion وROG وRaider وAlienware وBlade</b>.', 'للتحرير والمونتاج: MacBook Pro وProArt وYoga Pro وMSI Creator.'])
    + guide('🎓 للطلاب والتنقل', ['وزن أقل من 1.4 كجم وبطارية 10 ساعات فأكثر.', 'الأفضل: <b>MacBook Air وLG gram وZenbook S وGalaxy Book وSurface</b>.', 'رام 16GB هي الحد المريح اليوم، وSSD بسعة 512GB فأعلى.', 'شاشة 13–14 بوصة أسهل في الحقيبة والمحاضرات.'])
    + guide('💼 للأعمال والبرمجة', ['لوحة مفاتيح مريحة ومنافذ كافية وضمان جيد.', 'الأفضل: <b>ThinkPad وDell Pro/XPS وHP EliteBook وMacBook Pro</b>.', 'للبرمجة: رام 16–32GB ومعالج حديث وشاشة 16:10.', 'تحقق من توافق برامجك مع Windows أو macOS أو Snapdragon.'])
    + guide('🔋 البطارية والشاشة والمنافذ', ['بطارية 70Wh فأكثر تعني يوم عمل طويل غالبًا.', '<b>OLED</b> للألوان والسواد، وMini-LED للسطوع العالي.', 'تأكد من HDMI وUSB-A وقارئ SD إن كنت تحتاجها دون محولات.', 'Thunderbolt/USB4 يسهل التوصيل بشاشة خارجية وشحن سريع.'])
    + guide('✅ قبل الشراء', ['قارن نفس النسخة تمامًا: الرام والتخزين والشاشة والكرت.', 'انتبه للفروق الإقليمية في لوحة المفاتيح والضمان والشاحن.', 'جرّب الوزن ولوحة المفاتيح ولوحة اللمس إن أمكن.', 'اشترِ من بائع موثوق وتحقق من سياسة الإرجاع والضمان.'])
    + '</div>'
    + '<div class="box" style="text-align:right;margin-top:18px"><h3>📌 ملاحظة</h3><p>الفيديو المميز في الأعلى يعمل تلقائيًا بالصوت، وعند حظر المتصفح للصوت يعمل عند أول تفاعل. فيديوهات الشركات تُشغَّل داخل الصفحة عند الضغط على صورتها.</p></div>'
    + '<div id="specModalL" hidden style="position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.72);display:none;align-items:flex-end;justify-content:center;padding:0">'
    + '<div role="dialog" aria-modal="true" aria-labelledby="specTitleL" style="background:var(--card,#141c26);color:inherit;width:100%;max-width:720px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:20px;text-align:right">'
    + '<button type="button" id="specCloseL" class="btn" style="float:left">✖ إغلاق</button><div id="specBodyL"></div></div></div></div>';
  page('💻 اللابتوبات | Laptops', html);
  const fv = document.getElementById('featuredVidL');
  const fs = document.getElementById('featuredSoundL');
  const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const saver = !!(navigator.connection && navigator.connection.saveData);
  if (fv) {
    const id = fv.dataset.vid;
    let unlocked = false;
    if (calm || saver) {
      fv.innerHTML = '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="صورة الفيديو الترويجي المميز" style="width:100%;height:100%;object-fit:cover;display:block">';
      if (fs) fs.textContent = '▶ تشغيل الفيديو';
    } else {
      fv.innerHTML = frame(id, true);
    }
    function unlock() {
      if (unlocked) return;
      unlocked = true;
      if (fs) fs.style.display = 'none';
      const f = fv.querySelector('iframe');
      if (f && f.contentWindow) {
        try {
          f.contentWindow.postMessage(JSON.stringify({event: 'command', func: 'unMute', args: ''}), '*');
          f.contentWindow.postMessage(JSON.stringify({event: 'command', func: 'setVolume', args: [100]}), '*');
          f.contentWindow.postMessage(JSON.stringify({event: 'command', func: 'playVideo', args: ''}), '*');
        } catch (e) {}
      } else {
        fv.innerHTML = frame(id, true);
      }
    }
    if (fs) fs.addEventListener('click', unlock);
    if (!calm && !saver) {
      document.addEventListener('pointerdown', unlock, {capture: true});
      document.addEventListener('touchstart', unlock, {capture: true});
      document.addEventListener('keydown', unlock, {capture: true});
    }
  }
  document.querySelectorAll('.laptop-vid').forEach(function (v) {
    function play() { v.innerHTML = frame(v.dataset.vid, true); }
    v.addEventListener('click', play);
    v.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); }
    });
  });
  const modal = document.getElementById('specModalL');
  const body = document.getElementById('specBodyL');
  function closeModal() {
    modal.hidden = true;
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
  document.getElementById('specCloseL').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  document.querySelectorAll('.laptop-model').forEach(function (b) {
    b.addEventListener('click', function () {
      const co = +b.dataset.co;
      const m = LMODELS[co][+b.dataset.mi];
      const rows = [['🖥️ الشاشة', m[1]], ['⚙️ المعالج / كرت الشاشة', m[2]], ['🧠 الرام / التخزين', m[3]], ['🔌 المنافذ والاتصال', m[4]], ['🔋 البطارية', m[5]], ['💿 نظام التشغيل', m[6]], ['⚖️ الوزن / الهيكل', m[7]], ['💰 السعر التقريبي', m[8] + ' (يختلف حسب البلد والنسخة)'], ['⭐ المزايا', m[9]]];
      let out = '<h2 id="specTitleL" style="margin:4px 0">💻 <span dir="ltr">' + m[0] + '</span></h2>'
        + '<p>' + LAPTOPS[co][0] + ' <span dir="ltr">' + LAPTOPS[co][1] + '</span> — مواصفات عامة تقريبية حتى ديسمبر 2026، قد تختلف حسب البلد والنسخة.</p>';
      rows.forEach(function (r) {
        out += '<p style="border-bottom:1px solid rgba(212,175,55,.25);padding:9px 0;margin:0;line-height:1.9"><b>' + r[0] + ':</b> ' + r[1] + '</p>';
      });
      out += '<p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><a class="btn" href="' + LAPTOPS[co][3] + '" target="_blank" rel="noopener">🌐 الموقع الرسمي للشركة</a><a class="btn" href="https://www.youtube.com/watch?v=' + LAPTOPS[co][4] + '" target="_blank" rel="noopener">▶️ فيديو الشركة الرسمي</a></p>';
      body.innerHTML = out;
      modal.hidden = false;
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      document.getElementById('specCloseL').focus();
    });
  });
};
try {
  if (!SECTIONS.some(function (s) { return s[0] === '#/laptops'; })) {
    SECTIONS.push(['#/laptops', '💻 اللابتوبات', 'دليل الشركات وأحدث الطرازات ومواصفاتها وفيديوهاتها الرسمية', '💻']);
  }
} catch (e) {}
const oldRouteL = route;
route = function () {
  if (location.hash === '#/laptops') { laptopsPage(); return; }
  return oldRouteL();
};
function injectL() {
  const h = location.hash;
  const oldBtn = document.getElementById('phonesHero');
  if (oldBtn) oldBtn.remove();
  if (h === '#/laptops' && !document.getElementById('laptopsPage')) laptopsPage();
  const ph = document.getElementById('phonesHome');
  let a = document.getElementById('laptopsHome');
  if (a && ph && a.parentNode === ph.parentNode && a.previousElementSibling !== ph) ph.after(a);
  if ((h === '' || h === '#/' || h === '#' || h === '#/index') && !a) {
    if (!ph) return;
    a = document.createElement('a');
    a.id = 'laptopsHome';
    a.href = '#/laptops';
    a.className = 'box modern-card';
    a.style.cssText = 'display:block;text-align:right;text-decoration:none;color:inherit;border:2px solid #d4af37';
    a.innerHTML = '<img src="https://i.ytimg.com/vi/URwVV5tTJIA/hqdefault.jpg" alt="اللابتوبات — صورة من فيديو ترويجي رسمي" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px"><h3>💻 اللابتوبات | Laptops</h3><p>Apple وDell وHP وLenovo وASUS وكل الشركات الكبرى: أحدث الطرازات ومواصفاتها الكاملة وفيديو مميز بالصوت.</p><span class="btn">افتح قسم اللابتوبات ◀</span>';
    if (h !== '#/index') { a.style.maxWidth = '760px'; a.style.margin = '18px auto'; }
    ph.after(a);
  }
}
setInterval(injectL, 600);
injectL();
})();
