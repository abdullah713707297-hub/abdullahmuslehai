/* Language switcher: ar/fa/en/ur. Main UI only; detailed content stays Arabic. */
(function(){
'use strict';
var LANGS=['ar','fa','en','ur'],lang='ar';
try{lang=localStorage.getItem('lang')||'ar';}catch(e){}
if(LANGS.indexOf(lang)<0)lang='ar';
var D=[
['الذكاء الاصطناعي | عبدالله مصلح','هوش مصنوعی | عبدالله مصلح','Artificial Intelligence | Abdullah Musleh','مصنوعی ذہانت | عبدالله مصلح'],
['منصة عربية متخصصة في الذكاء الاصطناعي','پلتفرم عربی تخصصی هوش مصنوعی','An Arabic platform specialized in AI','مصنوعی ذہانت کے لیے عربی پلیٹ فارم'],
['👑 الإدارة','👑 مدیریت','👑 Admin','👑 انتظامیہ'],['الإدارة','مدیریت','Admin','انتظامیہ'],
['🌙 ليلي','🌙 تیره','🌙 Dark','🌙 ڈارک'],['ليلي 🌙','تیره 🌙','Dark 🌙','ڈارک 🌙'],
['☀️ نهاري','☀️ روشن','☀️ Light','☀️ لائٹ'],['نهاري ☀️','روشن ☀️','Light ☀️','لائٹ ☀️'],
['ليلي','تیره','Dark','ڈارک'],['نهاري','روشن','Light','لائٹ'],
['تحت إدارة عبدالله مصلح','با مدیریت عبدالله مصلح','Managed by Abdullah Musleh','عبدالله مصلح کی نگرانی میں'],
['✨ موقعك العربي لعالم التقنية والذكاء الاصطناعي','✨ وب‌سایت عربی شما برای دنیای فناوری و هوش مصنوعی','✨ Your Arabic site for technology and AI','✨ ٹیکنالوجی اور مصنوعی ذہانت کے لیے آپ کی عربی سائٹ'],
['ما هو','هوش مصنوعی','What is','مصنوعی ذہانت'],['الذكاء الاصطناعي؟','چیست؟','Artificial Intelligence?','کیا ہے؟'],
['الذكاء الاصطناعي','هوش مصنوعی','Artificial Intelligence','مصنوعی ذہانت'],
['🤖 ما هو الذكاء الاصطناعي؟','🤖 هوش مصنوعی چیست؟','🤖 What is Artificial Intelligence?','🤖 مصنوعی ذہانت کیا ہے؟'],
['ما هو الذكاء الاصطناعي؟','هوش مصنوعی چیست؟','What is Artificial Intelligence?','مصنوعی ذہانت کیا ہے؟'],
['✨ اضغط هنا واكتشف معناه وأنواعه وكيف يتعلم','✨ اینجا کلیک کنید و معنای آن، انواع و نحوه یادگیری‌اش را کشف کنید','✨ Click here to discover its meaning, types and how it learns','✨ یہاں کلک کریں اور اس کا مطلب، اقسام اور سیکھنے کا طریقہ جانیں'],
['👋 أهلاً وسهلاً بك في موقع الذكاء الاصطناعي','👋 به وب‌سایت هوش مصنوعی خوش آمدید','👋 Welcome to the Artificial Intelligence website','👋 مصنوعی ذہانت کی ویب سائٹ میں خوش آمدید'],
['أهلاً وسهلاً بك في موقع الذكاء الاصطناعي','به وب‌سایت هوش مصنوعی خوش آمدید','Welcome to the Artificial Intelligence website','مصنوعی ذہانت کی ویب سائٹ میں خوش آمدید'],
['✨ لحظة دهشة','✨ لحظه شگفتی','✨ A moment of wonder','✨ حیرت کا لمحہ'],
['ما هي البرمجة؟','برنامه‌نویسی چیست؟','What is programming?','پروگرامنگ کیا ہے؟'],
['💻 ما هي البرمجة؟ ←','💻 برنامه‌نویسی چیست؟ ←','💻 What is programming? →','💻 پروگرامنگ کیا ہے؟ ←'],
['أسئلة تُكتب أمامك حرفاً حرفاً… اضغط الزر واكتشف الجواب','پرسش‌هایی که حرف‌به‌حرف پیش روی شما نوشته می‌شوند… دکمه را بزنید و پاسخ را کشف کنید','Questions typed letter by letter before you… press the button and discover the answer','سوالات آپ کے سامنے حرف بہ حرف لکھے جاتے ہیں… بٹن دبائیں اور جواب جانیں'],
['اضغط الزر وافتح صفحة تشرح لك البرمجة وأدواتها من الصفر','دکمه را بزنید تا صفحه‌ای باز شود که برنامه‌نویسی و ابزارهایش را از صفر توضیح می‌دهد','Press the button to open a page explaining programming and its tools from scratch','بٹن دبائیں اور پروگرامنگ اور اس کے ٹولز کو شروع سے سمجھانے والا صفحہ کھولیں'],
['الدخول إلى العالم الرقمي والتكنولوجيا ←','ورود به سایت ←','Enter the site →','سائٹ میں داخل ہوں ←'],
['اضغط الزر ويفتح لك فهرس أقسام الموقع','دکمه را بزنید تا فهرست بخش‌های سایت باز شود','Press the button to open the site sections index','بٹن دبائیں اور سائٹ کے حصوں کی فہرست کھولیں'],
['🚀 ابدأ التعلّم','🚀 یادگیری را شروع کنید','🚀 Start learning','🚀 سیکھنا شروع کریں'],['ابدأ التعلّم','یادگیری را شروع کنید','Start learning','سیکھنا شروع کریں'],
['🧰 استكشف الأدوات','🧰 ابزارها را کاوش کنید','🧰 Explore the tools','🧰 ٹولز دیکھیں'],['استكشف الأدوات','ابزارها را کاوش کنید','Explore the tools','ٹولز دیکھیں'],
['🧰 قسم الأدوات الذكية','🧰 بخش ابزارهای هوشمند','🧰 Smart tools section','🧰 ذہین ٹولز کا حصہ'],
['ابحث عن أداة أو اختر أحد الأقسام التالية','ابزاری را جستجو کنید یا یکی از بخش‌های زیر را انتخاب کنید','Search for a tool or choose one of the sections below','ٹول تلاش کریں یا نیچے کے حصوں میں سے ایک منتخب کریں'],
['ابحث في الموقع عن أي شيء...','هر چیزی را در سایت جستجو کنید...','Search the site for anything...','سائٹ میں کچھ بھی تلاش کریں...'],
['🔍 ابحث في الموقع…','🔍 در سایت جستجو کنید…','🔍 Search the site…','🔍 سائٹ میں تلاش کریں…'],['ابحث في الموقع…','در سایت جستجو کنید…','Search the site…','سائٹ میں تلاش کریں…'],
['بحث','جستجو','Search','تلاش'],['🏠 الرئيسية','🏠 خانه','🏠 Home','🏠 ہوم'],['الرئيسية','خانه','Home','ہوم'],
['🤖 الأدوات','🤖 ابزارها','🤖 Tools','🤖 ٹولز'],['📰 الأخبار','📰 اخبار','📰 News','📰 خبریں'],
['🇬🇧 الإنجليزية','🇬🇧 انگلیسی','🇬🇧 English','🇬🇧 انگریزی'],['الإنجليزية','انگلیسی','English','انگریزی'],
['🛡️ الأمن السيبراني','🛡️ امنیت سایبری','🛡️ Cybersecurity','🛡️ سائبر سیکیورٹی'],['الأمن السيبراني','امنیت سایبری','Cybersecurity','سائبر سیکیورٹی'],
['💻 البرمجة','💻 برنامه‌نویسی','💻 Programming','💻 پروگرامنگ'],['البرمجة','برنامه‌نویسی','Programming','پروگرامنگ'],
['🌐 تقنية المعلومات IT','🌐 فناوری اطلاعات IT','🌐 Information Technology IT','🌐 انفارمیشن ٹیکنالوجی IT'],['تقنية المعلومات IT','فناوری اطلاعات IT','Information Technology IT','انفارمیشن ٹیکنالوجی IT'],
['صناعة المحتوى','تولید محتوا','Content creation','مواد کی تخلیق'],['صور، فيديو، صوت','تصویر، ویدیو، صدا','Images, video, audio','تصاویر، ویڈیو، آڈیو'],
['البرمجة والتطوير','برنامه‌نویسی و توسعه','Programming & development','پروگرامنگ اور ڈیولپمنٹ'],['أكواد وأدوات المطورين','کدها و ابزارهای توسعه‌دهندگان','Code and developer tools','کوڈ اور ڈیولپر ٹولز'],
['المشاريع','پروژه‌ها','Projects','پروجیکٹس'],['أفكار ومشاريع مميزة','ایده‌ها و پروژه‌های ویژه','Ideas and featured projects','خیالات اور نمایاں پروجیکٹس'],
['المجتمع الرقمي','جامعه دیجیتال','Digital community','ڈیجیٹل کمیونٹی'],['شارك وتواصل','مشارکت و ارتباط','Share and connect','شریک ہوں اور رابطہ کریں'],
['ChatGPT وGemini وغيرها','ChatGPT و Gemini و دیگر','ChatGPT, Gemini and more','ChatGPT، Gemini اور مزید'],
['الأدوات الرقمية','ابزارهای دیجیتال','Digital tools','ڈیجیٹل ٹولز'],['أدوات مفيدة ومتنوعة','ابزارهای مفید و متنوع','Useful and varied tools','مفید اور متنوع ٹولز'],
['التعليم الرقمي','آموزش دیجیتال','Digital education','ڈیجیٹل تعلیم'],['دورات وشروحات احترافية','دوره‌ها و آموزش‌های حرفه‌ای','Professional courses and tutorials','پیشہ ورانہ کورسز اور ٹیوٹوریلز'],
['أخبار التقنية','اخبار فناوری','Tech news','ٹیکنالوجی کی خبریں'],['آخر المستجدات والتحديثات','آخرین تحولات و به‌روزرسانی‌ها','The latest developments and updates','تازہ ترین پیش رفت اور اپڈیٹس'],
['🎩 تعليم الهاكر الأخلاقي','🎩 آموزش هکر اخلاقی','🎩 Ethical hacker education','🎩 اخلاقی ہیکر کی تعلیم'],['تعليم الهاكر الأخلاقي','آموزش هکر اخلاقی','Ethical hacker education','اخلاقی ہیکر کی تعلیم'],
['أنواع الهاكر ومجالاته وخارطة الطريق والدفاع — تعليم قانوني وآمن','انواع هکر، حوزه‌ها، نقشه راه و دفاع — آموزش قانونی و امن','Hacker types, fields, roadmap and defense — legal and safe education','ہیکر کی اقسام، شعبے، روڈ میپ اور دفاع — قانونی اور محفوظ تعلیم'],
['📰 أحدث أخبار التقنية','📰 آخرین اخبار فناوری','📰 Latest tech news','📰 تازہ ترین ٹیکنالوجی خبریں'],['كل الأخبار','همه اخبار','All news','تمام خبریں'],
['✨ الأدوات الجديدة والمميزة','✨ ابزارهای جدید و ویژه','✨ New and featured tools','✨ نئے اور نمایاں ٹولز'],['تصفح كل الأدوات','مرور همه ابزارها','Browse all tools','تمام ٹولز دیکھیں'],
['📑 فهرس الموقع','📑 فهرست سایت','📑 Site index','📑 سائٹ کا فہرست'],['فهرس الموقع','فهرست سایت','Site index','سائٹ کا فہرست'],
['🗂️ جميع أقسام الموقع','🗂️ همه بخش‌های سایت','🗂️ All site sections','🗂️ سائٹ کے تمام حصے'],['جميع أقسام الموقع','همه بخش‌های سایت','All site sections','سائٹ کے تمام حصے'],
['فهرس شامل لكل أقسام الموقع — اضغط أي قسم للدخول إليه مباشرة.','فهرستی جامع از همه بخش‌های سایت — برای ورود مستقیم روی هر بخش کلیک کنید.','A complete index of all site sections — click any section to open it directly.','سائٹ کے تمام حصوں کی مکمل فہرست — کسی بھی حصے پر کلک کر کے براہ راست کھولیں۔'],
['الدخول ←','ورود ←','Open ←','کھولیں ←'],['الدخول','ورود','Open','کھولیں'],['أقسام الموقع','بخش‌های سایت','Site sections','سائٹ کے حصے'],
['المقدمة','مقدمه','Introduction','تعارف'],['أنواع الذكاء الاصطناعي','انواع هوش مصنوعی','Types of AI','مصنوعی ذہانت کی اقسام'],
['الشبكات العصبية','شبکه‌های عصبی','Neural networks','نیورل نیٹ ورکس'],['التعلم العميق','یادگیری عمیق','Deep learning','ڈیپ لرننگ'],
['الذكاء التوليدي','هوش مصنوعی مولد','Generative AI','جنریٹو اے آئی'],['الوكلاء الأذكياء','عامل‌های هوشمند','Smart agents','ذہین ایجنٹس'],
['تاريخ الذكاء الاصطناعي','تاریخ هوش مصنوعی','History of AI','مصنوعی ذہانت کی تاریخ'],['التطبيقات','کاربردها','Applications','ایپلیکیشنز'],
['الأدوات','ابزارها','Tools','ٹولز'],['النماذج اللغوية','مدل‌های زبانی','Language models','لسانی ماڈلز'],
['الرؤية الحاسوبية','بینایی رایانه‌ای','Computer vision','کمپیوٹر وژن'],['معالجة اللغة الطبيعية','پردازش زبان طبیعی','Natural language processing','قدرتی زبان کی پروسیسنگ'],
['الروبوتات','رباتیک','Robotics','روبوٹکس'],['الأخلاقيات','اخلاق','Ethics','اخلاقیات'],['المستقبل','آینده','The future','مستقبل'],
['🧰 أدوات الذكاء الاصطناعي','🧰 ابزارهای هوش مصنوعی','🧰 AI tools','🧰 اے آئی ٹولز'],['أدوات الذكاء الاصطناعي','ابزارهای هوش مصنوعی','AI tools','اے آئی ٹولز'],
['🛠️ ٩٢ أداة ذكاء اصطناعي','🛠️ ۹۲ ابزار هوش مصنوعی','🛠️ 92 AI tools','🛠️ 92 اے آئی ٹولز'],['٩٢ أداة','۹۲ ابزار','92 tools','92 ٹولز'],
['أداة مصنّفة وقابلة للبحث والتصفية — اضغط أي أداة لعرض تفاصيلها ورابطها الرسمي.','ابزار دسته‌بندی‌شده و قابل جستجو و پالایش — برای دیدن جزئیات و پیوند رسمی روی هر ابزار کلیک کنید.','Categorized tools you can search and filter — click any tool to see its details and official link.','درجہ بند ٹولز جنہیں تلاش اور فلٹر کیا جا سکتا ہے — تفصیلات اور سرکاری لنک کے لیے کسی ٹول پر کلک کریں۔'],
['🔍 ابحث عن أداة…','🔍 ابزاری را جستجو کنید…','🔍 Search for a tool…','🔍 ٹول تلاش کریں…'],['ابحث عن أداة…','ابزاری را جستجو کنید…','Search for a tool…','ٹول تلاش کریں…'],
['الكل','همه','All','تمام'],['⭐ المفضلة','⭐ علاقه‌مندی‌ها','⭐ Favorites','⭐ پسندیدہ'],['المفضلة','علاقه‌مندی‌ها','Favorites','پسندیدہ'],
['مجاني','رایگان','Free','مفت'],['مدفوع','پولی','Paid','ادائیگی والا'],
['فتح الأداة','باز کردن ابزار','Open tool','ٹول کھولیں'],['زيارة الموقع','بازدید از وب‌سایت','Visit website','ویب سائٹ دیکھیں'],
['الموقع الرسمي','وب‌سایت رسمی','Official website','سرکاری ویب سائٹ'],['وصف مختصر للأدوات','توضیح مختصر ابزارها','Brief tool description','ٹولز کی مختصر تفصیل'],['وصف الأداة','توضیح ابزار','Tool description','ٹول کی تفصیل'],['📖 وصف الأداة','📖 توضیح ابزار','📖 Tool description','📖 ٹول کی تفصیل'],['رجوع إلى كل الأدوات','بازگشت به همه ابزارها','Back to all tools','تمام ٹولز پر واپس'],['↩️ رجوع إلى كل الأدوات','↩️ بازگشت به همه ابزارها','↩️ Back to all tools','↩️ تمام ٹولز پر واپس'],['📖 وصف كامل','📖 توضیح کامل','📖 Full description','📖 مکمل تفصیل'],['✨ المميزات','✨ ویژگی‌ها','✨ Features','✨ خصوصیات'],['🆓 الخطة المجانية والسعر','🆓 طرح رایگان و قیمت','🆓 Free plan and pricing','🆓 مفت پلان اور قیمت'],['🚀 طريقة البدء','🚀 روش شروع','🚀 How to get started','🚀 شروع کرنے کا طریقہ'],['💡 مثال استخدام','💡 نمونه استفاده','💡 Usage example','💡 استعمال کی مثال'],['🔗 مشاركة الأداة','🔗 اشتراک ابزار','🔗 Share this tool','🔗 ٹول شیئر کریں'],['تم نسخ الرابط ✓','پیوند کپی شد ✓','Link copied ✓','لنک کاپی ہو گیا ✓'],['👋 صفحة الترحيب','👋 صفحه خوش‌آمد','👋 Welcome page','👋 خوش آمدید صفحہ'],['لم يتم العثور على الأداة.','ابزار یافت نشد.','Tool not found.','ٹول نہیں ملا۔'],['⭐ في المفضلة ✓','⭐ در علاقه‌مندی‌ها ✓','⭐ In favorites ✓','⭐ پسندیدہ میں ✓'],['☆ مفضلة','☆ علاقه‌مندی','☆ Favorite','☆ پسندیدہ'],['🌐 الموقع الرسمي','🌐 وب‌سایت رسمی','🌐 Official website','🌐 سرکاری ویب سائٹ'],['الرابط الرسمي','پیوند رسمی','Official link','سرکاری لنک'],
['التفاصيل','جزئیات','Details','تفصیلات'],['اقرأ المزيد','بیشتر بخوانید','Read more','مزید پڑھیں'],
['التصنيف','دسته‌بندی','Category','زمرہ'],['الفئة','دسته','Category','زمرہ'],['التسعير','قیمت‌گذاری','Pricing','قیمت'],
['كتابة','نوشتن','Writing','تحریر'],['صور','تصویر','Images','تصاویر'],['صورة','تصویر','Image','تصویر'],['فيديو','ویدیو','Video','ویڈیو'],['صوت','صدا','Audio','آڈیو'],
['برمجة','برنامه‌نویسی','Coding','کوڈنگ'],['إنتاجية','بهره‌وری','Productivity','پیداواری صلاحیت'],['تصميم','طراحی','Design','ڈیزائن'],
['تسويق','بازاریابی','Marketing','مارکیٹنگ'],['تعليم','آموزش','Education','تعلیم'],['أعمال','کسب‌وکار','Business','کاروبار'],
['محادثة','گفتگو','Chat','چیٹ'],['ترجمة','ترجمه','Translation','ترجمہ'],['بيانات','داده','Data','ڈیٹا'],['أتمتة','خودکارسازی','Automation','آٹومیشن'],
['📊 الإحصائيات','📊 آمار','📊 Statistics','📊 اعداد و شمار'],['الإحصائيات','آمار','Statistics','اعداد و شمار'],
['📊 إحصائيات الموقع','📊 آمار سایت','📊 Site statistics','📊 سائٹ کے اعداد و شمار'],['إحصائيات الموقع','آمار سایت','Site statistics','سائٹ کے اعداد و شمار'],
['أرقام حية عن زوار الموقع والمشتركين والنقرات والتقييمات.','اعداد زنده بازدیدکنندگان سایت، مشترکان، کلیک‌ها و امتیازها.','Live numbers about site visitors, subscribers, clicks and ratings.','سائٹ کے زائرین، سبسکرائبرز، کلکس اور ریٹنگز کے براہ راست اعداد۔'],
['زوار اليوم','بازدیدکنندگان امروز','Visitors today','آج کے زائرین'],['زائر اليوم','بازدیدکننده امروز','Visitors today','آج کے زائرین'],
['إجمالي الزوار','مجموع بازدیدکنندگان','Total visitors','کل زائرین'],['المشتركون','مشترکان','Subscribers','سبسکرائبرز'],['مشترك','مشترک','Subscribers','سبسکرائبرز'],
['النقرات','کلیک‌ها','Clicks','کلکس'],['التقييمات','امتیازها','Ratings','ریٹنگز'],['متوسط التقييم','میانگین امتیاز','Average rating','اوسط ریٹنگ'],
['أدوات الموقع','ابزارهای سایت','Site tools','سائٹ کے ٹولز'],['أقسام المحتوى','بخش‌های محتوا','Content sections','مواد کے حصے'],
['أداة ذكية','ابزار هوشمند','smart tools','ذہین ٹولز'],['قسمًا','بخش','sections','حصے'],['أداة مجانية','ابزار رایگان','free tools','مفت ٹولز'],
['زائر','بازدیدکننده','visitors','زائرین'],['زيارة','بازدید','visits','وزٹس'],['صفحة الإحصائيات','صفحه آمار','Statistics page','اعداد و شمار کا صفحہ'],
['إعداد وإدارة: عبدالله مصلح','تهیه و مدیریت: عبدالله مصلح','Prepared and managed by: Abdullah Musleh','تیاری اور نگرانی: عبدالله مصلح'],
['جميع الحقوق محفوظة','همه حقوق محفوظ است','All rights reserved','تمام حقوق محفوظ ہیں'],
['© ٢٠٢٦ عبدالله مصلح — جميع الحقوق محفوظة','© ۲۰۲۶ عبدالله مصلح — همه حقوق محفوظ است','© 2026 Abdullah Musleh — All rights reserved','© 2026 عبدالله مصلح — تمام حقوق محفوظ ہیں'],
['© 2026 عبدالله مصلح — جميع الحقوق محفوظة','© ۲۰۲۶ عبدالله مصلح — همه حقوق محفوظ است','© 2026 Abdullah Musleh — All rights reserved','© 2026 عبدالله مصلح — تمام حقوق محفوظ ہیں'],
['© ٢٠٢٦ عبدالله مصلح - جميع الحقوق محفوظة','© ۲۰۲۶ عبدالله مصلح - همه حقوق محفوظ است','© 2026 Abdullah Musleh - All rights reserved','© 2026 عبدالله مصلح - تمام حقوق محفوظ ہیں'],
['أدوات الذكاء الاصطناعي — تحت إدارة عبدالله مصلح','ابزارهای هوش مصنوعی — با مدیریت عبدالله مصلح','AI tools — managed by Abdullah Musleh','اے آئی ٹولز — عبدالله مصلح کی نگرانی میں'],
['مساعد الموقع','دستیار سایت','Site assistant','سائٹ اسسٹنٹ'],['مساعد الذكاء الاصطناعي','دستیار هوش مصنوعی','AI assistant','اے آئی اسسٹنٹ'],
['اسأل المساعد…','از دستیار بپرسید…','Ask the assistant…','اسسٹنٹ سے پوچھیں…'],
['يوتيوب','یوتیوب','YouTube','یوٹیوب'],['فيسبوك','فیسبوک','Facebook','فیس بک'],['واتساب','واتساپ','WhatsApp','واٹس ایپ'],
['القائمة','منو','Menu','مینو'],['إغلاق','بستن','Close','بند کریں'],['إرسال','ارسال','Send','بھیجیں'],['حفظ','ذخیره','Save','محفوظ کریں'],
['رجوع','بازگشت','Back','واپس'],['عودة','بازگشت','Back','واپس'],['تسجيل الدخول','ورود','Sign in','سائن ان'],['إنشاء حساب','ایجاد حساب','Create account','اکاؤنٹ بنائیں'],
['البريد الإلكتروني','ایمیل','Email','ای میل'],['كلمة المرور','گذرواژه','Password','پاس ورڈ'],['الاسم','نام','Name','نام'],
['اشترك','مشترک شوید','Subscribe','سبسکرائب کریں'],['النشرة البريدية','خبرنامه','Newsletter','نیوز لیٹر'],
['جاري التحميل…','در حال بارگذاری…','Loading…','لوڈ ہو رہا ہے…'],['لا توجد نتائج','نتیجه‌ای نیست','No results','کوئی نتیجہ نہیں'],['اللغة','زبان','Language','زبان'],['الذكاء','هوش ','Artificial ','مصنوعی '],['🤖 ما هو الذكاء الاصطناعي؟ ✨','🤖 هوش مصنوعی چیست؟ ✨','🤖 What is Artificial Intelligence? ✨','🤖 مصنوعی ذہانت کیا ہے؟ ✨'],['الاصطناعي','مصنوعی','Intelligence','ذہانت'],['ما هو الذكاء الاصطناعي؟ ✨','هوش مصنوعی چیست؟ ✨','What is Artificial Intelligence? ✨','مصنوعی ذہانت کیا ہے؟ ✨'],['اضغط هنا واكتشف معناه وأنواعه وكيف يتعلم','اینجا کلیک کنید و معنای آن، انواع و نحوه یادگیری آن را کشف کنید','Click here to discover its meaning, types and how it learns','یہاں کلک کریں اور اس کا مطلب، اقسام اور سیکھنے کا طریقہ جانیں'],['اسأل','بپرسید','Ask','پوچھیں'],['اكتب سؤالك...','پرسش خود را بنویسید...','Write your question...','اپنا سوال لکھیں...'],['جارٍ تحميل الأخبار…','در حال بارگذاری اخبار…','Loading news…','خبریں لوڈ ہو رہی ہیں…'],['جارٍ تحميل الإحصائيات…','در حال بارگذاری آمار…','Loading statistics…','اعداد و شمار لوڈ ہو رہے ہیں…'],['ابحث عن أداة','جستجوی ابزار','Search for a tool','ٹول تلاش کریں'],['ابحث باسم الأداة أو الشركة...','با نام ابزار یا شرکت جستجو کنید...','Search by tool or company name...','ٹول یا کمپنی کے نام سے تلاش کریں...'],['كل الأدوات (92)','همه ابزارها (92)','All tools (92)','تمام ٹولز (92)'],['المحادثة والكتابة والبحث (9)','گفتگو، نوشتن و جستجو (9)','Chat, writing & search (9)','چیٹ، تحریر اور تلاش (9)'],['توليد الصور وتحريرها (8)','تولید و ویرایش تصویر (8)','Image generation & editing (8)','تصویر بنانا اور ایڈٹ کرنا (8)'],['توليد الفيديو وتحريره (10)','تولید و ویرایش ویدیو (10)','Video generation & editing (10)','ویڈیو بنانا اور ایڈٹ کرنا (10)'],['الصوت: تعليق وتفريغ وموسيقى (8)','صدا: گویندگی، رونویسی و موسیقی (8)','Audio: voiceover, transcription & music (8)','آڈیو: وائس اوور، ٹرانسکرپشن اور موسیقی (8)'],['البرمجة وكتابة الكود (10)','برنامهنویسی و کدنویسی (10)','Programming & coding (10)','پروگرامنگ اور کوڈنگ (10)'],['التصميم والعروض التقديمية (6)','طراحی و ارائهها (6)','Design & presentations (6)','ڈیزائن اور پریزنٹیشنز (6)'],['الإنتاجية: ملخصات واجتماعات ومستندات (9)','بهرهوری: خلاصهها، جلسات و اسناد (9)','Productivity: summaries, meetings & documents (9)','پیداواری صلاحیت: خلاصے، میٹنگز اور دستاویزات (9)'],['التسويق وصناعة المحتوى والسوشيال ميديا (9)','بازاریابی، تولید محتوا و شبکههای اجتماعی (9)','Marketing, content & social media (9)','مارکیٹنگ، مواد اور سوشل میڈیا (9)'],['التعليم والتعلم (7)','آموزش و یادگیری (7)','Education & learning (7)','تعلیم اور سیکھنا (7)'],['الأتمتة والوكلاء الأذكياء (7)','خودکارسازی و عاملهای هوشمند (7)','Automation & smart agents (7)','آٹومیشن اور ذہین ایجنٹس (7)'],['أدوات مفتوحة المصدر تعمل محلياً (9)','ابزارهای متنباز محلی (9)','Open-source local tools (9)','اوپن سورس مقامی ٹولز (9)'],['⭐ مفضلتي (0)','⭐ علاقهمندیهای من (0)','⭐ My favorites (0)','⭐ میری پسندیدہ (0)'],['يظهر الآن 92 من 92 أداة','اکنون 92 از 92 ابزار نمایش داده میشود','Showing 92 of 92 tools','اب 92 میں سے 92 ٹولز دکھائے جا رہے ہیں'],['☆ مفضلة','☆ علاقهمندی','☆ Favorite','☆ پسندیدہ'],['فيه مجاني','رایگان دارد','Has free plan','مفت پلان موجود ہے'],['عربية قوية','عربی قوی','Strong Arabic','مضبوط عربی'],['الوضع الليلي','حالت تیره','Dark mode','ڈارک موڈ'],['الوضع النهاري','حالت روشن','Light mode','لائٹ موڈ']
];
var MAP={};D.forEach(function(r){MAP[r[0]]=r;});
var PREFIX=[['آخر تحديث:','آخرین به‌روزرسانی:','Last updated:','آخری اپڈیٹ:'],['زائر اليوم:','بازدیدکننده امروز:','Visitors today:','آج کے زائرین:'],['زوار اليوم:','بازدیدکنندگان امروز:','Visitors today:','آج کے زائرین:'],['المشتركون:','مشترکان:','Subscribers:','سبسکرائبرز:'],['النقرات:','کلیک‌ها:','Clicks:','کلکس:'],['التقييمات:','امتیازها:','Ratings:','ریٹنگز:']];
var NOTE={ar:'',fa:'توجه: محتوای تفصیلی و توضیحات ابزارها به زبان عربی باقی می‌مانند.',en:'Note: detailed content and tool descriptions remain in Arabic.',ur:'نوٹ: تفصیلی مواد اور ٹولز کی تفصیلات عربی میں ہی رہتی ہیں۔'};
var TITLES={ar:'الذكاء الاصطناعي | Artificial Intelligence | عبدالله مصلح',fa:'هوش مصنوعی | عبدالله مصلح',en:'Artificial Intelligence | Abdullah Musleh',ur:'مصنوعی ذہانت | عبدالله مصلح'};
var WELCOME={ar:null,fa:'به وب‌سایت هوش مصنوعی خوش آمدید 👋',en:'Welcome to the Artificial Intelligence website 👋',ur:'مصنوعی ذہانت کی ویب سائٹ میں خوش آمدید 👋'};
var textState=new WeakMap(),attrState=new WeakMap(),applying=false,timer=null;
function idx(){return LANGS.indexOf(lang);}
function tr(s){if(!s)return s;var t=s.trim(),r=MAP[t];if(r)return s.replace(t,r[idx()]);for(var i=0;i<PREFIX.length;i++){if(t.indexOf(PREFIX[i][0])===0)return s.replace(PREFIX[i][0],PREFIX[i][idx()]);}return s;}
function ensureNote(){var note=document.querySelector('.lang-note');
if(!note){note=document.createElement('p');note.className='lang-note';note.style.cssText='text-align:center;font-size:13px;opacity:.75;margin:14px auto 4px;padding:0 16px;max-width:680px';
var f=document.querySelector('footer');if(f&&f.parentNode)f.parentNode.insertBefore(note,f);else if(document.body)document.body.appendChild(note);}
note.textContent=NOTE[lang]||'';note.style.display=NOTE[lang]?'':'none';}
function apply(){if(!document.body||applying)return;applying=true;
try{window.__siteLang=lang;document.documentElement.lang=lang;document.documentElement.dir=(lang==='en')?'ltr':'rtl';document.title=TITLES[lang];ensureSelectors();ensureNote();
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
nodes.forEach(function(node){var p=node.parentElement;if(!p)return;if(p.closest('script,style,select,option,.lang-note,.lang-switcher,#typeBox,[data-no-translate]'))return;
var st=textState.get(node);if(!st||node.nodeValue!==st.last){st={orig:node.nodeValue,last:node.nodeValue,lang:lang};textState.set(node,st);}else if(st.lang===lang&&node.nodeValue===st.last)return;
var out=tr(st.orig);if(node.nodeValue!==out)node.nodeValue=out;st.last=out;st.lang=lang;});
document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function(el){if(el.classList&&el.classList.contains('lang-switcher'))return;
var st=attrState.get(el);if(!st){st={};attrState.set(el,st);}
['placeholder','title','aria-label'].forEach(function(attr){var cur=el.getAttribute(attr);if(cur===null)return;
if(st[attr]&&st[attr].lang===lang&&cur===st[attr].last)return;if(!st[attr]||cur!==st[attr].last)st[attr]={orig:cur,last:cur};var out=tr(st[attr].orig);if(cur!==out)el.setAttribute(attr,out);st[attr].last=out;st[attr].lang=lang;});});
}finally{applying=false;}}
function schedule(muts){if(applying)return;if(muts&&muts.length&&muts.every(function(m){var t=m.target.nodeType===1?m.target:m.target.parentElement;return t&&t.closest&&t.closest('#typeBox,.lang-switcher,.lang-note,script,style');}))return;clearTimeout(timer);timer=setTimeout(apply,60);}
function setLang(next){if(LANGS.indexOf(next)<0)next='ar';lang=next;window.__siteLang=lang;try{localStorage.setItem('lang',lang);}catch(e){}document.dispatchEvent(new CustomEvent('site-lang-change',{detail:{lang:lang}}));apply();}
window.setSiteLanguage=setLang;
function start(){apply();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
/* Compact globe language button in the top header, next to the dark toggle. */
function ensureLangStyle(){if(document.getElementById('lang-globe-style'))return;var st=document.createElement('style');st.id='lang-globe-style';st.textContent='.lang-switcher{position:relative;display:inline-flex;flex:0 0 auto;align-items:center;vertical-align:middle}.lang-globe-btn{width:40px;height:40px;min-width:40px;padding:0;border-radius:50%;border:1px solid var(--line,#ccc);background:var(--card,#fff);color:var(--text,#111);font-size:20px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex:0 0 auto}.lang-globe-menu{position:absolute;top:calc(100% + 8px);inset-inline-end:0;z-index:9999;display:none;flex-direction:column;min-width:136px;padding:6px;border-radius:14px;background:var(--card,#fff);color:var(--text,#111);border:1px solid var(--line,#ccc);box-shadow:0 12px 32px rgba(0,0,0,.28)}.lang-switcher.open .lang-globe-menu{display:flex}.lang-globe-menu button{display:block;width:100%;text-align:start;background:transparent;border:0;padding:10px 12px;border-radius:9px;font:inherit;color:inherit;cursor:pointer;white-space:nowrap}.lang-globe-menu button.active{background:rgba(20,184,166,.2);font-weight:700}@media(max-width:640px){.lang-globe-btn{width:38px;height:38px;min-width:38px;font-size:19px}}';document.head.appendChild(st);document.addEventListener('click',function(){document.querySelectorAll('.lang-switcher.open').forEach(function(w){w.classList.remove('open');var b=w.querySelector('.lang-globe-btn');if(b)b.setAttribute('aria-expanded','false');});});}
function syncGlobe(w){if(!w||!w.querySelectorAll)return;w.querySelectorAll('.lang-globe-menu button').forEach(function(b){var on=b.getAttribute('data-lang')===lang;b.classList.toggle('active',on);b.setAttribute('aria-checked',on?'true':'false');});}
function makeGlobe(){ensureLangStyle();var wrap=document.createElement('span');wrap.className='lang-switcher';var btn=document.createElement('button');btn.type='button';btn.className='lang-globe-btn';btn.textContent='🌐';btn.title='Language / اللغة';btn.setAttribute('aria-label','Language / اللغة');btn.setAttribute('aria-haspopup','true');btn.setAttribute('aria-expanded','false');var menu=document.createElement('div');menu.className='lang-globe-menu';menu.setAttribute('role','menu');[['ar','العربية'],['fa','فارسی'],['en','English'],['ur','اردو']].forEach(function(o){var item=document.createElement('button');item.type='button';item.setAttribute('role','menuitemradio');item.setAttribute('data-lang',o[0]);item.textContent=o[1];item.addEventListener('click',function(ev){ev.stopPropagation();wrap.classList.remove('open');btn.setAttribute('aria-expanded','false');setLang(o[0]);});menu.appendChild(item);});btn.addEventListener('click',function(ev){ev.stopPropagation();var open=wrap.classList.contains('open');document.querySelectorAll('.lang-switcher.open').forEach(function(w){w.classList.remove('open');});wrap.classList.toggle('open',!open);btn.setAttribute('aria-expanded',!open?'true':'false');});wrap.appendChild(btn);wrap.appendChild(menu);syncGlobe(wrap);return wrap;}
function ensureSelectors(){ensureLangStyle();document.querySelectorAll('select.lang-switcher').forEach(function(s){s.remove();});var anchors=[];
document.querySelectorAll('.theme-pill').forEach(function(el){anchors.push(el);});
document.querySelectorAll('button').forEach(function(el){var oc=el.getAttribute('onclick')||'',tx=(el.textContent||'').trim();
if(oc.indexOf('toggleTheme')>=0||((tx.indexOf('ليلي')>=0||tx.indexOf('نهاري')>=0||tx.indexOf('Dark')>=0||tx.indexOf('Light')>=0)&&tx.length<16))anchors.push(el);});
anchors.forEach(function(a){var p=a.parentNode;if(!p)return;p.style.flexWrap='nowrap';p.style.alignItems='center';p.style.maxWidth='100%';var n=a.nextElementSibling;
if(n&&n.classList&&n.classList.contains('lang-switcher')){syncGlobe(n);return;}p.insertBefore(makeGlobe(),a.nextSibling);});
document.querySelectorAll('.lang-switcher').forEach(syncGlobe);}
})();
