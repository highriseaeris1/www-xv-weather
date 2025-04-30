// file javascript utama untuk semua logika frontend aplikasi cuaca

// listener ini memastikan semua elemen html sudah dimuat sebelum javascript dijalankan
document.addEventListener('DOMContentLoaded', () => {
    // --- [bagian 1: selektor elemen dom] ---
    // memilih elemen-elemen html yang akan dimanipulasi oleh javascript
    // agar tidak perlu query selector berulang kali
  
    // elemen body dan section utama
    const body = document.body;
    const landingSection = document.getElementById('landing'); // section landing page
    const landingContainer = document.getElementById('landing-container'); // kontainer konten landing
    const landingSearch = document.getElementById('landing-search'); // input search di landing
    const landingGreeting = document.getElementById('landing-greeting'); // elemen h1 salam di landing
  
    const dashboardSection = document.getElementById('dashboard'); // section dashboard
    const navTitle = document.getElementById('nav-title'); // judul di navbar
    const dashSearchTop = document.getElementById('dash-search-top'); // input search di dashboard (mobile)
    const dashSearchBottom = document.getElementById('dash-search-bottom'); // input search di dashboard (desktop)
  
    // tombol-tombol
    const landingSearchButton = document.getElementById('landing-search-button'); // tombol search di landing
    const landingLocateButton = document.getElementById('landing-locate-button'); // tombol locate di landing
    const dashSearchTopButton = document.getElementById('dash-search-top-button'); // tombol search di dashboard (mobile)
    const dashLocateTopButton = document.getElementById('dash-locate-top-button'); // tombol locate di dashboard (mobile)
    const dashSearchBottomButton = document.getElementById('dash-search-bottom-button'); // tombol search di dashboard (desktop)
    const dashLocateBottomButton = document.getElementById('dash-locate-bottom-button'); // tombol locate di dashboard (desktop)
  
    // elemen notifikasi & loading overlay
    const overlayContainer = document.getElementById('overlay-container'); // kontainer utama overlay
    const notificationWindow = document.getElementById('notification-window'); // jendela notifikasi
    const notificationMessage = document.getElementById('notification-message'); // pesan di jendela notifikasi
    const notificationButtonOk = document.getElementById('notification-button-ok'); // tombol 'ok' di notifikasi
    const loadingWindow = document.getElementById('loading-window'); // jendela loading
    const loadingMessage = document.getElementById('loading-message'); // pesan di jendela loading
  
    // elemen kartu cuaca utama (main card)
    const mainGreeting = document.querySelector('.main-greeting'); // salam di kartu utama
    const mainLocation = document.querySelector('.main-location'); // lokasi di kartu utama
    const mainTemp = document.querySelector('.main-temp'); // suhu utama
    const mainTempIconImg = document.querySelector('.main-temp-icon img'); // elemen img ikon cuaca utama
    const feelsMinmax = document.querySelectorAll('.feels-minmax'); // elemen p untuk 'feels like' dan min/max (node list)
  
    // elemen prakiraan (forecast)
    const forecast3JamContent = document.querySelector('#forecast-3jam .forecast-block'); // blok konten prakiraan 3 jam
    const dataBlockContent = document.querySelector('#forecast-3jam .data-block p'); // blok konten detail tambahan (angin, dll)
    // objek untuk menyimpan elemen kartu prakiraan 5 hari
    const forecastCards = {
      hariIni: document.getElementById('forecast-hari-ini'),
      besok: document.getElementById('forecast-besok'),
      lainnya1: document.getElementById('forecast-lainnya-1'),
      lainnya2: document.getElementById('forecast-lainnya-2'),
      lainnya3: document.getElementById('forecast-lainnya-3'),
    };
    // objek untuk menyimpan elemen teks (ikon+suhu) di dalam kartu prakiraan 5 hari
    const forecastCardTextElements = {
      hariIni: document.getElementById('forecast-hari-ini-text'),
      besok: document.getElementById('forecast-besok-text'),
      lainnya1: document.getElementById('forecast-lainnya-1-text'),
      lainnya2: document.getElementById('forecast-lainnya-2-text'),
      lainnya3: document.getElementById('forecast-lainnya-3-text'),
    };
  
    // elemen ringkasan ai (ai summary)
    const aiSummaryText = document.querySelector('#ai-summary p'); // elemen p untuk teks ringkasan ai
  
    // elemen favicon (ikon tab browser)
    const faviconLink = document.getElementById('dynamic-favicon');
  
    // elemen sidebar
    const sidebar = document.getElementById('sidebar'); // elemen sidebar
    const sidebarToggle = document.getElementById('nav-sidebar-toggle'); // tombol buka/tutup sidebar
    const searchHistoryList = document.getElementById('search-history'); // elemen ul untuk riwayat pencarian
  
    // elemen tema (theme)
    const themeToggle = document.getElementById('theme-toggle'); // tombol ganti tema
    const lightThemeStyle = document.getElementById('light-theme-style'); // link stylesheet tema terang
    const darkThemeStyle = document.getElementById('dark-theme-style'); // link stylesheet tema gelap
    let currentTheme = 'auto'; // state tema saat ini (default: auto)
    const themeIcons = { light: 'brightness_5', dark: 'brightness_2', auto: 'brightness_auto' }; // ikon untuk setiap tema
    let systemThemeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)'); // media query untuk mendeteksi preferensi tema sistem
  
    // elemen jendela 'tentang' (about window)
    const aboutOverlay = document.getElementById('about-overlay'); // kontainer overlay 'tentang'
    const aboutWindow = document.getElementById('about-window'); // jendela 'tentang'
    const aboutCloseButton = document.getElementById('about-close'); // tombol tutup 'tentang'
    const aboutTabsContainer = document.getElementById('about-tabs'); // kontainer tab di 'tentang'
    const aboutContentArea = document.getElementById('about-content-area'); // area konten tab 'tentang'
    const aboutButton = document.getElementById('about-button'); // tombol untuk membuka 'tentang'
    const aboutTabsContent = {}; // cache untuk konten tab 'tentang' yang sudah dimuat
  
    // elemen fakta cuaca (weather facts)
    const coordinatesDisplay = document.getElementById('coordinates-display'); // elemen p untuk koordinat
    const factCardsContainer = document.getElementById('fact-cards'); // kontainer kartu fakta
    const factPrevButton = document.getElementById('fact-prev'); // tombol fakta sebelumnya
    const factNextButton = document.getElementById('fact-next'); // tombol fakta berikutnya
  
    // --- [bagian 2: cache data] ---
    // objek untuk menyimpan data yang sudah diambil dari api agar tidak fetch berulang kali
    const cache = { weather: {}, forecast: {}, aiSummary: {} };
    // durasi cache dalam milidetik (10 menit)
    const CACHE_DURATION_MS = 10 * 60 * 1000;
  
    // --- [bagian 3: state aplikasi] ---
    // variabel untuk menyimpan state atau kondisi aplikasi saat ini
    let isFetching = false; // flag penanda apakah sedang ada proses fetch data
    let currentWeatherData = null; // menyimpan data cuaca terkini yang sedang ditampilkan
    let dailyForecastData = []; // menyimpan data prakiraan harian yang sudah diproses
    let currentFactIndex = 0; // index fakta cuaca pertama yang ditampilkan
    const numFactsToShow = 3; // jumlah fakta cuaca yang ditampilkan sekaligus
    let currentDayIndex = 0; // index hari prakiraan yang sedang dipilih (0 = hari ini)
  
    // array berisi fakta-fakta cuaca menarik
    const weatherFacts = [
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
  
    // --- [bagian 4: fungsi utilitas] ---
    // fungsi-fungsi pembantu kecil yang sering digunakan
  
    /**
     * @description mendapatkan salam berdasarkan waktu saat ini (Pagi, Siang, Sore, Malam, Dini Hari).
     * @returns {string} salam waktu.
     */
    const getTimeGreeting = () => {
      const hour = new Date().getHours();
      if (hour >= 0 && hour < 5) return 'Dini Hari'; // 00:00 - 04:59
      if (hour >= 5 && hour < 11) return 'Pagi'; // 05:00 - 10:59
      if (hour >= 11 && hour < 15) return 'Siang'; // 11:00 - 14:59
      if (hour >= 15 && hour < 18) return 'Sore'; // 15:00 - 17:59
      return 'Malam'; // 18:00 - 23:59
     };
  
    /**
     * @description memformat objek Date menjadi string tanggal dalam bahasa Indonesia (e.g., "17 Agustus 2024").
     * @param {Date} [date=new Date()] - objek Date yang akan diformat. default: tanggal saat ini.
     * @returns {string} tanggal yang sudah diformat.
     */
    const getFormattedDate = (date = new Date()) => {
      // opsi untuk toLocaleString agar formatnya sesuai
      const options = { day: 'numeric', month: 'long', year: 'numeric' };
      return date.toLocaleDateString('id-ID', options); // gunakan locale 'id-ID'
     };
  
    /**
     * @description mengubah deskripsi cuaca menjadi format Judul (Setiap Kata Diawali Huruf Kapital).
     * @param {string} description - deskripsi cuaca mentah (e.g., "scattered clouds").
     * @returns {string} deskripsi yang sudah diformat (e.g., "Scattered Clouds").
     */
    const stylizeWeatherDescription = (description) => {
      if (!description) return ""; // kembalikan string kosong jika input tidak valid
      // pisahkan string berdasarkan spasi, ubah huruf pertama setiap kata jadi kapital, gabungkan lagi
      return description
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
     };
  
    /**
     * @description membuat kunci unik untuk cache berdasarkan parameter lokasi.
     * @param {string|object} params - parameter lokasi (nama kota string atau objek {lat, lon}).
     * @returns {string|null} kunci cache atau null jika parameter tidak valid.
     */
    const getCacheKey = (params) => {
      if (typeof params === 'string') {
        // jika string (nama kota), gunakan versi lowercase tanpa spasi di awal/akhir
        return params.toLowerCase().trim();
      } else if (params && typeof params === 'object' && params.lat && params.lon) {
        // jika objek koordinat, gunakan format "lat,lon" dengan 2 angka desimal
        return `${params.lat.toFixed(2)},${params.lon.toFixed(2)}`;
      }
      // jika format tidak dikenali, kembalikan null
      return null;
     };
  
    /**
     * @description mengambil data dari cache jika ada dan belum kedaluwarsa.
     * @param {string} type - tipe cache ('weather', 'forecast', 'aiSummary').
     * @param {string} key - kunci cache yang dihasilkan getCacheKey().
     * @returns {any|null} data dari cache atau null jika tidak ada/kedaluwarsa.
     */
    const getCachedData = (type, key) => {
      // cek apakah tipe cache valid dan kunci ada di dalam cache
      const cacheEntry = cache[type]?.[key]; // optional chaining (?.) untuk keamanan
      // jika ada cache entry dan waktu sekarang - waktu cache < durasi cache
      if (cacheEntry && (Date.now() - cacheEntry.timestamp < CACHE_DURATION_MS)) {
        console.log(`[Cache] Using cached ${type} for key: ${key}`);
        return cacheEntry.data; // kembalikan data dari cache
      }
      // jika tidak ada cache atau sudah kedaluwarsa
      console.log(`[Cache] No valid cache for ${type} key: ${key}`);
      return null;
    };
  
    /**
     * @description menyimpan data ke dalam cache.
     * @param {string} type - tipe cache ('weather', 'forecast', 'aiSummary').
     * @param {string} key - kunci cache.
     * @param {any} data - data yang akan disimpan.
     */
    const setCachedData = (type, key, data) => {
      // pastikan kunci valid dan tipe cache ada dalam objek cache
      if (!key || !cache[type]) return;
      // simpan data beserta timestamp saat ini
      cache[type][key] = {
        data: data,
        timestamp: Date.now()
      };
      console.log(`[Cache] Cached ${type} for key: ${key}`);
    };
  
    /**
     * @description mendapatkan url ikon cuaca dari kode ikon openweathermap.
     * @param {string} iconCode - kode ikon dari api (e.g., "01d").
     * @param {boolean} [animated=false] - apakah ingin ikon versi animasi (svg). default: false (versi statis svg).
     * @returns {string} url lengkap ke file ikon svg.
     */
    const getWeatherIconUrl = (iconCode, animated = false) => {
      // mapping dari kode ikon api ke nama file ikon lokal
      const iconMap = {
        '01d': 'clear-day', '01n': 'clear-night', '02d': 'cloudy-1-day', '02n': 'cloudy-1-night',
        '03d': 'cloudy-2-day', '03n': 'cloudy-2-night', '04d': 'cloudy-3-day', '04n': 'cloudy-3-night',
        '09d': 'rainy-1-day', '09n': 'rainy-1-night', '10d': 'rainy-2-day', '10n': 'rainy-2-night',
        '11d': 'thunderstorms', '11n': 'thunderstorms', '13d': 'snowy-1-day', '13n': 'snowy-1-night',
        '50d': 'fog-day', '50n': 'fog-night',
        'default': 'cloudy' // ikon default jika kode tidak ditemukan
      };
      // tentukan nama ikon, gunakan default jika tidak ada di map
      const iconName = iconMap[iconCode] || iconMap.default;
      // tentukan folder berdasarkan parameter animated
      const folder = animated ? 'animated' : 'static';
      // bentuk url lengkap ke file svg
      return `assets/${folder}/${iconName}.svg`;
     };
  
    /**
     * @description memformat timestamp unix (dengan offset timezone) menjadi string waktu 12 jam (e.g., "7:00 AM").
     * @param {number} timestamp - timestamp unix (detik).
     * @param {number} [timezoneOffsetSeconds=0] - offset timezone dari utc dalam detik.
     * @returns {string} waktu yang sudah diformat.
     */
    const formatTime = (timestamp, timezoneOffsetSeconds = 0) => {
      // buat objek date dari timestamp + offset (dalam milidetik)
      const date = new Date((timestamp + timezoneOffsetSeconds) * 1000);
      // dapatkan jam dan menit dalam utc (karena offset sudah ditambahkan)
      let hours = date.getUTCHours();
      const minutes = String(date.getUTCMinutes()).padStart(2, '0'); // tambahkan '0' di depan jika menit < 10
      // tentukan am/pm
      const ampm = hours >= 12 ? 'PM' : 'AM';
      // ubah format jam 24 ke 12
      hours = hours % 12 || 12; // jam 0 jadi 12
      return `${hours}:${minutes} ${ampm}`;
     };
  
     /**
      * @description memperbarui ikon favicon di tab browser sesuai ikon cuaca saat ini.
      * @param {string} iconCode - kode ikon dari api (e.g., "01d").
      */
     const updateFavicon = (iconCode) => {
         // gunakan url ikon png dari openweathermap langsung
         const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
         // set href dari elemen link favicon
         faviconLink.href = iconUrl || 'favicon.ico'; // fallback ke favicon.ico jika url tidak valid
     };
  
    // --- [bagian 5: fungsi manipulasi ui] ---
    // fungsi-fungsi untuk mengubah tampilan antarmuka pengguna
  
    /**
     * @description menampilkan overlay (loading atau notifikasi).
     * @param {'loading' | 'notification'} type - jenis overlay yang ditampilkan.
     * @param {string} [message=""] - pesan yang ditampilkan di overlay.
     */
    const showOverlay = (type, message = "") => {
      console.log(`[UI] Showing overlay: ${type}, Message: ${message}`);
      // tampilkan kontainer overlay utama
      overlayContainer.classList.remove('hidden');
      // cegah scroll body saat overlay aktif
      body.classList.add('no-scroll');
  
      // sembunyikan kedua jendela (loading & notifikasi) terlebih dahulu
      notificationWindow.classList.add('hidden');
      loadingWindow.classList.add('hidden');
  
      let targetWindow; // jendela yang akan ditampilkan
      if (type === 'notification') {
        notificationMessage.textContent = message; // set pesan notifikasi
        targetWindow = notificationWindow;
      } else if (type === 'loading') {
        loadingMessage.textContent = message; // set pesan loading
        targetWindow = loadingWindow;
      }
  
      // tampilkan jendela yang dipilih setelah frame berikutnya (untuk animasi)
      if (targetWindow) {
          // requestanimationframe memastikan dom sudah update sebelum class 'hidden' dihapus
          requestAnimationFrame(() => {
               targetWindow.classList.remove('hidden');
          });
      }
    };
  
    /**
     * @description menyembunyikan overlay yang sedang aktif.
     */
    const hideOverlay = () => {
      console.log("[UI] Hiding overlay");
      // sembunyikan kontainer utama overlay
      overlayContainer.classList.add('hidden');
      // izinkan scroll body kembali
      body.classList.remove('no-scroll');
      // langsung tambahkan class hidden ke jendela agar tidak bisa interaksi selama fade out
      notificationWindow.classList.add('hidden');
      loadingWindow.classList.add('hidden');
    };
  
     /**
      * @description transisi dari halaman landing ke halaman dashboard.
      */
     const goToDashboard = () => {
      // jika sudah di dashboard, jangan lakukan apa-apa
      if (dashboardSection.classList.contains('active')) return;
      console.log("[UI] Transitioning to Dashboard");
  
      // mulai animasi fade out untuk landing page
      landingSection.classList.remove('active');
      landingContainer.classList.remove('animate-fade-in'); // hapus kelas fade-in jika ada
      landingContainer.classList.add('animate-fade-out');
  
      // setelah animasi fade out selesai (300ms)
      setTimeout(() => {
          // sembunyikan landing, tampilkan dashboard
          landingSection.classList.add('hidden');
          dashboardSection.classList.remove('hidden');
          dashboardSection.classList.add('active');
  
          // picu animasi pop-in untuk elemen-elemen dashboard setelah delay singkat
          setTimeout(() => {
              // pilih semua elemen yang ingin dianimasikan
              dashboardSection.querySelectorAll('.weather-card, #forecast-row, #dash-search-bar-bottom, #weather-facts').forEach(el => {
                  // reset animasi sebelumnya (jika ada)
                  el.style.opacity = '0'; // mulai dari transparan
                  el.style.animation = 'none'; // hapus animasi
                  void el.offsetWidth; // paksa browser repaint (trik untuk restart animasi css)
  
                  // tentukan nama animasi (bisa berbeda untuk elemen berbeda)
                  const animationName = el.classList.contains('fact-card') ? 'popIn' : 'popIn';
                  // dapatkan delay dari css variable --delay atau default 0s
                  const delay = el.style.getPropertyValue('--delay') || '0s';
                  // terapkan animasi popin
                  el.style.animation = `${animationName} 0.5s ease-out forwards ${delay}`;
              });
          }, 50); // delay 50ms sebelum memulai animasi pop-in
  
          // perbarui layout responsif jika perlu
          updateLayoutForScreenSize();
      }, 300); // durasi harus cocok dengan animasi fade-out css (0.3s)
    };
  
    /**
     * @description transisi dari halaman dashboard kembali ke halaman landing.
     */
    const goToLanding = () => {
      // jika sudah di landing, jangan lakukan apa-apa
      if (landingSection.classList.contains('active')) return;
      console.log("[UI] Transitioning to Landing");
  
      // kosongkan input search di dashboard
      dashSearchTop.value = '';
      dashSearchBottom.value = '';
  
      // sembunyikan dashboard
      dashboardSection.classList.remove('active');
      // (opsional) tambahkan animasi fade-out untuk dashboard jika diinginkan
      // dashboardSection.classList.add('animate-fade-out');
  
      // setelah delay (sesuaikan jika ada animasi fade-out dashboard)
      setTimeout(() => {
          // sembunyikan dashboard, tampilkan landing
          dashboardSection.classList.add('hidden');
          landingSection.classList.remove('hidden');
          landingSection.classList.add('active');
          // mulai animasi fade-in untuk landing
          landingContainer.classList.remove('animate-fade-out'); // hapus kelas fade-out jika ada
          landingContainer.classList.add('animate-fade-in'); // Add fade-in
          // perbarui layout responsif jika perlu
          updateLayoutForScreenSize();
      }, 300); // delay (sesuaikan dengan durasi animasi fade-out dashboard jika ada)
    };
  
    /**
     * @description menyesuaikan kelas css pada body berdasarkan lebar layar (mobile vs desktop).
     */
    const updateLayoutForScreenSize = () => {
      // cek apakah lebar window <= 768px
      const isMobileWidth = window.innerWidth <= 768;
      // tambahkan/hapus class 'mobile-layout' pada body
      body.classList.toggle('mobile-layout', isMobileWidth);
      // css akan menggunakan class ini untuk menampilkan/menyembunyikan elemen .mobile-only/.desktop-only
      console.log(`[UI] Layout updated: ${isMobileWidth ? 'Mobile' : 'Desktop'}`);
    };
  
    // --- [bagian 6: manajemen tema] ---
    // fungsi-fungsi untuk mengatur tema terang, gelap, dan otomatis
  
    /**
     * @description handler untuk perubahan preferensi tema sistem. hanya dipanggil saat tema 'auto'.
     * @param { MediaQueryListEvent } event - event perubahan media query.
     */
    const handleSystemThemeChange = (event) => {
        // fungsi ini hanya aktif jika currentTheme === 'auto'
        console.log("[Theme] System theme changed:", event.matches ? "Dark" : "Light");
        // pastikan state masih 'auto' (jaga-jaga)
        if (currentTheme === 'auto') {
            applyTheme('auto'); // terapkan ulang logika 'auto'
        }
    };
  
    /**
     * @description menerapkan tema yang dipilih (light, dark, atau auto).
     * @param {'light' | 'dark' | 'auto'} theme - tema yang akan diterapkan.
     */
    const applyTheme = (theme) => {
      console.log(`[Theme] Applying theme: ${theme}`);
  
      // selalu hapus listener perubahan tema sistem sebelum menambahkannya lagi (jika perlu)
      // ini mencegah listener duplikat jika applyTheme dipanggil berkali-kali
      systemThemeMediaQuery.removeEventListener('change', handleSystemThemeChange);
      console.log("[Theme] Removed system theme listener (if any).");
  
      // simpan tema saat ini
      currentTheme = theme;
  
      // nonaktifkan kedua stylesheet tema terlebih dahulu
      lightThemeStyle.disabled = true;
      darkThemeStyle.disabled = true;
      // hapus kelas tema dari body
      body.classList.remove('light-mode', 'dark-mode');
      // default ikon adalah 'auto'
      let iconName = themeIcons.auto;
  
      // logika pemilihan tema
      if (theme === 'light') {
          lightThemeStyle.disabled = false; // aktifkan stylesheet terang
          body.classList.add('light-mode'); // tambahkan kelas terang
          iconName = themeIcons.light; // set ikon terang
      } else if (theme === 'dark') {
          darkThemeStyle.disabled = false; // aktifkan stylesheet gelap
          body.classList.add('dark-mode'); // tambahkan kelas gelap
          iconName = themeIcons.dark; // set ikon gelap
      } else { // jika tema 'auto'
          // cek preferensi tema sistem saat ini
          const systemPrefersDark = systemThemeMediaQuery.matches;
          console.log(`[Theme] Auto mode: System prefers dark = ${systemPrefersDark}`);
          if (systemPrefersDark) {
              // jika sistem gelap, aktifkan stylesheet gelap
              darkThemeStyle.disabled = false;
              body.classList.add('dark-mode');
          } else {
              // jika sistem terang, aktifkan stylesheet terang
              lightThemeStyle.disabled = false;
              body.classList.add('light-mode');
          }
          iconName = themeIcons.auto; // set ikon auto
          // tambahkan listener perubahan tema sistem *hanya* untuk mode 'auto'
          systemThemeMediaQuery.addEventListener('change', handleSystemThemeChange);
          console.log("[Theme] Added system theme listener for auto mode.");
      }
  
      // perbarui ikon tombol tema
      themeToggle.innerHTML = `<i class="material-icons">${iconName}</i>`;
      // simpan pilihan tema ke localStorage
      localStorage.setItem('theme', theme);
    };
  
    /**
     * @description mengganti tema ke pilihan berikutnya (light -> dark -> auto -> light).
     */
    const cycleTheme = () => {
      let nextTheme;
      if (currentTheme === 'light') nextTheme = 'dark';
      else if (currentTheme === 'dark') nextTheme = 'auto';
      else nextTheme = 'light'; // dari 'auto' kembali ke 'light'
      applyTheme(nextTheme); // terapkan tema berikutnya
    };
  
    /**
     * @description menginisialisasi tema saat aplikasi dimuat, berdasarkan preferensi tersimpan atau default 'auto'.
     */
    const initializeTheme = () => {
        // ambil tema yang tersimpan di localStorage
        const storedTheme = localStorage.getItem('theme');
        console.log("[Theme] Initializing theme. Stored theme:", storedTheme);
        // tentukan tema awal: gunakan tema tersimpan jika valid, jika tidak gunakan 'auto'
        const initialTheme = ['light', 'dark', 'auto'].includes(storedTheme) ? storedTheme : 'auto';
        applyTheme(initialTheme); // terapkan tema awal
    };
    // --- [akhir bagian tema] ---
  
    // --- [bagian 7: fungsi fetch data] ---
    // fungsi untuk mengambil data dari api (melalui netlify functions)
  
    /**
     * @description mengambil data dari endpoint api (weather, forecast, aiSummary).
     * @param {'weather' | 'forecast' | 'aiSummary'} endpoint - jenis data yang diminta.
     * @param {string | object} params - parameter lokasi (nama kota atau {lat, lon}) atau data cuaca untuk ai.
     * @returns {Promise<object|string|null>} promise yang resolve dengan data yang diterima, atau null jika gagal.
     */
    const fetchData = async (endpoint, params) => {
      // cegah fetch ganda jika sedang ada proses fetch lain
      if (isFetching) {
        console.warn("[API] Fetch already in progress, skipping.");
        showOverlay('notification', 'Harap tunggu proses sebelumnya selesai.');
        return null;
      }
      isFetching = true; // set flag fetching jadi true
  
      // tentukan pesan loading berdasarkan endpoint
      let loadingMsg = "Memuat data...";
      if (endpoint === 'weather') loadingMsg = "Memuat cuaca saat ini...";
      else if (endpoint === 'forecast') loadingMsg = "Memuat prakiraan...";
      else if (endpoint === 'aiSummary') loadingMsg = "Memuat ringkasan AI...";
      showOverlay('loading', loadingMsg); // tampilkan overlay loading
      console.log(`[API] Starting fetch for ${endpoint} with params:`, params);
  
      // buat kunci cache
      const cacheKey = getCacheKey(params);
      // tentukan tipe cache (sama dengan endpoint, kecuali ai)
      const cacheType = endpoint === 'aiSummary' ? 'aiSummary' : endpoint;
      // coba ambil data dari cache
      const cached = cacheKey ? getCachedData(cacheType, cacheKey) : null;
  
      // jika ada data di cache dan valid
      if (cached) {
          console.log(`[API] Cache hit for ${endpoint}`);
          hideOverlay(); // sembunyikan loading
          isFetching = false; // reset flag fetching
          return cached; // kembalikan data dari cache
      }
      console.log(`[API] Cache miss for ${endpoint}. Fetching new data...`);
  
      // --- pastikan nama fungsi netlify sesuai ---
      // nama ini harus sama persis dengan nama file js di folder netlify/functions
      const functionNames = {
          weather: 'weather',     // -> /.netlify/functions/weather
          forecast: 'forecast',   // -> /.netlify/functions/forecast
          aiSummary: 'ai-summary' // -> /.netlify/functions/ai-summary (perhatikan tanda hubung)
      };
      const functionName = functionNames[endpoint];
      // jika endpoint tidak ada di map, hentikan proses
      if (!functionName) {
          isFetching = false;
          hideOverlay();
          showOverlay('notification', `Endpoint tidak dikenal: ${endpoint}`);
          return null;
      }
      // ---
  
      // bentuk url api netlify function
      let apiUrl = `/.netlify/functions/${functionName}`;
      // opsi default untuk fetch (method get)
      let options = { method: 'GET' };
  
      try {
          // jika endpoint adalah ai summary
          if (endpoint === 'aiSummary') {
              // ai summary memerlukan data cuaca lengkap dalam body request (method post)
              if (!params || typeof params !== 'object' || !params.coord) {
                   throw new Error('Data cuaca tidak valid untuk ringkasan AI.');
              }
              options = {
                  method: 'POST', // gunakan method post
                  headers: { 'Content-Type': 'application/json' }, // set header content type
                  body: JSON.stringify(params), // kirim data cuaca dalam body sebagai json string
              };
              console.log("[API] AI Summary POST request");
          } else { // jika endpoint weather atau forecast (method get)
              const queryParams = new URLSearchParams(); // objek untuk membuat query string
              if (typeof params === 'string') {
                  // jika parameter adalah string (nama kota)
                  queryParams.append('q', params);
              } else if (params && typeof params === 'object' && params.lat && params.lon) {
                  // jika parameter adalah objek koordinat
                  queryParams.append('lat', params.lat);
                  queryParams.append('lon', params.lon);
              } else {
                  // jika parameter tidak valid
                  throw new Error('Parameter lokasi tidak valid.');
              }
              // tambahkan query string ke url
              apiUrl += `?${queryParams.toString()}`;
              console.log(`[API] Fetching GET URL: ${apiUrl}`);
          }
  
          // lakukan fetch ke netlify function
          const response = await fetch(apiUrl, options);
          console.log(`[API] Response status for ${endpoint}: ${response.status}`);
  
          // ambil teks respons terlebih dahulu untuk debugging error yang lebih baik
          const responseText = await response.text();
  
          // jika respons tidak ok (status bukan 2xx)
          if (!response.ok) {
              let errorData = { message: `Respons server tidak OK (${response.status})` };
              try {
                  // coba parse respons error sebagai json (netlify functions mungkin mengirim json error)
                  errorData = JSON.parse(responseText);
              } catch (e) {
                  // jika gagal parse json, gunakan teks mentah
                  console.warn("[API] Failed to parse error response as JSON. Response text:", responseText);
                  errorData.details = responseText.substring(0, 200); // sertakan sebagian teks error
              }
              // buat pesan error yang lebih informatif
              const message = response.status === 404
              ? `Lokasi tidak ditemukan.` // pesan khusus untuk 404
              : `Error API (${endpoint} - ${response.status}): ${errorData?.error || errorData?.message || response.statusText || 'Unknown error'}`;
              console.error("[API] Error Data:", errorData);
              throw new Error(message); // lempar error
          }
  
          // jika respons ok, parse teks sebagai json
          const data = JSON.parse(responseText);
  
          // proses data setelah berhasil fetch
          if (endpoint === 'aiSummary') {
              // untuk ai summary, ambil teks ringkasan dari data
              const summaryText = data.summary;
              if (typeof summaryText !== 'string' || !summaryText.trim()) {
                  // jika format respons ai tidak sesuai
                  console.warn("[API] AI Summary response missing or empty summary text:", data);
                  throw new Error("Respons AI Summary tidak valid.");
              }
              // simpan ringkasan ai ke cache (gunakan cachekey dari data cuaca asli)
              setCachedData('aiSummary', cacheKey, summaryText);
              return summaryText; // kembalikan teks ringkasan
          } else {
              // untuk weather dan forecast
              if (endpoint === 'weather' && cacheKey) {
                  // tambahkan cachekey ke data cuaca untuk digunakan saat fetch ai nanti
                  data._cacheKey = cacheKey;
              }
              // simpan data weather/forecast ke cache
              setCachedData(endpoint, cacheKey, data);
              return data; // kembalikan objek data
          }
      } catch (error) {
          // tangani error fetch atau error lainnya
          console.error(`[API] Gagal fetch data ${endpoint}:`, error);
          // tampilkan notifikasi error ke pengguna
          showOverlay('notification', error.message || `Gagal memuat data ${endpoint}.`);
          return null; // kembalikan null jika gagal
      } finally {
          // blok finally selalu dijalankan, baik sukses maupun gagal
          // pastikan overlay loading selalu disembunyikan dan flag fetching direset
          hideOverlay();
          isFetching = false;
          console.log(`[API] Fetch complete for ${endpoint}. isFetching: ${isFetching}`);
      }
    };
    // --- [akhir bagian fetch data] ---
  
    // --- [bagian 8: fungsi proses data] ---
    // fungsi untuk mengolah data mentah dari api menjadi format yang lebih mudah digunakan
  
    /**
     * @description memproses daftar prakiraan per 3 jam dari api menjadi data prakiraan harian (maks 5 hari).
     * @param {array} forecastList - array 'list' dari respons api forecast openweathermap.
     * @param {number} timezoneOffsetSeconds - offset timezone lokasi dalam detik.
     * @returns {array} array objek prakiraan harian, masing-masing berisi:
     *                  { date, temp_max, temp_min, icons, descriptions, hourly_temps, main_icon, main_description, temp_avg, description_summary }
     */
    const processDailyForecasts = (forecastList, timezoneOffsetSeconds) => {
        const dailyData = {}; // objek untuk mengelompokkan data per hari
        const today = new Date(); // tanggal hari ini
        today.setHours(0, 0, 0, 0); // set waktu ke awal hari
  
        // validasi input
        if (!forecastList || !Array.isArray(forecastList)) {
            console.error("Invalid forecastList provided to processDailyForecasts");
            return []; // kembalikan array kosong jika input tidak valid
        }
  
        // iterasi setiap item prakiraan 3 jam
        forecastList.forEach(forecast => {
            // hitung timestamp lokal berdasarkan timestamp utc + offset
            const localTimestamp = forecast.dt + timezoneOffsetSeconds;
            // buat objek date dari timestamp lokal (dalam milidetik)
            const date = new Date(localTimestamp * 1000);
            // buat string tanggal format yyyy-mm-dd sebagai kunci
            const dateString = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
  
            // jika kunci tanggal ini belum ada di dailyData, inisialisasi
            if (!dailyData[dateString]) {
                dailyData[dateString] = {
                    date: dateString, // tanggal
                    temp_max: -Infinity, // suhu maks awal
                    temp_min: Infinity, // suhu min awal
                    icons: [], // array kode ikon dalam sehari
                    descriptions: new Set(), // set deskripsi unik dalam sehari
                    hourly_temps: [], // array suhu per 3 jam
                    main_icon: null, // ikon utama (dipilih sekitar siang hari)
                    main_description: null // deskripsi utama
                };
            }
  
            // update suhu min/max harian
            dailyData[dateString].temp_max = Math.max(dailyData[dateString].temp_max, forecast.main.temp_max);
            dailyData[dateString].temp_min = Math.min(dailyData[dateString].temp_min, forecast.main.temp_min);
            // tambahkan ikon dan deskripsi ke list harian
            dailyData[dateString].icons.push(forecast.weather[0].icon);
            dailyData[dateString].descriptions.add(stylizeWeatherDescription(forecast.weather[0].description));
            // tambahkan suhu saat ini ke list suhu harian
            dailyData[dateString].hourly_temps.push(forecast.main.temp);
  
            // pilih ikon dan deskripsi utama (prioritaskan sekitar jam 11-14)
            const forecastHour = date.getUTCHours(); // dapatkan jam (utc, karena date dibuat dari timestamp lokal)
            if ((forecastHour >= 11 && forecastHour <= 14) || !dailyData[dateString].main_icon) {
                dailyData[dateString].main_icon = forecast.weather[0].icon;
                dailyData[dateString].main_description = stylizeWeatherDescription(forecast.weather[0].description);
            }
        });
  
        // proses tambahan setelah semua data dikelompokkan per hari
         Object.values(dailyData).forEach(day => {
              // hitung suhu rata-rata harian
              if (day.hourly_temps.length > 0) {
                  day.temp_avg = day.hourly_temps.reduce((a, b) => a + b, 0) / day.hourly_temps.length;
              } else {
                  // fallback jika tidak ada data suhu jam-an
                  day.temp_avg = (day.temp_min + day.temp_max) / 2;
              }
              // fallback jika ikon/deskripsi utama tidak terpilih (misal data hanya malam hari)
              if (!day.main_icon && day.icons.length > 0) {
                  day.main_icon = day.icons[0]; // ambil ikon pertama
                  day.main_description = Array.from(day.descriptions)[0] || "N/A"; // ambil deskripsi pertama
              }
              // buat ringkasan deskripsi (gabungkan semua deskripsi unik)
              day.description_summary = Array.from(day.descriptions).join(', ');
          });
  
        // filter dan sortir data harian
        const todayUTCStart = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()); // awal hari ini dalam utc
  
        return Object.values(dailyData)
            // filter: ambil hanya hari ini dan ke depan
            .filter(day => {
                const dayDateParts = day.date.split('-').map(Number); // pecah yyyy-mm-dd jadi [yyyy, mm, dd]
                const dayUTCStart = Date.UTC(dayDateParts[0], dayDateParts[1] - 1, dayDateParts[2]); // awal hari forecast dalam utc (bulan - 1)
                return dayUTCStart >= todayUTCStart; // bandingkan dengan awal hari ini
            })
            // sortir berdasarkan tanggal (ascending)
            .sort((a, b) => (a.date > b.date ? 1 : -1))
            // ambil maksimal 5 hari pertama
            .slice(0, 5);
     };
    // --- [akhir bagian proses data] ---
  
    // --- [bagian 9: fungsi sidebar dan riwayat pencarian] ---
    // fungsi untuk mengelola sidebar dan riwayat pencarian
  
    // muat riwayat dari localStorage atau array kosong jika tidak ada
    let searchHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    let longPressTimer; // timer untuk deteksi long press
    const LONG_PRESS_DURATION = 700; // durasi long press dalam milidetik
  
    /**
     * @description menampilkan daftar riwayat pencarian di sidebar.
     */
    const renderSearchHistory = () => {
      searchHistoryList.innerHTML = ''; // kosongkan list sebelumnya
  
      // jika tidak ada riwayat, tampilkan pesan
      if (searchHistory.length === 0) {
          const noHistoryItem = document.createElement('li');
          noHistoryItem.textContent = 'Belum ada riwayat.';
          noHistoryItem.style.cursor = 'default';
          noHistoryItem.style.color = 'var(--text-color-subtle)';
          searchHistoryList.appendChild(noHistoryItem);
          return; // hentikan fungsi
      }
  
      // iterasi setiap lokasi dalam riwayat
      searchHistory.forEach(location => {
        const listItem = document.createElement('li');
        listItem.textContent = location;
        listItem.dataset.location = location; // simpan lokasi di data-* attribute
  
        // event listener untuk klik biasa (membuka cuaca lokasi)
        listItem.addEventListener('click', () => {
          if (isFetching) { showOverlay('notification', 'Harap tunggu...'); return; } // jangan lakukan jika sedang fetching
          initializeDashboard(location); // muat dashboard untuk lokasi ini
          closeSidebar(); // tutup sidebar setelah diklik
        });
  
        // event listener untuk klik kanan (menghapus item) - untuk desktop
        listItem.addEventListener('contextmenu', (e) => {
            e.preventDefault(); // cegah menu konteks default muncul
            removeSearchHistory(location); // hapus item dari riwayat
        });
  
        // event listener untuk sentuhan (touch) - untuk mobile
        let touchStartX, touchStartY; // koordinat awal sentuhan
  
        // saat sentuhan dimulai
        listItem.addEventListener('touchstart', (e) => {
            // simpan posisi awal sentuhan
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            // hapus timer long press sebelumnya (jika ada)
            clearTimeout(longPressTimer);
            // mulai timer baru untuk long press
            longPressTimer = setTimeout(() => {
                // jika timer selesai (long press terdeteksi)
                listItem.classList.add('long-pressed'); // tambahkan class untuk feedback visual
                if (navigator.vibrate) navigator.vibrate(50); // getarkan perangkat jika didukung
                removeSearchHistory(location); // hapus item
                longPressTimer = null; // reset timer
                // hapus feedback visual setelah beberapa saat
                setTimeout(() => listItem.classList.remove('long-pressed'), 300);
            }, LONG_PRESS_DURATION); // set durasi long press
        }, { passive: true }); // opsi passive: true untuk performa scroll
  
        // saat jari bergerak setelah sentuhan dimulai
        listItem.addEventListener('touchmove', (e) => {
            const threshold = 10; // batas toleransi gerakan (px)
            // jika jari bergerak melebihi threshold saat timer aktif
            if (longPressTimer && (Math.abs(e.touches[0].clientX - touchStartX) > threshold || Math.abs(e.touches[0].clientY - touchStartY) > threshold)) {
                // batalkan timer long press (dianggap scroll atau swipe biasa)
                clearTimeout(longPressTimer);
                longPressTimer = null;
                listItem.classList.remove('long-pressed'); // hapus feedback visual
            }
        });
  
        // saat sentuhan berakhir
        listItem.addEventListener('touchend', () => {
            if (longPressTimer) clearTimeout(longPressTimer); // batalkan timer jika belum selesai
            longPressTimer = null;
            listItem.classList.remove('long-pressed');
        });
  
        // saat sentuhan dibatalkan (misal oleh sistem)
        listItem.addEventListener('touchcancel', () => {
            clearTimeout(longPressTimer);
            longPressTimer = null;
            listItem.classList.remove('long-pressed');
        });
  
        // tambahkan item list ke ul
        searchHistoryList.appendChild(listItem);
      });
     };
  
    /**
     * @description menambahkan lokasi ke riwayat pencarian (maksimal 10 item).
     * @param {string} location - nama lokasi yang akan ditambahkan.
     */
    const addSearchHistory = (location) => {
      // normalisasi nama lokasi (lowercase) untuk perbandingan
      const lowerCaseLocation = location.toLowerCase();
      // hapus lokasi yang sama (jika sudah ada) agar tidak duplikat
      searchHistory = searchHistory.filter(item => item.toLowerCase() !== lowerCaseLocation);
      // tambahkan lokasi baru ke awal array (paling baru)
      searchHistory.unshift(location);
      // batasi jumlah riwayat maksimal 10
      if (searchHistory.length > 10) searchHistory = searchHistory.slice(0, 10);
      // simpan riwayat baru ke localStorage
      localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
      // render ulang daftar riwayat di sidebar
      renderSearchHistory();
    };
  
    /**
     * @description menghapus lokasi dari riwayat pencarian.
     * @param {string} location - nama lokasi yang akan dihapus.
     */
    const removeSearchHistory = (location) => {
      // filter array, buang item yang cocok dengan lokasi yang akan dihapus
      searchHistory = searchHistory.filter(item => item !== location);
      // simpan riwayat yang sudah difilter ke localStorage
      localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
      // render ulang daftar riwayat
      renderSearchHistory();
    };
  
    /**
     * @description menampilkan sidebar.
     */
    const openSidebar = () => {
      console.log("[UI] Opening sidebar");
      sidebar.classList.add('show'); // tambahkan class 'show' untuk memicu animasi css
     };
  
    /**
     * @description menyembunyikan sidebar.
     */
    const closeSidebar = () => {
      console.log("[UI] Closing sidebar");
      sidebar.classList.remove('show'); // hapus class 'show'
     };
    // --- [akhir bagian sidebar] ---
  
    // --- [bagian 10: fungsi update dashboard] ---
    // fungsi untuk memperbarui elemen-elemen di dashboard dengan data baru
  
    /**
     * @description fungsi utama untuk memperbarui seluruh dashboard dengan data baru.
     * @param {object} weatherData - data cuaca saat ini dari api.
     * @param {array} forecastList - data prakiraan harian yang sudah diproses (hasil processDailyForecasts).
     * @param {string} aiSummary - teks ringkasan ai.
     */
    const updateDashboard = async (weatherData, forecastList, aiSummary) => {
        console.log("[UI] Updating dashboard with new data...");
  
        // validasi data cuaca
        if (!weatherData || !weatherData.coord) {
            console.error("[UI] Invalid weather data for dashboard update:", weatherData);
            showOverlay('notification', "Gagal memproses data cuaca.");
            return; // hentikan jika data tidak valid
        }
  
        // simpan data saat ini ke state global
        currentWeatherData = weatherData;
        dailyForecastData = forecastList || []; // gunakan array kosong jika forecastList null/undefined
  
        // update favicon
        updateFavicon(weatherData.weather[0].icon);
  
        // update kartu cuaca utama
        mainGreeting.textContent = `${getTimeGreeting()}, ${getFormattedDate()}`;
        const locationName = `${weatherData.name}, ${weatherData.sys?.country || ''}`; // nama kota + negara (jika ada)
        mainLocation.textContent = locationName;
        navTitle.textContent = `Xv Weather - ${weatherData.name}`; // update judul navbar
        mainTemp.textContent = `${Math.round(weatherData.main.temp)}°C`; // suhu bulat
        mainTempIconImg.src = getWeatherIconUrl(weatherData.weather[0].icon, true); // ikon animasi
        mainTempIconImg.alt = weatherData.weather[0].description; // alt text ikon
        feelsMinmax[0].textContent = `Terasa seperti: ${Math.round(weatherData.main.feels_like)}°C`;
        feelsMinmax[1].textContent = `Rendah ${Math.round(weatherData.main.temp_min)}°C, Tinggi ${Math.round(weatherData.main.temp_max)}°C`;
  
        // update tampilan koordinat di bagian fakta
        updateCoordinates(weatherData);
  
        // update prakiraan 3 jam dan detail tambahan
        // fetch lagi data forecast spesifik untuk 3 jam (kemungkinan besar dari cache)
        const currentForecastData = await fetchData('forecast', { lat: weatherData.coord.lat, lon: weatherData.coord.lon });
        update3HourForecast(currentForecastData, weatherData.timezone);
  
        // update ringkasan ai
        aiSummaryText.textContent = aiSummary || "Gagal memuat ringkasan AI.";
  
        // update kartu prakiraan 5 hari
        update5DayForecastCards(dailyForecastData);
  
        // update tampilan fakta cuaca
        updateWeatherFactsDisplay();
  
        // tambahkan lokasi ke riwayat pencarian
        addSearchHistory(weatherData.name);
  
        // pilih 'Hari Ini' (index 0) sebagai default di kartu 5 hari
        selectForecastDay(0);
  
        // transisi ke tampilan dashboard
        goToDashboard();
  
        // pastikan layout responsif sesuai
        updateLayoutForScreenSize();
  
        console.log("[UI] Dashboard update complete.");
    };
  
    /**
     * @description memperbarui kartu cuaca utama berdasarkan hari prakiraan yang dipilih.
     * @param {number} dayIndex - index hari yang dipilih (0 untuk hari ini, 1 untuk besok, dst.).
     */
    const updateMainCardForForecastDay = (dayIndex) => {
       console.log(`[UI] Updating main card for day index: ${dayIndex}`);
       // tentukan data yang akan ditampilkan: data cuaca saat ini (jika index 0) atau data prakiraan harian
       const displayData = dayIndex === 0 ? currentWeatherData : dailyForecastData[dayIndex];
  
       // jika tidak ada data untuk index tersebut, log error dan keluar
       if (!displayData) {
           console.error(`No data found for forecast day index ${dayIndex}`);
           return;
       }
  
       const isCurrentDay = dayIndex === 0; // flag apakah ini hari ini
       // tentukan tanggal yang akan ditampilkan
       // gunakan tanggal saat ini jika dayIndex=0, atau tanggal dari data forecast (tambahkan T12:00:00Z untuk parse sebagai UTC tengah hari)
       const displayDate = isCurrentDay ? new Date() : new Date(displayData.date + 'T12:00:00Z');
  
       // update salam dan tanggal
       mainGreeting.textContent = isCurrentDay ? `${getTimeGreeting()}, ${getFormattedDate(displayDate)}` : `Prakiraan ${getFormattedDate(displayDate)}`;
  
       // update lokasi (selalu sama, dari currentWeatherData)
       const locationName = `${currentWeatherData.name}, ${currentWeatherData.sys?.country || ''}`;
       mainLocation.textContent = locationName;
  
       // tentukan ikon, deskripsi, suhu, terasa seperti, min/max berdasarkan data yang dipilih
       const iconCode = isCurrentDay ? displayData.weather[0].icon : displayData.main_icon;
       const description = isCurrentDay ? displayData.weather[0].description : displayData.main_description;
       const temp = isCurrentDay ? displayData.main.temp : displayData.temp_avg; // gunakan suhu avg untuk forecast
       const feelsLike = isCurrentDay ? displayData.main.feels_like : temp; // gunakan temp avg juga untuk feelslike forecast
       const tempMin = isCurrentDay ? displayData.main.temp_min : displayData.temp_min;
       const tempMax = isCurrentDay ? displayData.main.temp_max : displayData.temp_max;
  
       // update elemen ui kartu utama
       mainTempIconImg.src = getWeatherIconUrl(iconCode, true); // ikon animasi
       mainTempIconImg.alt = description || "Kondisi cuaca";
       mainTemp.textContent = `${Math.round(temp)}°C`;
       feelsMinmax[0].textContent = `Terasa seperti: ${Math.round(feelsLike)}°C`;
       feelsMinmax[1].textContent = `Rendah ${Math.round(tempMin)}°C, Tinggi ${Math.round(tempMax)}°C`;
  
       // update bagian prakiraan 3 jam / detail tambahan
       if (isCurrentDay) {
           // jika hari ini, coba ambil data forecast 3 jam dari cache dan tampilkan
           const forecastCacheKey = getCacheKey({ lat: currentWeatherData.coord.lat, lon: currentWeatherData.coord.lon });
           update3HourForecast(getCachedData('forecast', forecastCacheKey), currentWeatherData.timezone);
       } else {
           // jika hari forecast, tampilkan pesan bahwa 3 jam hanya untuk hari ini
           forecast3JamContent.innerHTML = '<p>Prakiraan 3 jam hanya untuk hari ini.</p>';
           // tampilkan detail min/max dan ringkasan deskripsi untuk hari tersebut
           dataBlockContent.innerHTML = `Max: ${Math.round(tempMax)}°C<br>Min: ${Math.round(tempMin)}°C<br>${displayData.description_summary || ''}`;
       }
    };
  
    /**
     * @description memperbarui bagian prakiraan 3 jam dan detail tambahan.
     * @param {object | null} forecastData - objek data forecast dari api (atau cache), atau null.
     * @param {number} timezoneOffsetSeconds - offset timezone lokasi dalam detik.
     */
    const update3HourForecast = (forecastData, timezoneOffsetSeconds) => {
        // cek apakah data forecast valid
        if (!forecastData || !forecastData.list || !Array.isArray(forecastData.list)) {
            // jika tidak valid, tampilkan pesan default
            forecast3JamContent.innerHTML = '<p>Data 3-jam tidak tersedia.</p>';
            // tampilkan detail dasar dari data cuaca saat ini jika ada
            if (currentWeatherData) {
                dataBlockContent.innerHTML = `Angin: ${currentWeatherData.wind?.speed ?? 'N/A'} m/s<br>Kelembapan: ${currentWeatherData.main?.humidity ?? 'N/A'}%<br>Tekanan: ${currentWeatherData.main?.pressure ?? 'N/A'} hPa<br>Terbit: ${currentWeatherData.sys?.sunrise ? formatTime(currentWeatherData.sys.sunrise, timezoneOffsetSeconds) : 'N/A'}<br>Terbenam: ${currentWeatherData.sys?.sunset ? formatTime(currentWeatherData.sys.sunset, timezoneOffsetSeconds) : 'N/A'}`;
            } else {
                dataBlockContent.innerHTML = "Detail tidak tersedia.";
            }
            return; // hentikan fungsi
        }
  
        // ambil 3 data prakiraan pertama dari list
        const forecastList = forecastData.list.slice(0, 3);
        let forecastHTML = ''; // string html untuk item forecast 3 jam
  
        if (forecastList.length === 0) {
            // jika tidak ada data (misal baru fetch)
            forecastHTML = '<p>Tidak ada data untuk 3 jam ke depan.</p>';
        } else {
            // jika ada data, buat html untuk setiap item
            forecastList.forEach(forecast => {
                const time = formatTime(forecast.dt, timezoneOffsetSeconds); // format waktu
                const tempForecast = Math.round(forecast.main.temp); // suhu bulat
                const iconUrl = getWeatherIconUrl(forecast.weather[0].icon); // url ikon statis
                const desc = forecast.weather[0].description; // deskripsi
                // tambahkan div item forecast ke html
                forecastHTML += `<div class="forecast-item"><img src="${iconUrl}" alt="${desc}" class="forecast-icon-small"><span>${tempForecast}°C - ${time}</span></div>`;
            });
        }
        // update konten blok forecast 3 jam
        forecast3JamContent.innerHTML = forecastHTML;
  
        // update blok detail tambahan (angin, dll) menggunakan data cuaca saat ini
        if (currentWeatherData) {
             dataBlockContent.innerHTML = `Angin: ${currentWeatherData.wind?.speed ?? 'N/A'} m/s<br>Kelembapan: ${currentWeatherData.main?.humidity ?? 'N/A'}%<br>Tekanan: ${currentWeatherData.main?.pressure ?? 'N/A'} hPa<br>Terbit: ${currentWeatherData.sys?.sunrise ? formatTime(currentWeatherData.sys.sunrise, timezoneOffsetSeconds) : 'N/A'}<br>Terbenam: ${currentWeatherData.sys?.sunset ? formatTime(currentWeatherData.sys.sunset, timezoneOffsetSeconds) : 'N/A'}`;
        } else {
            dataBlockContent.innerHTML = "Detail cuaca saat ini tidak tersedia.";
        }
    };
  
    /**
     * @description memperbarui kartu-kartu prakiraan 5 hari.
     * @param {array} processedDailyForecasts - array data prakiraan harian hasil processDailyForecasts.
     */
    const update5DayForecastCards = (processedDailyForecasts) => {
        const dayNames = ["Hari Ini", "Besok"]; // nama khusus untuk 2 hari pertama
        // set semua kartu ke state 'Memuat...' dan sembunyikan dulu
        Object.values(forecastCardTextElements).forEach(el => el.innerHTML = '<p>Memuat...</p>');
        Object.values(forecastCards).forEach(card => card.style.display = 'none');
  
        // jika tidak ada data prakiraan harian
        if (!processedDailyForecasts || processedDailyForecasts.length === 0) {
            console.warn("No processed daily forecasts to display.");
             // tampilkan pesan 'tidak tersedia' hanya di kartu pertama
             if (forecastCardTextElements.hariIni) {
                 forecastCardTextElements.hariIni.innerHTML = '<p>Prakiraan tidak tersedia.</p>';
                 if (forecastCards.hariIni) forecastCards.hariIni.style.display = ''; // tampilkan kartu pertama
             }
            return; // hentikan fungsi
        }
  
        // iterasi data prakiraan harian (maksimal 5)
        processedDailyForecasts.forEach((forecast, index) => {
            if (index >= 5) return; // batasi hanya 5 kartu
  
            // dapatkan id kartu, elemen kartu, dan elemen teks berdasarkan index
            const cardId = Object.keys(forecastCards)[index];
            const cardElement = forecastCards[cardId];
            const cardTextElement = forecastCardTextElements[cardId];
  
            // jika elemen tidak ditemukan, lewati
            if (!cardElement || !cardTextElement) return;
  
            // parse tanggal forecast (gunakan tengah hari UTC)
            const forecastDate = new Date(forecast.date + 'T12:00:00Z');
            let dayName = ''; // nama hari yang akan ditampilkan
            const dayHeader = cardElement.querySelector('h3'); // elemen h3 di dalam kartu
  
            // tentukan nama hari
            if (index === 0) {
                dayName = dayNames[0]; // 'Hari Ini'
                if(dayHeader) dayHeader.textContent = dayName;
            } else if (index === 1) {
                dayName = dayNames[1]; // 'Besok'
                if(dayHeader) dayHeader.textContent = dayName;
            } else {
                // untuk hari ke 3, 4, 5, gunakan nama hari singkat (misal: Rab, Kam, Jum)
                dayName = forecastDate.toLocaleDateString('id-ID', { weekday: 'short' });
                if(dayHeader) dayHeader.textContent = dayName;
            }
  
            // dapatkan suhu rata-rata (bulat) dan ikon
            const tempAvg = Math.round(forecast.temp_avg);
            const icon = getWeatherIconUrl(forecast.main_icon || 'default'); // gunakan ikon default jika main_icon null
  
            // update konten teks kartu (ikon + suhu)
            cardTextElement.innerHTML = `<img src="${icon}" alt="${forecast.main_description || 'Weather'}" class="forecast-icon-small"><span>${tempAvg}°C</span>`;
  
            // tampilkan kartu dan set data-day attribute
            cardElement.style.display = ''; // tampilkan kartu
            cardElement.dataset.day = index; // simpan index hari di data attribute
        });
     };
  
    /**
     * @description memilih kartu prakiraan hari tertentu dan memperbarui tampilan kartu utama.
     * @param {number} dayIndex - index hari yang dipilih.
     */
    const selectForecastDay = (dayIndex) => {
         // jika index diluar batas atau data belum ada, jangan lakukan apa-apa
         // Pengecekan diubah: jika index > 0 dan data untuk index itu belum ada di dailyForecastData
        if(dayIndex < 0 || dayIndex >= 5 || (dayIndex > 0 && !dailyForecastData[dayIndex])) {
            // jika mencoba memilih hari ini (index 0) tapi data belum ada, coba tampilkan data saat ini
            if(dayIndex === 0 && currentWeatherData) {
               console.log("[UI] Data forecast belum ada, menampilkan data cuaca saat ini.");
               currentDayIndex = 0; // set state index
               Object.values(forecastCards).forEach((card, index) => { card.classList.toggle('selected', index === 0); }); // pilih kartu hari ini
               updateMainCardForForecastDay(0); // update kartu utama dengan data saat ini
            } else {
                console.warn(`[UI] Index hari ${dayIndex} tidak valid atau data belum siap.`);
            }
            return;
        }
  
        console.log(`[UI] Selecting forecast day: index ${dayIndex}`);
        currentDayIndex = dayIndex; // simpan index terpilih ke state
  
        // update tampilan visual kartu 5 hari (tambahkan/hapus class 'selected')
        Object.values(forecastCards).forEach((card, index) => {
            card.classList.toggle('selected', index === dayIndex);
        });
  
        // perbarui kartu cuaca utama sesuai hari yang dipilih
        updateMainCardForForecastDay(dayIndex);
    };
    // --- [akhir bagian update dashboard] ---
  
    // --- [bagian 11: fungsi fakta cuaca] ---
    // fungsi untuk menampilkan dan mengelola navigasi fakta cuaca
  
    /**
     * @description memperbarui tampilan kartu fakta cuaca berdasarkan index saat ini.
     */
    const updateWeatherFactsDisplay = () => {
      // jika kontainer fakta tidak ada, keluar
      if (!factCardsContainer) return;
  
      // mulai animasi fade out untuk kontainer
      factCardsContainer.style.opacity = '0';
  
      // setelah fade out selesai (misal 250ms)
      setTimeout(() => {
          factCardsContainer.innerHTML = ''; // kosongkan kontainer
  
          // hitung index awal fakta yang akan ditampilkan (pastikan tidak negatif atau melebihi batas)
          let start = Math.max(0, Math.min(currentFactIndex, weatherFacts.length - numFactsToShow));
          // hitung index akhir
          const end = start + numFactsToShow;
          // ambil slice fakta yang akan ditampilkan
          const visibleFacts = weatherFacts.slice(start, end);
  
          if (visibleFacts.length === 0) {
              // jika tidak ada fakta (array kosong), tampilkan pesan
              const factCard = document.createElement('div');
              factCard.classList.add('fact-card');
              factCard.textContent = "Fakta tidak tersedia.";
              factCard.style.opacity = '1'; // langsung terlihat
              factCardsContainer.appendChild(factCard);
          } else {
               // jika ada fakta, buat kartu untuk setiap fakta
               visibleFacts.forEach((fact, index) => {
                  const factCard = document.createElement('div');
                  factCard.classList.add('fact-card'); // tambahkan class dasar
                  factCard.textContent = fact; // isi teks fakta
                  // set delay animasi pop-in agar muncul berurutan
                  factCard.style.setProperty('--delay', `${index * 0.08}s`);
                  // tambahkan class animasi
                  factCard.classList.add('animate-pop-in');
                  factCardsContainer.appendChild(factCard); // tambahkan kartu ke kontainer
              });
          }
  
          // setelah kartu ditambahkan, buat kontainer terlihat kembali (memicu animasi pop-in kartu)
          factCardsContainer.style.opacity = '1';
  
          // atur state tombol navigasi (disabled jika di awal/akhir)
          factPrevButton.disabled = start === 0;
          factNextButton.disabled = end >= weatherFacts.length;
      }, 250); // durasi harus cukup untuk fade out selesai
    };
  
    /**
     * @description memperbarui tampilan teks koordinat.
     * @param {object} data - objek data cuaca yang berisi `coord`.
     */
    const updateCoordinates = (data) => {
      if (data && data.coord) {
          // jika data dan koordinat ada, format dan tampilkan
          coordinatesDisplay.textContent = `Koordinat: ${data.coord.lat.toFixed(4)}, ${data.coord.lon.toFixed(4)}`;
      } else {
          // jika tidak ada, tampilkan teks default
          coordinatesDisplay.textContent = "Koordinat: Tidak tersedia";
      }
    };
    // --- [akhir bagian fakta cuaca] ---
  
    // --- [bagian 12: fungsi inisialisasi dan handler utama] ---
    // fungsi untuk memulai aplikasi dan menangani aksi pengguna utama
  
    /**
     * @description menginisialisasi dashboard dengan data untuk lokasi tertentu.
     *              ini adalah fungsi utama setelah pengguna mencari atau menggunakan lokasi otomatis.
     * @param {string | object} locationParams - parameter lokasi (nama kota atau {lat, lon}).
     */
    const initializeDashboard = async (locationParams) => {
      console.log("[App] Initializing dashboard for:", locationParams);
      let weatherData, forecastResponseData, aiSummary;
      try {
        // 1. fetch data cuaca saat ini
        weatherData = await fetchData('weather', locationParams);
        // jika gagal fetch cuaca, lempar error untuk ditangkap di catch
        if (!weatherData) throw new Error("Gagal mendapatkan data cuaca utama.");
  
        // 2. fetch data prakiraan menggunakan koordinat dari data cuaca
        const forecastParams = { lat: weatherData.coord.lat, lon: weatherData.coord.lon };
        forecastResponseData = await fetchData('forecast', forecastParams);
        if (!forecastResponseData) console.warn("Gagal mendapatkan data prakiraan."); // tampilkan warning jika forecast gagal, tapi lanjutkan
  
        // 3. fetch ringkasan ai
        // gunakan cachekey yang sama dengan data cuaca jika ada (disimpan saat fetch weather)
        const aiCacheKey = weatherData._cacheKey || getCacheKey(forecastParams);
        // kirim data cuaca lengkap ke fungsi ai-summary
        aiSummary = await fetchData('aiSummary', { ...weatherData, _cacheKey: aiCacheKey });
        if (!aiSummary) {
            console.warn("Gagal mendapatkan ringkasan AI.");
            aiSummary = "Ringkasan AI tidak tersedia."; // fallback jika ai gagal
        }
  
        // 4. proses data prakiraan mentah menjadi data harian
        const processedForecasts = forecastResponseData?.list ? processDailyForecasts(forecastResponseData.list, weatherData.timezone) : [];
  
        // 5. update seluruh ui dashboard dengan semua data yang didapat
        await updateDashboard(weatherData, processedForecasts, aiSummary);
  
      } catch (error) {
        // tangani error yang mungkin terjadi selama proses fetch atau proses data
        console.error("[App] Error initializing dashboard:", error);
        // notifikasi error sudah ditangani di dalam fetchData, jadi tidak perlu showOverlay lagi di sini
        // kecuali jika error berasal dari luar fetchData (misal processDailyForecasts)
      }
    };
  
    /**
     * @description menangani permintaan lokasi otomatis menggunakan geolocation api.
     */
    const handleAutoLocation = async () => {
      // cek apakah geolocation didukung browser
      if (!navigator.geolocation) {
        showOverlay('notification', "Geolocation tidak didukung browser Anda.");
        return;
      }
       // cegah jika sedang fetching
       if (isFetching) { showOverlay('notification', 'Harap tunggu...'); return; }
  
      console.log("[App] Attempting auto-location...");
      showOverlay('loading', "Mendapatkan lokasi..."); // tampilkan loading
  
      try {
        // minta posisi saat ini
        // gunakan promise agar bisa pakai async/await
        const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
                resolve, // panggil resolve jika sukses
                reject, // panggil reject jika gagal
                { // opsi geolocation
                    enableHighAccuracy: false, // coba akurasi rendah dulu (lebih cepat, hemat baterai)
                    timeout: 10000, // batas waktu 10 detik
                    maximumAge: 60000 // terima posisi cache hingga 1 menit
                }
            );
        });
        console.log("[App] Geolocation success:", position.coords);
        // ambil latitude dan longitude dari hasil
        const { latitude: lat, longitude: lon } = position.coords;
        // inisialisasi dashboard menggunakan koordinat
        await initializeDashboard({ lat, lon });
        // tandai di localStorage bahwa geolokasi pernah berhasil (untuk inisialisasi berikutnya)
        localStorage.setItem('geolocation', 'true');
      } catch (error) {
        // tangani error geolocation
        console.error("[App] Error getting location:", error);
        let message = "Gagal mendapatkan lokasi.";
        // berikan pesan error yang lebih spesifik berdasarkan kode error
        if (error.code === 1) message = "Izin lokasi ditolak."; // PERMISSION_DENIED
        else if (error.code === 2) message = "Lokasi tidak tersedia."; // POSITION_UNAVAILABLE
        else if (error.code === 3) message = "Waktu habis mendapatkan lokasi."; // TIMEOUT
        showOverlay('notification', message); // tampilkan notifikasi error
      }
    };
  
    // --- [bagian 13: fungsi jendela 'tentang'] ---
    // fungsi untuk mengelola jendela modal 'tentang'
  
    // generator konten untuk tab 'Tentang'
    const generateAboutTentang = () => `
      <div class="about-section">
          <p>Xv Weather, atau bisa disebut juga <i>Ximvle Weather</i>, adalah aplikasi cuaca berbasis web yang sederhana namun canggih, menampilkan informasi cuaca saat ini dan prakiraan dengan data dari OpenWeatherMap. Dibangun hanya dengan HTML, CSS, dan JavaScript serta menggunakan Node.js di backend, aplikasi ini bisa otomatis mendeteksi lokasi pengguna, menyesuaikan tema terang/gelap berdasarkan sistem, dan menampilkan koordinat lokasi. Dilengkapi juga dengan ringkasan cuaca berbasis AI dari Google Gemini serta fakta-fakta cuaca menarik.</p>
          <p>Aplikasi ini menggunakan data dari <a href="https://openweathermap.org/" target="_blank" rel="noopener noreferrer">OpenWeatherMap API</a> dan model AI <a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">Google Gemini</a>.</p>
      </div>`;
  
    // generator konten untuk tab 'Pembuat'
    const generateAboutPembuat = () => `
          <div class="about-section pembuat-section">
              <h2>Tim Pembuat</h2>
              <div class="maker main-maker">
                  <img src="assets/profile1.jpg" alt="Qxnclst" class="profile-pic">
                  <h3>Qxnclst</h3>
                  <p class="small-text">Full-stack Code & Design</p>
                  <p><a href="https://github.com/[REDACTED]" target="_blank" rel="noopener noreferrer">GitHub</a></p>
              </div>
  
              <div class="makers-row"> 
                  <div class="maker">
                      <img src="assets/profile2.jpg" alt="Red" class="profile-pic">
                      <h3>Red</h3>
                      <p class="small-text">Brainstormer</p>
                  </div>
                  <div class="maker">
                      <img src="assets/profile3.jpg" alt="Noot" class="profile-pic">
                      <h3>Noot</h3>
                      <p class="small-text">Documentation</p>
                  </div>
              </div>
  
              <h3 style="margin-top: 30px;">Kontributor & Inspirasi</h3>
              <div class="maker-grid">
                   <div class="maker contributor-text"> 
                       <p>Terima kasih kepada Makin-Things dari GitHub untuk icon cuaca yang digunakan.</p>
                   </div>
              </div>
  
              <p style="margin-top: 20px; font-size: 0.9em;">Made with <3 by Xv</p>
          </div>
      `;
  
  
     // konfigurasi tab untuk jendela 'tentang'
     const aboutTabsConfig = [
          { id: 'tentang', title: 'Tentang', generator: generateAboutTentang },
          { id: 'pembuat', title: 'Pembuat', generator: generateAboutPembuat },
          { id: 'readme', title: 'README', contentUrl: 'README.md' }
      ];
      // state untuk menyimpan tab 'tentang' yang sedang aktif
      let currentAboutTab = aboutTabsConfig[0].id; // default tab 'Tentang'
  
      /**
       * @description memuat konten untuk tab 'tentang' yang dipilih.
       * @param {string} tabId - id tab yang akan dimuat ('tentang', 'pembuat', 'readme').
       */
      const loadAboutTabContent = async (tabId) => {
          // cari konfigurasi tab berdasarkan id
          const tabConfig = aboutTabsConfig.find(t => t.id === tabId);
          if (!tabConfig) return; // keluar jika id tidak ditemukan
  
          console.log(`[UI] Loading about tab: ${tabId}`);
          // tampilkan loading di area konten
          aboutContentArea.innerHTML = '<div class="loading-spinner-small"></div><p>Memuat...</p>';
  
          try {
            let content = '';
            // 1. cek cache konten tab
            if (aboutTabsContent[tabId]) {
                content = aboutTabsContent[tabId];
                console.log(`[UI] Using cached content for tab ${tabId}`);
            }
            // 2. jika tidak ada di cache dan ada fungsi generator
            else if (tabConfig.generator) {
                console.log(`[UI] Running generator for tab ${tabId}`);
                content = tabConfig.generator(); // jalankan fungsi generator
                aboutTabsContent[tabId] = content; // simpan hasil ke cache
            }
            // 3. jika tidak ada generator tapi ada url konten (README.md)
            else if (tabConfig.contentUrl) {
                console.log(`[UI] Fetching content from url: ${tabConfig.contentUrl}`);
                const response = await fetch(tabConfig.contentUrl); // fetch file README.md
                if (!response.ok) {
                    throw new Error(`Gagal memuat ${tabConfig.contentUrl} (${response.status})`);
                }
                const rawText = await response.text(); // dapatkan teks mentah
                // escape karakter html sederhana agar aman ditampilkan dalam <pre>
                const escapedText = rawText
                    .replace(/&/g, "&amp;") // escape & dulu
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;")
                    .replace(/"/g, "&quot;")
                    .replace(/'/g, "&#039;");
                // bungkus teks dalam <pre>
                content = `<div class="about-section"><pre>${escapedText}</pre></div>`;
                aboutTabsContent[tabId] = content; // simpan hasil ke cache
            } else {
                // jika tidak ada cara untuk mendapatkan konten
                content = '<p>Konten tidak tersedia.</p>';
            }
  
            // tampilkan konten di area konten
            aboutContentArea.innerHTML = content;
  
          } catch (error) {
            // tangani error saat memuat konten tab
            console.error("[UI] Gagal memuat konten tab:", error);
            aboutContentArea.innerHTML = `<p class="error-message">Gagal memuat: ${error.message}</p>`;
          }
  
          // update tampilan tombol tab (tambahkan/hapus class 'active')
          aboutTabsContainer.querySelectorAll('button').forEach(button => {
              button.classList.toggle('active', button.dataset.tab === tabId);
          });
          // simpan id tab yang aktif saat ini
          currentAboutTab = tabId;
       };
  
      /**
       * @description membuat tombol-tombol tab di header jendela 'tentang'.
       */
      const createAboutTabs = () => {
          aboutTabsContainer.innerHTML = ''; // kosongkan kontainer tab
          // iterasi konfigurasi tab
          aboutTabsConfig.forEach(tab => {
              const button = document.createElement('button');
              button.textContent = tab.title; // teks tombol
              button.dataset.tab = tab.id; // simpan id di data attribute
              button.classList.add('about-tab-button'); // tambahkan class css
              // tambahkan event listener untuk memuat konten saat diklik
              button.addEventListener('click', () => loadAboutTabContent(tab.id));
              aboutTabsContainer.appendChild(button); // tambahkan tombol ke kontainer
          });
       };
  
      /**
       * @description menampilkan jendela 'tentang'.
       */
      const showAbout = () => {
          console.log("[UI] Showing About overlay");
          createAboutTabs(); // buat tombol tab
          loadAboutTabContent(currentAboutTab); // muat konten tab yang aktif
          aboutOverlay.classList.remove('hidden'); // tampilkan overlay 'tentang'
          body.classList.add('no-scroll'); // cegah scroll body
       };
  
      /**
       * @description menyembunyikan jendela 'tentang'.
       */
      const hideAbout = () => {
          console.log("[UI] Hiding About overlay");
          aboutOverlay.classList.add('hidden'); // sembunyikan overlay 'tentang'
          body.classList.remove('no-scroll'); // izinkan scroll body kembali
       };
    // --- [akhir bagian jendela 'tentang'] ---
  
    // --- [bagian 14: event listeners] ---
    // mendaftarkan semua event listener untuk interaksi pengguna
  
    // tombol 'ok' di notifikasi: sembunyikan overlay
    notificationButtonOk.addEventListener('click', hideOverlay);
  
    // klik di luar jendela overlay: tutup overlay
    overlayContainer.addEventListener('click', (event) => {
      // cek apakah target klik adalah backdrop atau kontainer overlay itu sendiri
      if (event.target === overlayContainer || event.target.classList.contains('overlay-backdrop')) {
        // cek jendela mana yang sedang terlihat (menggunakan offsetParent)
        // offsetParent akan null jika elemen atau parentnya display: none
        if (notificationWindow.offsetParent !== null) hideOverlay(); // tutup notifikasi
        if (aboutWindow.offsetParent !== null) hideAbout(); // tutup 'tentang'
        // jendela loading tidak ditutup dengan klik luar
      }
    });
  
    // klik judul navbar: kembali ke landing page
    navTitle.addEventListener('click', goToLanding);
  
    // tombol toggle sidebar
    sidebarToggle.addEventListener('click', (e) => {
        e.stopPropagation(); // hentikan event agar tidak ditangkap listener dokumen
        // buka jika tertutup, tutup jika terbuka
        if (sidebar.classList.contains('show')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });
  
    /**
     * @description fungsi helper untuk menangani input pencarian dari berbagai tempat.
     * @param {HTMLInputElement} inputElement - elemen input yang memicu pencarian.
     */
    const handleSearchInput = async (inputElement) => {
        if (isFetching) { showOverlay('notification', 'Harap tunggu...'); return; } // jangan proses jika sedang fetching
  
        const query = inputElement.value.trim(); // ambil teks input, hapus spasi awal/akhir
        if (query) {
            // jika ada query, inisialisasi dashboard
            await initializeDashboard(query);
            inputElement.value = ''; // kosongkan input setelah search
            // hilangkan fokus dari input jika masih fokus
            if (document.activeElement === inputElement) inputElement.blur();
        } else {
            // jika query kosong, tampilkan notifikasi
            showOverlay('notification', 'Masukkan nama kota.');
        }
     };
  
    // listener 'Enter' pada input search
    landingSearch.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSearchInput(landingSearch); });
    dashSearchTop.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSearchInput(dashSearchTop); });
    dashSearchBottom.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSearchInput(dashSearchBottom); });
  
    // listener klik pada tombol search
    landingSearchButton.addEventListener('click', () => handleSearchInput(landingSearch));
    dashSearchTopButton.addEventListener('click', () => handleSearchInput(dashSearchTop));
    dashSearchBottomButton.addEventListener('click', () => handleSearchInput(dashSearchBottom));
  
    // listener klik pada tombol locate
    landingLocateButton.addEventListener('click', handleAutoLocation);
    dashLocateTopButton.addEventListener('click', handleAutoLocation);
    dashLocateBottomButton.addEventListener('click', handleAutoLocation);
  
    // listener klik pada kartu prakiraan 5 hari
    Object.values(forecastCards).forEach(card => {
      card.addEventListener('click', function() {
        // 'this' merujuk pada elemen kartu yang diklik
        const dayIndex = parseInt(this.dataset.day); // ambil index hari dari data attribute
        if (!isNaN(dayIndex)) {
          selectForecastDay(dayIndex); // pilih hari tersebut
        }
      });
    });
  
    // listener klik pada tombol ganti tema
    themeToggle.addEventListener('click', cycleTheme);
  
    // listener resize dan orientasi layar (untuk update layout mobile/desktop)
    window.addEventListener('resize', updateLayoutForScreenSize);
    window.addEventListener('orientationchange', updateLayoutForScreenSize);
  
    // listener klik pada dokumen (untuk menutup sidebar jika diklik di luar)
    document.addEventListener('click', (event) => {
      // cek apakah sidebar sedang tampil, dan klik terjadi di luar area sidebar dan di luar tombol toggle
      if (sidebar.classList.contains('show') &&
          !sidebar.contains(event.target) &&
          !sidebarToggle.contains(event.target)) {
        closeSidebar(); // tutup sidebar
      }
    });
  
    // listener klik tombol 'tentang' dan tombol close 'tentang'
    aboutButton.addEventListener('click', showAbout);
    aboutCloseButton.addEventListener('click', hideAbout);
  
    // listener klik tombol navigasi fakta cuaca
    factPrevButton.addEventListener('click', () => {
         // mundurkan index, minimal 0
         currentFactIndex = Math.max(0, currentFactIndex - numFactsToShow);
         updateWeatherFactsDisplay(); // update tampilan fakta
     });
    factNextButton.addEventListener('click', () => {
         // majukan index, maksimal (total fakta - jumlah tampil)
         const maxStartIndex = Math.max(0, weatherFacts.length - numFactsToShow);
         currentFactIndex = Math.min(maxStartIndex, currentFactIndex + numFactsToShow);
         updateWeatherFactsDisplay(); // update tampilan fakta
     });
  
    // --- [bagian 15: inisialisasi aplikasi] ---
    // fungsi yang dijalankan pertama kali saat aplikasi dimuat
  
    const initializeApp = () => {
        console.log("[App] Initializing App...");
  
        // 1. set tema awal
        initializeTheme();
  
        // 2. set salam pembuka di landing page
        landingGreeting.textContent = `Selamat ${getTimeGreeting()}`;
  
        // 3. sesuaikan layout awal berdasarkan ukuran layar
        updateLayoutForScreenSize();
  
        // 4. tampilkan riwayat pencarian di sidebar
        renderSearchHistory();
  
        // 5. tampilkan fakta cuaca awal
        updateWeatherFactsDisplay();
  
        // 6. coba deteksi lokasi otomatis jika belum pernah dilakukan atau izin diberikan
        const geolocationDone = localStorage.getItem('geolocation'); // cek apakah geolokasi pernah berhasil
        // gunakan permissions api jika didukung untuk cek status izin
        navigator.permissions?.query({ name: 'geolocation' }).then((permissionStatus) => {
            console.log("[App] Geolocation permission state:", permissionStatus.state);
            // jika belum pernah berhasil DAN (izin diberikan ATAU izin diminta/prompt)
            if (!geolocationDone && (permissionStatus.state === 'granted' || permissionStatus.state === 'prompt')) {
                // jalankan lokasi otomatis setelah delay singkat (beri waktu ui render)
                setTimeout(handleAutoLocation, 500);
            }
             // (opsional) tambahkan listener jika status izin berubah di masa depan
             permissionStatus.onchange = () => { console.log("[App] Geolocation permission changed:", permissionStatus.state); };
        }).catch(error => {
            // jika permissions api tidak didukung
            console.warn("[App] Permissions API not supported. Geolocation check skipped.", error);
              // (opsional) fallback: tetap coba jalankan lokasi otomatis jika belum pernah
              // if (!geolocationDone) { setTimeout(handleAutoLocation, 500); }
        });
  
        console.log("[App] App Initialized.");
    };
  
    // jalankan fungsi inisialisasi utama
    initializeApp();
  
  }); // akhir listener domcontentloaded