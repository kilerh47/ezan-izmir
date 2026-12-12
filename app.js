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

  const THEMES = [
    { id: "krem", name: "Zümrüt Krem", desc: "Sıcak kağıt ve koyu yeşil", themeColor: "#f6f2e9" },
    { id: "lacivert", name: "Gece Mavisi", desc: "Koyu lacivert ve altın sarısı", themeColor: "#101b2d" },
    { id: "bordo", name: "Gül & Bordo", desc: "Açık pembe zemin ve bordo", themeColor: "#faf2f2" },
    { id: "turkuaz", name: "İznik Çini", desc: "Ferah açık mavi ve turkuaz", themeColor: "#eef6f8" },
    { id: "gece", name: "Koyu Taş", desc: "Göz yormayan koyu taş ve yeşil", themeColor: "#141311" }
  ];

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

  const WAYPOINT_T = {
    Imsak: 0.00,
    Gunes: 0.20,
    Ogle: 0.40,
    Ikindi: 0.60,
    Aksam: 0.80,
    Yatsi: 1.00
  };

  // ===== STATE =====
  let selectedCity = CITIES[0];
  let currentThemeId = "krem";
  let currentTimes = null;
  let hijriStr = "-- ------ ----";
  let loadedDayKey = null;
  let cachedMonthData = {};
  let isLoadingData = false;
  let lastIsNightTime = null;
  let activeLoadToken = 0;
  let activeTab = "vakitler";
  let currentHijriYear = null;
  let currentHijriMonth = null;
  let ramazanDays = null;
  let ramazanLoadedCity = null;
  let ramazanLoadToken = 0;

  function getNow() {
    return new Date();
  }

  function formatDayKey(dateObj) {
    const dayPad = String(dateObj.getDate()).padStart(2, '0');
    const monthPad = String(dateObj.getMonth() + 1).padStart(2, '0');
    const yearStr = String(dateObj.getFullYear());
    return `${dayPad}-${monthPad}-${yearStr}`;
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
      const mNum = parseInt(hijri.month?.number, 10);
      const yNum = parseInt(hijri.year, 10);
      if (mNum >= 1 && mNum <= 12) entry.hijriMonthNum = mNum;
      if (yNum >= 1400 && yNum <= 1600) entry.hijriYearNum = yNum;
    }
    return entry;
  }

  function setOfflineOverlayVisible(visible) {
    const overlay = document.getElementById('offline-overlay');
    if (!overlay) return;
    overlay.classList.toggle('hidden', !visible);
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

    if (storedData[fDay]) {
      currentTimes = storedData[fDay];
      loadedDayKey = fDay;
      if (typeof currentTimes.hijri === 'string' && currentTimes.hijri) {
        hijriStr = currentTimes.hijri;
      }
      if (currentTimes.hijriMonthNum) currentHijriMonth = currentTimes.hijriMonthNum;
      if (currentTimes.hijriYearNum) currentHijriYear = currentTimes.hijriYearNum;
      setOfflineOverlayVisible(false);
      renderUI();
    }

    const fetchOpts = { referrerPolicy: 'no-referrer', credentials: 'omit' };

    try {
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
          if (currentTimes.hijriMonthNum) currentHijriMonth = currentTimes.hijriMonthNum;
          if (currentTimes.hijriYearNum) currentHijriYear = currentTimes.hijriYearNum;
          setOfflineOverlayVisible(false);
          renderUI();
        }
      }
    } catch (err) {
      if (loadToken !== activeLoadToken || selectedCity.key !== cityKeySnapshot) return;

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
          if (entry.hijriMonthNum) currentHijriMonth = entry.hijriMonthNum;
          if (entry.hijriYearNum) currentHijriYear = entry.hijriYearNum;

          storedData[fDay] = entry;
          cachedMonthData[fDay] = entry;
          try {
            localStorage.setItem(cacheKey(), JSON.stringify(storedData));
          } catch (e) {}

          setOfflineOverlayVisible(false);
          renderUI();
        } catch (fallbackErr) {
          if (loadToken !== activeLoadToken || selectedCity.key !== cityKeySnapshot) return;
          if (!currentTimes) {
            setOfflineOverlayVisible(true);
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

    initTrack();
    renderList();
    update();
  }

  function initTrack() {
    const ticksEl = document.getElementById('day-track-ticks');
    if (!ticksEl) return;
    ticksEl.replaceChildren();

    PRAYER_NAMES.forEach((p) => {
      const x = 14 + WAYPOINT_T[p] * 292;
      const circle = document.createElementNS(SVG_NS, "circle");
      circle.setAttribute("id", `track-tick-${p}`);
      circle.setAttribute("cx", String(x));
      circle.setAttribute("cy", "14");
      circle.setAttribute("r", "2.5");
      circle.setAttribute("class", "track-tick");
      ticksEl.appendChild(circle);
    });
  }

  function createRowCheckSvg(id) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.id = id;
    svg.setAttribute("class", "prayer-check hidden");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const polyline = document.createElementNS(SVG_NS, "polyline");
    polyline.setAttribute("points", "20 6 9 17 4 12");
    svg.appendChild(polyline);
    return svg;
  }

  function renderList() {
    const container = document.getElementById('prayer-list-container');
    if (!container || !currentTimes) return;
    container.replaceChildren();

    PRAYER_NAMES.forEach((p) => {
      const row = document.createElement('div');
      row.id = `list-row-${p}`;
      row.className = 'prayer-row';

      const leftGroup = document.createElement('div');
      leftGroup.className = 'prayer-left';

      const nameSpan = document.createElement('span');
      nameSpan.id = `list-name-${p}`;
      nameSpan.className = 'prayer-name';
      nameSpan.textContent = PRAYER_DISPLAY[p];

      const statusSpan = document.createElement('span');
      statusSpan.id = `list-status-${p}`;
      statusSpan.className = 'prayer-status hidden';
      statusSpan.textContent = 'Sıradaki';

      const checkSvg = createRowCheckSvg(`list-check-${p}`);

      leftGroup.appendChild(nameSpan);
      leftGroup.appendChild(statusSpan);
      leftGroup.appendChild(checkSvg);

      const timeSpan = document.createElement('span');
      timeSpan.id = `list-time-${p}`;
      timeSpan.className = 'prayer-time';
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

    const isAfterYatsi = !nextDate;
    if (isAfterYatsi) {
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
    document.getElementById('target-prayer-time').textContent = `${String(nextDate.getHours()).padStart(2, '0')}:${String(nextDate.getMinutes()).padStart(2, '0')}`;
    document.getElementById('hour-value').textContent = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    document.getElementById('minute-value').textContent = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    document.getElementById('second-value').textContent = String(totalSec % 60).padStart(2, '0');

    PRAYER_NAMES.forEach((p) => {
      const tick = document.getElementById(`track-tick-${p}`);
      const row = document.getElementById(`list-row-${p}`);
      const statusEl = document.getElementById(`list-status-${p}`);
      const checkEl = document.getElementById(`list-check-${p}`);

      const isActive = p === nextPrayer;
      const isPassed = !isActive && now > dates[p];

      if (row) {
        row.classList.toggle('is-active', isActive);
        row.classList.toggle('is-passed', isPassed);
      }
      if (statusEl) {
        statusEl.classList.toggle('hidden', !isActive);
      }
      if (checkEl) {
        checkEl.classList.toggle('hidden', !isPassed);
      }
      if (tick) {
        tick.classList.toggle('tick-active', isActive);
        tick.classList.toggle('tick-passed', isPassed);
      }
    });

    // Horizontal Day Progress Track with moving Sun (day) / Moon (night)
    const totalPeriod = nextDate.getTime() - prevDate.getTime();
    const elapsed = now.getTime() - prevDate.getTime();
    const progress = totalPeriod > 0 ? Math.max(0, Math.min(1, elapsed / totalPeriod)) : 0;

    let currentT;
    if (prevPrayer === "Yatsi" && nextPrayer === "Imsak") {
      currentT = 1.0 - progress;
    } else {
      const tStart = WAYPOINT_T[prevPrayer];
      const tEnd = WAYPOINT_T[nextPrayer];
      currentT = tStart + ((tEnd - tStart) * progress);
    }

    const trackX = 14 + currentT * 292;
    const fillEl = document.getElementById('day-progress-fill');
    const markerEl = document.getElementById('day-celestial-marker');
    if (fillEl) fillEl.setAttribute('x2', String(trackX));
    if (markerEl) markerEl.setAttribute('transform', `translate(${trackX}, 14)`);

    const isNightTime = now < dates.Gunes || now >= dates.Aksam;
    if (isNightTime !== lastIsNightTime) {
      lastIsNightTime = isNightTime;
      const sunEl = document.getElementById('day-sun-icon');
      const moonEl = document.getElementById('day-moon-icon');
      if (sunEl) sunEl.classList.toggle('hidden', isNightTime);
      if (moonEl) moonEl.classList.toggle('hidden', !isNightTime);
      if (markerEl) {
        markerEl.classList.toggle('is-night', isNightTime);
        markerEl.classList.toggle('is-day', !isNightTime);
      }
    }
  }

  // ===== SHARED CHECKMARK HELPER =====
  function createCheckmarkSvg() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'checkmark');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.75');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const polyline = document.createElementNS(SVG_NS, 'polyline');
    polyline.setAttribute('points', '20 6 9 17 4 12');
    svg.appendChild(polyline);
    return svg;
  }

  // ===== COLOR THEME PICKER =====
  let themeSheet;
  let themePanel;
  let themeBackdrop;
  let themeListEl;
  let themePickerBtn;
  let themeSheetOpen = false;

  function resolveTheme(rawId) {
    if (rawId === 'light') return THEMES[0];
    if (rawId === 'dark') return THEMES[4];
    return THEMES.find((t) => t.id === rawId) || THEMES[0];
  }

  function applyTheme(themeId, save = true) {
    const theme = resolveTheme(themeId);
    currentThemeId = theme.id;
    document.documentElement.setAttribute('data-theme', theme.id);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', theme.themeColor);

    if (themeListEl) {
      renderThemeList();
    }

    if (save) {
      try {
        localStorage.setItem('ezanTheme', theme.id);
      } catch (e) {}
    }
  }

  function renderThemeList() {
    if (!themeListEl) return;
    themeListEl.replaceChildren();

    THEMES.forEach((theme) => {
      const option = document.createElement('div');
      const isSelected = theme.id === currentThemeId;
      option.className = 'theme-option' + (isSelected ? ' selected' : '');
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', isSelected ? 'true' : 'false');

      const swatch = document.createElement('span');
      swatch.className = `theme-swatch swatch-${theme.id}`;
      swatch.setAttribute('aria-hidden', 'true');

      const meta = document.createElement('div');
      meta.className = 'theme-meta';

      const name = document.createElement('span');
      name.className = 'theme-name';
      name.textContent = theme.name;

      const desc = document.createElement('span');
      desc.className = 'theme-desc';
      desc.textContent = theme.desc;

      meta.appendChild(name);
      meta.appendChild(desc);

      option.appendChild(swatch);
      option.appendChild(meta);
      option.appendChild(createCheckmarkSvg());

      option.addEventListener('click', () => {
        if (navigator.vibrate) navigator.vibrate(12);
        applyTheme(theme.id, true);
        closeThemeSheet();
      });

      themeListEl.appendChild(option);
    });
  }

  function openThemeSheet() {
    if (navigator.vibrate) navigator.vibrate(10);
    if (sheetOpen) closeCitySheet();
    themeSheetOpen = true;
    renderThemeList();
    themeSheet.classList.add('visible');
    requestAnimationFrame(() => {
      themePanel.classList.add('open');
    });
    themePickerBtn.setAttribute('aria-expanded', 'true');
  }

  function closeThemeSheet() {
    themeSheetOpen = false;
    themePanel.classList.remove('open');
    themePickerBtn.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      themeSheet.classList.remove('visible');
    }, 320);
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
    if (themeSheetOpen) closeThemeSheet();
    sheetOpen = true;
    citySheet.classList.add('visible');
    requestAnimationFrame(() => {
      cityPanel.classList.add('open');
    });
    citySelectorBtn.classList.add('open');
    citySelectorBtn.setAttribute('aria-expanded', 'true');
    citySearch.value = '';
    renderCityList('');
    setTimeout(() => citySearch.focus(), 320);
  }

  function closeCitySheet() {
    sheetOpen = false;
    cityPanel.classList.remove('open');
    citySelectorBtn.classList.remove('open');
    citySelectorBtn.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      citySheet.classList.remove('visible');
    }, 320);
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

  function renderCityList(filter) {
    const q = normalizeTrSearch(filter.trim());
    const filtered = q
      ? CITIES.filter((c) => normalizeTrSearch(c.name).includes(q))
      : CITIES;

    cityListEl.replaceChildren();
    noResults.classList.toggle('hidden', filtered.length > 0);
    if (filtered.length === 0) return;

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

    cityNameDisplay.classList.add('changing');
    setTimeout(() => {
      cityNameDisplay.textContent = city.name;
      document.title = `Ezan Vakitleri — ${city.name}`;
      cityNameDisplay.classList.remove('changing');
    }, 150);

    closeCitySheet();

    currentTimes = null;
    loadedDayKey = null;
    cachedMonthData = {};
    ramazanDays = null;
    ramazanLoadedCity = null;
    hijriStr = "-- ------ ----";
    document.getElementById('hijri-date').textContent = hijriStr;
    document.getElementById('prayer-list-container').replaceChildren();
    document.getElementById('upcoming-prayer-name').textContent = '--';
    document.getElementById('target-prayer-time').textContent = '--:--';

    await loadData();
    update();
    if (activeTab === 'imsakiye') {
      await loadRamazanData();
    }
  }

  function attachSwipeClose(panelEl, onClose) {
    let startY = 0;
    panelEl.addEventListener('touchstart', (e) => {
      startY = e.touches[0].clientY;
    }, { passive: true });
    panelEl.addEventListener('touchend', (e) => {
      const dy = e.changedTouches[0].clientY - startY;
      if (dy > 80) onClose();
    }, { passive: true });
  }

  // ===== RAMAZAN İMSAKİYESİ & TABS =====
  const SHORT_MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  const SHORT_DAYS = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];

  function parseGregorianKey(key) {
    if (typeof key !== 'string') return null;
    const parts = key.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    const [d, m, y] = parts;
    return new Date(y, m - 1, d);
  }

  function formatShortTrDate(key) {
    const dt = parseGregorianKey(key);
    if (!dt) return key;
    return `${dt.getDate()} ${SHORT_MONTHS[dt.getMonth()]} ${SHORT_DAYS[dt.getDay()]}`;
  }

  function getTargetRamazanYear() {
    let year = currentHijriYear;
    let month = currentHijriMonth;
    if (!year || !month) {
      try {
        const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
          year: 'numeric',
          month: 'numeric'
        }).formatToParts(getNow());
        const yPart = parts.find((p) => p.type === 'year');
        const mPart = parts.find((p) => p.type === 'month');
        if (yPart && mPart) {
          year = parseInt(yPart.value, 10);
          month = parseInt(mPart.value, 10);
        }
      } catch (e) {}
    }
    if (!year || Number.isNaN(year)) year = 1448;
    if (!month || Number.isNaN(month)) month = 1;
    return month > 9 ? year + 1 : year;
  }

  function isValidRamazanList(list) {
    return Array.isArray(list) && list.length >= 28 && list.every((d) =>
      d && typeof d.gDate === 'string' && typeof d.hDay === 'number' &&
      TIME_RE.test(d.Imsak) && TIME_RE.test(d.Aksam) && TIME_RE.test(d.Yatsi)
    );
  }

  async function loadRamazanData() {
    const token = ++ramazanLoadToken;
    const cityKeySnapshot = selectedCity.key;
    const targetYear = getTargetRamazanYear();
    const rCacheKey = `ezanRamazan_${cityKeySnapshot}_${targetYear}_V1`;

    const statusEl = document.getElementById('imsakiye-status');
    const emptyEl = document.getElementById('imsakiye-empty');
    if (emptyEl) emptyEl.classList.add('hidden');
    if (statusEl && (!ramazanDays || ramazanLoadedCity !== cityKeySnapshot)) {
      statusEl.textContent = `${selectedCity.name} için yükleniyor...`;
    }

    try {
      const stored = localStorage.getItem(rCacheKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (isValidRamazanList(parsed)) {
          ramazanDays = parsed;
          ramazanLoadedCity = cityKeySnapshot;
          renderImsakiye(targetYear);
        }
      }
    } catch (e) {}

    try {
      const res = await fetch(
        `https://api.aladhan.com/v1/hijriCalendarByCity/${targetYear}/9?city=${encodeURIComponent(cityKeySnapshot)}&country=Turkey&method=13`,
        { referrerPolicy: 'no-referrer', credentials: 'omit' }
      );
      if (!res.ok) throw new Error("Ramazan fetch failed");
      const json = await res.json();

      if (token !== ramazanLoadToken || selectedCity.key !== cityKeySnapshot) return;
      if (!json || !Array.isArray(json.data)) throw new Error("Invalid Ramazan response");

      const list = [];
      json.data.forEach((item) => {
        const gDate = item?.date?.gregorian?.date;
        const hDay = parseInt(item?.date?.hijri?.day, 10);
        const t = item?.timings;
        const imsak = cleanTime(t?.Fajr);
        const aksam = cleanTime(t?.Maghrib);
        const yatsi = cleanTime(t?.Isha);
        if (typeof gDate === 'string' && hDay >= 1 && hDay <= 30 && imsak && aksam && yatsi) {
          list.push({ gDate, hDay, Imsak: imsak, Aksam: aksam, Yatsi: yatsi });
        }
      });

      if (!isValidRamazanList(list)) throw new Error("Incomplete Ramazan data");

      ramazanDays = list;
      ramazanLoadedCity = cityKeySnapshot;
      try {
        localStorage.setItem(rCacheKey, JSON.stringify(list));
      } catch (e) {}

      renderImsakiye(targetYear);
    } catch (err) {
      if (token !== ramazanLoadToken || selectedCity.key !== cityKeySnapshot) return;
      if (!ramazanDays || ramazanLoadedCity !== cityKeySnapshot) {
        if (statusEl) statusEl.textContent = "Veri alınamadı";
        if (emptyEl) emptyEl.classList.remove('hidden');
        const listEl = document.getElementById('imsakiye-list');
        if (listEl) listEl.replaceChildren();
      }
    }
  }

  function renderImsakiye(targetYear) {
    const listEl = document.getElementById('imsakiye-list');
    const statusEl = document.getElementById('imsakiye-status');
    const yearMetaEl = document.getElementById('imsakiye-year-meta');
    const emptyEl = document.getElementById('imsakiye-empty');
    if (!listEl || !ramazanDays) return;

    if (emptyEl) emptyEl.classList.add('hidden');
    listEl.replaceChildren();

    const now = getNow();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayKey = formatDayKey(now);

    const firstDate = parseGregorianKey(ramazanDays[0].gDate);
    const lastDate = parseGregorianKey(ramazanDays[ramazanDays.length - 1].gDate);
    if (yearMetaEl && firstDate) {
      yearMetaEl.textContent = `${firstDate.getFullYear()} · ${targetYear} Hicri`;
    }

    const todayEntry = ramazanDays.find((d) => d.gDate === todayKey);
    if (statusEl) {
      if (todayEntry) {
        statusEl.textContent = `Ramazan'ın ${todayEntry.hDay}. günü · İmsak ${todayEntry.Imsak} · İftar ${todayEntry.Aksam}`;
      } else if (firstDate && todayMid < firstDate) {
        const daysLeft = Math.ceil((firstDate.getTime() - todayMid.getTime()) / 86400000);
        const startTxt = `${firstDate.getDate()} ${SHORT_MONTHS[firstDate.getMonth()]}`;
        const endTxt = lastDate ? `${lastDate.getDate()} ${SHORT_MONTHS[lastDate.getMonth()]} ${lastDate.getFullYear()}` : '';
        statusEl.textContent = `Ramazan'a ${daysLeft} gün kaldı · ${startTxt} – ${endTxt}`;
      } else {
        statusEl.textContent = `${selectedCity.name} · Diyanet vakitleri`;
      }
    }

    ramazanDays.forEach((day) => {
      const row = document.createElement('div');
      const rowDate = parseGregorianKey(day.gDate);
      const isToday = day.gDate === todayKey;
      const isPassed = !isToday && rowDate && rowDate < todayMid;

      row.className = 'imsakiye-row' + (isToday ? ' is-today' : '') + (isPassed ? ' is-passed' : '');
      row.setAttribute('role', 'listitem');

      const dayCol = document.createElement('div');
      dayCol.className = 'imsakiye-day-col';

      const dayNum = document.createElement('span');
      dayNum.className = 'imsakiye-day-num';
      dayNum.textContent = `${day.hDay}. Gün`;

      const dayDate = document.createElement('span');
      dayDate.className = 'imsakiye-day-date';
      dayDate.textContent = formatShortTrDate(day.gDate);

      dayCol.appendChild(dayNum);
      dayCol.appendChild(dayDate);

      if (isToday || day.hDay === 27) {
        const tag = document.createElement('span');
        tag.className = 'imsakiye-tag';
        tag.textContent = isToday && day.hDay === 27
          ? 'Bugün · Kadir Gecesi'
          : (isToday ? 'Bugün' : 'Kadir Gecesi');
        dayCol.appendChild(tag);
      }

      const imsakEl = document.createElement('span');
      imsakEl.className = 'imsakiye-time';
      imsakEl.textContent = day.Imsak;

      const iftarEl = document.createElement('span');
      iftarEl.className = 'imsakiye-time imsakiye-time--iftar';
      iftarEl.textContent = day.Aksam;

      const yatsiEl = document.createElement('span');
      yatsiEl.className = 'imsakiye-time imsakiye-time--yatsi';
      yatsiEl.textContent = day.Yatsi;

      row.appendChild(dayCol);
      row.appendChild(imsakEl);
      row.appendChild(iftarEl);
      row.appendChild(yatsiEl);
      listEl.appendChild(row);
    });
  }

  function switchTab(tab) {
    activeTab = tab === 'imsakiye' ? 'imsakiye' : 'vakitler';
    const isImsakiye = activeTab === 'imsakiye';

    const vakitlerView = document.getElementById('view-vakitler');
    const imsakiyeView = document.getElementById('view-imsakiye');
    const vakitlerBtn = document.getElementById('tab-btn-vakitler');
    const imsakiyeBtn = document.getElementById('tab-btn-imsakiye');

    if (vakitlerView) vakitlerView.classList.toggle('hidden', isImsakiye);
    if (imsakiyeView) imsakiyeView.classList.toggle('hidden', !isImsakiye);
    if (vakitlerBtn) {
      vakitlerBtn.classList.toggle('is-active', !isImsakiye);
      vakitlerBtn.setAttribute('aria-selected', isImsakiye ? 'false' : 'true');
    }
    if (imsakiyeBtn) {
      imsakiyeBtn.classList.toggle('is-active', isImsakiye);
      imsakiyeBtn.setAttribute('aria-selected', isImsakiye ? 'true' : 'false');
    }

    if (isImsakiye) {
      if (!ramazanDays || ramazanLoadedCity !== selectedCity.key) {
        loadRamazanData().then(() => {
          const todayRow = document.querySelector('.imsakiye-row.is-today');
          if (todayRow) todayRow.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
      } else {
        const todayRow = document.querySelector('.imsakiye-row.is-today');
        if (todayRow) todayRow.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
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

    themeSheet = document.getElementById('theme-sheet');
    themePanel = document.getElementById('theme-panel');
    themeBackdrop = document.getElementById('theme-backdrop');
    themeListEl = document.getElementById('theme-list');
    themePickerBtn = document.getElementById('theme-picker-btn');

    citySelectorBtn.addEventListener('click', openCitySheet);
    cityBackdrop.addEventListener('click', closeCitySheet);
    citySearch.addEventListener('input', (e) => renderCityList(e.target.value));
    attachSwipeClose(cityPanel, closeCitySheet);

    themePickerBtn.addEventListener('click', openThemeSheet);
    themeBackdrop.addEventListener('click', closeThemeSheet);
    attachSwipeClose(themePanel, closeThemeSheet);

    const tabVakitlerBtn = document.getElementById('tab-btn-vakitler');
    const tabImsakiyeBtn = document.getElementById('tab-btn-imsakiye');
    if (tabVakitlerBtn) tabVakitlerBtn.addEventListener('click', () => switchTab('vakitler'));
    if (tabImsakiyeBtn) tabImsakiyeBtn.addEventListener('click', () => switchTab('imsakiye'));

    const offlineReloadBtn = document.getElementById('offline-reload-btn');
    if (offlineReloadBtn) {
      offlineReloadBtn.addEventListener('click', () => window.location.reload());
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (sheetOpen) closeCitySheet();
        if (themeSheetOpen) closeThemeSheet();
      }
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

    // Load saved theme (or default to krem / OS dark on first visit)
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem('ezanTheme');
    } catch (e) {}

    if (savedTheme) {
      applyTheme(savedTheme, false);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('lacivert', false);
    } else {
      applyTheme('krem', false);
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
          cityNameDisplay.textContent = validCity.name;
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
