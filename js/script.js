/* script.js */
document.addEventListener('DOMContentLoaded', () => {
  // --- Element Selectors ---
  const body = document.body;
  const landingSection = document.getElementById('landing');
  const landingContainer = document.getElementById('landing-container');
  const landingSearch = document.getElementById('landing-search');
  const landingGreeting = document.getElementById('landing-greeting');

  const dashboardSection = document.getElementById('dashboard');
  const navTitle = document.getElementById('nav-title');
  const dashSearchTop = document.getElementById('dash-search-top');
  const dashSearchBottom = document.getElementById('dash-search-bottom');

  // Buttons
  const landingSearchButton = document.getElementById('landing-search-button');
  const landingLocateButton = document.getElementById('landing-locate-button');
  const dashSearchTopButton = document.getElementById('dash-search-top-button');
  const dashLocateTopButton = document.getElementById('dash-locate-top-button');
  const dashSearchBottomButton = document.getElementById('dash-search-bottom-button');
  const dashLocateBottomButton = document.getElementById('dash-locate-bottom-button');

  // Notification & Loading Elements
  const overlayContainer = document.getElementById('overlay-container');
  const notificationWindow = document.getElementById('notification-window');
  const notificationMessage = document.getElementById('notification-message');
  const notificationButtonOk = document.getElementById('notification-button-ok');
  const loadingWindow = document.getElementById('loading-window');
  const loadingMessage = document.getElementById('loading-message');

  // Main Card Elements
  const mainGreeting = document.querySelector('.main-greeting');
  const mainLocation = document.querySelector('.main-location');
  const mainTemp = document.querySelector('.main-temp');
  const mainTempIconImg = document.querySelector('.main-temp-icon img');
  const feelsMinmax = document.querySelectorAll('.feels-minmax');

  // Forecast Elements
  const forecast3JamContent = document.querySelector('#forecast-3jam .forecast-block');
  const dataBlockContent = document.querySelector('#forecast-3jam .data-block p');
  const forecastCards = {
    hariIni: document.getElementById('forecast-hari-ini'),
    besok: document.getElementById('forecast-besok'),
    lainnya1: document.getElementById('forecast-lainnya-1'),
    lainnya2: document.getElementById('forecast-lainnya-2'),
    lainnya3: document.getElementById('forecast-lainnya-3'),
  };
  const forecastCardTextElements = {
    hariIni: document.getElementById('forecast-hari-ini-text'),
    besok: document.getElementById('forecast-besok-text'),
    lainnya1: document.getElementById('forecast-lainnya-1-text'),
    lainnya2: document.getElementById('forecast-lainnya-2-text'),
    lainnya3: document.getElementById('forecast-lainnya-3-text'),
  };

  // AI Summary Element
  const aiSummaryText = document.querySelector('#ai-summary p');

  // Favicon Element
  const faviconLink = document.getElementById('dynamic-favicon');

  // Sidebar elements
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('nav-sidebar-toggle');
  const searchHistoryList = document.getElementById('search-history');

  // Theme Elements
  const themeToggle = document.getElementById('theme-toggle');
  const lightThemeStyle = document.getElementById('light-theme-style');
  const darkThemeStyle = document.getElementById('dark-theme-style');
  let currentTheme = 'auto';
  const themeIcons = { light: 'brightness_5', dark: 'brightness_2', auto: 'brightness_auto' };
  let systemThemeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)'); // Store the media query

  // About Window Elements
  const aboutOverlay = document.getElementById('about-overlay');
  const aboutWindow = document.getElementById('about-window');
  const aboutCloseButton = document.getElementById('about-close');
  const aboutTabsContainer = document.getElementById('about-tabs');
  const aboutContentArea = document.getElementById('about-content-area');
  const aboutButton = document.getElementById('about-button');
  const aboutTabsContent = {};

  // Weather Facts Elements
  const coordinatesDisplay = document.getElementById('coordinates-display');
  const factCardsContainer = document.getElementById('fact-cards');
  const factPrevButton = document.getElementById('fact-prev');
  const factNextButton = document.getElementById('fact-next');

  // --- Data Caching ---
  const cache = { weather: {}, forecast: {}, aiSummary: {} };
  const CACHE_DURATION_MS = 10 * 60 * 1000;

  // --- State ---
  let isFetching = false;
  let currentWeatherData = null;
  let dailyForecastData = [];
  let currentFactIndex = 0;
  const numFactsToShow = 3;
  const weatherFacts = [ /* ... (weather facts array as before) ... */
    "Hujan tidak selalu berupa air; di Venus, hujan terbuat dari asam sulfat.",
    "Petir bisa memanaskan udara di sekitarnya hingga 30.000°C, lima kali lebih panas dari permukaan Matahari.",
    "Salju terkadang bisa tampak berwarna merah muda atau kemerahan karena adanya alga Chlamydomonas nivalis.",
    "Awan cumulonimbus, penyebab badai petir, bisa tumbuh setinggi lebih dari 18 kilometer.",
    "Kecepatan angin tornado tercepat yang pernah tercatat secara tidak langsung adalah sekitar 486 km/jam di Oklahoma, AS.",
    "Rekor curah hujan tertinggi dalam 24 jam adalah 1.825 mm di Foc-Foc, Pulau Réunion.",
    "Pelangi sebenarnya adalah lingkaran penuh, tetapi dari darat kita biasanya hanya melihat busurnya.",
    "Tempat terkering di Bumi adalah Gurun Atacama di Chili, beberapa area tidak menerima hujan selama berabad-abad.",
    "Tetesan hujan tidak berbentuk seperti air mata; tetesan kecil berbentuk bola, yang lebih besar menjadi pipih seperti roti burger.",
    "Bongkahan hujan es (hailstone) terbesar yang tercatat secara resmi memiliki diameter 20 cm di Vivian, South Dakota.",
    "Badai debu (haboob) dapat membawa pasir dan debu ribuan kilometer melintasi benua.",
    "Fatamorgana (mirage) adalah ilusi optik yang disebabkan oleh pembiasan cahaya saat melewati lapisan udara dengan suhu berbeda.",
    "Diperkirakan ada sekitar 1.800 badai petir yang terjadi secara bersamaan di Bumi setiap saat.",
    "Musim panas (dan musim dingin) di planet Uranus berlangsung selama 42 tahun Bumi karena kemiringan porosnya yang ekstrem.",
    "'Hujan hewan' (seperti katak atau ikan) adalah fenomena langka yang diduga terjadi ketika puting beliung air mengangkat hewan kecil."
  ];

  // --- Utility Functions ---
  const getTimeGreeting = () => { /* ... (same as before) ... */
    const hour = new Date().getHours();
    if (hour >= 0 && hour < 5) return 'Dini Hari';
    if (hour >= 5 && hour < 11) return 'Pagi';
    if (hour >= 11 && hour < 15) return 'Siang';
    if (hour >= 15 && hour < 18) return 'Sore';
    return 'Malam';
   };
  const getFormattedDate = (date = new Date()) => { /* ... (same as before) ... */
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
   };
  const stylizeWeatherDescription = (description) => { /* ... (same as before) ... */
    if (!description) return "";
    return description
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
   };
  const getCacheKey = (params) => { /* ... (same as before) ... */
    if (typeof params === 'string') {
      return params.toLowerCase().trim();
    } else if (params && typeof params === 'object' && params.lat && params.lon) {
      return `${params.lat.toFixed(2)},${params.lon.toFixed(2)}`;
    }
    return null;
   };
  const getCachedData = (type, key) => { /* ... (same as before) ... */
    const cacheEntry = cache[type]?.[key]; // Optional chaining
    if (cacheEntry && (Date.now() - cacheEntry.timestamp < CACHE_DURATION_MS)) {
      console.log(`[Cache] Using cached ${type} for key: ${key}`);
      return cacheEntry.data;
    }
    console.log(`[Cache] No valid cache for ${type} key: ${key}`);
    return null;
  };
  const setCachedData = (type, key, data) => { /* ... (same as before) ... */
    if (!key || !cache[type]) return; // Ensure type exists
    cache[type][key] = {
      data: data,
      timestamp: Date.now()
    };
    console.log(`[Cache] Cached ${type} for key: ${key}`);
  };
  const getWeatherIconUrl = (iconCode, animated = false) => { /* ... (same as before) ... */
    const iconMap = {
      '01d': 'clear-day', '01n': 'clear-night', '02d': 'cloudy-1-day', '02n': 'cloudy-1-night',
      '03d': 'cloudy-2-day', '03n': 'cloudy-2-night', '04d': 'cloudy-3-day', '04n': 'cloudy-3-night',
      '09d': 'rainy-1-day', '09n': 'rainy-1-night', '10d': 'rainy-2-day', '10n': 'rainy-2-night',
      '11d': 'thunderstorms', '11n': 'thunderstorms', '13d': 'snowy-1-day', '13n': 'snowy-1-night',
      '50d': 'fog-day', '50n': 'fog-night', 'default': 'cloudy'
    };
    const iconName = iconMap[iconCode] || iconMap.default;
    const folder = animated ? 'animated' : 'static';
    return `assets/${folder}/${iconName}.svg`;
   };
  const formatTime = (timestamp, timezoneOffsetSeconds = 0) => { /* ... (same as before) ... */
    const date = new Date((timestamp + timezoneOffsetSeconds) * 1000);
    let hours = date.getUTCHours();
    const minutes = String(date.getUTCMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
   };
  const updateFavicon = (iconCode) => { /* ... (same as before) ... */
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    faviconLink.href = iconUrl || 'favicon.ico';
  };

  // --- UI Manipulation Functions ---
  const showOverlay = (type, message = "") => {
    console.log(`[UI] Showing overlay: ${type}, Message: ${message}`);
    overlayContainer.classList.remove('hidden');
    body.classList.add('no-scroll');

    notificationWindow.classList.add('hidden');
    loadingWindow.classList.add('hidden');

    let targetWindow;
    if (type === 'notification') {
      notificationMessage.textContent = message;
      targetWindow = notificationWindow;
    } else if (type === 'loading') {
      loadingMessage.textContent = message;
      targetWindow = loadingWindow;
    }

    if (targetWindow) {
        // Make overlay container visible *before* showing the specific window
        requestAnimationFrame(() => { // Ensure DOM updates before showing window
             targetWindow.classList.remove('hidden');
        });
    }
  };

  const hideOverlay = () => {
    console.log("[UI] Hiding overlay");
    overlayContainer.classList.add('hidden');
    body.classList.remove('no-scroll');
    // Add hidden immediately to prevent interaction during fade out
    notificationWindow.classList.add('hidden');
    loadingWindow.classList.add('hidden');
  };

   const goToDashboard = () => {
    if (dashboardSection.classList.contains('active')) return;
    console.log("[UI] Transitioning to Dashboard");

    landingSection.classList.remove('active');
    landingContainer.classList.remove('animate-fade-in'); // Ensure fade-in is removed
    landingContainer.classList.add('animate-fade-out');

    setTimeout(() => {
        landingSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
        dashboardSection.classList.add('active');
        // Trigger animations after a short delay
        setTimeout(() => {
            dashboardSection.querySelectorAll('.weather-card, #forecast-row, #dash-search-bar-bottom, #weather-facts').forEach(el => {
                el.style.opacity = '0';
                el.style.animation = 'none';
                void el.offsetWidth;
                const animationName = el.classList.contains('fact-card') ? 'popIn' : 'popIn'; // Could use different animations
                el.style.animation = `${animationName} 0.5s ease-out forwards ${el.style.getPropertyValue('--delay') || '0s'}`;
            });
        }, 50);
        updateLayoutForScreenSize();
    }, 300); // Match fade-out duration (reduced from 500)
  };

  const goToLanding = () => {
    if (landingSection.classList.contains('active')) return;
    console.log("[UI] Transitioning to Landing");

    dashSearchTop.value = '';
    dashSearchBottom.value = '';

    dashboardSection.classList.remove('active');
    // Add fade out animation to dashboard container if desired
    // dashboardSection.classList.add('animate-fade-out');

    setTimeout(() => {
        dashboardSection.classList.add('hidden');
        landingSection.classList.remove('hidden');
        landingSection.classList.add('active');
        landingContainer.classList.remove('animate-fade-out'); // Remove fade-out
        landingContainer.classList.add('animate-fade-in'); // Add fade-in
        updateLayoutForScreenSize();
    }, 300); // Delay should match potential dashboard fade-out
  };

  const updateLayoutForScreenSize = () => {
    const isMobileWidth = window.innerWidth <= 768;
    body.classList.toggle('mobile-layout', isMobileWidth);
    console.log(`[UI] Layout updated: ${isMobileWidth ? 'Mobile' : 'Desktop'}`);
  };

  // --- Theme Management ---
  const handleSystemThemeChange = (event) => {
      // This function is ONLY called when currentTheme is 'auto'
      console.log("[Theme] System theme changed:", event.matches ? "Dark" : "Light");
      if (currentTheme === 'auto') { // Double check state just in case
          applyTheme('auto'); // Re-apply auto logic
      }
  };

  const applyTheme = (theme) => {
    console.log(`[Theme] Applying theme: ${theme}`);

    // Always remove the listener before potentially re-adding it
    systemThemeMediaQuery.removeEventListener('change', handleSystemThemeChange);
    console.log("[Theme] Removed system theme listener (if any).");

    currentTheme = theme;

    lightThemeStyle.disabled = true;
    darkThemeStyle.disabled = true;
    body.classList.remove('light-mode', 'dark-mode');
    let iconName = themeIcons.auto;

    if (theme === 'light') {
        lightThemeStyle.disabled = false;
        body.classList.add('light-mode');
        iconName = themeIcons.light;
    } else if (theme === 'dark') {
        darkThemeStyle.disabled = false;
        body.classList.add('dark-mode');
        iconName = themeIcons.dark;
    } else { // 'auto'
        const systemPrefersDark = systemThemeMediaQuery.matches;
        console.log(`[Theme] Auto mode: System prefers dark = ${systemPrefersDark}`);
        if (systemPrefersDark) {
            darkThemeStyle.disabled = false;
            body.classList.add('dark-mode');
        } else {
            lightThemeStyle.disabled = false;
            body.classList.add('light-mode');
        }
        iconName = themeIcons.auto;
        // Add listener ONLY for 'auto' mode
        systemThemeMediaQuery.addEventListener('change', handleSystemThemeChange);
        console.log("[Theme] Added system theme listener for auto mode.");
    }

    themeToggle.innerHTML = `<i class="material-icons">${iconName}</i>`;
    localStorage.setItem('theme', theme);
  };

  const cycleTheme = () => { /* ... (same as before) ... */
    let nextTheme;
    if (currentTheme === 'light') nextTheme = 'dark';
    else if (currentTheme === 'dark') nextTheme = 'auto';
    else nextTheme = 'light';
    applyTheme(nextTheme);
  };

  const initializeTheme = () => { /* ... (same as before) ... */
      const storedTheme = localStorage.getItem('theme');
      console.log("[Theme] Initializing theme. Stored theme:", storedTheme);
      const initialTheme = ['light', 'dark', 'auto'].includes(storedTheme) ? storedTheme : 'auto';
      applyTheme(initialTheme);
  };
  // --- End Theme Management ---

  // --- Data Fetching Functions ---
  const fetchData = async (endpoint, params) => {
    if (isFetching) {
      console.warn("[API] Fetch already in progress, skipping.");
      showOverlay('notification', 'Harap tunggu proses sebelumnya selesai.'); // Notify user
      return null;
    }
    isFetching = true;
    let loadingMsg = "Memuat data...";
    if (endpoint === 'weather') loadingMsg = "Memuat cuaca saat ini...";
    else if (endpoint === 'forecast') loadingMsg = "Memuat prakiraan...";
    else if (endpoint === 'aiSummary') loadingMsg = "Memuat ringkasan AI...";
    showOverlay('loading', loadingMsg);
    console.log(`[API] Starting fetch for ${endpoint} with params:`, params);

    const cacheKey = getCacheKey(params);
    const cacheType = endpoint === 'aiSummary' ? 'aiSummary' : endpoint;
    const cached = cacheKey ? getCachedData(cacheType, cacheKey) : null;

    if (cached) {
        console.log(`[API] Cache hit for ${endpoint}`);
        hideOverlay(); // Hide loading overlay
        isFetching = false;
        return cached;
    }
    console.log(`[API] Cache miss for ${endpoint}. Fetching new data...`);

    // --- IMPORTANT: Verify Netlify function names ---
    // Make sure these match EXACTLY what you deployed
    const functionNames = {
        weather: 'weather',
        forecast: 'forecast',
        aiSummary: 'ai-summary' // Check hyphens/underscores
    };
    const functionName = functionNames[endpoint];
    if (!functionName) {
        isFetching = false;
        hideOverlay();
        showOverlay('notification', `Endpoint tidak dikenal: ${endpoint}`);
        return null;
    }
    // ---

    let apiUrl = `/.netlify/functions/${functionName}`;
    let options = { method: 'GET' };

    try {
        if (endpoint === 'aiSummary') {
            if (!params || typeof params !== 'object' || !params.coord) {
                 throw new Error('Data cuaca tidak valid untuk ringkasan AI.');
            }
            options = {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(params),
            };
            console.log("[API] AI Summary POST request");
        } else {
            const queryParams = new URLSearchParams();
            if (typeof params === 'string') {
                queryParams.append('q', params);
            } else if (params && typeof params === 'object' && params.lat && params.lon) {
                queryParams.append('lat', params.lat);
                queryParams.append('lon', params.lon);
            } else {
                throw new Error('Parameter lokasi tidak valid.');
            }
            apiUrl += `?${queryParams.toString()}`;
            console.log(`[API] Fetching GET URL: ${apiUrl}`);
        }

        const response = await fetch(apiUrl, options);
        console.log(`[API] Response status for ${endpoint}: ${response.status}`);

        // Try to get text first for better error debugging
        const responseText = await response.text();

        if (!response.ok) {
            let errorData = { message: `Respons server tidak OK (${response.status})` };
            try {
                errorData = JSON.parse(responseText); // Try parsing error JSON
            } catch (e) {
                console.warn("[API] Failed to parse error response as JSON. Response text:", responseText);
                errorData.details = responseText.substring(0, 200); // Include beginning of text
            }
            const message = response.status === 404
            ? `Lokasi tidak ditemukan.`
            : `Error API (${endpoint} - ${response.status}): ${errorData?.error || errorData?.message || response.statusText || 'Unknown error'}`;
            console.error("[API] Error Data:", errorData);
            throw new Error(message);
        }

        // If response is OK, parse the text as JSON
        const data = JSON.parse(responseText);

        if (endpoint === 'aiSummary') {
            const summaryText = data.summary;
            if (typeof summaryText !== 'string' || !summaryText.trim()) {
                console.warn("[API] AI Summary response missing or empty summary text:", data);
                throw new Error("Respons AI Summary tidak valid.");
            }
            setCachedData('aiSummary', cacheKey, summaryText);
            return summaryText;
        } else {
            if (endpoint === 'weather' && cacheKey) {
                data._cacheKey = cacheKey; // Add key for later AI lookup
            }
            setCachedData(endpoint, cacheKey, data);
            return data;
        }
    } catch (error) {
        console.error(`[API] Gagal fetch data ${endpoint}:`, error);
        showOverlay('notification', error.message || `Gagal memuat data ${endpoint}.`);
        return null;
    } finally {
        // Ensure loading is always hidden and flag reset
        hideOverlay();
        isFetching = false;
        console.log(`[API] Fetch complete for ${endpoint}. isFetching: ${isFetching}`);
    }
  };
  // --- End Data Fetching ---


  // --- Data Processing Functions ---
  const processDailyForecasts = (forecastList, timezoneOffsetSeconds) => { /* ... (same as before) ... */
      const dailyData = {};
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (!forecastList || !Array.isArray(forecastList)) {
          console.error("Invalid forecastList provided to processDailyForecasts");
          return [];
      }

      forecastList.forEach(forecast => {
          const localTimestamp = forecast.dt + timezoneOffsetSeconds;
          const date = new Date(localTimestamp * 1000);
          const dateString = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;

          if (!dailyData[dateString]) {
              dailyData[dateString] = {
                  date: dateString, temp_max: -Infinity, temp_min: Infinity, icons: [],
                  descriptions: new Set(), hourly_temps: [], main_icon: null, main_description: null
              };
          }

          dailyData[dateString].temp_max = Math.max(dailyData[dateString].temp_max, forecast.main.temp_max);
          dailyData[dateString].temp_min = Math.min(dailyData[dateString].temp_min, forecast.main.temp_min);
          dailyData[dateString].icons.push(forecast.weather[0].icon);
          dailyData[dateString].descriptions.add(stylizeWeatherDescription(forecast.weather[0].description));
          dailyData[dateString].hourly_temps.push(forecast.main.temp);

          const forecastHour = date.getUTCHours();
          if ((forecastHour >= 11 && forecastHour <= 14) || !dailyData[dateString].main_icon) {
              dailyData[dateString].main_icon = forecast.weather[0].icon;
              dailyData[dateString].main_description = stylizeWeatherDescription(forecast.weather[0].description);
          }
      });

       Object.values(dailyData).forEach(day => {
            if (day.hourly_temps.length > 0) {
                day.temp_avg = day.hourly_temps.reduce((a, b) => a + b, 0) / day.hourly_temps.length;
            } else { day.temp_avg = (day.temp_min + day.temp_max) / 2; }
            if (!day.main_icon && day.icons.length > 0) {
                day.main_icon = day.icons[0];
                day.main_description = Array.from(day.descriptions)[0] || "N/A";
            }
            day.description_summary = Array.from(day.descriptions).join(', ');
        });

      // Use UTC date comparison to avoid timezone issues with filtering/sorting
      const todayUTCStart = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());

      return Object.values(dailyData)
          .filter(day => {
              const dayDateParts = day.date.split('-').map(Number);
              const dayUTCStart = Date.UTC(dayDateParts[0], dayDateParts[1] - 1, dayDateParts[2]);
              return dayUTCStart >= todayUTCStart;
          })
          .sort((a, b) => (a.date > b.date ? 1 : -1))
          .slice(0, 5);
   };
  // --- End Data Processing ---


  // --- Sidebar Functionality ---
  let searchHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
  let longPressTimer;
  const LONG_PRESS_DURATION = 700;

  const renderSearchHistory = () => { /* ... (same as before, including touch handlers) ... */
    searchHistoryList.innerHTML = '';
    searchHistory.forEach(location => {
      const listItem = document.createElement('li');
      listItem.textContent = location;
      listItem.dataset.location = location;

      listItem.addEventListener('click', () => {
        if (isFetching) { showOverlay('notification', 'Harap tunggu...'); return; }
        initializeDashboard(location);
        closeSidebar();
      });
      listItem.addEventListener('contextmenu', (e) => { e.preventDefault(); removeSearchHistory(location); });

      let touchStartX, touchStartY;
      listItem.addEventListener('touchstart', (e) => {
          touchStartX = e.touches[0].clientX; touchStartY = e.touches[0].clientY;
          clearTimeout(longPressTimer);
          longPressTimer = setTimeout(() => {
              listItem.classList.add('long-pressed'); if (navigator.vibrate) navigator.vibrate(50);
              removeSearchHistory(location); longPressTimer = null;
              setTimeout(() => listItem.classList.remove('long-pressed'), 300);
          }, LONG_PRESS_DURATION);
      }, { passive: true });
      listItem.addEventListener('touchmove', (e) => {
          const threshold = 10;
          if (longPressTimer && (Math.abs(e.touches[0].clientX - touchStartX) > threshold || Math.abs(e.touches[0].clientY - touchStartY) > threshold)) {
              clearTimeout(longPressTimer); longPressTimer = null; listItem.classList.remove('long-pressed');
          }
      });
      listItem.addEventListener('touchend', () => { if (longPressTimer) clearTimeout(longPressTimer); longPressTimer = null; listItem.classList.remove('long-pressed'); });
      listItem.addEventListener('touchcancel', () => { clearTimeout(longPressTimer); longPressTimer = null; listItem.classList.remove('long-pressed'); });

      searchHistoryList.appendChild(listItem);
    });
   };
  const addSearchHistory = (location) => { /* ... (same as before) ... */
    const lowerCaseLocation = location.toLowerCase();
    searchHistory = searchHistory.filter(item => item.toLowerCase() !== lowerCaseLocation);
    searchHistory.unshift(location);
    if (searchHistory.length > 10) searchHistory = searchHistory.slice(0, 10);
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
    renderSearchHistory();
  };
  const removeSearchHistory = (location) => { /* ... (same as before) ... */
    searchHistory = searchHistory.filter(item => item !== location);
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
    renderSearchHistory();
  };
  const openSidebar = () => { /* ... (same as before) ... */
    console.log("[UI] Opening sidebar");
    sidebar.classList.add('show');
   };
  const closeSidebar = () => { /* ... (same as before) ... */
    console.log("[UI] Closing sidebar");
    sidebar.classList.remove('show');
   };
  // --- End Sidebar ---


  // --- Dashboard Update Functions ---
  const updateDashboard = async (weatherData, forecastList, aiSummary) => { /* ... (same as before, check console logs) ... */
      console.log("[UI] Updating dashboard with new data...");
      if (!weatherData || !weatherData.coord) {
          console.error("[UI] Invalid weather data for dashboard update:", weatherData);
          showOverlay('notification', "Gagal memproses data cuaca.");
          return;
      }
      currentWeatherData = weatherData;
      dailyForecastData = forecastList || [];
      updateFavicon(weatherData.weather[0].icon);
      mainGreeting.textContent = `${getTimeGreeting()}, ${getFormattedDate()}`;
      const locationName = `${weatherData.name}, ${weatherData.sys?.country || ''}`;
      mainLocation.textContent = locationName;
      navTitle.textContent = `Xv Weather - ${weatherData.name}`;
      mainTemp.textContent = `${Math.round(weatherData.main.temp)}°C`;
      mainTempIconImg.src = getWeatherIconUrl(weatherData.weather[0].icon, true);
      mainTempIconImg.alt = weatherData.weather[0].description;
      feelsMinmax[0].textContent = `Terasa seperti: ${Math.round(weatherData.main.feels_like)}°C`;
      feelsMinmax[1].textContent = `Rendah ${Math.round(weatherData.main.temp_min)}°C, Tinggi ${Math.round(weatherData.main.temp_max)}°C`;
      updateCoordinates(weatherData);

      // Fetch forecast again *only* for the 3-hour display (uses cache)
      const currentForecastData = await fetchData('forecast', { lat: weatherData.coord.lat, lon: weatherData.coord.lon });
      update3HourForecast(currentForecastData, weatherData.timezone);

      aiSummaryText.textContent = aiSummary || "Gagal memuat ringkasan AI.";
      update5DayForecastCards(dailyForecastData);
      updateWeatherFactsDisplay();
      addSearchHistory(weatherData.name);
      selectForecastDay(0);
      goToDashboard();
      updateLayoutForScreenSize();
      console.log("[UI] Dashboard update complete.");
  };
  const updateMainCardForForecastDay = (dayIndex) => { /* ... (same as before) ... */
     console.log(`[UI] Updating main card for day index: ${dayIndex}`);
     const displayData = dayIndex === 0 ? currentWeatherData : dailyForecastData[dayIndex];
     if (!displayData) { console.error(`No data found for forecast day index ${dayIndex}`); return; }
     const isCurrentDay = dayIndex === 0;
     const displayDate = isCurrentDay ? new Date() : new Date(displayData.date + 'T12:00:00Z');
     mainGreeting.textContent = isCurrentDay ? `${getTimeGreeting()}, ${getFormattedDate(displayDate)}` : `Prakiraan ${getFormattedDate(displayDate)}`;
     const locationName = `${currentWeatherData.name}, ${currentWeatherData.sys?.country || ''}`;
     mainLocation.textContent = locationName;
     const iconCode = isCurrentDay ? displayData.weather[0].icon : displayData.main_icon;
     const description = isCurrentDay ? displayData.weather[0].description : displayData.main_description;
     const temp = isCurrentDay ? displayData.main.temp : displayData.temp_avg;
     const feelsLike = isCurrentDay ? displayData.main.feels_like : temp;
     const tempMin = isCurrentDay ? displayData.main.temp_min : displayData.temp_min;
     const tempMax = isCurrentDay ? displayData.main.temp_max : displayData.temp_max;
     mainTempIconImg.src = getWeatherIconUrl(iconCode, true);
     mainTempIconImg.alt = description || "Weather condition";
     mainTemp.textContent = `${Math.round(temp)}°C`;
     feelsMinmax[0].textContent = `Terasa seperti: ${Math.round(feelsLike)}°C`;
     feelsMinmax[1].textContent = `Rendah ${Math.round(tempMin)}°C, Tinggi ${Math.round(tempMax)}°C`;
     if (isCurrentDay) {
         const forecastCacheKey = getCacheKey({ lat: currentWeatherData.coord.lat, lon: currentWeatherData.coord.lon });
         update3HourForecast(getCachedData('forecast', forecastCacheKey), currentWeatherData.timezone);
     } else {
         forecast3JamContent.innerHTML = '<p>Prakiraan 3 jam hanya untuk hari ini.</p>';
         dataBlockContent.innerHTML = `Max: ${Math.round(tempMax)}°C<br>Min: ${Math.round(tempMin)}°C<br>${displayData.description_summary || ''}`;
     }
  };
  const update3HourForecast = (forecastData, timezoneOffsetSeconds) => { /* ... (same as before) ... */
      if (!forecastData || !forecastData.list || !Array.isArray(forecastData.list)) {
          forecast3JamContent.innerHTML = '<p>Data 3-jam tidak tersedia.</p>';
          if (currentWeatherData) { dataBlockContent.innerHTML = `Angin: ${currentWeatherData.wind?.speed ?? 'N/A'} m/s<br>...`; }
          else { dataBlockContent.innerHTML = "Detail tidak tersedia."; }
          return;
      }
      const forecastList = forecastData.list.slice(0, 3); let forecastHTML = '';
      if (forecastList.length === 0) { forecastHTML = '<p>Tidak ada data untuk 3 jam ke depan.</p>'; }
      else {
          forecastList.forEach(forecast => {
              const time = formatTime(forecast.dt, timezoneOffsetSeconds);
              const tempForecast = Math.round(forecast.main.temp);
              const iconUrl = getWeatherIconUrl(forecast.weather[0].icon);
              const desc = forecast.weather[0].description;
              forecastHTML += `<div class="forecast-item"><img src="${iconUrl}" alt="${desc}" class="forecast-icon-small"><span>${tempForecast}°C - ${time}</span></div>`;
          });
      }
      forecast3JamContent.innerHTML = forecastHTML;
      if (currentWeatherData) {
          dataBlockContent.innerHTML = `Angin: ${currentWeatherData.wind?.speed ?? 'N/A'} m/s<br>Kelembapan: ${currentWeatherData.main?.humidity ?? 'N/A'}%<br>Tekanan: ${currentWeatherData.main?.pressure ?? 'N/A'} hPa<br>Terbit: ${currentWeatherData.sys?.sunrise ? formatTime(currentWeatherData.sys.sunrise, timezoneOffsetSeconds) : 'N/A'}<br>Terbenam: ${currentWeatherData.sys?.sunset ? formatTime(currentWeatherData.sys.sunset, timezoneOffsetSeconds) : 'N/A'}`;
      } else { dataBlockContent.innerHTML = "Detail cuaca saat ini tidak tersedia."; }
  };
  const update5DayForecastCards = (processedDailyForecasts) => { /* ... (same as before) ... */
      const dayNames = ["Hari Ini", "Besok"]; const today = new Date();
      Object.values(forecastCardTextElements).forEach(el => el.innerHTML = '<p>Memuat...</p>');
      Object.values(forecastCards).forEach(card => card.style.display = 'none');
      if (!processedDailyForecasts || processedDailyForecasts.length === 0) {
          console.warn("No processed daily forecasts to display.");
           if (forecastCardTextElements.hariIni) { forecastCardTextElements.hariIni.innerHTML = '<p>Prakiraan tidak tersedia.</p>'; if (forecastCards.hariIni) forecastCards.hariIni.style.display = ''; }
          return;
      }
      processedDailyForecasts.forEach((forecast, index) => {
          if (index >= 5) return;
          const cardId = Object.keys(forecastCards)[index]; const cardElement = forecastCards[cardId]; const cardTextElement = forecastCardTextElements[cardId];
          if (!cardElement || !cardTextElement) return;
          const forecastDate = new Date(forecast.date + 'T12:00:00'); // Use noon local
          let dayName = ''; const dayHeader = cardElement.querySelector('h3');
          if (index === 0) { dayName = dayNames[0]; if(dayHeader) dayHeader.textContent = dayName; }
          else if (index === 1) { dayName = dayNames[1]; if(dayHeader) dayHeader.textContent = dayName; }
          else { dayName = forecastDate.toLocaleDateString('id-ID', { weekday: 'short' }); if(dayHeader) dayHeader.textContent = dayName; }
          const tempAvg = Math.round(forecast.temp_avg); const icon = getWeatherIconUrl(forecast.main_icon || 'default');
          cardTextElement.innerHTML = `<img src="${icon}" alt="${forecast.main_description || 'Weather'}" class="forecast-icon-small"><span>${tempAvg}°C</span>`;
          cardElement.style.display = ''; cardElement.dataset.day = index;
      });
   };
  const selectForecastDay = (dayIndex) => { /* ... (same as before) ... */
      currentDayIndex = dayIndex;
      Object.values(forecastCards).forEach((card, index) => { card.classList.toggle('selected', index === dayIndex); });
      updateMainCardForForecastDay(dayIndex);
  };
  // --- End Dashboard Update ---

  // --- Weather Facts ---
  const updateWeatherFactsDisplay = () => { /* ... (same as before, check console logs) ... */
    if (!factCardsContainer) return;
    factCardsContainer.style.opacity = '0';
    setTimeout(() => {
        factCardsContainer.innerHTML = '';
        let start = Math.max(0, Math.min(currentFactIndex, weatherFacts.length - numFactsToShow));
        const end = start + numFactsToShow;
        const visibleFacts = weatherFacts.slice(start, end);
        if (visibleFacts.length === 0) {
            const factCard = document.createElement('div'); factCard.classList.add('fact-card'); factCard.textContent = "Fakta tidak tersedia."; factCard.style.opacity = '1'; factCardsContainer.appendChild(factCard);
        } else {
             visibleFacts.forEach((fact, index) => {
                const factCard = document.createElement('div'); factCard.classList.add('fact-card'); factCard.textContent = fact;
                factCard.style.setProperty('--delay', `${index * 0.08}s`); factCard.classList.add('animate-pop-in'); factCardsContainer.appendChild(factCard);
            });
        }
        factCardsContainer.style.opacity = '1';
        factPrevButton.disabled = start === 0; factNextButton.disabled = end >= weatherFacts.length;
    }, 250);
  };
  const updateCoordinates = (data) => { /* ... (same as before) ... */
    if (data && data.coord) { coordinatesDisplay.textContent = `Koordinat: ${data.coord.lat.toFixed(4)}, ${data.coord.lon.toFixed(4)}`; }
    else { coordinatesDisplay.textContent = "Koordinat: Tidak tersedia"; }
  };
  // --- End Weather Facts ---

  // --- Initialization and Event Handlers ---
  const initializeDashboard = async (locationParams) => { /* ... (same as before, check console logs) ... */
    console.log("[App] Initializing dashboard for:", locationParams);
    let weatherData, forecastResponseData, aiSummary;
    try {
      weatherData = await fetchData('weather', locationParams);
      if (!weatherData) throw new Error("Gagal mendapatkan data cuaca utama.");
      const forecastParams = { lat: weatherData.coord.lat, lon: weatherData.coord.lon };
      forecastResponseData = await fetchData('forecast', forecastParams);
      if (!forecastResponseData) console.warn("Gagal mendapatkan data prakiraan.");
      const aiCacheKey = weatherData._cacheKey || getCacheKey(forecastParams);
      aiSummary = await fetchData('aiSummary', { ...weatherData, _cacheKey: aiCacheKey });
      if (!aiSummary) { console.warn("Gagal mendapatkan ringkasan AI."); aiSummary = "Ringkasan AI tidak tersedia."; }
      const processedForecasts = forecastResponseData?.list ? processDailyForecasts(forecastResponseData.list, weatherData.timezone) : [];
      await updateDashboard(weatherData, processedForecasts, aiSummary);
    } catch (error) { console.error("[App] Error initializing dashboard:", error); }
  };
  const handleAutoLocation = async () => { /* ... (same as before, check console logs) ... */
    if (!navigator.geolocation) { showOverlay('notification', "Geolocation tidak didukung."); return; }
     if (isFetching) { showOverlay('notification', 'Harap tunggu...'); return; }
    console.log("[App] Attempting auto-location..."); showOverlay('loading', "Mendapatkan lokasi...");
    try {
      const position = await new Promise((resolve, reject) => { navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }); });
      console.log("[App] Geolocation success:", position.coords);
      const { latitude: lat, longitude: lon } = position.coords;
      await initializeDashboard({ lat, lon }); localStorage.setItem('geolocation', 'true');
    } catch (error) {
      console.error("[App] Error getting location:", error); let message = "Gagal mendapatkan lokasi.";
      if (error.code === 1) message = "Izin lokasi ditolak."; else if (error.code === 2) message = "Lokasi tidak tersedia."; else if (error.code === 3) message = "Waktu habis.";
      showOverlay('notification', message);
    }
  };

  // --- About Window ---
  // >>> DEFINE FUNCTIONS FIRST <<<
  const generateAboutTentang = () => `
    <div class="about-section">
        <p>Xv Weather, atau bisa disebut juga <i>Ximvle Weather</i>, adalah aplikasi cuaca berbasis web yang sederhana namun canggih, menampilkan informasi cuaca saat ini dan prakiraan dengan data dari OpenWeatherMap. Dibangun hanya dengan HTML, CSS, dan JavaScript serta menggunakan Node.js di backend, aplikasi ini bisa otomatis mendeteksi lokasi pengguna, menyesuaikan tema terang/gelap berdasarkan sistem, dan menampilkan koordinat lokasi. Dilengkapi juga dengan ringkasan cuaca berbasis AI dari Google Gemini serta fakta-fakta cuaca menarik.</p>
        <p>Aplikasi ini menggunakan data dari <a href="https://openweathermap.org/" target="_blank" rel="noopener noreferrer">OpenWeatherMap API</a> dan model AI <a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">Google Gemini</a>.</p>
    </div>`;

  const generateAboutPembuat = () => `
        <div class="about-section pembuat-section" style="text-align: center;">
        <h2>Tim Pembuat</h2>
        <div class="main-maker">
            <img src="assets/profile1.jpg" alt="Qxnclst" class="profile-pic">
            <h3>Qxnclst</h3>
            <p class="small-text">Full-stack Code & Design</p>
            <p><a href="https://github.com/[REDACTED]" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <!-- Dua profil tambahan saling bersebelahan -->
        <div class="profile-row" style="display: flex; justify-content: center; align-items: center; margin-top: 20px;">
            <div class="maker" style="margin: 0 10px;">
                <img src="assets/profile2.jpg" alt="Red" class="profile-pic">
                <h3>Red</h3>
                <p class="small-text">Brainstormer</p>
            </div>
            <div class="maker" style="margin: 0 10px;">
                <img src="assets/profile3.jpg" alt="Noot" class="profile-pic">
                <h3>Noot</h3>
                <p class="small-text">Documentation</p>
            </div>
        </div>
        <h3 style="margin-top: 30px;">Kontributor & Inspirasi</h3>
        <div class="maker-grid">
            <div class="maker">
                <p>Terima kasih kepada Makin-Things dari GitHub untuk icon cuaca yang digunakan.</p>
            </div>
        </div>
        <p style="margin-top: 20px; font-size: 0.9em;">Made with <3 by Xv</p>
    </div>
    `;

   // >>> NOW DEFINE THE CONFIG ARRAY <<<
   const aboutTabsConfig = [
        { id: 'tentang', title: 'Tentang', generator: generateAboutTentang }, // Now it's defined
        { id: 'pembuat', title: 'Pembuat', generator: generateAboutPembuat },   // Now it's defined
        { id: 'readme', title: 'README', contentUrl: 'README.md' }
    ];
    let currentAboutTab = aboutTabsConfig[0].id;

    const loadAboutTabContent = async (tabId) => { /* ... (rest of the function remains the same) ... */
        const tabConfig = aboutTabsConfig.find(t => t.id === tabId); if (!tabConfig) return;
        console.log(`[UI] Loading about tab: ${tabId}`); aboutContentArea.innerHTML = '<div class="loading-spinner-small"></div><p>Memuat...</p>';
        try {
          let content = '';
          if (aboutTabsContent[tabId]) {
              content = aboutTabsContent[tabId];
          } else if (tabConfig.generator) {
              content = tabConfig.generator(); // Call the generator function
              aboutTabsContent[tabId] = content;
          } else if (tabConfig.contentUrl) {
              const response = await fetch(tabConfig.contentUrl);
              if (!response.ok) {
                  throw new Error(`Gagal memuat ${tabConfig.contentUrl} (${response.status})`);
              }
              const rawText = await response.text();
              // Simple escaping for display in <pre>
              const escapedText = rawText
                  .replace(/&/g, "&")
                  .replace(/</g, "<")
                  .replace(/>/g, ">")
                  .replace(/"/g, '"')
                  .replace(/'/g, "'");
              content = `<div class="about-section"><pre>${escapedText}</pre></div>`;
              aboutTabsContent[tabId] = content;
          }

            aboutContentArea.innerHTML = content;
        } catch (error) { console.error("[UI] Gagal memuat konten tab:", error); aboutContentArea.innerHTML = `<p class="error-message">Gagal memuat: ${error.message}</p>`; }
        aboutTabsContainer.querySelectorAll('button').forEach(button => { button.classList.toggle('active', button.dataset.tab === tabId); }); currentAboutTab = tabId;
     };
    const createAboutTabs = () => { /* ... (same as before) ... */
        aboutTabsContainer.innerHTML = ''; aboutTabsConfig.forEach(tab => { const button = document.createElement('button'); button.textContent = tab.title; button.dataset.tab = tab.id; button.classList.add('about-tab-button'); button.addEventListener('click', () => loadAboutTabContent(tab.id)); aboutTabsContainer.appendChild(button); });
     };
    const showAbout = () => { /* ... (same as before) ... */
        console.log("[UI] Showing About overlay"); createAboutTabs(); loadAboutTabContent(currentAboutTab); aboutOverlay.classList.remove('hidden'); body.classList.add('no-scroll');
     };
    const hideAbout = () => { /* ... (same as before) ... */
        console.log("[UI] Hiding About overlay"); aboutOverlay.classList.add('hidden'); body.classList.remove('no-scroll');
     };
  // --- End About Window ---

  // --- Event Listeners ---
  notificationButtonOk.addEventListener('click', hideOverlay);

  overlayContainer.addEventListener('click', (event) => {
    if (event.target === overlayContainer || event.target.classList.contains('overlay-backdrop')) {
      // Check offsetParent to see if the element is actually visible (not display:none)
      if (notificationWindow.offsetParent !== null) hideOverlay();
      if (aboutWindow.offsetParent !== null) hideAbout();
    }
  });

  navTitle.addEventListener('click', goToLanding);

  // --- Sidebar Toggle ---
  sidebarToggle.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent document click listener from closing it immediately
      if (sidebar.classList.contains('show')) {
          closeSidebar();
      } else {
          openSidebar();
      }
  });
  // ---

  const handleSearchInput = async (inputElement) => { /* ... (same as before) ... */
      if (isFetching) { showOverlay('notification', 'Harap tunggu...'); return; }
      const query = inputElement.value.trim();
      if (query) { await initializeDashboard(query); inputElement.value = ''; if (document.activeElement === inputElement) inputElement.blur(); }
      else { showOverlay('notification', 'Masukkan nama kota.'); }
   };

  landingSearch.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSearchInput(landingSearch); });
  dashSearchTop.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSearchInput(dashSearchTop); });
  dashSearchBottom.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSearchInput(dashSearchBottom); });

  landingSearchButton.addEventListener('click', () => handleSearchInput(landingSearch));
  dashSearchTopButton.addEventListener('click', () => handleSearchInput(dashSearchTop));
  dashSearchBottomButton.addEventListener('click', () => handleSearchInput(dashSearchBottom));
  landingLocateButton.addEventListener('click', handleAutoLocation);
  dashLocateTopButton.addEventListener('click', handleAutoLocation);
  dashLocateBottomButton.addEventListener('click', handleAutoLocation);

  Object.values(forecastCards).forEach(card => {
    card.addEventListener('click', function() {
      const dayIndex = parseInt(this.dataset.day);
      if (!isNaN(dayIndex)) selectForecastDay(dayIndex);
    });
  });

  themeToggle.addEventListener('click', cycleTheme);

  window.addEventListener('resize', updateLayoutForScreenSize);
  window.addEventListener('orientationchange', updateLayoutForScreenSize);

  // --- Document Click Listener (for closing sidebar) ---
  document.addEventListener('click', (event) => {
    // Close sidebar only if it's shown and the click is outside sidebar and toggle button
    if (sidebar.classList.contains('show') && !sidebar.contains(event.target) && !sidebarToggle.contains(event.target)) {
      closeSidebar();
    }
  });
  // ---

  aboutButton.addEventListener('click', showAbout);
  aboutCloseButton.addEventListener('click', hideAbout);

  factPrevButton.addEventListener('click', () => { /* ... (same as before) ... */
       currentFactIndex = Math.max(0, currentFactIndex - numFactsToShow); updateWeatherFactsDisplay();
   });
  factNextButton.addEventListener('click', () => { /* ... (same as before) ... */
       const maxStartIndex = Math.max(0, weatherFacts.length - numFactsToShow); currentFactIndex = Math.min(maxStartIndex, currentFactIndex + numFactsToShow); updateWeatherFactsDisplay();
   });


  // --- Initial Setup ---
  const initializeApp = () => {
      console.log("[App] Initializing App...");
      initializeTheme();
      landingGreeting.textContent = `Selamat ${getTimeGreeting()}`;
      updateLayoutForScreenSize();
      renderSearchHistory();
      updateWeatherFactsDisplay();

      const geolocationDone = localStorage.getItem('geolocation');
      navigator.permissions?.query({ name: 'geolocation' }).then((permissionStatus) => {
          console.log("[App] Geolocation permission state:", permissionStatus.state);
          if (!geolocationDone && (permissionStatus.state === 'granted' || permissionStatus.state === 'prompt')) {
              setTimeout(handleAutoLocation, 500); // Delay slightly
          }
           // Add listener for future changes (optional)
           permissionStatus.onchange = () => { console.log("[App] Geolocation permission changed:", permissionStatus.state); };
      }).catch(error => {
          console.warn("[App] Permissions API not supported. Geolocation check skipped.", error);
            // if (!geolocationDone) { setTimeout(handleAutoLocation, 500); } // Optional fallback
      });

      console.log("[App] App Initialized.");
  };

  initializeApp();

}); // End DOMContentLoaded