/* Mobile drawer (right) — عبدالله مصلح */
(function(){
if(window.__drawerInit)return;window.__drawerInit=1;
var WA='https://wa.me/966535264774';
var mosqueSvg='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c2 2 4 4.2 4 6.5V20H8V9.5C8 7.2 10 5 12 3z"/><path d="M4 20h16"/><path d="M12 20v-4a2 2 0 0 0-4 0v4"/><path d="M12 1v2"/></svg>';
var items=[
 ['🏠','الرئيسية','#/'],['🗂️','فهرس الموقع','#/index'],['🧰','دليل الأدوات','#/tools'],['🎨','مكتبة البرامج','#/digital-apps'],
 ['📱','الجوالات واللابتوبات','#/phones'],['🎓','التعليم من الصفر','#/languages'],
 ['📰','الأخبار','#/news'],['📊','الإحصائيات','#/stats'],[mosqueSvg,'أذكار','#/athkar','جديد'],['👤','من أنا','#about']];
var css='
#drBtn{position:fixed;top:12px;left:12px;z-index:100000;width:54px;height:54px;border-radius:15px;border:2px solid rgba(212,175,55,.65);background:linear-gradient(145deg,#0b1e42,#07142e);color:#f3d27a;font-size:24px;line-height:1;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35);display:none}
#drBack{position:fixed;inset:0;background:rgba(2,6,18,.62);backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .35s;z-index:100001}
#drBack.on{opacity:1;pointer-events:auto}
#dr{position:fixed;top:0;right:0;height:100dvh;width:min(88vw,365px);z-index:100002;direction:rtl;overflow-y:auto;overscroll-behavior:contain;background:linear-gradient(180deg,#0c2149 0%,#07142e 55%,#050e22 100%);color:#fff;border-radius:26px 0 0 26px;border-left:1px solid rgba(212,175,55,.45);box-shadow:-18px 0 50px rgba(0,0,0,.5);transform:translateX(106%);transition:transform .38s cubic-bezier(.22,.9,.28,1);padding:20px 18px 26px;font-family:inherit}
#dr.on{transform:translateX(0)}
#dr .x{position:sticky;float:left;z-index:6;top:16px;left:16px;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font-size:17px;cursor:pointer}
#dr .head{position:sticky;top:0;z-index:5;background:#07142e;text-align:center;padding:8px 0 16px}
#dr .photo{width:92px;height:92px;border-radius:50%;object-fit:cover;border:3px solid #d4af37;box-shadow:0 0 0 5px rgba(212,175,55,.18),0 10px 26px rgba(0,0,0,.45);cursor:pointer;background:#fff}
#dr .name{font-size:25px;font-weight:900;margin-top:10px}
#dr .sub{color:#f3d27a;letter-spacing:3px;font-size:11px;font-weight:800;margin-top:4px;direction:ltr}
#dr .bio{display:none;margin:12px 4px 0;padding:11px 13px;border:1px solid rgba(212,175,55,.35);border-radius:14px;background:rgba(255,255,255,.06);font-size:14px;line-height:1.9;color:#e8edf7}
#dr .bio.on{display:block}
#dr nav{display:flex;flex-direction:column;gap:6px;margin-top:6px}
#dr nav a{display:flex;align-items:center;gap:12px;padding:13px 14px;border-radius:15px;color:#eef2fb;text-decoration:none;font-size:16.5px;font-weight:700;border:1px solid transparent}
#dr nav a .ic{width:34px;height:34px;flex:0 0 34px;display:grid;place-items:center;border-radius:11px;background:rgba(255,255,255,.08);font-size:17px}
#dr nav a .ar{margin-inline-start:auto;color:#9fb0cf;font-size:20px}
#dr nav a.cur{background:linear-gradient(90deg,rgba(212,175,55,.28),rgba(212,175,55,.10));border-color:rgba(212,175,55,.55);color:#ffe9a8}
#dr nav a.cur .ic{background:rgba(212,175,55,.28)}
#dr .div{height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.55),transparent);margin:18px 2px}
#dr .act{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:13px 14px;border-radius:15px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fff;font:inherit;font-size:16px;font-weight:800;cursor:pointer;text-decoration:none;margin-bottom:9px;text-align:right}
#dr .act .ar{margin-inline-start:auto;color:#9fb0cf}
#dr .yt .ic{color:#ff3b30}
#dr .gold{background:linear-gradient(135deg,#f3d27a,#c9962e);color:#241a02;border:none;justify-content:center;font-size:17px}
#dr form{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.13);border-radius:17px;padding:14px;margin-bottom:9px}
#dr form b{display:block;font-size:16px;margin-bottom:10px}
#dr input,#dr textarea{width:100%;box-sizing:border-box;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(3,10,26,.55);color:#fff;padding:11px 12px;font:inherit;font-size:15px;margin-bottom:9px}
#dr textarea{min-height:62px;resize:vertical}
#dr form button{width:100%;padding:12px;border:none;border-radius:12px;background:linear-gradient(135deg,#f3d27a,#c9962e);color:#241a02;font:inherit;font-weight:900;cursor:pointer}
#dr .box{border:1px solid rgba(212,175,55,.35);background:rgba(255,255,255,.05);border-radius:18px;padding:14px;margin-top:14px}
#dr .box h4{margin:0 0 10px;font-size:14px;color:#f3d27a}
#dr .row{display:flex;gap:7px;flex-wrap:wrap}
#dr .row button{flex:1;padding:10px 6px;border-radius:11px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.07);color:#fff;font:inherit;font-weight:800;font-size:14px;cursor:pointer;white-space:nowrap}
#dr .row button.cur{background:#d4af37;color:#241a02;border-color:#d4af37}
#dr .foot{text-align:center;color:#aebbd6;font-size:13.5px;margin-top:18px}
#drBtn{display:grid!important;place-items:center}.hero-top{padding-left:78px!important}.hero-top .lang-switcher{display:none!important}.hero-top nav,.hero-top select,.theme-pill,.lang-switcher,.lang-sel,.pagehead .homebtn:last-child{display:none!important}
';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var btn=document.getElementById('drBtn')||document.createElement('button');btn.id='drBtn';btn.type='button';btn.setAttribute('aria-label','فتح القائمة');btn.setAttribute('aria-expanded','false');btn.textContent='☰';
var back=document.createElement('div');back.id='drBack';
var dr=document.createElement('aside');dr.id='dr';dr.setAttribute('aria-label','قائمة الموقع');dr.setAttribute('aria-hidden','true');
var nav=items.map(function(i){var b=i[3]?'<span style="margin-inline-start:8px;padding:2px 9px;border-radius:999px;background:#f5b544;color:#04141f;font-size:11.5px;font-weight:900;line-height:1.4">'+i[3]+'</span>':'';return '<a href="'+i[2]+'" data-h="'+i[2]+'"><span class="ic">'+i[0]+'</span>'+i[1]+b+'<span class="ar">‹</span></a>';}).join('');
dr.innerHTML=
 '<button class="x" type="button" aria-label="إغلاق">✕</button>'+
 '<div class="head"><img class="photo" src="/logo.webp?v=20261225-logo2" alt="عبدالله مصلح" title="اضغط لعرض النبذة">'+
 '<div class="name">عبدالله مصلح</div><div class="sub">ARTIFICIAL INTELLIGENCE</div>'+
 '<div class="bio">منصة عربية لتبسيط الذكاء الاصطناعي وأدواته، والجوالات واللابتوبات والتعليم التقني من الصفر.</div></div>'+
 '<nav>'+nav+'</nav><div class="div"></div>'+
 '<button class="act" id="drShare" type="button"><span>🔗</span><span id="drShareT">مشاركة الموقع</span><span class="ar">‹</span></button>'+
 '<a class="act yt" href="https://www.youtube.com/@MathaLawB/videos" target="_blank" rel="noopener"><span class="ic">▶</span>آخر فيديوهات القناة<span class="ar">‹</span></a>'+
 '<form id="drForm"><b>💡 اطلب أداة</b><input id="drTool" required placeholder="اسم الأداة التي تريدها"><textarea id="drNote" placeholder="تفاصيل إضافية (اختياري)"></textarea><button type="submit">إرسال الطلب</button></form>'+
 '<a class="act gold" href="'+WA+'" target="_blank" rel="noopener">💬 تواصل معي</a>'+
 '<div class="box"><h4>🌐 اللغة</h4><div class="row" id="drLangs">'+
 '<button type="button" data-l="ar">العربية</button><button type="button" data-l="fa">فارسی</button><button type="button" data-l="en">English</button><button type="button" data-l="ur">اردو</button></div>'+
 '<h4 style="margin-top:14px">🎨 المظهر</h4><div class="row" id="drThemes">'+
 '<button type="button" data-t="light">☀️ نهاري</button><button type="button" data-t="dark">🌙 ليلي</button></div></div>'+
 '<div class="foot">تحت إدارة عبدالله مصلح</div>';
document.body.appendChild(btn);document.body.appendChild(back);document.body.appendChild(dr);
var prevOverflow='';
function mark(){
 var h=location.hash||'#/';
 dr.querySelectorAll('nav a').forEach(function(a){
  var t=a.getAttribute('data-h');
  var cur=(t===h)||(t==='#/'&&(h==='#/'||h==='#/ai'||h==='#'||h===''))||(t==='#about'&&h==='#about');
  a.classList.toggle('cur',!!cur);if(cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 var lang=localStorage.getItem('lang')||'ar';
 dr.querySelectorAll('#drLangs button').forEach(function(b){b.classList.toggle('cur',b.getAttribute('data-l')===lang);});
 var th=localStorage.getItem('theme')||(document.documentElement.getAttribute('data-theme')==='light'?'light':'dark');
 dr.querySelectorAll('#drThemes button').forEach(function(b){b.classList.toggle('cur',b.getAttribute('data-t')===th);});
}
function open(){prevOverflow=document.body.style.overflow;document.body.style.overflow='hidden';back.classList.add('on');dr.classList.add('on');dr.setAttribute('aria-hidden','false');btn.setAttribute('aria-expanded','true');mark();}
function close(){document.body.style.overflow=prevOverflow;back.classList.remove('on');dr.classList.remove('on');dr.setAttribute('aria-hidden','true');btn.setAttribute('aria-expanded','false');}
btn.addEventListener('click',open);
back.addEventListener('click',close);
dr.querySelector('.x').addEventListener('click',close);
dr.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',close);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
window.addEventListener('hashchange',mark);
dr.querySelector('.photo').addEventListener('click',function(){dr.querySelector('.bio').classList.toggle('on');});
dr.querySelector('#drShare').addEventListener('click',function(){
 var url=location.origin+location.pathname,label=dr.querySelector('#drShareT');
 function done(){label.textContent='تم نسخ الرابط ✓';setTimeout(function(){label.textContent='مشاركة الموقع';},2200);}
 if(navigator.share){navigator.share({title:document.title,url:url}).catch(function(){});}
 else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done).catch(function(){fallback();});}
 else fallback();
 function fallback(){var i=document.createElement('input');i.value=url;document.body.appendChild(i);i.select();try{document.execCommand('copy');done();}catch(e){label.textContent=url;}i.remove();}
});
dr.querySelector('#drForm').addEventListener('submit',function(e){e.preventDefault();
 var tool=dr.querySelector('#drTool').value.trim(),note=dr.querySelector('#drNote').value.trim();
 var msg='طلب أداة: '+tool+(note?'\n'+note:'');
 window.open(WA+'?text='+encodeURIComponent(msg),'_blank');close();});
dr.querySelectorAll('#drLangs button').forEach(function(b){b.addEventListener('click',function(){
 var l=b.getAttribute('data-l');localStorage.setItem('lang',l);
 if(typeof window.setLang==='function'){window.setSiteLanguage(l);mark();}else{location.reload();}});});
dr.querySelectorAll('#drThemes button').forEach(function(b){b.addEventListener('click',function(){
 var t=b.getAttribute('data-t');localStorage.setItem('theme',t);
 document.documentElement.setAttribute('data-theme',t);mark();});});
btn.style.display='grid';setInterval(function(){if(!st.isConnected)document.head.appendChild(st);if(!btn.isConnected)document.body.appendChild(btn);if(!back.isConnected)document.body.appendChild(back);if(!dr.isConnected)document.body.appendChild(dr);btn.style.display='grid'},700);/* persist theme on load */
var savedTheme=localStorage.getItem('theme');if(savedTheme)document.documentElement.setAttribute('data-theme',savedTheme);

mark();
})();
