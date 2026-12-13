// UjrahTask - Prayer Times & Live Current Waqt Engine (AlAdhan API)
(function () {
  const citySelect = document.getElementById('pt-city-select');
  const schoolSelect = document.getElementById('pt-school-select');
  const gpsBtn = document.getElementById('pt-gps-btn');
  const gridEl = document.getElementById('pt-schedule-grid');
  const currentWaqtEl = document.getElementById('pt-current-waqt');
  const waqtWindowEl = document.getElementById('pt-waqt-window');
  const nextWaqtEl = document.getElementById('pt-next-waqt');
  const countdownEl = document.getElementById('pt-countdown');
  const locationLabelEl = document.getElementById('pt-location-label');
  const gregorianEl = document.getElementById('pt-gregorian-date');
  const hijriEl = document.getElementById('pt-hijri-date');
  const localClockEl = document.getElementById('pt-local-clock');

  if (!gridEl) return;

  let currentTimings = null;
  let timerInterval = null;
  let activeCoords = null;

  const PRAYER_DEFS = [
    { key: 'Fajr', en: 'Fajr', bn: 'ফজর', icon: 'fa-cloud-moon', noteEn: 'Dawn prayer before sunrise', noteBn: 'ভোরের ফরজ নামাজ (সূর্যোদয়ের আগে)' },
    { key: 'Sunrise', en: 'Sunrise (Ishraq)', bn: 'সূর্যোদয় (ইশরাক)', icon: 'fa-sun', noteEn: 'Fajr ends · Ishraq begins ~15m later', noteBn: 'ফজরের ওয়াক্ত শেষ · ১৫ মি. পর ইশরাক' },
    { key: 'Dhuhr', en: 'Dhuhr', bn: 'যোহর', icon: 'fa-sun', noteEn: 'Midday prayer after zenith', noteBn: 'দুপুরের ফরজ নামাজ' },
    { key: 'Asr', en: 'Asr', bn: 'আসর', icon: 'fa-cloud-sun', noteEn: 'Afternoon prayer', noteBn: 'বিকেলের ফরজ নামাজ' },
    { key: 'Maghrib', en: 'Maghrib', bn: 'মাগরিব', icon: 'fa-moon', noteEn: 'Sunset prayer', noteBn: 'সূর্যাস্তের পরের ফরজ নামাজ' },
    { key: 'Isha', en: 'Isha', bn: 'ইশা', icon: 'fa-star-and-crescent', noteEn: 'Night prayer until midnight / Fajr', noteBn: 'রাতের ফরজ নামাজ' }
  ];

  function isBn() {
    return window.ujrahI18n && window.ujrahI18n.getLang() === 'bn';
  }

  // Parse "HH:MM" (or "HH:MM (+06)") into today's Date object
  function parseTimeToDate(timeStr, dayOffset = 0) {
    const clean = String(timeStr || '00:00').split(' ')[0];
    const [hh, mm] = clean.split(':').map(Number);
    const d = new Date();
    d.setDate(d.getDate() + dayOffset);
    d.setHours(hh || 0, mm || 0, 0, 0);
    return d;
  }

  function format12h(timeStr) {
    const clean = String(timeStr || '00:00').split(' ')[0];
    const [hh, mm] = clean.split(':').map(Number);
    const period = hh >= 12 ? 'PM' : 'AM';
    const h12 = hh % 12 === 0 ? 12 : hh % 12;
    return `${String(h12).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${period}`;
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function determineWaqtState(timings) {
    const now = new Date();
    const fajr = parseTimeToDate(timings.Fajr);
    const sunrise = parseTimeToDate(timings.Sunrise);
    const dhuhr = parseTimeToDate(timings.Dhuhr);
    const asr = parseTimeToDate(timings.Asr);
    const maghrib = parseTimeToDate(timings.Maghrib);
    const isha = parseTimeToDate(timings.Isha);
    const nextFajr = parseTimeToDate(timings.Fajr, 1);

    if (now >= fajr && now < sunrise) {
      return { activeKey: 'Fajr', nextKey: 'Sunrise', nextTime: sunrise, windowStart: timings.Fajr, windowEnd: timings.Sunrise };
    }
    if (now >= sunrise && now < dhuhr) {
      return { activeKey: 'Sunrise', nextKey: 'Dhuhr', nextTime: dhuhr, windowStart: timings.Sunrise, windowEnd: timings.Dhuhr };
    }
    if (now >= dhuhr && now < asr) {
      return { activeKey: 'Dhuhr', nextKey: 'Asr', nextTime: asr, windowStart: timings.Dhuhr, windowEnd: timings.Asr };
    }
    if (now >= asr && now < maghrib) {
      return { activeKey: 'Asr', nextKey: 'Maghrib', nextTime: maghrib, windowStart: timings.Asr, windowEnd: timings.Maghrib };
    }
    if (now >= maghrib && now < isha) {
      return { activeKey: 'Maghrib', nextKey: 'Isha', nextTime: isha, windowStart: timings.Maghrib, windowEnd: timings.Isha };
    }
    if (now >= isha) {
      return { activeKey: 'Isha', nextKey: 'Fajr', nextTime: nextFajr, windowStart: timings.Isha, windowEnd: timings.Fajr };
    }
    // Before today's Fajr (after midnight) -> Isha / Tahajjud time
    return { activeKey: 'Isha', nextKey: 'Fajr', nextTime: fajr, windowStart: timings.Isha, windowEnd: timings.Fajr };
  }

  function renderSchedule() {
    if (!currentTimings) return;
    const bn = isBn();
    const state = determineWaqtState(currentTimings);
    const activeDef = PRAYER_DEFS.find(p => p.key === state.activeKey);
    const nextDef = PRAYER_DEFS.find(p => p.key === state.nextKey);

    if (activeDef) {
      if (state.activeKey === 'Sunrise') {
        currentWaqtEl.textContent = bn ? 'ইশরাক / চাশত (ফজর শেষ)' : 'Duha / Ishraq (No Fard)';
      } else {
        currentWaqtEl.textContent = bn ? `${activeDef.bn} (${activeDef.en})` : activeDef.en;
      }
    }

    if (waqtWindowEl) {
      waqtWindowEl.textContent = bn
        ? `ওয়াক্তের সময়: ${format12h(state.windowStart)} – ${format12h(state.windowEnd)}`
        : `Waqt Window: ${format12h(state.windowStart)} – ${format12h(state.windowEnd)}`;
    }

    if (nextDef && nextWaqtEl) {
      nextWaqtEl.textContent = `${bn ? nextDef.bn : nextDef.en} (${format12h(currentTimings[state.nextKey])})`;
    }

    if (countdownEl) {
      countdownEl.textContent = formatDuration(state.nextTime - new Date());
    }

    if (localClockEl) {
      localClockEl.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }

    // Render 6 cards
    gridEl.innerHTML = '';
    PRAYER_DEFS.forEach(def => {
      const isActive = def.key === state.activeKey;
      const card = document.createElement('div');
      card.className = `prayer-card${isActive ? ' active-waqt' : ''}`;
      card.innerHTML = `
        <div class="prayer-card-top">
          <div class="prayer-card-name">
            <i class="fa-solid ${def.icon}" style="margin-right: 6px;"></i>
            ${bn ? def.bn : def.en}
          </div>
          ${isActive ? `<span class="waqt-badge-active">${bn ? 'চলমান ওয়াক্ত' : 'Active Now'}</span>` : ''}
        </div>
        <div class="prayer-card-time">${format12h(currentTimings[def.key])}</div>
        <div class="prayer-card-note">${bn ? def.noteBn : def.noteEn}</div>
      `;
      gridEl.appendChild(card);
    });
  }

  function applyPageTextLanguage() {
    const bn = isBn();
    const map = {
      'hero-kicker': bn ? 'দৈনিক নামাজের সময়সূচি ও চলমান ওয়াক্ত' : 'Daily Salah Schedule & Live Waqt Tracker',
      'hero-title-1': bn ? 'নামাজের সময়সূচি ও' : 'Prayer Times &',
      'hero-title-2': bn ? 'চলমান ওয়াক্ত' : 'Current Waqt',
      'hero-sub': bn
        ? 'UjrahTask-এ কাজ করার পাশাপাশি সময়মতো নামাজ আদায় করুন। নিচে আজকের সঠিক নামাজের সময়, চলমান ওয়াক্ত এবং পরবর্তী ওয়াক্তের কাউন্টডাউন দেখুন।'
        : 'Stay mindful of your daily Salah while working on UjrahTask. View accurate prayer timings, the active Waqt, and a live countdown to the next prayer.',
      'active-waqt-label': bn ? 'এখন চলছে' : 'Current Active Waqt',
      'next-prayer-label': bn ? 'পরবর্তী নামাজ' : 'Next Prayer',
      'time-remaining-label': bn ? 'বাকি সময়' : 'Starts in',
      'city-label': bn ? 'শহর নির্বাচন করুন' : 'Select City',
      'madhhab-label': bn ? 'আসর হিসাব (মাযহাব)' : 'Asr Calculation (School)',
      'gps-btn': bn ? 'আমার লোকেশন ব্যবহার করুন' : 'Use My Location'
    };
    Object.keys(map).forEach(k => {
      const el = document.querySelector(`[data-pt="${k}"]`);
      if (el) el.textContent = map[k];
    });
  }

  async function fetchPrayerTimes() {
    const school = schoolSelect ? schoolSelect.value : '1';
    let url = '';
    if (activeCoords) {
      url = `https://api.aladhan.com/v1/timings?latitude=${activeCoords.lat}&longitude=${activeCoords.lon}&method=1&school=${school}`;
    } else {
      const [city, country] = (citySelect ? citySelect.value : 'Dhaka|Bangladesh').split('|');
      if (locationLabelEl) locationLabelEl.textContent = `${city}, ${country}`;
      url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=1&school=${school}`;
    }

    try {
      const res = await fetch(url);
      const json = await res.json();
      if (json && json.code === 200 && json.data) {
        currentTimings = json.data.timings;
        const gDate = json.data.date?.gregorian?.date || '';
        const h = json.data.date?.hijri;
        if (gregorianEl && gDate) gregorianEl.textContent = json.data.date.readable || gDate;
        if (hijriEl && h) hijriEl.textContent = `${h.day} ${h.month?.en || ''} ${h.year} AH`;

        renderSchedule();
        if (timerInterval) clearInterval(timerInterval);
        timerInterval = setInterval(renderSchedule, 1000);
      }
    } catch (err) {
      console.error('[Prayer Times Error]:', err);
      if (currentWaqtEl) currentWaqtEl.textContent = 'Unable to load';
    }
  }

  if (citySelect) {
    citySelect.addEventListener('change', () => {
      activeCoords = null;
      fetchPrayerTimes();
    });
  }

  if (schoolSelect) {
    schoolSelect.addEventListener('change', fetchPrayerTimes);
  }

  if (gpsBtn) {
    gpsBtn.addEventListener('click', () => {
      if (!navigator.geolocation) return;
      gpsBtn.disabled = true;
      navigator.geolocation.getCurrentPosition(
        pos => {
          activeCoords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
          if (locationLabelEl) locationLabelEl.textContent = `GPS (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`;
          gpsBtn.disabled = false;
          fetchPrayerTimes();
        },
        () => {
          gpsBtn.disabled = false;
        }
      );
    });
  }

  document.addEventListener('ujrah:langchange', () => {
    applyPageTextLanguage();
    renderSchedule();
  });

  // Default to English on prayer-times.html unless user explicitly chose BN
  document.addEventListener('DOMContentLoaded', () => {
    if (!localStorage.getItem('ujrah_lang') && window.ujrahI18n) {
      window.ujrahI18n.setLang('en');
    }
    applyPageTextLanguage();
    fetchPrayerTimes();
  });
})();
