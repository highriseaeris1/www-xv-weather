/* script.js */
document.addEventListener('DOMContentLoaded', initializeApp);

function initializeApp() {
  // --- Element Selectors (Cached for Performance) ---
  const elements = {
    landingSection:        document.getElementById('landing'),
    landingContent:        document.getElementById('landing-content'),
    landingSearch:         document.getElementById('landing-search'),
    landingGreeting:       document.getElementById('landing-greeting'),
    dashboardSection:      document.getElementById('dashboard'),
    dashboardContent:      document.getElementById('dashboard-content'),
    navTitle:              document.getElementById('nav-title'),
    dashSearchTop:         document.getElementById('dash-search-top'),
    dashSearchBottom:      document.getElementById('dash-search-bottom'),
    forecastRow:           document.getElementById('forecast-row'),
    forecast3JamCard:       document.getElementById('forecast-3jam'),
    landingSearchButton:   document.getElementById('landing-search-button'),
    landingLocateButton:   document.getElementById('landing-locate-button'),
    dashSearchTopButton:    document.getElementById('dash-search-top-button'),
    dashLocateTopButton:    document.getElementById('dash-locate-top-button'),
    dashSearchBottomButton: document.getElementById('dash-search-bottom-button'),
    dashLocateBottomButton: document.getElementById('dash-locate-bottom-button'),
    notificationWindow:    document.getElementById('notification-window'),
    notificationMessage:   document.getElementById('notification-message'),
    notificationButtonOk:  document.getElementById('notification-button-ok'),
    loadingWindow:         document.getElementById('loading-window'),
    loadingMessage:        document.getElementById('loading-message'),
    loadingButtonOk:       document.getElementById('loading-button-ok'),
    blurOverlay:           document.getElementById('blur-overlay'),
    loadingOverlay:        document.getElementById('loading-overlay'),
    mainGreeting:          document.querySelector('.main-greeting'),
    mainLocation:          document.querySelector('.main-location'),
    mainTemp:              document.querySelector('.main-temp'),
    mainTempIcon:          document.querySelector('.main-temp-icon'),
    feelsLikeText:         document.querySelector('.feels-like'),
    tempRangeText:         document.querySelector('.temp-range'),
    forecast3JamContent:    document.querySelector('#forecast-3jam .forecast-data-content .forecast-block'),
    dataBlockContent:      document.querySelector('#forecast-3jam .forecast-data-content .data-block p'),
    aiSummaryText:         document.querySelector('#ai-summary p'),
    faviconLink:           document.getElementById('dynamic-favicon'),
    sidebar:               document.getElementById('sidebar'),
    sidebarToggle:         document.getElementById('nav-sidebar-toggle'),
    searchHistoryList:     document.getElementById('search-history'),
    themeToggle:           document.getElementById('theme-toggle'),
    aboutOverlay:          document.getElementById('about-overlay'),
    aboutWindow:           document.getElementById('about-window'),
    aboutCloseButton:      document.getElementById('about-close'),
    aboutContent:          document.getElementById('about-content'),
    aboutButton:           document.getElementById('about-button'),
    weatherFactsSection:   document.getElementById('weather-facts'),
    coordinatesDisplay:    document.getElementById('coordinates-display'),
    factCardsContainer:    document.getElementById('fact-cards'),
    factPrevButton:        document.getElementById('fact-prev'),
    factNextButton:        document.getElementById('fact-next')
  };

  const forecastCards = {
    hariIni:     elements.forecastRow.querySelector('#forecast-hari-ini'),
    besok:       elements.forecastRow.querySelector('#forecast-besok'),
    lainnya1:    elements.forecastRow.querySelector('#forecast-lainnya-1'),
    lainnya2:    elements.forecastRow.querySelector('#forecast-lainnya-2'),
    lainnya3:    elements.forecastRow.querySelector('#forecast-lainnya-3')
  };

  const forecastCardTextElements = {
    hariIni:     elements.forecastRow.querySelector('#forecast-hari-ini-text'),
    besok:       elements.forecastRow.querySelector('#forecast-besok-text'),
    lainnya1:    elements.forecastRow.querySelector('#forecast-lainnya-1-text'),
    lainnya2:    elements.forecastRow.querySelector('#forecast-lainnya-2-text'),
    lainnya3:    elements.forecastRow.querySelector('#forecast-lainnya-3-text')
  };

  const aboutTabs = {
    tentang:  createAboutTab('tentang'),
    pembuat:  createAboutTab('pembuat'),
    readme:   createAboutTab('readme')
  };

  // --- Theme Toggle Implementation ---
  let currentTheme = localStorage.getItem('theme') || 'auto';
  applyTheme(currentTheme);
  elements.themeToggle.addEventListener('click', toggleTheme);

  function applyTheme(theme) {
    document.body.classList.remove('light-mode', 'dark-mode');
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      elements.themeToggle.innerHTML = '<i class="material-icons">brightness_2</i>';
    } else if (theme === 'light') {
      document.body.classList.add('light-mode');
      elements.themeToggle.innerHTML = '<i class="material-icons">brightness_4</i>';
    } else {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      applyTheme(systemTheme); // Apply system theme first
      elements.themeToggle.innerHTML = '<i class="material-icons">brightness_auto</i>';
      return; // Skip setting localStorage for auto, and prevent infinite loop
    }
    localStorage.setItem('theme', theme);
    currentTheme = theme;
  }

  function toggleTheme() {
    const nextTheme = currentTheme === 'light' ? 'dark' : (currentTheme === 'dark' ? 'auto' : 'light');
    applyTheme(nextTheme);
  }
  // --- End Theme Toggle ---

  // --- About Window ---
  createAboutContent();
  elements.aboutButton.addEventListener('click', showAbout);
  elements.aboutCloseButton.addEventListener('click', hideAbout);
  elements.aboutOverlay.addEventListener('click', (event) => { if (event.target === elements.aboutOverlay) hideAbout(); });

  function createAboutTab(tabName) {
    return document.createElement('div');
  }

  function createAboutContent() {
    aboutTabs.tentang.innerHTML = `
      <div class="about-section">
        <h2>Xv Weather</h2>
        <p>Aplikasi cuaca ini memberikan informasi cuaca terkini dan prakiraan cuaca untuk beberapa hari ke depan. Aplikasi ini menggunakan data dari API cuaca OpenWeatherMap dan dilengkapi dengan ringkasan cuaca yang dihasilkan oleh AI untuk memberikan gambaran yang lebih komprehensif tentang kondisi cuaca.</p>
      </div>
    `;

    aboutTabs.pembuat.innerHTML = `
      <div class="about-section pembuat">
        <div class="maker">
          <img src="assets/profile1.jpg" alt="Qxnclst" class="profile-pic">
          <h3>Qxnclst</h3>
          <p class="small-text">Full-stack Code & Design</p>
        </div>
        <div class="maker">
          <img src="assets/profile2.jpg" alt="Deandra (Red)" class="profile-pic">
          <h3>Deandra (Red)</h3>
          <p class="small-text">Idea & Brainstorming</p>
        </div>
        <div class="maker">
          <img src="assets/profile3.jpg" alt="Ibnu (Noot)" class="profile-pic">
          <h3>Ibnu (Noot)</h3>
          <p class="small-text">Testing & Documentation</p>
        </div>
      </div>
    `;

    fetch('README.md')
      .then(response => response.text())
      .then(readmeText => {
        const escapedReadme = readmeText.replace(/</g, "<").replace(/>/g, ">");
        aboutTabs.readme.innerHTML = `<div class="about-section"><pre>${escapedReadme}</pre></div>`;
      });

    const aboutSidebar = document.createElement('div');
    aboutSidebar.classList.add('about-sidebar');
    aboutSidebar.innerHTML = `
      <ul>
        <li data-tab="tentang" class="active">Tentang</li>
        <li data-tab="pembuat">Pembuat</li>
        <li data-tab="readme">README Website</li>
      </ul>
    `;

    aboutSidebar.querySelectorAll('li').forEach(item => {
      item.addEventListener('click', () => {
        const tab = item.dataset.tab;
        switchAboutTab(tab, aboutSidebar);
      });
    });
    elements.aboutWindow.prepend(aboutSidebar);
    switchAboutTab('tentang', aboutSidebar); // Initial tab
  }

  function switchAboutTab(tabName, sidebar) {
    sidebar.querySelectorAll('li').forEach(li => li.classList.remove('active'));
    sidebar.querySelector(`li[data-tab="${tabName}"]`).classList.add('active');
    elements.aboutContent.innerHTML = aboutTabs[tabName].outerHTML;
  }

  function showAbout() {
    elements.aboutOverlay.classList.add('show');
    elements.aboutOverlay.classList.remove('hidden');
    elements.blurOverlay.classList.add('show');
    elements.blurOverlay.classList.remove('hidden');
  }

  function hideAbout() {
    elements.aboutOverlay.classList.remove('show');
    elements.aboutOverlay.classList.add('hidden');
    elements.blurOverlay.classList.remove('show');
    elements.blurOverlay.classList.add('hidden');
    elements.aboutContent.innerHTML = '';
  }
  // --- End About Window ---

  // --- Data Caching ---
  let dailyForecastDataCache = {};
  let weatherDataCache = null;

  // --- Utility Functions ---
  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    const greetings = {
      0: 'Dini Hari', 5: 'Pagi', 11: 'Siang', 15: 'Sore', 18: 'Malam'
    };
    for (const key in greetings) {
      if (hour >= parseInt(key)) {
        return greetings[key];
      }
    }
    return 'Malam'; // Default to malam if hour is not matched (shouldn't happen)
  };

  const getFormattedDate = () => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date().toLocaleDateString('id-ID', options);
  };

  const stylizeWeatherDescription = (description) => {
    return description.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const getWeatherIcon = (iconCode, animated = false) => {
    const iconMap = {
      '01d': 'clear-day', '01n': 'clear-night', '02d': 'cloudy-1-day', '02n': 'cloudy-1-night',
      '03d': 'cloudy-2-day', '03n': 'cloudy-2-night', '04d': 'cloudy-3-day', '04n': 'cloudy-3-night',
      '09d': 'rainy-1-day', '09n': 'rainy-1-night', '10d': 'rainy-2-day', '10n': 'rainy-2-night',
      '11d': 'thunderstorms', '11n': 'thunderstorms', '13d': 'snowy-1-day', '13n': 'snowy-1-night',
      '50d': 'fog-day', '50n': 'fog-night', 'default': 'cloudy'
    };
    const iconName = iconMap[iconCode] || iconMap.default;
    return `assets/${animated ? 'animated' : 'static'}/${iconName}.svg`;
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
  };

  const updateFavicon = (iconCode) => {
    const iconMap = {
      "01d": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com", "01n": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com",
      "02d": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com", "02n": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com",
      "03d": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com", "03n": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com",
      "04d": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com", "04n": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com",
      "09d": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com", "09n": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com",
      "10d": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com", "10n": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com",
      "11d": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com", "11n": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com",
      "13d": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com", "13n": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com",
      "50d": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com", "50n": "https://openweathermap.org/img/wn/204927782+qxnclst@users.noreply.github.com",
      "default": "favicon.ico"
    };
    elements.faviconLink.href = iconMap[iconCode] || iconMap.default;
  };

  // --- UI Notification Functions ---
  function showNotification(message) {
    elements.notificationMessage.textContent = message;
    elements.notificationOverlay.classList.remove('hidden');
    elements.notificationOverlay.classList.add('show');
    elements.blurOverlay.classList.remove('hidden');
    elements.blurOverlay.classList.add('show');
  }

  function hideNotification() {
    elements.notificationOverlay.classList.remove('show');
    elements.notificationOverlay.classList.add('hidden');
    elements.blurOverlay.classList.remove('show');
    elements.blurOverlay.classList.add('hidden');
  }

  function showLoading(message = "Mendapatkan lokasi...") {
    elements.loadingMessage.textContent = message;
    elements.loadingOverlay.classList.remove('hidden');
    elements.loadingOverlay.classList.add('show');
    elements.blurOverlay.classList.remove('hidden');
    elements.blurOverlay.classList.add('show');
  }

  function hideLoading() {
    elements.loadingOverlay.classList.remove('show');
    elements.loadingOverlay.classList.add('hidden');
    elements.blurOverlay.classList.remove('show');
    elements.blurOverlay.classList.add('hidden');
  }

  // --- Section Visibility Functions ---
  function goToDashboard() {
    elements.landingContent.classList.add('fade-out');
    elements.landingPoweredBy = document.getElementById('landing-powered-by');
    setTimeout(() => {
      elements.landingSection.classList.add('hidden');
      elements.dashboardSection.classList.remove('hidden');
      elements.dashboardContent.classList.remove('fade-out');
      elements.dashboardContent.classList.add('fade-in');
      elements.landingPoweredBy.classList.add('hidden');
    }, 800);
  }

  function goToLanding() {
    elements.dashSearchTop.value = '';
    elements.dashSearchBottom.value = '';
    elements.dashboardContent.classList.remove('fade-in');
    elements.dashboardContent.classList.add('fade-out');
    elements.landingPoweredBy = document.getElementById('landing-powered-by');
    setTimeout(() => {
      elements.dashboardSection.classList.add('hidden');
      elements.landingSection.classList.remove('hidden');
      elements.landingContent.classList.remove('fade-out');
      elements.landingContent.classList.add('fade-in');
      elements.landingPoweredBy.classList.remove('hidden');
    }, 800);
  }

  const updateLayoutForOrientation = () => {
    const isPortrait = window.matchMedia('(orientation: portrait)').matches;
    const isMobileWidth = window.matchMedia('(max-width: 768px)').matches;
    const useStackedGrid = isPortrait || isMobileWidth;

    if (useStackedGrid) {
      elements.forecastRow.classList.remove('default-grid');
      elements.forecastRow.classList.add('stacked-grid');
      elements.forecast3JamCard.style.display = 'block';
    } else {
      elements.forecastRow.classList.add('default-grid');
      elements.forecastRow.classList.remove('stacked-grid');
      elements.forecast3JamCard.style.display = 'grid';
    }
  };

  // --- Data Fetching Functions ---
  const fetchWeatherData = async (cityParams) => {
    const apiUrl = '/.netlify/functions/weather?' + (typeof cityParams === 'string' ? `q=${encodeURIComponent(cityParams)}` : `lat=${cityParams.lat}&lon=${cityParams.lon}`);
    return fetchData(apiUrl, 'weather');
  };

  const fetchForecastData = async (cityParams) => {
    const apiUrl = '/.netlify/functions/forecast?' + (typeof cityParams === 'string' ? `q=${encodeURIComponent(cityParams)}` : `lat=${cityParams.lat}&lon=${cityParams.lon}`);
    return fetchData(apiUrl, 'forecast');
  };

  async function fetchData(apiUrl, type) {
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        const errorData = await response.json();
        const message = response.status === 404 ? 'Kota tidak ditemukan' : `API Error (${type}): ${errorData.error || response.statusText}`;
        throw new Error(message);
      }
      return await response.json();
    } catch (error) {
      console.error(`Failed to fetch ${type} data:`, error);
      showNotification(error.message);
      return null;
    }
  }

  const fetchAiSummary = async (weatherData) => {
    try {
      const response = await fetch('/.netlify/functions/ai-summary', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(weatherData)
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`AI Summary API Error: ${errorData.error || response.statusText}`);
      }
      return (await response.json()).summary;
    } catch (error) {
      console.error("Failed to fetch AI summary:", error);
      return "Gagal mendapatkan ringkasan cuaca AI.";
    }
  };

  // --- Data Processing Functions ---
  const processDailyForecasts = (forecastList, cityWeatherData) => {
    const dailyData = {};
    forecastList.forEach(forecast => {
      const date = new Date(forecast.dt * 1000).toLocaleDateString('en-CA');
      if (!dailyData[date]) {
        dailyData[date] = createDailyForecastObject(date, cityWeatherData);
      }
      updateDailyForecastData(dailyData[date], forecast);
    });
    return Object.values(dailyData).sort((a, b) => (a.date > b.date ? 1 : -1)).slice(1, 6);
  };

  function createDailyForecastObject(date, cityWeatherData) {
    return {
      date: date, temp_max: -Infinity, temp_min: Infinity, feels_like: 0,
      weather_icon: null, weather_description: null,
      name: cityWeatherData.name, sys: cityWeatherData.sys, weather: [{}], main: {}
    };
  }

  function updateDailyForecastData(dailyForecast, forecast) {
    dailyForecast.temp_max = Math.max(dailyForecast.temp_max, forecast.main.temp_max);
    dailyForecast.temp_min = Math.min(dailyForecast.temp_min, forecast.main.temp_min);
    dailyForecast.feels_like += forecast.main.feels_like;
    if (!dailyForecast.weather_icon) {
      dailyForecast.weather_icon = forecast.weather[0].icon;
      dailyForecast.weather_description = forecast.weather[0].description;
      dailyForecast.weather[0] = forecast.weather[0];
      dailyForecast.main = forecast.main;
    }
  }

  // --- Sidebar Functionality ---
  const addSearchHistory = (location) => {
    const existingItem = Array.from(elements.searchHistoryList.children).find(li => li.textContent.includes(location));
    if (!existingItem) {
      const listItem = document.createElement('li');
      listItem.textContent = location;
      listItem.addEventListener('click', () => { initializeDashboard(location); closeSidebar(); });
      listItem.addEventListener('contextmenu', (e) => { e.preventDefault(); removeSearchHistoryItem(listItem); });
      listItem.addEventListener('touchstart', (e) => {
        startTouchTimer(e, listItem);
      });
      listItem.addEventListener('touchend', () => { clearTouchTimer(); });
      listItem.addEventListener('touchcancel', () => { clearTouchTimer(); });

      elements.searchHistoryList.appendChild(listItem);
    }
  };

  function removeSearchHistoryItem(item) {
    elements.searchHistoryList.removeChild(item);
  }

  let longPressTimer;
  let targetListItem;

  function startTouchTimer(event, listItem) {
    targetListItem = listItem;
    longPressTimer = setTimeout(() => {
      removeSearchHistoryItem(targetListItem);
    }, 1000); // 1 detik untuk long-press
  }

  function clearTouchTimer() {
    clearTimeout(longPressTimer);
  }


  function closeSidebar() {
    elements.sidebar.classList.remove('show');
  }

  // --- Dashboard Update Functions ---
  const updateDashboard = async (data, aiSummary, selectedDayIndex = 0) => {
    if (!data) return;
    closeSidebar();
    updateCoordinates(data);
    updateWeatherFacts();

    const isFullData = data.main && data.main.temp !== undefined;
    const tempValues = calculateTemperatureValues(data);

    elements.mainLocation.textContent = `${stylizeWeatherDescription(isFullData ? data.weather[0].description : data.weather_description)} di ${data.name}, ${data.sys?.country || ''}`;
    elements.mainTemp.textContent = `${tempValues.temp}°C`;
    elements.feelsLikeText.textContent = `Terasa seperti: ${tempValues.feelsLike}°C`;
    elements.tempRangeText.textContent = `Rendah ${tempValues.tempMin}°C, Tinggi ${tempValues.tempMax}°C`;
    elements.mainTempIcon.innerHTML = `<img src="${getWeatherIcon(isFullData ? data.weather[0].icon : data.weather_icon, true)}" alt="${data.weather[0].description}" class="forecast-icon">`;
    elements.mainGreeting.textContent = isFullData ? `${getTimeGreeting()}, ${getFormattedDate()}` : `Prakiraan ${new Date(data.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`;
    elements.aiSummaryText.textContent = aiSummary;

    if (isFullData && selectedDayIndex === 0) {
      await updateForecast3Hour(data.name);
    } else {
      elements.forecast3JamContent.innerHTML = '<p>Data belum ada</p>';
      elements.dataBlockContent.innerHTML = '<p>Data belum ada</p>';
    }

    updateLayoutForOrientation();
    Object.values(forecastCards).forEach(card => card.style.display = '');
    goToDashboard();
    addSearchHistory(data.name);
  };

  function calculateTemperatureValues(data) {
    const isFullData = data.main && data.main.temp !== undefined;
    const temp = isFullData ? Math.round(data.main.temp) : Math.round((data.temp_min + data.temp_max) / 2);
    const feelsLike = isFullData ? Math.round(data.main.feels_like) : Math.round(data.feels_like || ((data.temp_min + data.temp_max) / 2));
    const tempMin = isFullData ? Math.round(data.main.temp_min) : Math.round(data.temp_min);
    const tempMax = isFullData ? Math.round(data.main.temp_max) : Math.round(data.temp_max);
    return { temp, feelsLike, tempMin, tempMax };
  }


  async function updateForecast3Hour(cityName) {
    const forecast3HourData = await fetchForecastData(cityName);
    if (forecast3HourData?.list) {
      const forecastList = forecast3HourData.list.slice(0, 3);
      let forecastHTML = '';
      forecastList.forEach(forecast => {
        forecastHTML += createForecastItemHTML(forecast);
      });
      elements.forecast3JamContent.innerHTML = forecastHTML;
      const firstForecast = forecastList[0]; // Use the first forecast for details
      elements.dataBlockContent.innerHTML = createDataBlockHTML(firstForecast);
    } else {
      elements.forecast3JamContent.textContent = "Data belum ada";
      elements.dataBlockContent.innerHTML = "Data belum ada";
    }
  }

  function createForecastItemHTML(forecast) {
    const time = formatTime(forecast.dt);
    const tempForecast = Math.round(forecast.main.temp);
    const iconUrl = getWeatherIcon(forecast.weather[0].icon);
    return `
      <div class="forecast-item">
        <img src="${iconUrl}" alt="${forecast.weather[0].description}" class="forecast-icon">
        <span>${tempForecast}°C - ${time}</span>
      </div>
    `;
  }

  function createDataBlockHTML(forecast) {
    return `Max Wind: ${forecast.wind?.speed || ''}m/s<br>Humidity: ${forecast.main?.humidity || ''}%<br>Pressure: ${forecast.main?.pressure || ''}hPa<br>Sunrise: ${formatTime(forecast.sys?.sunrise || 0)}<br>`;
  }


  const update5DayForecastCards = (dailyForecasts, weatherData) => {
    const dayNames = ["Hari Ini", "Besok", "Day+2", "Day+3", "Day+4"];
    const today = new Date();

    dailyForecasts.unshift({
      date: today.toLocaleDateString('en-CA'),
      temp_max: weatherData.main.temp_max,
      temp_min: weatherData.main.temp_min,
      weather_icon: weatherData.weather[0].icon,
      weather_description: weatherData.weather[0].description,
      weather: weatherData.weather,
      main: weatherData.main,
      name: weatherData.name,
      sys: weatherData.sys
    });

    dailyForecastDataCache = {};
    dailyForecasts.forEach((forecast, index) => {
      dailyForecastDataCache[index] = forecast;
    });

    for (let i = 0; i < Math.min(dailyForecasts.length, 5); i++) {
      updateForecastCard(dailyForecasts[i], forecastCards[Object.keys(forecastCards)[i]], forecastCardTextElements[Object.keys(forecastCardTextElements)[i]], dayNames[i], today, i);
    }

    for (let i = dailyForecasts.length; i < 5; i++) {
      const cardElement = forecastCards[Object.keys(forecastCards)[i]];
      if (cardElement) cardElement.style.display = 'none';
    }
  };

  function updateForecastCard(forecast, cardElement, textElement, dayName, today, index) {
    if (!cardElement) return;
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const temp = Math.round(forecast.main.temp_max);
    const icon = getWeatherIcon(forecast.weather_icon);
    textElement.innerHTML = `
      <div class="forecast-content">
        <div class="forecast-icon-temp">
          <img src="${icon}" alt="${forecast.weather_description}" class="forecast-icon">
          <span>${temp}°C</span>
        </div>
        <span>${dayName}</span>
      </div>
    `;
    cardElement.style.display = '';
  }


  // --- Initialization and Event Handlers ---
  async function initializeDashboard(city) {
    showLoading("Memuat cuaca...");
    try {
      const weatherData = await fetchWeatherData(city);
      const forecast5DayData = await fetchForecastData(city);
      const [aiSummary, dailyForecasts] = await Promise.all([
        fetchAiSummary(weatherData),
        Promise.resolve(processDailyForecasts(forecast5DayData.list, weatherData))
      ]);

      weatherDataCache = weatherData;
      update5DayForecastCards(dailyForecasts, weatherData);
      await updateDashboard(weatherData, aiSummary);
    } catch (error) {
      console.error("Error initializing dashboard:", error);
      showNotification("Gagal mendapatkan data cuaca. Coba lagi nanti.");
    } finally {
      hideLoading();
    }
  }

  async function handleAutoLocation() {
    showLoading("Mendapatkan lokasi...");
    try {
      const position = await getCurrentLocation();
      const { latitude: lat, longitude: lon } = position.coords;
      const weatherData = await fetchWeatherData({ lat, lon });
      const forecast5DayData = await fetchForecastData({ lat, lon });

      const [aiSummary, dailyForecasts] = await Promise.all([
        fetchAiSummary(weatherData),
        Promise.resolve(processDailyForecasts(forecast5DayData.list, weatherData))
      ]);

      weatherDataCache = weatherData;
      update5DayForecastCards(dailyForecasts, weatherData);
      await updateDashboard(weatherData, aiSummary);
    } catch (error) {
      console.error("Error getting location or weather data:", error);
      showNotification("Gagal mendapatkan lokasi atau data cuaca. Pastikan lokasi diaktifkan dan coba lagi.");
    } finally {
      hideLoading();
    }
  }

  function getCurrentLocation() {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject);
    });
  }


  // --- Event Listeners ---
  elements.notificationButtonOk.addEventListener('click', hideNotification);
  elements.blurOverlay.addEventListener('click', hideNotification);
  elements.loadingButtonOk.addEventListener('click', hideLoading);
  elements.loadingOverlay.addEventListener('click', hideLoading);

  elements.navTitle.addEventListener('click', goToLanding);
  elements.sidebarToggle.addEventListener('click', () => { elements.sidebar.classList.toggle('show'); });

  // --- Search Event Listeners ---
  attachSearchEventListeners(elements.landingSearch, initializeDashboard);
  attachSearchEventListeners(elements.dashSearchTop, initializeDashboard);
  attachSearchEventListeners(elements.dashSearchBottom, initializeDashboard);

  function attachSearchEventListeners(inputElement, searchFunction) {
    inputElement.addEventListener('keypress', async (e) => {
      if (e.key === 'Enter') {
        await searchFunction(inputElement.value);
        if (inputElement !== elements.landingSearch) { // Clear only dash search bars
          inputElement.value = '';
        }
      }
    });
  }

  // --- Button Event Listeners ---
  elements.landingLocateButton.addEventListener('click', handleAutoLocation);
  elements.landingSearchButton.addEventListener('click', () => initializeDashboard(elements.landingSearch.value));
  elements.dashLocateTopButton.addEventListener('click', handleAutoLocation);
  elements.dashSearchTopButton.addEventListener('click', () => { initializeDashboard(elements.dashSearchTop.value); elements.dashSearchTop.value = ''; });
  elements.dashLocateBottomButton.addEventListener('click', handleAutoLocation);
  elements.dashSearchBottomButton.addEventListener('click', () => { initializeDashboard(elements.dashSearchBottom.value); elements.dashSearchBottom.value = ''; });

  // --- Prevent Default Form Submission ---
  [elements.landingLocateButton, elements.landingSearchButton, elements.dashLocateTopButton, elements.dashSearchTopButton, elements.dashLocateBottomButton, elements.dashSearchBottomButton].forEach(button => {
    button.addEventListener('click', (event) => event.preventDefault());
  });

  // --- Responsiveness and Sidebar ---
  window.addEventListener('orientationchange', updateLayoutForOrientation);
  window.addEventListener('resize', updateLayoutForOrientation);
  document.addEventListener('click', handleDocumentClick);

  function handleDocumentClick(event) {
    if (!elements.sidebar.contains(event.target) && !elements.sidebarToggle.contains(event.target) && elements.sidebar.classList.contains('show')) {
      closeSidebar();
    }
  }

  // --- 5-Day Forecast Card Selection ---
  Object.values(forecastCards).forEach(card => {
    card.addEventListener('click', function() {
      handleForecastCardClick(this);
    });
  });

  async function handleForecastCardClick(clickedCard) {
    Object.values(forecastCards).forEach(c => c.classList.remove('selected'));
    clickedCard.classList.add('selected');
    const dayIndex = parseInt(clickedCard.dataset.day);
    const selectedDayData = dailyForecastDataCache[dayIndex];
    elements.mainGreeting.textContent = `Prakiraan ${new Date(selectedDayData.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`;
    await updateDashboard(selectedDayData, elements.aiSummaryText.textContent, dayIndex);
  }


  // --- Initial Setup ---
  elements.landingGreeting.textContent = `Selamat ${getTimeGreeting()}, Pengunjung`;
  updateLayoutForOrientation();
  updateWeatherFacts();
  adjustLandingHeight();

  // --- Initial Geolocation Check (Once per session) ---
  if (!localStorage.getItem('geolocation')) {
    handleAutoLocation();
    localStorage.setItem('geolocation', 'true');
  }
}

// --- Weather Facts Functionality ---
const weatherFacts = [
  "Hujan tidak selalu berupa air, di Venus hujan berupa asam sulfat.",
  "Petir bisa mencapai suhu hingga 30.000°C, lima kali lebih panas dari permukaan Matahari.",
  "Salju bisa berwarna merah muda atau merah karena alga yang tumbuh di es.",
  "Awan cumulonimbus bisa tumbuh setinggi 20 km dan menyebabkan badai besar.",
  "Tornado tercepat yang pernah tercatat memiliki kecepatan angin lebih dari 480 km/jam.",
  "Curah hujan tertinggi dalam satu hari terjadi di India, mencapai 182 cm.",
  "Pelangi tidak berbentuk setengah lingkaran, sebenarnya berbentuk lingkaran penuh.",
  "Antartika adalah tempat terkering di dunia, beberapa daerahnya tidak pernah hujan selama 2 juta tahun.",
  "Tetesan hujan tidak berbentuk seperti tetesan air mata, tapi lebih mirip roti burger.",
  "Hujan es terbesar yang pernah tercatat memiliki diameter 20 cm, hampir sebesar bola voli.",
  "Badai pasir bisa membawa debu hingga ribuan kilometer melintasi benua.",
  "Udara panas bisa menyebabkan fatamorgana, membuat jalan tampak basah dari kejauhan.",
  "Ada lebih dari 1.800 badai petir aktif di Bumi pada waktu tertentu.",
  "Musim panas di planet Uranus berlangsung selama 42 tahun karena kemiringan porosnya.",
  "Hujan katak dan ikan pernah dilaporkan terjadi akibat tornado yang mengangkat hewan dari air."
];
let currentFactIndex = 0;
const numCardsToShow = 3;
const factCardsContainer = document.getElementById('fact-cards');
const coordinatesDisplay = document.getElementById('coordinates-display');

const updateWeatherFacts = () => {
  factCardsContainer.classList.remove('slide-in', 'slide-out');
  factCardsContainer.innerHTML = '';

  const visibleFacts = weatherFacts.slice(currentFactIndex, currentFactIndex + numCardsToShow);
  visibleFacts.forEach(fact => {
    const factCard = document.createElement('div');
    factCard.classList.add('fact-card');
    factCard.textContent = fact;
    factCardsContainer.appendChild(factCard);
  });
  factCardsContainer.classList.add('slide-in');
};

document.getElementById('fact-prev').addEventListener('click', () => {
  currentFactIndex = Math.max(0, currentFactIndex - numCardsToShow);
  updateWeatherFacts();
});

document.getElementById('fact-next').addEventListener('click', () => {
  currentFactIndex = Math.min(weatherFacts.length - numCardsToShow, currentFactIndex + numCardsToShow);
  updateWeatherFacts();
});

const updateCoordinates = (data) => {
  coordinatesDisplay.textContent = data?.coord ? `Koordinat Cuaca: [${data.coord.lat.toFixed(4)}, ${data.coord.lon.toFixed(4)}]` : "Koordinat Cuaca: Tidak tersedia";
};

// --- Landing Page Height Adjustment ---
const adjustLandingHeight = () => {
  const landingContent = document.getElementById('landing-content');
  landingContent.style.minHeight = window.innerHeight + 'px'; // Use minHeight to avoid content cutoff
};

window.addEventListener('resize', adjustLandingHeight);