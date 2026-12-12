(() => {
  'use strict';

  // ===== DATA =====
  const PRAYER_NAMES = ["Imsak", "Gunes", "Ogle", "Ikindi", "Aksam", "Yatsi"];
  const PRAYER_DISPLAY = {
    Imsak: "İmsak",
    Gunes: "Güneş",
    Ogle: "Öğle",
    Ikindi: "İkindi",
    Aksam: "Akşam",
    Yatsi: "Yatsı"
  };

  // 81 Turkish provinces — top 3 popular cities first, then remaining sorted A-Z
  const CITIES = [
    { name: "İzmir", key: "Izmir" },
    { name: "İstanbul", key: "Istanbul" },
    { name: "Ankara", key: "Ankara" },
    { name: "Adana", key: "Adana" },
    { name: "Adıyaman", key: "Adiyaman" },
    { name: "Afyonkarahisar", key: "Afyonkarahisar" },
    { name: "Ağrı", key: "Agri" },
    { name: "Aksaray", key: "Aksaray" },
    { name: "Amasya", key: "Amasya" },
    { name: "Antalya", key: "Antalya" },
    { name: "Ardahan", key: "Ardahan" },
    { name: "Artvin", key: "Artvin" },
    { name: "Aydın", key: "Aydin" },
    { name: "Balıkesir", key: "Balikesir" },
    { name: "Bartın", key: "Bartin" },
    { name: "Batman", key: "Batman" },
    { name: "Bayburt", key: "Bayburt" },
    { name: "Bilecik", key: "Bilecik" },
    { name: "Bingöl", key: "Bingol" },
    { name: "Bitlis", key: "Bitlis" },
    { name: "Bolu", key: "Bolu" },
    { name: "Burdur", key: "Burdur" },
    { name: "Bursa", key: "Bursa" },
    { name: "Çanakkale", key: "Canakkale" },
    { name: "Çankırı", key: "Cankiri" },
    { name: "Çorum", key: "Corum" },
    { name: "Denizli", key: "Denizli" },
    { name: "Diyarbakır", key: "Diyarbakir" },
    { name: "Düzce", key: "Duzce" },
    { name: "Edirne", key: "Edirne" },
    { name: "Elazığ", key: "Elazig" },
    { name: "Erzincan", key: "Erzincan" },
    { name: "Erzurum", key: "Erzurum" },
    { name: "Eskişehir", key: "Eskisehir" },
    { name: "Gaziantep", key: "Gaziantep" },
    { name: "Giresun", key: "Giresun" },
    { name: "Gümüşhane", key: "Gumushane" },
    { name: "Hatay", key: "Hatay" },
    { name: "Hakkari", key: "Hakkari" },
    { name: "Iğdır", key: "Igdir" },
    { name: "Isparta", key: "Isparta" },
    { name: "Kahramanmaraş", key: "Kahramanmaras" },
    { name: "Karabük", key: "Karabuk" },
    { name: "Karaman", key: "Karaman" },
    { name: "Kars", key: "Kars" },
    { name: "Kastamonu", key: "Kastamonu" },
    { name: "Kayseri", key: "Kayseri" },
    { name: "Kırıkkale", key: "Kirikkale" },
    { name: "Kırklareli", key: "Kirklareli" },
    { name: "Kırşehir", key: "Kirsehir" },
    { name: "Kilis", key: "Kilis" },
    { name: "Kocaeli", key: "Kocaeli" },
    { name: "Konya", key: "Konya" },
    { name: "Kütahya", key: "Kutahya" },
    { name: "Malatya", key: "Malatya" },
    { name: "Manisa", key: "Manisa" },
    { name: "Mardin", key: "Mardin" },
    { name: "Mersin", key: "Mersin" },
    { name: "Muğla", key: "Mugla" },
    { name: "Muş", key: "Mus" },
    { name: "Nevşehir", key: "Nevsehir" },
    { name: "Niğde", key: "Nigde" },
    { name: "Ordu", key: "Ordu" },
    { name: "Osmaniye", key: "Osmaniye" },
    { name: "Rize", key: "Rize" },
    { name: "Sakarya", key: "Sakarya" },
    { name: "Samsun", key: "Samsun" },
    { name: "Şanlıurfa", key: "Sanliurfa" },
    { name: "Siirt", key: "Siirt" },
    { name: "Sinop", key: "Sinop" },
    { name: "Şırnak", key: "Sirnak" },
    { name: "Sivas", key: "Sivas" },
    { name: "Tekirdağ", key: "Tekirdag" },
    { name: "Tokat", key: "Tokat" },
    { name: "Trabzon", key: "Trabzon" },
    { name: "Tunceli", key: "Tunceli" },
    { name: "Uşak", key: "Usak" },
    { name: "Van", key: "Van" },
    { name: "Yalova", key: "Yalova" },
    { name: "Yozgat", key: "Yozgat" },
    { name: "Zonguldak", key: "Zonguldak" }
  ];

  const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
  const SVG_NS = "http://www.w3.org/2000/svg";

  // ===== STATE =====
  let selectedCity = CITIES[0];
  let currentTimes = null;
  let hijriStr = "-- ------ ----";
  let isDarkMode = false;
  let loadedDayKey = null;
  let cachedMonthData = {};
  let isLoadingData = false;
  let lastIsNightTime = null;
  let activeLoadToken = 0;

  function getNow() {
    return new Date();
  }

  function formatDayKey(dateObj) {
    const dayPad = String(dateObj.getDate()).padStart(2, '0');
    const monthPad = String(dateObj.getMonth() + 1).padStart(2, '0');
    const yearStr = String(dateObj.getFullYear());
    return `${dayPad}-${monthPad}-${yearStr}`;
  }

  // Celestial Horizon Orbit Math (Quadratic Bezier: P0=(20,38), P1=(160,8), P2=(300,38))
  const WAYPOINT_T = {
    Imsak: 0.00,
    Gunes: 0.20,
    Ogle: 0.40,
    Ikindi: 0.60,
    Aksam: 0.80,
    Yatsi: 1.00
  };

  function getBezierPoint(t) {
    t = Math.max(0, Math.min(1, t));
    const x = (1 - t) * (1 - t) * 20 + 2 * (1 - t) * t * 160 + t * t * 300;
    const y = (1 - t) * (1 - t) * 38 + 2 * (1 - t) * t * 8 + t * t * 38;
    return { x, y };
  }

  function parseTime(timeStr, dateObj) {
    if (!timeStr || !TIME_RE.test(timeStr)) return new Date(dateObj);
    const [h, m] = timeStr.split(':').map(Number);
    const d = new Date(dateObj);
    d.setHours(h, m, 0, 0);
    return d;
  }

  function cleanTime(s) {
    if (typeof s !== 'string') return null;
    const token = s.split(' ')[0].trim();
    return TIME_RE.test(token) ? token : null;
  }

  function isValidDayEntry(entry) {
    if (!entry || typeof entry !== 'object') return false;
    return PRAYER_NAMES.every((p) => typeof entry[p] === 'string' && TIME_RE.test(entry[p]));
  }

  function cacheKey() {
    return `ezanTimings_${selectedCity.key}_V4`;
  }

  const TR_HIJRI_MONTHS_BY_NUM = [
    "", "Muharrem", "Safer", "Rebiülevvel", "Rebiülahir",
    "Cemaziyelevvel", "Cemaziyelahir", "Recep", "Şaban",
    "Ramazan", "Şevval", "Zilkade", "Zilhicce"
  ];

  function getTrHijriMonth(hMonth) {
    if (!hMonth || typeof hMonth !== 'object') return "";
    const num = parseInt(hMonth.number, 10);
    if (num >= 1 && num <= 12) return TR_HIJRI_MONTHS_BY_NUM[num];
    const en = typeof hMonth.en === 'string' ? hMonth.en : "";
    const map = {
      "Muharram": "Muharrem", "Safar": "Safer", "Rabi' al-Awwal": "Rebiülevvel",
      "Rabi' al-Thani": "Rebiülahir", "Jumada al-Ula": "Cemaziyelevvel",
      "Jumada al-Akhirah": "Cemaziyelahir", "Rajab": "Recep", "Sha'ban": "Şaban",
      "Ramadan": "Ramazan", "Shawwal": "Şevval", "Dhu al-Qi'dah": "Zilkade",
      "Dhu al-Hijjah": "Zilhicce", "Muḥarram": "Muharrem", "Rabīʿ al-awwal": "Rebiülevvel",
      "Rabīʿ al-thānī": "Rebiülahir", "Ṣafar": "Safer", "Jumādā al-ūlā": "Cemaziyelevvel",
      "Jumādā al-ākhirah": "Cemaziyelahir", "Rajab": "Recep", "Shaʿbān": "Şaban",
      "Ramaḍān": "Ramazan", "Shawwāl": "Şevval", "Dhū al-Qaʿdah": "Zilkade", "Dhū al-Ḥijjah": "Zilhicce"
    };
    return map[en] || en;
  }

  function buildDayEntry(timings, hijri) {
    if (!timings || typeof timings !== 'object') return null;
    const entry = {
      Imsak: cleanTime(timings.Fajr),
      Gunes: cleanTime(timings.Sunrise),
      Ogle: cleanTime(timings.Dhuhr),
      Ikindi: cleanTime(timings.Asr),
      Aksam: cleanTime(timings.Maghrib),
      Yatsi: cleanTime(timings.Isha),
      hijri: "-- ------ ----"
    };
    if (!isValidDayEntry(entry)) return null;
    if (hijri && typeof hijri === 'object') {
      const day = typeof hijri.day === 'string' || typeof hijri.day === 'number' ? String(hijri.day) : "";
      const trMonth = getTrHijriMonth(hijri.month);
      const year = typeof hijri.year === 'string' || typeof hijri.year === 'number' ? String(hijri.year) : "";
      const formatted = `${day} ${trMonth} ${year}`.trim();
      if (formatted) entry.hijri = formatted;
    }
    return entry;
  }

  function hideOfflineOverlay() {
    const overlay = document.getElementById('offline-overlay');
    if (!overlay) return;
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
  }

  function showOfflineOverlay() {
    const overlay = document.getElementById('offline-overlay');
    if (!overlay) return;
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
  }

  // Load data with 30-day offline support
  async function loadData() {
    const loadToken = ++activeLoadToken;
    const cityKeySnapshot = selectedCity.key;
    isLoadingData = true;

    const realNow = getNow();
    const fDay = formatDayKey(realNow);
    const yearStr = String(realNow.getFullYear());

    let storedData = {};
    try {
      const stored = localStorage.getItem(cacheKey());
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          Object.keys(parsed).forEach((k) => {
            if (isValidDayEntry(parsed[k])) {
              storedData[k] = parsed[k];
            }
          });
        }
      }
    } catch (e) {
      storedData = {};
    }

    cachedMonthData = { ...storedData };

    // If today is already cached, load it instantly without network delay
    if (storedData[fDay]) {
      currentTimes = storedData[fDay];
      loadedDayKey = fDay;
      if (typeof currentTimes.hijri === 'string' && currentTimes.hijri) {
        hijriStr = currentTimes.hijri;
      }
      hideOfflineOverlay();
      renderUI();
    }

    const fetchOpts = { referrerPolicy: 'no-referrer', credentials: 'omit' };

    try {
      // Fetch full calendar for the current month
      const res = await fetch(
        `https://api.aladhan.com/v1/calendarByCity?city=${encodeURIComponent(cityKeySnapshot)}&country=Turkey&method=13&month=${realNow.getMonth() + 1}&year=${yearStr}`,
        fetchOpts
      );
      if (!res.ok) throw new Error("Calendar fetch failed");
      const json = await res.json();

      if (loadToken !== activeLoadToken || selectedCity.key !== cityKeySnapshot) return;

      if (json && Array.isArray(json.data)) {
        json.data.forEach((item) => {
          const dayKey = item?.date?.gregorian?.date;
          if (typeof dayKey !== 'string') return;
          const entry = buildDayEntry(item.timings, item?.date?.hijri);
          if (entry) {
            storedData[dayKey] = entry;
          }
        });

        cachedMonthData = { ...storedData };
        try {
          localStorage.setItem(cacheKey(), JSON.stringify(storedData));
        } catch (e) {}

        if (storedData[fDay]) {
          currentTimes = storedData[fDay];
          loadedDayKey = fDay;
          hijriStr = typeof currentTimes.hijri === 'string' ? currentTimes.hijri : "-- ------ ----";
          hideOfflineOverlay();
          renderUI();
        }
      }
    } catch (err) {
      if (loadToken !== activeLoadToken || selectedCity.key !== cityKeySnapshot) return;

      // If calendar API fails, try daily timings fallback
      if (!currentTimes) {
        try {
          const fallbackRes = await fetch(
            `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(cityKeySnapshot)}&country=Turkey&method=13`,
            fetchOpts
          );
          if (!fallbackRes.ok) throw new Error("Fallback failed");
          const fallbackJson = await fallbackRes.json();

          if (loadToken !== activeLoadToken || selectedCity.key !== cityKeySnapshot) return;

          const entry = buildDayEntry(fallbackJson?.data?.timings, fallbackJson?.data?.date?.hijri);
          if (!entry) throw new Error("Invalid prayer data");

          currentTimes = entry;
          loadedDayKey = fDay;
          hijriStr = entry.hijri;

          storedData[fDay] = entry;
          cachedMonthData[fDay] = entry;
          try {
            localStorage.setItem(cacheKey(), JSON.stringify(storedData));
          } catch (e) {}

          hideOfflineOverlay();
          renderUI();
        } catch (fallbackErr) {
          if (loadToken !== activeLoadToken || selectedCity.key !== cityKeySnapshot) return;
          if (!currentTimes) {
            showOfflineOverlay();
          }
        }
      }
    } finally {
      if (loadToken === activeLoadToken) {
        isLoadingData = false;
      }
    }
  }

  function renderUI() {
    const realNow = getNow();
    document.getElementById('hijri-date').textContent = hijriStr;
    const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    const days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
    document.getElementById('gregorian-date').textContent = `${realNow.getDate()} ${months[realNow.getMonth()]} ${realNow.getFullYear()}, ${days[realNow.getDay()]}`;

    initArc();
    renderList();
    update();
  }

  function initArc() {
    const waypointsEl = document.getElementById('celestial-waypoints');
    if (!waypointsEl) return;
    waypointsEl.replaceChildren();

    PRAYER_NAMES.forEach((p) => {
      const t = WAYPOINT_T[p];
      const { x, y } = getBezierPoint(t);

      const circle = document.createElementNS(SVG_NS, "circle");
      circle.setAttribute("id", `svg-node-${p}`);
      circle.setAttribute("cx", String(x));
      circle.setAttribute("cy", String(y));
      circle.setAttribute("r", "3.5");
      circle.setAttribute("class", "node-circle");

      waypointsEl.appendChild(circle);
    });
  }

  function renderList() {
    const container = document.getElementById('prayer-list-container');
    if (!container || !currentTimes) return;
    container.replaceChildren();

    PRAYER_NAMES.forEach((p) => {
      const row = document.createElement('div');
      row.id = `list-row-${p}`;
      row.className = 'glass-panel rounded-2xl px-4 py-2.5 sm:py-3 flex justify-between items-center transition-all';

      const leftGroup = document.createElement('div');
      leftGroup.className = 'flex items-center gap-2.5';

      const nameSpan = document.createElement('span');
      nameSpan.id = `list-name-${p}`;
      nameSpan.className = 'text-big font-black tracking-wide uppercase';
      nameSpan.style.color = 'var(--text-muted)';
      nameSpan.textContent = PRAYER_DISPLAY[p];

      const badgeSpan = document.createElement('span');
      badgeSpan.id = `list-badge-${p}`;
      badgeSpan.className = 'status-badge hidden';

      leftGroup.appendChild(nameSpan);
      leftGroup.appendChild(badgeSpan);

      const timeSpan = document.createElement('span');
      timeSpan.id = `list-time-${p}`;
      timeSpan.className = 'text-huge font-black tabular-nums outfit-font';
      timeSpan.style.color = 'var(--text-main)';
      timeSpan.textContent = currentTimes[p];

      row.appendChild(leftGroup);
      row.appendChild(timeSpan);
      container.appendChild(row);
    });
  }

  function update() {
    const now = getNow();
    const todayKey = formatDayKey(now);
    if (loadedDayKey && todayKey !== loadedDayKey && !isLoadingData) {
      loadData();
      return;
    }

    if (!currentTimes) return;

    document.getElementById('digital-clock').textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    let nextPrayer = "Imsak";
    let nextDate = null;
    let prevPrayer = "Yatsi";
    let prevDate = null;

    const dates = {};
    PRAYER_NAMES.forEach((p) => {
      dates[p] = parseTime(currentTimes[p], now);
    });

    for (let i = 0; i < PRAYER_NAMES.length; i++) {
      const p = PRAYER_NAMES[i];
      if (now < dates[p]) {
        nextPrayer = p;
        nextDate = dates[p];
        prevPrayer = i === 0 ? "Yatsi" : PRAYER_NAMES[i - 1];
        prevDate = i === 0
          ? parseTime(currentTimes.Yatsi, new Date(now.getTime() - 86400000))
          : dates[prevPrayer];
        break;
      }
    }

    if (!nextDate) {
      nextPrayer = "Imsak";
      const tmrw = new Date(now.getTime() + 86400000);
      const tmrwKey = formatDayKey(tmrw);
      const tmrwImsak = (cachedMonthData[tmrwKey] && cachedMonthData[tmrwKey].Imsak) || currentTimes.Imsak;
      nextDate = parseTime(tmrwImsak, tmrw);
      prevPrayer = "Yatsi";
      prevDate = dates.Yatsi;
    }

    const diffMs = nextDate.getTime() - now.getTime();
    const totalSec = Math.max(0, Math.floor(diffMs / 1000));
    document.getElementById('upcoming-prayer-name').textContent = PRAYER_DISPLAY[nextPrayer];
    document.getElementById('target-prayer-time').textContent = `Sonraki Vakit: ${String(nextDate.getHours()).padStart(2, '0')}:${String(nextDate.getMinutes()).padStart(2, '0')}`;
    document.getElementById('hour-value').textContent = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    document.getElementById('minute-value').textContent = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    document.getElementById('second-value').textContent = String(totalSec % 60).padStart(2, '0');

    PRAYER_NAMES.forEach((p) => {
      const node = document.getElementById(`svg-node-${p}`);
      const row = document.getElementById(`list-row-${p}`);
      const nameEl = document.getElementById(`list-name-${p}`);
      const timeEl = document.getElementById(`list-time-${p}`);
      const badgeEl = document.getElementById(`list-badge-${p}`);

      if (!row) return;

      if (p === nextPrayer) {
        if (node) node.classList.add('active');
        row.classList.remove('glass-panel');
        row.classList.add('glass-active');
        nameEl.style.color = 'var(--accent)';
        timeEl.style.color = 'var(--text-main)';
        row.style.opacity = '1';
        if (badgeEl) {
          badgeEl.className = 'status-badge active';
          badgeEl.textContent = 'Sıradaki Vakit';
        }
      } else {
        if (node) node.classList.remove('active');
        row.classList.add('glass-panel');
        row.classList.remove('glass-active');
        nameEl.style.color = 'var(--text-muted)';
        timeEl.style.color = 'var(--text-main)';

        const isPassed = now > dates[p];
        row.style.opacity = isPassed ? '0.72' : '1';
        if (badgeEl) {
          if (isPassed) {
            badgeEl.className = 'status-badge passed';
            badgeEl.textContent = '✓ Geçti';
          } else {
            badgeEl.className = 'status-badge hidden';
          }
        }
      }
    });

    // Celestial Sun/Moon Orb Position along Horizon Bezier Track
    const totalPeriod = nextDate.getTime() - prevDate.getTime();
    const elapsed = now.getTime() - prevDate.getTime();
    const progress = totalPeriod > 0 ? Math.max(0, Math.min(1, elapsed / totalPeriod)) : 0;
    const tStart = WAYPOINT_T[prevPrayer];
    const tEnd = WAYPOINT_T[nextPrayer];
    let currentT;
    if (prevPrayer === "Yatsi" && nextPrayer === "Imsak") {
      currentT = 1.0 - progress;
    } else {
      currentT = tStart + ((tEnd - tStart) * progress);
    }
    const { x, y } = getBezierPoint(currentT);
    const orb = document.getElementById('celestial-orb');
    if (orb) {
      orb.setAttribute('transform', `translate(${x}, ${y})`);
    }

    const isNightTime = now < dates.Gunes || now >= dates.Aksam;
    if (isNightTime !== lastIsNightTime) {
      lastIsNightTime = isNightTime;
      const moonEl = document.getElementById('celestial-moon');
      const sunEl = document.getElementById('celestial-sun');
      if (moonEl && sunEl) {
        moonEl.classList.toggle('hidden', !isNightTime);
        sunEl.classList.toggle('hidden', isNightTime);
      }
    }
  }

  // ===== THEME =====
  function toggleTheme(save = true) {
    if (save && navigator.vibrate) navigator.vibrate(10);
    isDarkMode = !isDarkMode;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (themeMeta) themeMeta.setAttribute('content', '#090d16');
      document.getElementById('theme-icon-light').classList.add('hidden');
      document.getElementById('theme-icon-dark').classList.remove('hidden');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeMeta) themeMeta.setAttribute('content', '#f8fafc');
      document.getElementById('theme-icon-light').classList.remove('hidden');
      document.getElementById('theme-icon-dark').classList.add('hidden');
    }
    if (save) {
      try {
        localStorage.setItem('ezanTheme', isDarkMode ? 'dark' : 'light');
      } catch (e) {}
    }
  }

  // ===== CITY PICKER =====
  let citySheet;
  let cityPanel;
  let cityBackdrop;
  let citySearch;
  let cityListEl;
  let noResults;
  let citySelectorBtn;
  let cityNameDisplay;
  let sheetOpen = false;

  function openCitySheet() {
    if (navigator.vibrate) navigator.vibrate(10);
    sheetOpen = true;
    citySheet.classList.add('visible');
    requestAnimationFrame(() => {
      cityPanel.classList.add('open');
    });
    citySelectorBtn.classList.add('open');
    citySelectorBtn.setAttribute('aria-expanded', 'true');
    citySearch.value = '';
    renderCityList('');
    setTimeout(() => citySearch.focus(), 350);
  }

  function closeCitySheet() {
    sheetOpen = false;
    cityPanel.classList.remove('open');
    citySelectorBtn.classList.remove('open');
    citySelectorBtn.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      citySheet.classList.remove('visible');
    }, 350);
  }

  function normalizeTrSearch(str) {
    return str
      .toLocaleLowerCase('tr-TR')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c');
  }

  function createCheckmarkSvg() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'checkmark w-5 h-5');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');

    const polyline = document.createElementNS(SVG_NS, 'polyline');
    polyline.setAttribute('points', '20 6 9 17 4 12');
    svg.appendChild(polyline);
    return svg;
  }

  function renderCityList(filter) {
    const q = normalizeTrSearch(filter.trim());
    const filtered = q
      ? CITIES.filter((c) => normalizeTrSearch(c.name).includes(q))
      : CITIES;

    cityListEl.replaceChildren();

    if (filtered.length === 0) {
      noResults.style.display = 'block';
      return;
    }
    noResults.style.display = 'none';

    filtered.forEach((city, index) => {
      if (!q && index === 3) {
        const divider = document.createElement('div');
        divider.className = 'city-divider';
        cityListEl.appendChild(divider);
      }

      const item = document.createElement('div');
      const isSelected = city.key === selectedCity.key;
      item.className = 'city-item' + (isSelected ? ' selected' : '');
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', isSelected ? 'true' : 'false');

      const label = document.createElement('span');
      label.textContent = city.name;

      item.appendChild(label);
      item.appendChild(createCheckmarkSvg());
      item.addEventListener('click', () => selectCity(city));
      cityListEl.appendChild(item);
    });
  }

  async function selectCity(city) {
    if (navigator.vibrate) navigator.vibrate(15);
    if (city.key === selectedCity.key) {
      closeCitySheet();
      return;
    }

    selectedCity = city;
    try {
      localStorage.setItem('ezanSelectedCity', JSON.stringify(city));
    } catch (e) {}

    // Animate city name change
    cityNameDisplay.classList.add('changing');
    setTimeout(() => {
      cityNameDisplay.textContent = city.name.toLocaleUpperCase('tr-TR');
      document.title = `Ezan Vakitleri — ${city.name}`;
      cityNameDisplay.classList.remove('changing');
    }, 200);

    closeCitySheet();

    // Reset and reload data
    currentTimes = null;
    loadedDayKey = null;
    cachedMonthData = {};
    hijriStr = "-- ------ ----";
    document.getElementById('hijri-date').textContent = hijriStr;
    document.getElementById('prayer-list-container').replaceChildren();
    document.getElementById('upcoming-prayer-name').textContent = '--';
    document.getElementById('target-prayer-time').textContent = 'Sonraki Vakit: --:--';

    await loadData();
    update();
  }

  // ===== INIT =====
  window.addEventListener('DOMContentLoaded', () => {
    citySheet = document.getElementById('city-sheet');
    cityPanel = document.getElementById('city-panel');
    cityBackdrop = document.getElementById('city-backdrop');
    citySearch = document.getElementById('city-search');
    cityListEl = document.getElementById('city-list');
    noResults = document.getElementById('no-results');
    citySelectorBtn = document.getElementById('city-selector-btn');
    cityNameDisplay = document.getElementById('city-name-display');

    document.getElementById('theme-switch').addEventListener('click', () => toggleTheme(true));
    citySelectorBtn.addEventListener('click', openCitySheet);
    cityBackdrop.addEventListener('click', closeCitySheet);
    citySearch.addEventListener('input', (e) => renderCityList(e.target.value));

    const offlineReloadBtn = document.getElementById('offline-reload-btn');
    if (offlineReloadBtn) {
      offlineReloadBtn.addEventListener('click', () => window.location.reload());
    }

    // Swipe down to close (touch gesture)
    let touchStartY = 0;
    cityPanel.addEventListener('touchstart', (e) => {
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    cityPanel.addEventListener('touchend', (e) => {
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (dy > 80) closeCitySheet();
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sheetOpen) closeCitySheet();
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        const todayKey = formatDayKey(getNow());
        if (todayKey !== loadedDayKey && !isLoadingData) {
          loadData();
        } else {
          update();
        }
      }
    });

    // Load saved theme or honor OS dark preference on first launch
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem('ezanTheme');
    } catch (e) {}

    if (savedTheme === 'dark' || (savedTheme === null && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      toggleTheme(false);
    }

    // Load saved city (validated against CITIES)
    try {
      const rawCity = localStorage.getItem('ezanSelectedCity');
      if (rawCity) {
        const parsedCity = JSON.parse(rawCity);
        const validCity = parsedCity && typeof parsedCity.key === 'string'
          ? CITIES.find((c) => c.key === parsedCity.key)
          : null;
        if (validCity) {
          selectedCity = validCity;
          cityNameDisplay.textContent = validCity.name.toLocaleUpperCase('tr-TR');
          document.title = `Ezan Vakitleri — ${validCity.name}`;
        }
      }
    } catch (e) {}

    renderCityList('');

    loadData().then(() => {
      update();
      setInterval(update, 1000);
    });

    // ===== SERVICE WORKER + UPDATE DETECTION =====
    const updateBanner = document.getElementById('update-banner');
    const updateReloadBtn = document.getElementById('update-reload-btn');
    const updateDismissBtn = document.getElementById('update-dismiss-btn');

    if ('serviceWorker' in navigator) {
      let swRegistration = null;

      function showUpdateBanner() {
        if (updateBanner) updateBanner.classList.add('show');
      }

      if (updateReloadBtn) {
        updateReloadBtn.addEventListener('click', () => {
          if (swRegistration && swRegistration.waiting) {
            swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      }

      if (updateDismissBtn) {
        updateDismissBtn.addEventListener('click', () => {
          if (updateBanner) updateBanner.classList.remove('show');
        });
      }

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });

      navigator.serviceWorker.register('./sw.js').then((reg) => {
        swRegistration = reg;
        if (reg.waiting) {
          showUpdateBanner();
        }

        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              showUpdateBanner();
            }
          });
        });

        setInterval(() => reg.update(), 60 * 60 * 1000);
      }).catch(() => {});
    }
  });
})();
