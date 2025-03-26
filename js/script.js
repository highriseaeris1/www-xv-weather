/* script.js */
/* --- START OF FILE script.js --- */
document.addEventListener('DOMContentLoaded', () => {
  // --- Element Selectors ---
  const landingSection = document.getElementById('landing');
  const landingContent = document.getElementById('landing-content');
  const landingSearch = document.getElementById('landing-search');
  const landingGreeting = document.getElementById('landing-greeting');

  const dashboardSection = document.getElementById('dashboard');
  const dashboardContent = document.getElementById('dashboard-content');
  const navTitle = document.getElementById('nav-title');
  const dashSearchTop = document.getElementById('dash-search-top');
  const dashSearchBottom = document.getElementById('dash-search-bottom');
  const forecastRow = document.getElementById('forecast-row');
  const forecast3JamCard = document.getElementById('forecast-3jam');

  // Buttons
  const landingSearchButton = document.getElementById('landing-search-button');
  const landingLocateButton = document.getElementById('landing-locate-button');
  const dashSearchTopButton = document.getElementById('dash-search-top-button');
  const dashLocateTopButton = document.getElementById('dash-locate-top-button');
  const dashSearchBottomButton = document.getElementById('dash-search-bottom-button');
  const dashLocateBottomButton = document.getElementById('dash-locate-bottom-button');

  // Notification & Loading Elements
  const notificationWindow = document.getElementById('notification-window');
  const notificationMessage = document.getElementById('notification-message');
  const notificationButtonOk = document.getElementById('notification-button-ok');
  const loadingWindow = document.getElementById('loading-window');
  const loadingMessage = document.getElementById('loading-message');
  const loadingButtonOk = document.getElementById('loading-button-ok');
  const blurOverlay = document.getElementById('blur-overlay');
  const loadingOverlay = document.getElementById('loading-overlay');

  // Main Card Elements
  const mainGreeting = document.querySelector('.main-greeting');
  const mainLocation = document.querySelector('.main-location');
  const mainTemp = document.querySelector('.main-temp');
  const mainTempIcon = document.querySelector('.main-temp-icon');
  const feelsMinmax = document.querySelectorAll('.feels-minmax');

  // Forecast Elements
  const forecast3JamContent = document.querySelector('#forecast-3jam .forecast-data-content .forecast-block');
  const dataBlockContent = document.querySelector('#forecast-3jam .forecast-data-content .data-block p');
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

  // Theme Toggle Implementation START
  const themeToggle = document.getElementById('theme-toggle');
  let currentTheme = 'auto'; // Default theme

  const applyTheme = (theme) => {
    document.body.classList.remove('light-mode', 'dark-mode');
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      currentTheme = 'dark';
      themeToggle.classList.add('dark');
      themeToggle.classList.remove('light');
    } else if (theme === 'light') {
      document.body.classList.add('light-mode');
      currentTheme = 'light';
      themeToggle.classList.add('light');
      themeToggle.classList.remove('dark');
    } else {
      currentTheme = 'auto';
      themeToggle.classList.remove('dark', 'light');
    }
    localStorage.setItem('theme', currentTheme);
  };

  const toggleTheme = () => {
    if (currentTheme === 'auto') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      applyTheme(systemTheme);
    } else if (currentTheme === 'light') {
      applyTheme('dark');
    } else {
      applyTheme('light');
    }
  };

  // Load theme from local storage
  const storedTheme = localStorage.getItem('theme');
  let initialTheme = storedTheme;

  // If no theme is stored, use system preference ONLY ONCE at startup.
  if (!storedTheme) {
    initialTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  applyTheme(initialTheme);

  themeToggle.addEventListener('click', toggleTheme);
  // Theme Toggle Implementation END

  // About Window Elements
  const aboutOverlay = document.getElementById('about-overlay');
  const aboutWindow = document.getElementById('about-window');
  const aboutCloseButton = document.getElementById('about-close');
  const aboutContent = document.getElementById('about-content');
  const aboutButton = document.getElementById('about-button');

  const aboutTabs = {
    tentang: document.createElement('div'),
    pembuat: document.createElement('div'),
    readme: document.createElement('div'),
  };

  // Function to create About content
  const createAboutContent = () => {
    // Tentang Tab
    aboutTabs.tentang.innerHTML = `
      <div class="about-section">
        <h2>Weather App</h2>
        <p>Aplikasi cuaca ini memberikan informasi cuaca terkini dan prakiraan cuaca untuk beberapa hari ke depan.  Aplikasi ini menggunakan data dari API cuaca OpenWeatherMap dan dilengkapi dengan ringkasan cuaca yang dihasilkan oleh AI untuk memberikan gambaran yang lebih komprehensif tentang kondisi cuaca.</p>
      </div>
    `;

    // Pembuat Tab
    aboutTabs.pembuat.innerHTML = `
      <div class="about-section pembuat">
        <div class="maker">
          <img src="assets/profile1.jpg" alt="Profile 1" class="profile-pic">
          <h3>Qxnclst</h3>
          <p class="small-text">Full-stack Code & Design</p>
        </div>
        <div class="maker">
          <img src="assets/profile2.jpg" alt="Profile 2" class="profile-pic">
          <h3>Deandra (Red)</h3>
          <p class="small-text">Idea & Brainstorming</p>
        </div>
        <div class="maker">
          <img src="assets/profile3.jpg" alt="Profile 3" class="profile-pic">
          <h3>Ibnu (Noot)</h3>
          <p class="small-text">Testing & Documentation</p>
        </div>
      </div>
    `;
    // README Tab (Modified to display plain text)
    fetch('README.md')
      .then(response => response.text())
      .then(readmeText => {
        const escapedReadme = readmeText.replace(/&/g, "&")
                                        .replace(/</g, "<")
                                        .replace(/>/g, ">")
                                        .replace(/"/g, '"')
                                        .replace(/'/g, "'");
        aboutTabs.readme.innerHTML = `<div class="about-section"><pre>${escapedReadme}</pre></div>`;
      });

    // Create the sidebar structure
    const aboutSidebar = document.createElement('div');
    aboutSidebar.classList.add('about-sidebar');
    aboutSidebar.innerHTML = `
      <ul>
        <li data-tab="tentang">Tentang</li>
        <li data-tab="pembuat">Pembuat</li>
        <li data-tab="readme">README Website</li>
      </ul>
    `;

    // Add event listeners to sidebar items
    aboutSidebar.querySelectorAll('li').forEach(item => {
      item.addEventListener('click', () => {
        const tab = item.dataset.tab;
        aboutSidebar.querySelectorAll('li').forEach(li => li.classList.remove('active'));
        item.classList.add('active');
        aboutContent.innerHTML = aboutTabs[tab].outerHTML;
      });
    });

    // Add sidebar and default tab to about window
    aboutWindow.prepend(aboutSidebar); // Add sidebar before content
    aboutContent.appendChild(aboutTabs.tentang); // Show "Tentang" tab by default
  };

  // Function to show About window
  const showAbout = () => {
    aboutOverlay.classList.add('show', 'animate-fade-in');
    aboutOverlay.classList.remove('hidden', 'animate-fade-out');
    document.body.classList.add('blurred');
    aboutContent.appendChild(aboutTabs.tentang); // Default tab
  };

  // Function to hide About window
  const hideAbout = () => {
    aboutOverlay.classList.remove('show', 'animate-fade-in');
    aboutOverlay.classList.add('hidden', 'animate-fade-out');
    document.body.classList.remove('blurred');
    aboutContent.innerHTML = ''; // Clear content
  };

  // --- Data Caching ---
  let dailyForecastDataCache = {};
  let weatherDataCache = null;

  // --- Utility Functions ---
  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    let timeGreeting = '';
    if (hour >= 0 && hour < 5) timeGreeting = 'Dini Hari';
    else if (hour >= 5 && hour < 11) timeGreeting = 'Pagi';
    else if (hour >= 11 && hour < 15) timeGreeting = 'Siang';
    else if (hour >= 15 && hour < 18) timeGreeting = 'Sore';
    else timeGreeting = 'Malam';
    return timeGreeting;
  };

  const getFormattedDate = () => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date().toLocaleDateString('id-ID', options);
  };

  const stylizeWeatherDescription = (description) => {
    return description
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
  };

  const setCookie = (name, value, days) => {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = `${name}=${value};${expires};path=/;SameSite=Strict`;
  };

  const getWeatherIcon = (iconCode, animated = false) => {
    const iconMap = {
      '01d': 'clear-day', '01n': 'clear-night',
      '02d': 'cloudy-1-day', '02n': 'cloudy-1-night',
      '03d': 'cloudy-2-day', '03n': 'cloudy-2-night',
      '04d': 'cloudy-3-day', '04n': 'cloudy-3-night',
      '09d': 'rainy-1-day', '09n': 'rainy-1-night',
      '10d': 'rainy-2-day', '10n': 'rainy-2-night',
      '11d': 'thunderstorms', '11n': 'thunderstorms',
      '13d': 'snowy-1-day', '13n': 'snowy-1-night',
      '50d': 'fog-day', '50n': 'fog-night',
      'default': 'cloudy'
    };
    const iconName = iconMap[iconCode] || iconMap.default;
    return `assets/${animated ? 'animated' : 'static'}/${iconName}.svg`;
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12; // jam 0 jadi 12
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
    faviconLink.href = iconMap[iconCode] || iconMap.default;
  };

  // --- UI Manipulation Functions ---
  const showNotification = (message) => {
    notificationMessage.textContent = message;
    notificationWindow.classList.add('show', 'animate-fade-in');
    notificationWindow.classList.remove('hidden', 'animate-fade-out');
    blurOverlay.classList.add('show', 'animate-fade-in');
    blurOverlay.classList.remove('hidden', 'animate-fade-out');
    document.body.classList.add('blurred');
  };

  const hideNotification = () => {
    notificationWindow.classList.remove('show', 'animate-fade-in');
    notificationWindow.classList.add('hidden', 'animate-fade-out');
    blurOverlay.classList.remove('show', 'animate-fade-in');
    blurOverlay.classList.add('hidden', 'animate-fade-out');
    document.body.classList.remove('blurred');
  };

  const showLoading = (message = "Mendapatkan lokasi...") => {
    loadingMessage.textContent = message;
    loadingWindow.classList.add('show', 'animate-fade-in');
    loadingWindow.classList.remove('hidden', 'animate-fade-out');
    loadingOverlay.classList.add('show', 'animate-fade-in');
    loadingOverlay.classList.remove('hidden', 'animate-fade-out');
    document.body.classList.add('blurred');
  };

  const hideLoading = () => {
    loadingWindow.classList.remove('show', 'animate-fade-in');
    loadingWindow.classList.add('hidden', 'animate-fade-out');
    loadingOverlay.classList.remove('show', 'animate-fade-in');
    loadingOverlay.classList.add('hidden', 'animate-fade-out');
    document.body.classList.remove('blurred');
  };

  const goToDashboard = () => {
    landingContent.classList.add('fade-out');
    const poweredBy = document.getElementById('landing-powered-by'); // Get the element
    setTimeout(() => {
      landingSection.style.display = 'none';
      dashboardSection.classList.remove('hidden');
      dashboardContent.classList.remove('fade-out');
      dashboardContent.classList.add('fade-in');
      poweredBy.style.display = 'none'; // Hide the powered-by section
    }, 800);
  };

const goToLanding = () => {
    dashSearchTop.value = '';
    dashSearchBottom.value = '';
    dashboardContent.classList.remove('fade-in');
    dashboardContent.classList.add('fade-out');
    const poweredBy = document.getElementById('landing-powered-by'); // Get the element
    setTimeout(() => {
      dashboardSection.classList.add('hidden');
      landingSection.style.display = 'flex';
      landingContent.classList.remove('fade-out');
      landingContent.classList.add('fade-in');
      poweredBy.style.display = 'block'; // Show the powered-by section
    }, 800);
  };
  const updateLayoutForOrientation = () => {
    const isPortrait = window.matchMedia('(orientation: portrait)').matches;
    const isMobileWidth = window.matchMedia('(max-width: 768px)').matches;
    const useStackedGrid = isPortrait || isMobileWidth;

    if (useStackedGrid) {
      forecastRow.classList.remove('default-grid');
      forecastRow.classList.add('stacked-grid');
      forecast3JamCard.style.display = 'block';
    } else {
      forecastRow.classList.add('default-grid');
      forecastRow.classList.remove('stacked-grid');
      forecast3JamCard.style.display = 'grid';
    }
  };

  // --- Data Fetching Functions ---
  const fetchWeatherData = async (cityParams) => {
    let apiUrl = '/.netlify/functions/weather?';
    if (typeof cityParams === 'string') {
      apiUrl += `q=${encodeURIComponent(cityParams)}`;
    } else if (cityParams && typeof cityParams === 'object' && cityParams.lat && cityParams.lon) {
      apiUrl += `lat=${cityParams.lat}&lon=${cityParams.lon}`;
    } else {
      throw new Error('Parameter kota tidak valid');
    }

    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        const errorData = await response.json();
        const message = response.status === 404 ? 'Kota tidak ditemukan' : `Error API: ${errorData.error || response.statusText}`;
        throw new Error(message);
      }
      return await response.json();
    } catch (error) {
      console.error("Gagal fetch data cuaca:", error);
      showNotification(error.message);
      return null;
    }
  };

  const fetchForecastData = async (cityParams) => {
    let apiUrl = '/.netlify/functions/forecast?';
    if (typeof cityParams === 'string') {
      apiUrl += `q=${encodeURIComponent(cityParams)}`;
    } else if (cityParams && typeof cityParams === 'object' && cityParams.lat && cityParams.lon) {
      apiUrl += `lat=${cityParams.lat}&lon=${cityParams.lon}`;
    } else {
      throw new Error('Parameter kota tidak valid');
    }

    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        const errorData = await response.json();
        const message = response.status === 404 ? 'Prakiraan cuaca untuk kota tidak ditemukan' : `Error API (Forecast): ${errorData.error || response.statusText}`;
        throw new Error(message);
      }
      return await response.json();
    } catch (error) {
      console.error("Gagal fetch data forecast:", error);
      showNotification(error.message);
      return null;
    }
  };

  const fetchAiSummary = async (weatherData) => {
    try {
      const response = await fetch('/.netlify/functions/ai-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(weatherData),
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
      const date = new Date(forecast.dt * 1000).toLocaleDateString('en-CA'); // YYYY-MM-DD
      if (!dailyData[date]) {
        dailyData[date] = {
          date: date,
          temp_max: -Infinity,
          temp_min: Infinity,
          feels_like: 0,
          weather_icon: null,
          weather_description: null,
          name: cityWeatherData.name,
          sys: cityWeatherData.sys,
          weather: [{}],
          main: {}
        };
      }
      dailyData[date].temp_max = Math.max(dailyData[date].temp_max, forecast.main.temp_max);
      dailyData[date].temp_min = Math.min(dailyData[date].temp_min, forecast.main.temp_min);
      dailyData[date].feels_like += forecast.main.feels_like;
      if (!dailyData[date].weather_icon) {
        dailyData[date].weather_icon = forecast.weather[0].icon;
        dailyData[date].weather_description = forecast.weather[0].description;
        dailyData[date].weather[0] = forecast.weather[0];
        dailyData[date].main = forecast.main;
      }
    });

    return Object.values(dailyData).sort((a, b) => (a.date > b.date ? 1 : -1)).slice(1, 6);
  };

  // --- Sidebar Functionality ---
  const addSearchHistory = (location) => {
    const existingItem = Array.from(searchHistoryList.children).find(li => li.textContent.includes(location));
    if (!existingItem) {
      const listItem = document.createElement('li');
      listItem.textContent = location;
      listItem.addEventListener('click', () => {
        initializeDashboard(location);
        sidebar.classList.remove('show');
      });
      listItem.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        searchHistoryList.removeChild(listItem);
      });
      searchHistoryList.appendChild(listItem);
    }
  };

  const closeSidebar = () => {
    sidebar.classList.remove('show');
  };

  // --- Dashboard Update Functions ---
  const updateDashboard = async (data, aiSummary, selectedDayIndex = 0) => {
    if (!data) return;
    // Close sidebar after successful update
    closeSidebar();

    updateCoordinates(data); // Update koordinat
    updateWeatherFacts(); // Update fakta cuaca

    // Tentukan apakah data merupakan full weather data (current) atau hasil forecast harian
    const isFullData = data.main && data.main.temp !== undefined;

    // Hitung nilai suhu berdasarkan jenis data
    const temp = isFullData
      ? Math.round(data.main.temp)
      : Math.round((data.temp_min + data.temp_max) / 2);
    const feelsLike = isFullData
      ? Math.round(data.main.feels_like)
      : Math.round(data.feels_like || ((data.temp_min + data.temp_max) / 2));
    const tempMin = isFullData
      ? Math.round(data.main.temp_min)
      : Math.round(data.temp_min);
    const tempMax = isFullData
      ? Math.round(data.main.temp_max)
      : Math.round(data.temp_max);

    const description = isFullData
      ? data.weather[0].description
      : data.weather_description;
    const stylizedDescription = stylizeWeatherDescription(description);
    const locationText = `${stylizedDescription} di ${data.name}, ${data.sys?.country || ''}`;

    mainLocation.textContent = locationText;
    mainTemp.textContent = `${temp}°C`;
    feelsMinmax[0].textContent = `Terasa seperti: ${feelsLike}°C`;
    feelsMinmax[1].textContent = `Rendah ${tempMin}°C, Tinggi ${tempMax}°C`;

    const iconCode = isFullData ? data.weather[0].icon : data.weather_icon;
    mainTempIcon.innerHTML = `<img src="${getWeatherIcon(iconCode, true)}" alt="${description}" class="forecast-icon">`;

    if (isFullData && selectedDayIndex === 0) {
      const forecast3HourData = await fetchForecastData(data.name);
      if (forecast3HourData?.list) {
        const forecastList = forecast3HourData.list.slice(0, 3);
        let forecastHTML = '';
        forecastList.forEach(forecast => {
          const time = formatTime(forecast.dt);
          const tempForecast = Math.round(forecast.main.temp);
          const iconUrl = getWeatherIcon(forecast.weather[0].icon);
          forecastHTML += `
            <div class="forecast-item">
              <img src="${iconUrl}" alt="${forecast.weather[0].description}" class="forecast-icon">
              <span>${tempForecast}°C - ${time}</span>
            </div>
          `;
        });
        forecast3JamContent.innerHTML = forecastHTML;
        dataBlockContent.innerHTML = `Max Wind: ${data.wind?.speed || ''}m/s<br>Humidity: ${data.main?.humidity || ''}%<br>Pressure: ${data.main?.pressure || ''}hPa<br>Sunrise: ${formatTime(data.sys?.sunrise || 0)}<br>`;
      } else {
        forecast3JamContent.textContent = "Data belum ada";
        dataBlockContent.innerHTML = "Data belum ada";
      }
    } else {
      forecast3JamContent.innerHTML = '<p>Data belum ada</p>';
      dataBlockContent.innerHTML = '<p>Data belum ada</p>';
    }

    // Jika data full (current weather), tampilkan greeting default
    if (isFullData) {
      mainGreeting.textContent = `${getTimeGreeting()}, ${getFormattedDate()}`;
    }

    aiSummaryText.textContent = aiSummary;

    updateLayoutForOrientation();
    Object.values(forecastCards).forEach(card => card.style.display = '');
    goToDashboard();

    addSearchHistory(data.name);
  };

  const update5DayForecastCards = (dailyForecasts, weatherData) => {
    const dayNames = ["Hari Ini", "Besok", "Day+2", "Day+3", "Day+4"];
    const today = new Date();

    // Tambahkan data hari ini ke awal array forecast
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
      const forecast = dailyForecasts[i];
      const cardId = Object.keys(forecastCards)[i];
      const cardElement = forecastCards[cardId];
      if (cardId && cardElement) {
          const cardTextElement = forecastCardTextElements[cardId];
          const date = new Date(today);
          date.setDate(today.getDate() + i);
          const dayName = dayNames[i]; // Memperbaiki penggunaan variabel (sebelumnya dayStr salah)
          const temp = Math.round(forecast.main.temp_max);
          const icon = getWeatherIcon(forecast.weather_icon); // Gunakan ikon static untuk 5-day forecast
          cardTextElement.innerHTML = `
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
    }

    for (let i = dailyForecasts.length; i < 5; i++) {
      const cardElement = forecastCards[Object.keys(forecastCards)[i]];
      if (cardElement) cardElement.style.display = 'none';
    }
  };

  // --- Initialization and Event Handlers ---
  const initializeDashboard = async (city) => {
    let weatherData, forecast5DayData, aiSummaryTextContent;

    showLoading(); // Tampilkan loading sebelum fetch data

    try {
      weatherData = await fetchWeatherData(city);
      forecast5DayData = await fetchForecastData(city);

      // Fetch AI summary dan proses forecast secara paralel
      const [aiSummary, dailyForecasts] = await Promise.all([
          fetchAiSummary(weatherData),
          Promise.resolve(processDailyForecasts(forecast5DayData.list, weatherData))
      ]);

      aiSummaryTextContent = aiSummary;
      weatherDataCache = weatherData; // Simpan data cuaca ke cache
      update5DayForecastCards(dailyForecasts, weatherData);
      await updateDashboard(weatherData, aiSummaryTextContent); // Update dashboard dengan data current weather

    } catch (error) {
      console.error("Error fetching weather or forecast data:", error);
      showNotification("Gagal mendapatkan data cuaca. Coba lagi nanti.");
      return;
    } finally {
      hideLoading(); // Sembunyikan loading indicator
    }
  };

  const handleAutoLocation = async () => {
    showLoading(); // Tampilkan loading sebelum fetch data
    let weatherData, forecast5DayData, aiSummaryTextContent;

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const { latitude: lat, longitude: lon } = position.coords;
      weatherData = await fetchWeatherData({ lat, lon });
      forecast5DayData = await fetchForecastData({ lat, lon });

      // Fetch AI summary dan proses forecast secara paralel
      const [aiSummary, dailyForecasts] = await Promise.all([
          fetchAiSummary(weatherData),
          Promise.resolve(processDailyForecasts(forecast5DayData.list, weatherData))
      ]);

      aiSummaryTextContent = aiSummary;
      weatherDataCache = weatherData; // Simpan data cuaca ke cache
      update5DayForecastCards(dailyForecasts, weatherData);
      await updateDashboard(weatherData, aiSummaryTextContent); // Update dashboard dengan data current weather

    } catch (error) {
      console.error("Error getting location or weather data:", error);
      showNotification("Gagal mendapatkan lokasi atau data cuaca. Izinkan akses lokasi dan coba lagi.");
    } finally {
      hideLoading(); // Sembunyikan loading indicator
    }
  };

  // --- Event Listeners ---
  notificationButtonOk.addEventListener('click', hideNotification);
  blurOverlay.addEventListener('click', hideNotification);
  loadingButtonOk.addEventListener('click', hideLoading);
  loadingOverlay.addEventListener('click', hideLoading);

  navTitle.addEventListener('click', goToLanding);
  sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('show');
  });

  landingSearch.addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') await initializeDashboard(landingSearch.value);
  });
  dashSearchTop.addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
      await initializeDashboard(dashSearchTop.value);
      dashSearchTop.value = '';
    }
  });
  dashSearchBottom.addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
      await initializeDashboard(dashSearchBottom.value);
      dashSearchBottom.value = '';
    }
  });

  // Tambahan event listener pada landingSearch untuk loading
  landingSearch.addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
      showLoading("Mencari lokasi...");
      try {
        await initializeDashboard(landingSearch.value);
      } catch (error) {
        // Tangani error jika perlu
      } finally {
        hideLoading();
      }
    }
  });

  Object.values(forecastCards).forEach(card => {
    card.addEventListener('click', async function() {
      Object.values(forecastCards).forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');
      const dayIndex = parseInt(this.dataset.day);

      // Dapatkan data forecast harian yang terpilih
      const selectedDayData = dailyForecastDataCache[dayIndex];

      // Update tampilan tanggal di kartu utama
      const selectedDate = new Date(selectedDayData.date);
      mainGreeting.textContent = `Prakiraan ${selectedDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`;

      // Update dashboard menggunakan data forecast harian
      await updateDashboard(selectedDayData, aiSummaryText.textContent, dayIndex);
    });
  });

  landingLocateButton.addEventListener('click', handleAutoLocation);
  landingSearchButton.addEventListener('click', async () => await initializeDashboard(landingSearch.value));
  dashLocateTopButton.addEventListener('click', handleAutoLocation);
  dashSearchTopButton.addEventListener('click', async () => {
    await initializeDashboard(dashSearchTop.value);
    dashSearchTop.value = '';
  });
  dashLocateBottomButton.addEventListener('click', handleAutoLocation);
  dashSearchBottomButton.addEventListener('click', async () => {
    await initializeDashboard(dashSearchBottom.value);
    dashSearchBottom.value = '';
  });

  // Prevent default form submission for buttons inside forms (if any)
  [landingLocateButton, landingSearchButton, dashLocateTopButton, dashSearchTopButton, dashLocateBottomButton, dashSearchBottomButton].forEach(button => {
    button.addEventListener('click', (event) => event.preventDefault());
  });

  window.addEventListener('orientationchange', updateLayoutForOrientation);
  window.addEventListener('resize', updateLayoutForOrientation);

  // Close sidebar when clicking outside
  document.addEventListener('click', (event) => {
    if (!sidebar.contains(event.target) && !sidebarToggle.contains(event.target)) {
      closeSidebar();
    }
  });

  // About window event listeners
  aboutCloseButton.addEventListener('click', hideAbout);
  aboutOverlay.addEventListener('click', (event) => {
    if (event.target === aboutOverlay) {
      hideAbout();
    }
  });
  aboutButton.addEventListener('click', showAbout);

  // Create About content on load
  createAboutContent();

  // --- Initial Setup ---
  landingGreeting.textContent = `Selamat ${getTimeGreeting()}, Pengunjung`;
  updateLayoutForOrientation();

  // Cek apakah geolocation sudah pernah dijalankan sebelumnya
  const geolocationDone = localStorage.getItem('geolocation');
  if (!geolocationDone) {
    handleAutoLocation();
    localStorage.setItem('geolocation', 'true');
  }

});

// Elemen Fakta Cuaca
const weatherFactsSection = document.getElementById('weather-facts');
const coordinatesDisplay = document.getElementById('coordinates-display');
const factCardsContainer = document.getElementById('fact-cards');
const factPrevButton = document.getElementById('fact-prev');
const factNextButton = document.getElementById('fact-next');
let currentFactIndex = 0;
const numFacts = 15; // Ganti dengan jumlah fakta yang sebenarnya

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


const numCardsToShow = 3;

const updateWeatherFacts = () => {
  factCardsContainer.classList.remove('slide-in', 'slide-out'); // Remove existing animations

  factCardsContainer.innerHTML = ''; // Clear existing cards

  const visibleFacts = weatherFacts.slice(currentFactIndex, currentFactIndex + numCardsToShow);
  visibleFacts.forEach(fact => {
    const factCard = document.createElement('div');
    factCard.classList.add('fact-card');
    factCard.textContent = fact;
    factCardsContainer.appendChild(factCard);
  });

  // Add animation class after content is updated
  factCardsContainer.classList.add('slide-in');
};

// Improved animation using CSS transitions and transforms
factPrevButton.addEventListener('click', () => {
  currentFactIndex = Math.max(0, currentFactIndex - numCardsToShow);
  updateWeatherFacts();
});
factNextButton.addEventListener('click', () => {
  currentFactIndex = Math.min(numFacts - numCardsToShow, currentFactIndex + numCardsToShow);
  updateWeatherFacts();
});


const updateCoordinates = (data) => {
  if (data && data.coord) {
    coordinatesDisplay.textContent = `Koordinat Cuaca: [${data.coord.lat.toFixed(4)}, ${data.coord.lon.toFixed(4)}]`;
  } else {
    coordinatesDisplay.textContent = "Koordinat Cuaca: Tidak tersedia";
  }
};

const adjustLandingHeight = () => {
  const landingContent = document.getElementById('landing-content');
  landingContent.style.maxHeight = window.innerHeight + 'px'; // Adjust to viewport height
};

window.addEventListener('resize', adjustLandingHeight); // Call on window resize
adjustLandingHeight(); // Call on page load
