const translations = {
  en: {
    'nav.apps': 'Apps',
    'nav.about': 'About',
    'nav.stats': 'Stats',
    'nav.donate': 'Support',
    'nav.home': 'Home',
    'nav.advertisers': 'For Advertisers',
    'nav.hash-calc': 'Hash Calculator',
    'nav.strategy': 'Strategy',
    'nav.architecture': 'Architecture',
    'hero.title': 'Open-source apps<br>for real tasks',
    'hero.subtitle': 'SolSIP and SolAgent — fully open source.<br>Download APKs directly from GitHub.',
    'hero.download': 'Download apps',
    'hero.support': 'Support the project',
    'apps.title': 'Apps',
    'apps.subtitle': 'Two independent open-source projects',
    'apps.solsips.desc': 'VoIP and video softphone based on the SIP protocol — a fork of <a href="https://www.linphone.org/" target="_blank" rel="noopener">Linphone</a> with built-in administration. Clean and lightweight client. No phone number required to register.',
    'apps.solagent.desc': 'Smart agent with a RAG server. Automatically deploys a Flexisip server for the SolSIP app.',
    'apps.feature.opensource': 'Open source',
    'apps.solsips.lime': 'LIME encryption enabled by default — full p-2-p',
    'apps.solsips.lang': 'Written in Kotlin',
    'apps.solagent.lang': 'Written in Flutter',
    'apps.feature.apk': 'Direct APK download',
    'apps.download': 'Download APK',
    'apps.source': 'Source code',
    'about.title': 'Why GitHub?',
    'about.1.title': 'Fully open',
    'about.1.desc': 'You can see all the code. No hidden trackers or black boxes.',
    'about.2.title': 'Direct updates',
    'about.2.desc': 'If installed from GitHub, the app will offer updates from here.',
    'about.3.title': 'No stores required',
    'about.3.desc': 'Independent of Google Play and RuStore. Get the app directly.',
    'donate.title': 'Support the project',
    'donate.subtitle': 'Voluntary donation for the development of SolSIP and SolAgent.<br>Thank you for any support!',
    'donate.sbp.title': 'SBP (Alfa-Bank)',
    'donate.sbp.desc': 'Scan the QR code in any banking app',
    'donate.sbp.btn': 'Open SBP link',
    'donate.sber.title': 'Sber',
    'donate.sber.desc': 'Transfer via Sber app',
    'donate.sber.btn': 'Support via Sber',
    'donate.da.desc': 'Cards, YuMoney and other methods',
    'donate.da.btn': 'Support via DA',
    'meta.title': 'SolPlatform — Open Source Apps',
    'meta.description': 'Download SolSIP and SolAgent — open-source Android apps',
    'nav.github': 'GitHub',
    'advertisers.title': 'For Advertisers',
    'advertisers.subtitle': 'Tools for managing advertising campaigns<br>in SolSIP and SolAgent apps',
    'hash-calc.title': 'Promo Image Hash Calculator',
    'hash-calc.desc': 'Enter the promo image URL — get SHA256 hash for promo.json<br>The app compares the hash of the local image with the hash in promo.json.<br>If the hashes match — it shows the cached image.<br>If they don\'t match — it downloads a new image.',
    'hash-calc.label': 'Image URL',
    'hash-calc.calc': 'Calculate Hash',
    'hash-calc.sha256': 'SHA256:',
    'hash-calc.copy': 'Copy',
    'hash-calc.how-to-use': 'How to use:',
    'hash-calc.step1': 'Upload a new image to the server',
    'hash-calc.step2': 'Copy the image URL',
    'hash-calc.step3': 'Paste the URL in the field above and click "Calculate Hash"',
    'hash-calc.step4': 'Copy the SHA256 hash',
    'hash-calc.step5': 'Paste the hash into the <code>portrait_sha256</code> or <code>landscape_sha256</code> field in promo.json',
    'hash-calc.step6': 'Push changes to the repository',
    'strategy.title': 'Advertising Campaign Strategy',
    'strategy.geo.title': 'Geo-targeting',
    'strategy.geo.desc': 'Ads are shown depending on the user\'s region, country, and city. Cascade system: /promo/{CC}/{REG}/{City}.json → /promo/{CC}/{REG}.json → /promo/{CC}.json → /promo/WORLD.json',
    'strategy.theme.title': 'Thematic targeting',
    'strategy.theme.desc': 'Different images for light and dark themes. Different images for portrait and landscape screen orientations.',
    'strategy.control.title': 'Show control',
    'strategy.control.desc': 'The advertiser sets the end date of the show (valid_until). The user can hide the ad for 24 hours. Ad button display settings (size, position, text) are available in settings.',
    'strategy.cache.title': 'Cache and update',
    'strategy.cache.desc': 'The app caches images locally. When the hash changes in promo.json — it downloads a new image. This reduces traffic and speeds up loading.',
    'architecture.title': 'Advertising System Architecture',
    'architecture.banner.desc': 'Loads promo.json for the current geolocation, selects an image by theme and orientation, caches in ImageView using Coil3. Cache-busting by SHA256 hash.',
    'architecture.fragment.desc': 'Ad display settings: alpha, canvas color, emoji button size and position. Saves settings to SharedPreferences (promo_prefs).',
    'architecture.dialog.desc': 'Shows an ad banner when clicking the emoji button. Contains an image, description, and link. The user can follow the link or hide the ad for 24 hours.',
    'architecture.viewmodel.desc': 'Manages ad settings state. LiveData for emoji text, size, position, mirror. Saves settings to SharedPreferences.',
    'stats.title': 'Stats',
    'stats.title-advertisers': 'Download Statistics',
    'stats.downloads': 'APK downloads',
    'stats.promo': 'Ad impressions',
    'stats.unique_ips': 'Unique IPs',
    'stats.countries_count': 'Countries',
    'stats.clicks': 'Clicks',
    'stats.impressions': 'Ad impressions',
    'stats.clicks': 'Ad clicks',
    'stats.countries': 'Countries',
    'stats.regions': 'Regions',
    'stats.how-it-works': 'How the counter works:',
    'stats.how-it-works.desc': 'The app sends anonymous metrics to a free counter (Counter.dev).<br>Data includes: country, region, city, theme (light/dark), screen orientation.<br>No personal data is collected.',
    'stats.counter.dev': 'Open Counter.dev',
    'stats.loading': 'Loading...',
    'stats.error': 'Error loading data',
    'stats.refresh': 'Refresh',
    'stats.daily.title': 'Daily impressions (last 7 days)',
    'stats.geo.title': 'By country',
    'stats.regions.title': 'By region',
    'stats.cities.title': 'By city',
    'stats.regions': 'Regions',
    'stats.cities': 'Cities',
    'stats.table.country': 'Country',
    'stats.table.region': 'Region',
    'stats.table.city': 'City',
    'stats.table.count': 'Impressions',
    'stats.table.share': 'Share',
    'stats.no_data': 'No data yet',
    'footer.opensource': 'Open Source'
  },
  ru: {
    'nav.apps': 'Приложения',
    'nav.about': 'О проекте',
    'nav.stats': 'Статистика',
    'nav.donate': 'Поддержать',
    'nav.home': 'Главная',
    'nav.advertisers': 'Рекламодателям',
    'nav.hash-calc': 'Калькулятор хэшей',
    'nav.strategy': 'Стратегия',
    'nav.architecture': 'Архитектура',
    'hero.title': 'Открытые приложения<br>для реальных задач',
    'hero.subtitle': 'SolSIP и SolAgent — полностью открытый исходный код.<br>Скачивайте APK напрямую с GitHub.',
    'hero.download': 'Скачать приложения',
    'hero.support': 'Поддержать проект',
    'apps.title': 'Приложения',
    'apps.subtitle': 'Два независимых проекта с открытым кодом',
    'apps.solsips.desc': 'VoIP и видео softphone на базе SIP-протокола — форк <a href="https://www.linphone.org/" target="_blank" rel="noopener">Linphone</a> со встроенным администрированием. Чистый и лёгкий клиент. Для регистрации не требуется номер телефона.',
    'apps.solagent.desc': 'Умный агент с RAG-сервером. Автоматически поднимает Flexisip-сервер для работы с приложением SolSIP.',
    'apps.feature.opensource': 'Открытый исходный код',
    'apps.solsips.lime': 'LIME-шифрование включено по умолчанию — полное p-2-p',
    'apps.solsips.lang': 'Написано на Kotlin',
    'apps.solagent.lang': 'Написано на Flutter',
    'apps.feature.apk': 'Прямая загрузка APK',
    'apps.download': 'Скачать APK',
    'apps.source': 'Исходники',
    'about.title': 'Почему с GitHub?',
    'about.1.title': 'Полностью открыто',
    'about.1.desc': 'Вы видите весь код. Никаких скрытых трекеров и чёрных ящиков.',
    'about.2.title': 'Прямые обновления',
    'about.2.desc': 'Если установили с GitHub — приложение само предложит обновиться отсюда.',
    'about.3.title': 'Без магазинов',
    'about.3.desc': 'Не зависим от Google Play и RuStore. Вы получаете приложение напрямую.',
    'donate.title': 'Поддержать проект',
    'donate.subtitle': 'Добровольное пожертвование на развитие SolSIP и SolAgent.<br>Спасибо за любую поддержку!',
    'donate.sbp.title': 'СБП (Альфа-Банк)',
    'donate.sbp.desc': 'Отсканируйте QR-код в приложении любого банка',
    'donate.sbp.btn': 'Открыть ссылку СБП',
    'donate.sber.title': 'Сбер',
    'donate.sber.desc': 'Перевод через СберБанк Онлайн / приложение СБЕР',
    'donate.sber.btn': 'Поддержать через Сбер',
    'donate.da.desc': 'Карты, ЮMoney и другие способы',
    'donate.da.btn': 'Поддержать через DA',
    'meta.title': 'SolPlatform — Open Source Apps',
    'meta.description': 'Скачайте SolSIP и SolAgent — открытые Android-приложения',
    'nav.github': 'GitHub',
    'advertisers.title': 'Для рекламодателей',
    'advertisers.subtitle': 'Инструменты для управления рекламными кампаниями<br>в приложениях SolSIP и SolAgent',
    'hash-calc.title': 'Калькулятор хэшей промо-изображений',
    'hash-calc.desc': 'Введите URL промо-изображения — получите SHA256 хэш для promo.json<br>Приложение сверяет хэш локального изображения с хэшем в promo.json.<br>Если хэши совпадают — показывает кэшированное изображение.<br>Если не совпадает — скачивает новое изображение.',
    'hash-calc.label': 'URL изображения',
    'hash-calc.calc': 'Рассчитать хэш',
    'hash-calc.sha256': 'SHA256:',
    'hash-calc.copy': 'Копировать',
    'hash-calc.how-to-use': 'Как использовать:',
    'hash-calc.step1': 'Загрузите новое изображение на сервер',
    'hash-calc.step2': 'Скопируйте URL изображения',
    'hash-calc.step3': 'Вставьте URL в поле выше и нажмите "Рассчитать хэш"',
    'hash-calc.step4': 'Скопируйте SHA256 хэш',
    'hash-calc.step5': 'Вставьте хэш в поле <code>portrait_sha256</code> или <code>landscape_sha256</code> в promo.json',
    'hash-calc.step6': 'Запуште изменения в репозиторий',
    'strategy.title': 'Стратегия рекламной кампании',
    'strategy.geo.title': 'Гео-таргетинг',
    'strategy.geo.desc': 'Реклама показывается в зависимости от региона, страны и города пользователя. Каскадная система: /promo/{CC}/{REG}/{City}.json → /promo/{CC}/{REG}.json → /promo/{CC}.json → /promo/WORLD.json',
    'strategy.theme.title': 'Тематическое таргетирование',
    'strategy.theme.desc': 'Разные изображения для светлой и тёмной темы. Разные изображения для портретной и ландшафтной ориентации экрана.',
    'strategy.control.title': 'Контроль показа',
    'strategy.control.desc': 'Рекламодатель задаёт дату окончания показа (valid_until). Пользователь может скрыть рекламу на 24 часа. Настройки отображения кнопки рекламы (размер, позиция, текст) доступны в настройках.',
    'strategy.cache.title': 'Кэш и обновление',
    'strategy.cache.desc': 'Приложение кэширует изображения локально. При изменении хэша в promo.json — скачивает новое изображение. Это снижает трафик и ускоряет загрузку.',
    'architecture.title': 'Архитектура рекламной системы',
    'architecture.banner.desc': 'Загружает promo.json для текущей геолокации, выбирает изображение по теме и ориентации, кэширует в ImageView с помощью Coil3. Cache-busting по SHA256 хэшу.',
    'architecture.fragment.desc': 'Настройки отображения рекламы: alpha, цвет канваса, размер и позиция кнопки эмодзи. Сохраняет настройки в SharedPreferences (promo_prefs).',
    'architecture.dialog.desc': 'Показывает рекламный баннер при нажатии на кнопку эмодзи. Содержит изображение, описание и ссылку. Пользователь может перейти по ссылке или скрыть рекламу на 24 часа.',
    'architecture.viewmodel.desc': 'Управляет состоянием настроек рекламы. LiveData для emoji-текста, размера, позиции, зеркала. Сохраняет настройки в SharedPreferences.',
    'stats.title': 'Статистика',
    'stats.title-advertisers': 'Статистика загрузок',
    'stats.downloads': 'Загрузок APK',
    'stats.promo': 'Показов рекламы',
    'stats.unique_ips': 'Уникальных IP',
    'stats.countries_count': 'Стран',
    'stats.clicks': 'Кликов',
    'stats.impressions': 'Показов рекламы',
    'stats.clicks': 'Кликов по рекламе',
    'stats.countries': 'Стран',
    'stats.regions': 'Регионов',
    'stats.how-it-works': 'Как работает счётчик:',
    'stats.how-it-works.desc': 'Приложение отправляет анонимные метрики на бесплатный счётчик (Counter.dev).<br>Данные включают: страну, регион, город, тему (light/dark), ориентацию экрана.<br>Никаких персональных данных не собирается.',
    'stats.counter.dev': 'Открыть Counter.dev',
    'stats.loading': 'Загрузка...',
    'stats.error': 'Ошибка загрузки данных',
    'stats.refresh': 'Обновить',
    'stats.daily.title': 'Показы по дням (последние 7 дней)',
    'stats.geo.title': 'По странам',
    'stats.regions.title': 'По регионам',
    'stats.cities.title': 'По городам',
    'stats.table.region': 'Регион',
    'stats.table.city': 'Город',
    'stats.table.country': 'Страна',
    'stats.table.count': 'Показов',
    'stats.table.share': 'Доля',
    'stats.no_data': 'Данных пока нет',
    'footer.opensource': 'Open Source'
  }
};

// Navigation config per page
const navConfig = {
  home: [
    { key: 'nav.apps', href: '#apps' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.stats', href: '#stats' },
    { key: 'nav.donate', href: '#donate' },
    { key: 'nav.advertisers', href: 'advertisers.html' },
    { key: 'nav.github', href: 'https://github.com/solplatform', external: true }
  ],
  advertisers: [
    { key: 'nav.home', href: 'index.html' },
    { key: 'nav.hash-calc', href: '#hash-calc' },
    { key: 'nav.strategy', href: '#strategy' },
    { key: 'nav.architecture', href: '#architecture' },
    { key: 'nav.stats', href: '#stats-section' }
  ]
};

function renderNav(page, lang) {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  
  const links = navConfig[page] || navConfig.home;
  const t = translations[lang];
  
  // Clear existing nav content except lang-switch
  const langSwitch = nav.querySelector('.lang-switch');
  nav.innerHTML = '';
  
  links.forEach(item => {
    const a = document.createElement('a');
    a.href = item.href;
    a.setAttribute('data-i18n', item.key);
    a.textContent = t[item.key] || item.key;
    if (item.external) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    nav.appendChild(a);
  });
  
  if (langSwitch) nav.appendChild(langSwitch);
}

function getSystemLanguage() {
  // System UI language (not browser UI language preference list order tricks)
  // navigator.language reflects the OS / system locale in modern browsers
  const lang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
  if (lang.startsWith('ru')) return 'ru';
  return 'en';
}

function getInitialLanguage() {
  const saved = localStorage.getItem('solplatform-lang');
  if (saved === 'ru' || saved === 'en') return saved;
  return getSystemLanguage();
}

function setLanguage(lang) {
  if (!translations[lang]) lang = 'en';

  // 1. Update <html lang="..."> — important for browser translators
  document.documentElement.lang = lang;

  // 2. Persist choice
  localStorage.setItem('solplatform-lang', lang);

  // 3. Apply text translations
  const t = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  // 4. Meta tags
  document.title = t['meta.title'] || document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && t['meta.description']) {
    metaDesc.setAttribute('content', t['meta.description']);
  }

  // 5. Show/hide language-specific blocks (e.g. SBP QR only for Russian)
  document.querySelectorAll('[data-lang-only]').forEach(el => {
    const only = el.getAttribute('data-lang-only');
    el.classList.toggle('lang-hidden', only !== lang);
  });

  // 6. Active state on language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  // 7. Re-render navigation with translated links
  const page = document.querySelector('#hash-calc') ? 'advertisers' : 'home';
  renderNav(page, lang);
}

document.addEventListener('DOMContentLoaded', () => {
  const lang = getInitialLanguage();
  const page = document.querySelector('#hash-calc') ? 'advertisers' : 'home';
  
  // Single entry point: setLanguage handles all translations + nav rendering
  setLanguage(lang);

  // Hamburger menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      nav.classList.toggle('open');
    });
    // Close menu on nav link click (mobile)
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        nav.classList.remove('open');
      });
    });
  }

  // Handle language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });
});

// ===== Promo Stats =====
const STATS_API = 'https://dns.xdexboard.com/v1/admin/promo-stats';

function formatNumber(n) {
  if (n == null || isNaN(n)) return '—';
  return n.toLocaleString('en-US');
}

function renderBarChart(rows) {
  const chart = document.getElementById('stats-chart');
  if (!chart) return;

  if (!rows || rows.length === 0) {
    chart.innerHTML = '<div class="stats-chart-placeholder" data-i18n="stats.no_data">No data yet</div>';
    return;
  }

  const maxVal = Math.max(...rows.map(r => r.total_impressions || 0), 1);

  // Build bars
  let html = '<div class="stats-bars">';
  rows.forEach(row => {
    const height = Math.max((row.total_impressions / maxVal) * 100, 2);
    html += `<div class="stats-bar-item" title="${row.date}: ${formatNumber(row.total_impressions)}">
      <div class="stats-bar" style="height:${height}%"></div>
      <div class="stats-bar-label">${row.date.slice(5)}</div>
    </div>`;
  });
  html += '</div>';
  chart.innerHTML = html;
}

function renderGeoTable(countries, totalImpressions) {
  const tbody = document.getElementById('stats-table-body');
  if (!tbody) return;

  if (!countries || countries.length === 0) {
    tbody.innerHTML = '<tr><td colspan="3" class="stats-table-empty" data-i18n="stats.no_data">No data yet</td></tr>';
    return;
  }

  let html = '';
  countries.forEach(c => {
    const count = c.count || 0;
    const share = totalImpressions > 0 ? ((count / totalImpressions) * 100).toFixed(1) : '0.0';
    html += `<tr>
      <td>${c.name || c.code}</td>
      <td>${formatNumber(count)}</td>
      <td>${share}%</td>
    </tr>`;
  });
  tbody.innerHTML = html;
}

function renderRegionsTable(regions, totalImpressions) {
  const tbody = document.getElementById('stats-regions-body');
  if (!tbody) return;

  if (!regions || regions.length === 0) {
    tbody.innerHTML = '<tr><td colspan="3" class="stats-table-empty" data-i18n="stats.no_data">No data yet</td></tr>';
    return;
  }

  let html = '';
  regions.forEach(r => {
    const count = r.count || 0;
    const share = totalImpressions > 0 ? ((count / totalImpressions) * 100).toFixed(1) : '0.0';
    html += `<tr>
      <td>${r.name || r.code}</td>
      <td>${formatNumber(count)}</td>
      <td>${share}%</td>
    </tr>`;
  });
  tbody.innerHTML = html;
}

function renderCitiesTable(cities, totalImpressions) {
  const tbody = document.getElementById('stats-cities-body');
  if (!tbody) return;

  if (!cities || cities.length === 0) {
    tbody.innerHTML = '<tr><td colspan="3" class="stats-table-empty" data-i18n="stats.no_data">No data yet</td></tr>';
    return;
  }

  let html = '';
  cities.forEach(c => {
    const count = c.count || 0;
    const share = totalImpressions > 0 ? ((count / totalImpressions) * 100).toFixed(1) : '0.0';
    html += `<tr>
      <td>${c.name || c.id}</td>
      <td>${formatNumber(count)}</td>
      <td>${share}%</td>
    </tr>`;
  });
  tbody.innerHTML = html;
}

async function loadPromoStats() {
  const chart = document.getElementById('stats-chart');
  const downloadCount = document.getElementById('download-count');
  const promoCount = document.getElementById('promo-count');
  const uniqueIpCount = document.getElementById('unique-ip-count');
  const countryCount = document.getElementById('country-count');
  const clickCount = document.getElementById('click-count');

  // Show loading
  if (chart) chart.innerHTML = '<div class="stats-chart-placeholder" data-i18n="stats.loading">Loading...</div>';
  if (downloadCount) downloadCount.textContent = '—';
  if (promoCount) promoCount.textContent = '—';
  if (uniqueIpCount) uniqueIpCount.textContent = '—';
  if (countryCount) countryCount.textContent = '—';
  if (clickCount) clickCount.textContent = '—';

  try {
    // Load daily stats
    const dailyResp = await fetch(`${STATS_API}/daily?days=7`);
    if (!dailyResp.ok) throw new Error('daily stats failed');
    const dailyData = await dailyResp.json();

    if (downloadCount) downloadCount.textContent = formatNumber(dailyData.total || 0);
    if (promoCount) promoCount.textContent = formatNumber(dailyData.total || 0);
    if (uniqueIpCount) uniqueIpCount.textContent = formatNumber(dailyData.unique_ips || 0);

    renderBarChart(dailyData.rows);

    // Load geo stats
    const geoResp = await fetch(`${STATS_API}/geo?days=7`);
    if (!geoResp.ok) throw new Error('geo stats failed');
    const geoData = await geoResp.json();

    if (countryCount) countryCount.textContent = formatNumber((geoData.countries || []).length);
    renderGeoTable(geoData.countries, dailyData.total || 0);
    renderRegionsTable(geoData.regions, dailyData.total || 0);
    renderCitiesTable(geoData.cities, dailyData.total || 0);

    // Load click stats
    const clickResp = await fetch(`${STATS_API}/clicks?days=7`);
    if (!clickResp.ok) throw new Error('clicks stats failed');
    const clickData = await clickResp.json();
    if (clickCount) clickCount.textContent = formatNumber(clickData.total_clicks || 0);

  } catch (err) {
    console.error('loadPromoStats:', err);
    if (chart) chart.innerHTML = '<div class="stats-chart-placeholder" data-i18n="stats.error">Error loading data</div>';
  }
}

// Initialize promo stats on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  loadPromoStats();

  // Refresh button
  const refreshBtn = document.getElementById('stats-refresh');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', loadPromoStats);
  }
});
