/* صفحة أذكار — #/athkar */
(function () {
  if (window.__athkarInit) return;
  window.__athkarInit = 1;

  var STORAGE_KEY = 'athkar.v1';

  var ICONS = {
    hisn: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    tap: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3"/><path d="M6.4 6.4l2.1 2.1"/><path d="M17.6 6.4l-2.1 2.1"/><path d="M12 11a2 2 0 0 1 2 2v4a3 3 0 0 1-3 3H9.5A2.5 2.5 0 0 1 7 17.5v-1.2a2 2 0 0 1 2-2h1V13a2 2 0 0 1 2-2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    reset: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>'
  };

  var MORNING = [
    {
      text: '«اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ»',
      source: 'آية الكرسي',
      count: 1
    },
    {
      text: '«قُلْ هُوَ اللَّهُ أَحَدٌ» و«قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ» و«قُلْ أَعُوذُ بِرَبِّ النَّاسِ»',
      source: 'سورة الإخلاص والمعوذتان',
      count: 3
    },
    {
      text: '«أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ»',
      source: 'رواه مسلم',
      count: 1
    },
    {
      text: '«اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ»',
      source: 'رواه الترمذي',
      count: 1
    },
    {
      text: '«اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ»',
      source: 'سيد الاستغفار · رواه البخاري',
      count: 1
    },
    {
      text: '«رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا»',
      source: 'رواه أبو داود والترمذي',
      count: 3
    },
    {
      text: '«حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ»',
      source: 'رواه أبو داود',
      count: 7
    },
    {
      text: '«بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ»',
      source: 'رواه أبو داود والترمذي',
      count: 3
    },
    {
      text: '«اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ»',
      source: 'رواه أبو داود',
      count: 3
    },
    {
      text: '«اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا»',
      source: 'رواه ابن ماجه',
      count: 1
    },
    {
      text: '«سُبْحَانَ اللَّهِ وَبِحَمْدِهِ»',
      source: 'رواه مسلم',
      count: 100
    },
    {
      text: '«لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ»',
      source: 'رواه البخاري ومسلم',
      count: 10
    },
    {
      text: '«أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ»',
      source: 'رواه البخاري ومسلم',
      count: 100
    }
  ];

  var EVENING = [
    MORNING[0],
    MORNING[1],
    {
      text: '«أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ»',
      source: 'رواه مسلم',
      count: 1
    },
    {
      text: '«اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ»',
      source: 'رواه الترمذي',
      count: 1
    },
    MORNING[4],
    MORNING[5],
    MORNING[6],
    MORNING[7],
    MORNING[8],
    {
      text: '«أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ»',
      source: 'رواه مسلم',
      count: 3
    },
    MORNING[10],
    MORNING[11],
    MORNING[12]
  ];

  var SLEEP = [
    { text: MORNING[0].text, source: 'آية الكرسي', count: 1 },
    { text: '«قُلْ هُوَ اللَّهُ أَحَدٌ» والمعوذتين', source: 'سورة الإخلاص والمعوذتان', count: 3 },
    { text: '«بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا»', source: 'رواه البخاري', count: 1 }
  ];

  var FREE_ITEMS = [
    { key: 'subhan', label: 'سبحان الله' },
    { key: 'hamd', label: 'الحمد لله' },
    { key: 'akbar', label: 'الله أكبر' }
  ];

  function arNum(n) {
    return Number(n || 0).toLocaleString('ar-EG');
  }

  function todayStr() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function defaultState() {
    return {
      date: todayStr(),
      tab: 'morning',
      index: { morning: 0, evening: 0 },
      progress: { morning: {}, evening: {} },
      completed: { morning: {}, evening: {} },
      freeMode: null,
      freeCounts: { subhan: 0, hamd: 0, akbar: 0 },
      reminders: {
        enabled: false,
        times: { morning: '05:00', evening: '15:45', sleep: '22:30' },
        lastSent: {}
      }
    };
  }

  function loadState() {
    var def = defaultState();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;

      var st = defaultState();
      st.freeCounts = Object.assign(st.freeCounts, parsed.freeCounts || {});
      if (parsed.reminders && typeof parsed.reminders === 'object') {
        st.reminders.enabled = !!parsed.reminders.enabled;
        st.reminders.times = Object.assign(st.reminders.times, parsed.reminders.times || {});
        st.reminders.lastSent = parsed.reminders.lastSent && typeof parsed.reminders.lastSent === 'object' ? parsed.reminders.lastSent : {};
      }
      if (parsed.date === todayStr()) {
        st.tab = parsed.tab === 'evening' ? 'evening' : 'morning';
        st.index = Object.assign(st.index, parsed.index || {});
        st.progress = {
          morning: parsed.progress && parsed.progress.morning ? parsed.progress.morning : {},
          evening: parsed.progress && parsed.progress.evening ? parsed.progress.evening : {}
        };
        st.completed = {
          morning: parsed.completed && parsed.completed.morning ? parsed.completed.morning : {},
          evening: parsed.completed && parsed.completed.evening ? parsed.completed.evening : {}
        };
      }
      return st;
    } catch (e) {
      return def;
    }
  }

  var state = loadState();
  var notifDeniedMsg = false;

  function saveState() {
    try {
      state.date = todayStr();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function currentList() {
    return state.tab === 'evening' ? EVENING : MORNING;
  }

  function checkAndResetIfNewDay() {
    if (state.date !== todayStr()) {
      var keepFree = state.freeCounts;
      var keepRem = state.reminders;
      state = defaultState();
      state.freeCounts = keepFree;
      state.reminders = keepRem;
      saveState();
    }
  }

  /* Notifications */
  function checkReminders() {
    if (!state.reminders.enabled) return;
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    var now = new Date();
    var today = todayStr();
    var hh = String(now.getHours()).padStart(2, '0');
    var mm = String(now.getMinutes()).padStart(2, '0');
    var cur = hh + ':' + mm;

    var periods = [
      { key: 'morning', title: 'حان وقت أذكار الصباح', body: 'اقرأ أذكارك، دقيقتان تكفيان.' },
      { key: 'evening', title: 'حان وقت أذكار المساء', body: 'اقرأ أذكارك، دقيقتان تكفيان.' },
      { key: 'sleep', title: 'حان وقت أذكار النوم', body: 'اقرأ أذكارك، دقيقتان تكفيان.' }
    ];

    periods.forEach(function (p) {
      var t = state.reminders.times[p.key];
      if (!t) return;
      if (state.reminders.lastSent[p.key] === today) return;
      if (cur >= t) {
        try {
          var n = new Notification(p.title, { body: p.body, tag: 'athkar-' + p.key });
          n.onclick = function () {
            window.focus();
            location.hash = '#/athkar';
            n.close();
          };
          state.reminders.lastSent[p.key] = today;
          saveState();
        } catch (e) {}
      }
    });
  }

  setInterval(checkReminders, 60000);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      checkAndResetIfNewDay();
      checkReminders();
      if (isRouteActive()) render();
    }
  });

  /* Styles */
  var css = [
    '#athkarOverlay{position:fixed;inset:0;z-index:99990;background:#04141f;color:#eef7f6;direction:rtl;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;font-family:"Tajawal","Cairo",system-ui,sans-serif;display:none;padding:74px 16px 48px;box-sizing:border-box}',
    '#athkarOverlay.on{display:block}',
    '#athkarOverlay *{box-sizing:border-box}',
    '#athkarOverlay::before{content:"";position:fixed;top:-120px;left:50%;transform:translateX(-50%);width:520px;height:360px;background:radial-gradient(ellipse at center,rgba(45,212,191,.22) 0%,rgba(45,212,191,0) 70%);pointer-events:none;z-index:0}',
    '#athkarOverlay::after{content:"";position:fixed;bottom:-140px;left:50%;transform:translateX(-50%);width:520px;height:360px;background:radial-gradient(ellipse at center,rgba(245,181,68,.16) 0%,rgba(245,181,68,0) 70%);pointer-events:none;z-index:0}',
    '.ath-wrap{position:relative;z-index:1;max-width:460px;margin:0 auto;width:100%}',
    '.ath-head{text-align:right;margin-bottom:18px;padding:0 2px}',
    '.ath-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 14px;border-radius:999px;background:rgba(45,212,191,.12);border:1px solid rgba(45,212,191,.35);color:#2dd4bf;font-size:13px;font-weight:700;margin-bottom:10px}',
    '.ath-title{font-family:"Cairo",sans-serif;font-size:clamp(34px,9vw,44px);font-weight:900;line-height:1.15;margin:0 0 6px;color:#f5b544}',
    '.ath-sub{margin:0;color:#b8ccc9;font-size:15px;line-height:1.6}',
    '.ath-tabs{display:flex;gap:8px;padding:6px;border-radius:20px;background:rgba(255,255,255,.05);border:1px solid rgba(45,212,191,.18);margin-bottom:18px;backdrop-filter:blur(10px)}',
    '.ath-tab{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px 10px;border-radius:15px;border:0;background:transparent;color:#cde0dd;font-family:"Cairo",sans-serif;font-size:15px;font-weight:800;cursor:pointer;transition:all .22s ease;white-space:nowrap}',
    '.ath-tab .ath-tab-n{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:24px;padding:0 7px;border-radius:999px;background:rgba(255,255,255,.09);font-size:13px;color:#dbeae8}',
    '.ath-tab.active{background:linear-gradient(135deg,#2dd4bf 0%,#5eead4 100%);color:#04141f;box-shadow:0 8px 24px rgba(45,212,191,.28)}',
    '.ath-tab.active .ath-tab-n{background:rgba(4,20,31,.16);color:#04141f}',
    '.ath-card{background:rgba(255,255,255,.05);border:1px solid rgba(45,212,191,.18);border-radius:22px;padding:20px 18px 16px;box-shadow:0 16px 40px rgba(0,0,0,.28);backdrop-filter:blur(12px);margin-bottom:16px}',
    '.ath-card-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px}',
    '.ath-count-pill{display:inline-flex;align-items:center;gap:6px;padding:6px 13px;border-radius:999px;background:rgba(245,181,68,.12);border:1px solid rgba(245,181,68,.42);color:#f5b544;font-size:13.5px;font-weight:700;white-space:nowrap}',
    '.ath-index-label{color:#9fb6b3;font-size:13.5px;font-weight:600;white-space:nowrap}',
    '.ath-text{text-align:center;font-size:clamp(19px,5vw,22px);line-height:1.95;font-weight:500;color:#f4fbfa;margin:0 0 10px;word-wrap:break-word}',
    '.ath-source{text-align:center;color:#93aba8;font-size:13px;margin:0 0 18px}',
    '.ath-ring-wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;margin:4px 0 14px}',
    '.ath-ring-btn{position:relative;width:206px;height:206px;border-radius:50%;border:0;background:transparent;padding:0;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent;transition:transform .12s ease}',
    '.ath-ring-btn:active{transform:scale(.96)}',
    '.ath-ring-btn.pulse{animation:athPulse .38s ease}',
    '@keyframes athPulse{0%{transform:scale(1)}45%{transform:scale(1.05)}100%{transform:scale(1)}}',
    '.ath-ring-svg{width:206px;height:206px;transform:rotate(-90deg)}',
    '.ath-ring-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;gap:4px}',
    '.ath-big-num{font-family:"Cairo",sans-serif;font-size:52px;font-weight:900;line-height:1;color:#fff}',
    '.ath-of-num{font-size:14px;color:#9fb6b3;font-weight:600}',
    '.ath-tap-pill{margin-top:8px;display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;background:rgba(45,212,191,.13);border:1px solid rgba(45,212,191,.36);color:#2dd4bf;font-size:13px;font-weight:700}',
    '.ath-card-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid rgba(255,255,255,.08);padding-top:14px;margin-top:6px}',
    '.ath-auto-note{display:flex;align-items:center;gap:6px;color:#9fb6b3;font-size:12.5px;line-height:1.4}',
    '.ath-auto-note svg{flex:0 0 auto;color:#2dd4bf}',
    '.ath-nav-btns{display:flex;align-items:center;gap:8px;flex:0 0 auto}',
    '.ath-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:9px 15px;border-radius:12px;border:1px solid rgba(45,212,191,.24);background:rgba(255,255,255,.06);color:#eef7f6;font-family:"Cairo",sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:background .18s ease}',
    '.ath-btn:hover{background:rgba(45,212,191,.14)}',
    '.ath-btn:disabled{opacity:.42;cursor:not-allowed}',
    '.ath-btn-gold{background:linear-gradient(135deg,#f5b544,#e09f2d);color:#04141f;border-color:transparent}',
    '.ath-btn-icon{padding:9px 10px}',
    '.ath-done{text-align:center;padding:24px 12px}',
    '.ath-done-ic{width:64px;height:64px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;background:rgba(45,212,191,.14);border:1px solid rgba(45,212,191,.4);color:#2dd4bf}',
    '.ath-done h3{font-family:"Cairo",sans-serif;font-size:24px;font-weight:900;color:#f5b544;margin:0 0 8px}',
    '.ath-done p{color:#b8ccc9;font-size:15px;margin:0 0 18px}',
    '.ath-rem-card{background:rgba(255,255,255,.05);border:1px solid rgba(45,212,191,.18);border-radius:20px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,.22);backdrop-filter:blur(10px);margin-bottom:14px}',
    '.ath-rem-row{display:flex;align-items:center;justify-content:space-between;gap:12px}',
    '.ath-rem-info{display:flex;align-items:center;gap:12px;min-width:0}',
    '.ath-bell-box{width:46px;height:46px;flex:0 0 46px;border-radius:14px;display:grid;place-items:center;background:rgba(245,181,68,.12);border:1px solid rgba(245,181,68,.42);color:#f5b544}',
    '.ath-rem-title{font-family:"Cairo",sans-serif;font-size:16px;font-weight:800;color:#fff;margin:0 0 2px}',
    '.ath-rem-sub{font-size:13px;color:#9fb6b3;margin:0}',
    '.ath-switch{position:relative;width:54px;height:30px;flex:0 0 54px;border-radius:999px;border:1px solid rgba(45,212,191,.35);background:rgba(255,255,255,.08);cursor:pointer;padding:0;transition:background .22s ease}',
    '.ath-switch::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#dbeae8;transition:transform .22s ease,background .22s ease}',
    '.ath-switch[aria-checked="true"]{background:rgba(45,212,191,.28);border-color:#2dd4bf}',
    '.ath-switch[aria-checked="true"]::after{transform:translateX(24px);background:#2dd4bf}',
    '.ath-times{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px;padding-top:14px;border-top:1px solid rgba(255,255,255,.08)}',
    '.ath-time-field{display:flex;flex-direction:column;gap:4px}',
    '.ath-time-field label{font-size:12px;color:#b8ccc9;text-align:center}',
    '.ath-time-field input{width:100%;background:rgba(4,20,31,.65);border:1px solid rgba(45,212,191,.24);border-radius:10px;color:#eef7f6;padding:7px 4px;font-size:13px;text-align:center;font-family:inherit;direction:ltr}',
    '.ath-rem-note{margin:12px 0 0;font-size:12px;line-height:1.6;color:#93aba8;text-align:right}',
    '.ath-rem-warn{margin:8px 0 0;font-size:12.5px;color:#f5b544}',
    '.ath-free-row{display:flex;gap:8px;flex-wrap:nowrap;margin-bottom:14px}',
    '.ath-free-btn{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px;padding:11px 6px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(45,212,191,.18);color:#dcece9;font-family:"Cairo",sans-serif;font-size:13.5px;font-weight:700;cursor:pointer;transition:all .18s ease}',
    '.ath-free-btn span.ath-free-c{font-size:12px;color:#9fb6b3;font-family:"Tajawal",sans-serif}',
    '.ath-free-btn.active{background:rgba(45,212,191,.16);border-color:#2dd4bf;color:#2dd4bf}',
    '.ath-free-btn.active span.ath-free-c{color:#f5b544}',
    '.ath-foot-note{text-align:center;color:#78928f;font-size:12.5px;margin-top:8px}',
    '@media(max-width:390px){.ath-times{grid-template-columns:1fr}.ath-free-btn{font-size:12.5px}}'
  ].join('');

  var styleEl = document.createElement('style');
  styleEl.id = 'athkar-style';
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var overlay = document.createElement('section');
  overlay.id = 'athkarOverlay';
  overlay.setAttribute('aria-label', 'صفحة أذكار');
  document.body.appendChild(overlay);

  var advTimer = null;

  function isRouteActive() {
    var h = location.hash || '';
    return h === '#/athkar' || h.indexOf('#/athkar/') === 0;
  }

  function vibrateTap() {
    try {
      if (navigator.vibrate) navigator.vibrate(12);
    } catch (e) {}
  }

  function ringMarkup(cur, total, isFree) {
    var r = 88;
    var circ = 2 * Math.PI * r;
    var ratio = isFree ? ((cur % 33) / 33) : (total > 0 ? Math.min(1, cur / total) : 0);
    if (isFree && cur > 0 && cur % 33 === 0) ratio = 1;
    var offset = circ * (1 - ratio);
    var laps = isFree ? Math.floor(cur / 33) : 0;
    var subText = isFree
      ? ('لفة ' + arNum(laps) + ' · كل ' + arNum(33))
      : ('من ' + arNum(total));
    var aria = isFree
      ? ('تسبيح حر، العدد الحالي ' + cur)
      : ('اضغط للتسبيح، ' + cur + ' من ' + total);

    return (
      '<div class="ath-ring-wrap">' +
        '<button type="button" class="ath-ring-btn" id="athRingBtn" aria-label="' + aria + '">' +
          '<svg class="ath-ring-svg" viewBox="0 0 206 206" aria-hidden="true">' +
            '<defs><linearGradient id="athGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#2dd4bf"/>' +
              '<stop offset="100%" stop-color="#f5b544"/>' +
            '</linearGradient></defs>' +
            '<circle cx="103" cy="103" r="' + r + '" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="11"/>' +
            '<circle id="athRingArc" cx="103" cy="103" r="' + r + '" fill="none" stroke="url(#athGrad)" stroke-width="11" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '"/>' +
          '</svg>' +
          '<div class="ath-ring-center">' +
            '<div class="ath-big-num" id="athBigNum">' + arNum(cur) + '</div>' +
            '<div class="ath-of-num" id="athOfNum">' + subText + '</div>' +
            '<div class="ath-tap-pill">' + ICONS.tap + '<span>اضغط للتسبيح</span></div>' +
          '</div>' +
        '</button>' +
      '</div>'
    );
  }

  function render() {
    var list = currentList();
    var tab = state.tab;
    var isFree = !!state.freeMode;
    var freeItem = isFree ? FREE_ITEMS.filter(function (x) { return x.key === state.freeMode; })[0] : null;

    var allDone = !isFree && list.every(function (_, idx) { return !!state.completed[tab][idx]; });
    var curIdx = Math.max(0, Math.min(list.length - 1, state.index[tab] || 0));
    state.index[tab] = curIdx;
    var item = list[curIdx];
    var curCount = isFree ? (state.freeCounts[freeItem.key] || 0) : (state.progress[tab][curIdx] || 0);

    var cardHtml = '';
    if (isFree && freeItem) {
      cardHtml =
        '<div class="ath-card">' +
          '<div class="ath-card-top">' +
            '<span class="ath-count-pill">' + ICONS.clock + '<span>تسبيح حر</span></span>' +
            '<button type="button" class="ath-btn" id="athExitFree">رجوع للأذكار</button>' +
          '</div>' +
          '<p class="ath-text" style="font-size:28px;font-weight:700">' + freeItem.label + '</p>' +
          '<p class="ath-source">عدّاد مفتوح بلا سقف · كل ' + arNum(33) + ' تسبيحة تكمل لفة</p>' +
          ringMarkup(curCount, 33, true) +
          '<div class="ath-card-foot">' +
            '<span class="ath-auto-note">' + ICONS.check + '<span>يُحفظ العدد تلقائيًا لكل ذكر</span></span>' +
            '<button type="button" class="ath-btn" id="athResetFree">' + ICONS.reset + '<span>تصفير</span></button>' +
          '</div>' +
        '</div>';
    } else if (allDone) {
      var doneTitle = tab === 'evening' ? 'تم ورد المساء اليوم' : 'تم ورد الصباح اليوم';
      cardHtml =
        '<div class="ath-card">' +
          '<div class="ath-done">' +
            '<div class="ath-done-ic">' + ICONS.spark + '</div>' +
            '<h3>' + doneTitle + '</h3>' +
            '<p>تقبّل الله منك وجعلها في ميزان حسناتك.</p>' +
            '<button type="button" class="ath-btn ath-btn-gold" id="athRestartBtn">' + ICONS.reset + '<span>ابدأ من جديد</span></button>' +
          '</div>' +
        '</div>';
    } else {
      cardHtml =
        '<div class="ath-card">' +
          '<div class="ath-card-top">' +
            '<span class="ath-count-pill">' + ICONS.clock + '<span>' + arNum(item.count) + (item.count === 1 ? ' مرة' : (item.count <= 10 ? ' مرات' : ' مرة')) + '</span></span>' +
            '<span class="ath-index-label">الذكر ' + arNum(curIdx + 1) + ' من ' + arNum(list.length) + '</span>' +
          '</div>' +
          '<p class="ath-text">' + item.text + '</p>' +
          '<p class="ath-source">' + (item.source || '') + '</p>' +
          ringMarkup(curCount, item.count, false) +
          '<div class="ath-card-foot">' +
            '<span class="ath-auto-note">' + ICONS.check + '<span>يكتمل الذكر تلقائيًا بعد آخر نقرة</span></span>' +
            '<div class="ath-nav-btns">' +
              '<button type="button" class="ath-btn ath-btn-icon" id="athPrevBtn" aria-label="الذكر السابق"' + (curIdx === 0 ? ' disabled' : '') + '>' + ICONS.back + '</button>' +
              '<button type="button" class="ath-btn" id="athNextBtn" aria-label="الذكر التالي">التالي</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    var timesHtml = state.reminders.enabled
      ? (
        '<div class="ath-times">' +
          '<div class="ath-time-field"><label for="athTimeMorning">الصباح</label><input id="athTimeMorning" type="time" value="' + state.reminders.times.morning + '"></div>' +
          '<div class="ath-time-field"><label for="athTimeEvening">المساء</label><input id="athTimeEvening" type="time" value="' + state.reminders.times.evening + '"></div>' +
          '<div class="ath-time-field"><label for="athTimeSleep">النوم</label><input id="athTimeSleep" type="time" value="' + state.reminders.times.sleep + '"></div>' +
        '</div>'
      )
      : '';

    var freeBtnsHtml = FREE_ITEMS.map(function (f) {
      var act = state.freeMode === f.key ? ' active' : '';
      return '<button type="button" class="ath-free-btn' + act + '" data-free="' + f.key + '" aria-label="تسبيح حر: ' + f.label + '"><span>' + f.label + '</span><span class="ath-free-c">' + arNum(state.freeCounts[f.key] || 0) + '</span></button>';
    }).join('');

    overlay.innerHTML =
      '<div class="ath-wrap">' +
        '<header class="ath-head">' +
          '<span class="ath-badge">' + ICONS.hisn + '<span>حصن المسلم</span></span>' +
          '<h1 class="ath-title">أذكار</h1>' +
          '<p class="ath-sub">ابدأ يومك بذكر واختمه بطمأنينة</p>' +
        '</header>' +

        '<div class="ath-tabs" role="tablist" aria-label="أقسام الأذكار">' +
          '<button type="button" class="ath-tab' + (tab === 'morning' ? ' active' : '') + '" data-tab="morning" role="tab" aria-selected="' + (tab === 'morning') + '"><span>أذكار الصباح</span><span class="ath-tab-n">' + arNum(MORNING.length) + '</span></button>' +
          '<button type="button" class="ath-tab' + (tab === 'evening' ? ' active' : '') + '" data-tab="evening" role="tab" aria-selected="' + (tab === 'evening') + '"><span>أذكار المساء</span><span class="ath-tab-n">' + arNum(EVENING.length) + '</span></button>' +
        '</div>' +

        cardHtml +

        '<div class="ath-rem-card">' +
          '<div class="ath-rem-row">' +
            '<div class="ath-rem-info">' +
              '<div class="ath-bell-box">' + ICONS.bell + '</div>' +
              '<div>' +
                '<div class="ath-rem-title">ذكّرني ' + arNum(3) + ' مرات يوميًا</div>' +
                '<div class="ath-rem-sub">بعد الفجر · بعد العصر · قبل النوم</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="ath-switch" id="athRemSwitch" role="switch" aria-checked="' + (state.reminders.enabled ? 'true' : 'false') + '" aria-label="تفعيل تنبيهات الأذكار"></button>' +
          '</div>' +
          timesHtml +
          (notifDeniedMsg ? '<p class="ath-rem-warn">الإشعارات موقوفة من إعدادات المتصفح</p>' : '') +
          '<p class="ath-rem-note">إشعارات المتصفح تظهر والصفحة مفتوحة أو مثبّتة كتطبيق؛ للتذكير والتطبيق مسكّر تمامًا نحتاج نسخة PWA مع خدمة إشعارات.</p>' +
        '</div>' +

        '<div class="ath-free-row" aria-label="التسبيح الحر">' + freeBtnsHtml + '</div>' +

        '<p class="ath-foot-note">أذكار الصباح والمساء والنوم · من حصن المسلم</p>' +
      '</div>';

    bindEvents();
  }

  function bindEvents() {
    overlay.querySelectorAll('.ath-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (advTimer) { clearTimeout(advTimer); advTimer = null; }
        state.tab = btn.getAttribute('data-tab');
        state.freeMode = null;
        saveState();
        render();
      });
    });

    var ringBtn = overlay.querySelector('#athRingBtn');
    if (ringBtn) {
      ringBtn.addEventListener('click', function () {
        if (advTimer) return;
        vibrateTap();
        if (state.freeMode) {
          var fk = state.freeMode;
          state.freeCounts[fk] = (state.freeCounts[fk] || 0) + 1;
          saveState();
          render();
          var rb = overlay.querySelector('#athRingBtn');
          if (rb) { rb.classList.remove('pulse'); void rb.offsetWidth; rb.classList.add('pulse'); }
          return;
        }
        var list = currentList();
        var tab = state.tab;
        var idx = state.index[tab] || 0;
        var item = list[idx];
        var next = (state.progress[tab][idx] || 0) + 1;
        state.progress[tab][idx] = next;
        saveState();

        if (next >= item.count) {
          state.progress[tab][idx] = item.count;
          state.completed[tab][idx] = true;
          saveState();
          render();
          var doneBtn = overlay.querySelector('#athRingBtn');
          if (doneBtn) doneBtn.classList.add('pulse');
          advTimer = setTimeout(function () {
            advTimer = null;
            if (idx + 1 < list.length) {
              state.index[tab] = idx + 1;
            }
            saveState();
            render();
          }, 360);
        } else {
          render();
        }
      });
    }

    var prevBtn = overlay.querySelector('#athPrevBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (advTimer) { clearTimeout(advTimer); advTimer = null; }
        if (state.index[state.tab] > 0) {
          state.index[state.tab]--;
          saveState();
          render();
        }
      });
    }

    var nextBtn = overlay.querySelector('#athNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (advTimer) { clearTimeout(advTimer); advTimer = null; }
        var list = currentList();
        if (state.index[state.tab] + 1 < list.length) {
          state.index[state.tab]++;
          saveState();
          render();
        }
      });
    }

    var restartBtn = overlay.querySelector('#athRestartBtn');
    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        state.progress[state.tab] = {};
        state.completed[state.tab] = {};
        state.index[state.tab] = 0;
        saveState();
        render();
      });
    }

    var remSwitch = overlay.querySelector('#athRemSwitch');
    if (remSwitch) {
      remSwitch.addEventListener('click', function () {
        if (state.reminders.enabled) {
          state.reminders.enabled = false;
          notifDeniedMsg = false;
          saveState();
          render();
          return;
        }
        if (typeof Notification === 'undefined') {
          notifDeniedMsg = true;
          state.reminders.enabled = false;
          render();
          return;
        }
        Notification.requestPermission().then(function (perm) {
          if (perm === 'granted') {
            state.reminders.enabled = true;
            notifDeniedMsg = false;
            saveState();
            checkReminders();
          } else {
            state.reminders.enabled = false;
            notifDeniedMsg = true;
            saveState();
          }
          render();
        }).catch(function () {
          state.reminders.enabled = false;
          notifDeniedMsg = true;
          render();
        });
      });
    }

    ['morning', 'evening', 'sleep'].forEach(function (k) {
      var id = 'athTime' + k.charAt(0).toUpperCase() + k.slice(1);
      var inp = overlay.querySelector('#' + id);
      if (inp) {
        inp.addEventListener('change', function () {
          state.reminders.times[k] = inp.value;
          delete state.reminders.lastSent[k];
          saveState();
        });
      }
    });

    overlay.querySelectorAll('.ath-free-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (advTimer) { clearTimeout(advTimer); advTimer = null; }
        state.freeMode = btn.getAttribute('data-free');
        render();
      });
    });

    var exitFree = overlay.querySelector('#athExitFree');
    if (exitFree) {
      exitFree.addEventListener('click', function () {
        state.freeMode = null;
        render();
      });
    }

    var resetFree = overlay.querySelector('#athResetFree');
    if (resetFree) {
      resetFree.addEventListener('click', function () {
        if (state.freeMode) {
          state.freeCounts[state.freeMode] = 0;
          saveState();
          render();
        }
      });
    }
  }

  function syncRoute() {
    if (isRouteActive()) {
      checkAndResetIfNewDay();
      if (!overlay.classList.contains('on')) {
        overlay.classList.add('on');
        document.body.style.overflow = 'hidden';
      }
      render();
      checkReminders();
    } else {
      if (overlay.classList.contains('on')) {
        overlay.classList.remove('on');
        document.body.style.overflow = '';
      }
    }
  }

  window.addEventListener('hashchange', syncRoute);
  syncRoute();
})();
