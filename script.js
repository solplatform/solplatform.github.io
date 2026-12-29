const translations = {
  en: {
    'nav.apps': 'Apps',
    'nav.about': 'About',
    'nav.platform': 'Platform',
    'nav.stats': 'Stats',
    'nav.donate': 'Support',
    'nav.home': 'Home',
    'nav.advertisers': 'For Advertisers',
    'nav.hash-calc': 'Hash Calculator',
    'nav.strategy': 'Strategy',
    'nav.architecture': 'Architecture',
    'nav.rag': 'Agent Architecture',
    'hero.subtitle': 'Open-source project for quick deployment of a private SIP/IM node.',
    'hero.back': '← Back to home',
    'hero.github': 'GitHub',
    'content.what_title': 'What is SolPlatform?',
    'content.what_desc': 'SolPlatform is an open-source project for quick deployment of a private SIP/IM node. When messengers start restricting or blocking users one after another, a simple question comes up: can you run your own communication node and stay independent from third-party services? SolPlatform is an attempt to answer it: a server installer, an Android client and an AI agent that installs and diagnoses the server over SSH.',
    'content.includes_title': 'It includes',
    'content.item1': 'Ready-to-use Flexisip installer (Docker: proxy, conference, Redis, coturn)',
    'content.item2': 'Android client SolSIP (Linphone fork with improvements, LIME encryption enabled by default)',
    'content.item3': 'AI agent SolAgent that installs and diagnoses the server over SSH',
    'content.item4': 'xmobile-admin administration service: a tree of admins and sub-admins with rights and subscriber quotas',
    'content.admin_title': 'Administration',
    'content.admin1': 'Admins and sub-admins: in the Admin section of the app an admin creates subscribers, other admins and grants them rights — up to the right to create new admins.',
    'content.admin2': 'Quotas: every admin has its own subscriber limit (empty = unlimited), and a sub-admin quota is a part of the parent admin quota.',
    'content.admin3': 'Node limit: up to 9999 subscribers per node by default; in xmobile-admin it can be raised to whatever your server can handle.',
    'content.how_title': 'How it works',
    'content.how1': 'You deploy the node on your own server: run the Flexisip installer yourself or hand the installation to the agent — it performs the steps over SSH and checks the result.',
    'content.how2': 'You install SolSIP on Android and connect to your node — no phone number is required to register.',
    'content.how3': 'You chat and make calls: LIME encryption is enabled by default, and the server and the data stay with you.',
    'content.note': 'When installing Flexisip via the agent, an <code>admin</code> account is always created with the password you set in the installer.',
    'content.agent_title': 'What SolAgent can do',
    'content.agent1': 'Reads the domain documentation: the installation plan and individual steps reach the model in one piece, not as random chunks.',
    'content.agent2': 'Collects server facts over SSH: OS, user permissions, ports, Docker, service states.',
    'content.agent3': 'Runs the installation step by step and verifies the result of every step.',
    'content.agent4': 'Helps with diagnostics: tells you what to check for a given symptom.',
    'content.agent5': 'Asks for confirmation before dangerous actions.',
    'content.why_title': 'Why not just an instruction',
    'content.why_desc': 'Instructions go stale quickly, and every server is different: Docker is missing, the port is taken, the user has no sudo. That is why the agent keeps three things separate — the documentation, the real state of the server and its own conclusions. And in the installer the model gets almost no freedom: the plan and the commands come from the documentation, and the result of a step is verified in three states — done, not done, or impossible to verify.',
    'content.for_title': 'For whom',
    'content.for_desc': 'The project fits personal use as well as a company or a community: a node is built for thousands of subscribers, not just a couple of accounts, with admins and sub-admins. You can run your own SIP server and stay independent from third-party messengers — or look into how a telephony node works from the inside.',
    'meta.title': 'SolPlatform — Self-hosted SIP server on Flexisip',
    'meta.description': 'SolPlatform — open-source project for quick deployment of a private SIP/IM node. Flexisip, Linphone-based SolSIP, and AI agent for server management.',
    'hero.title': 'SolPlatform — Self-hosted SIP server on Flexisip and Linphone-based client',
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
    'apps.feature.windows': 'Windows desktop build (ZIP)',
    'apps.download': 'Download APK',
    'apps.download.windows': 'Download for Windows',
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
    'meta.description': 'Download SolSIP and SolAgent — open-source apps for Android and Windows',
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
    'stats.title-advertisers': 'Ad stats',
    'stats.promo': 'Ad impressions',
    'stats.impressions': 'Ad impressions',
    'stats.clicks': 'Ad clicks',
    'stats.how-it-works': 'How the counter works:',
    'stats.how-it-works.desc': 'On every app launch the ad banner is loaded and an anonymous impression metric is sent.<br>Banner clicks are counted separately.<br>No personal data is collected.',
    'footer.opensource': 'Open Source'
  },
  ru: {
    'nav.apps': 'Приложения',
    'nav.platform': 'Платформа',
    'nav.stats': 'Статистика',
    'nav.donate': 'Поддержать',
    'nav.home': 'Главная',
    'nav.advertisers': 'Рекламодателям',
    'nav.hash-calc': 'Калькулятор хэшей',
    'nav.strategy': 'Стратегия',
    'nav.architecture': 'Архитектура',
    'nav.rag': 'Архитектура агента',
    'hero.title': 'SolPlatform — свой SIP-сервер на Flexisip и клиент на базе Linphone',
    'hero.subtitle': 'Открытый проект для быстрого развёртывания защищённого SIP/IM-узла.',
    'hero.back': '← На главную',
    'hero.github': 'GitHub',
    'content.what_title': 'Что такое SolPlatform?',
    'content.what_desc': 'SolPlatform — открытый проект для быстрого развёртывания защищённого SIP/IM-узла. Когда мессенджеры один за другим начинают ограничивать или блокировать, появляется простой вопрос: можно ли поднять собственный узел связи и не зависеть от чужих сервисов? SolPlatform — попытка на него ответить: установщик сервера, клиент для Android и AI-агент, который ставит и диагностирует сервер по SSH.',
    'content.includes_title': 'В состав входит',
    'content.item1': 'Готовый установщик Flexisip (Docker: proxy, conference, Redis, coturn)',
    'content.item2': 'Android-клиент SolSIP (форк Linphone с доработками, LIME-шифрование включено по умолчанию)',
    'content.item3': 'AI-агент SolAgent, который ставит и диагностирует сервер по SSH',
    'content.item4': 'Сервер администрирования xmobile-admin: дерево админов и подадминов с правами и квотами на абонентов',
    'content.admin_title': 'Администрирование',
    'content.admin1': 'Админы и подадмины: в разделе «Админ» приложения админ создаёт абонентов, других админов и выдаёт им права — вплоть до права создавать новых админов.',
    'content.admin2': 'Квоты: у каждого админа свой лимит абонентов (пусто — без лимита), а квота подадмина — часть квоты вышестоящего админа.',
    'content.admin3': 'Лимит узла: по умолчанию до 9999 абонентов на узел; в xmobile-admin его поднимают до объёмов, которые выдерживает ваш сервер.',
    'content.how_title': 'Как это работает',
    'content.how1': 'Ставите узел на свой сервер: запускаете установщик Flexisip сами или отдаёте установку агенту — он выполнит шаги по SSH и проверит результат.',
    'content.how2': 'Ставите SolSIP на Android и подключаетесь к своему узлу — номер телефона для регистрации не нужен.',
    'content.how3': 'Общаетесь и звоните: переписка шифруется (LIME включён по умолчанию), сервер и данные остаются у вас.',
    'content.note': 'При установке Flexisip через агента всегда создаётся учётная запись <code>admin</code> с паролем, который вы указываете в установщике.',
    'content.agent_title': 'Что умеет SolAgent',
    'content.agent1': 'Читает документацию домена: план установки и отдельные шаги приходят к модели целиком, а не случайными кусками.',
    'content.agent2': 'Собирает факты о сервере по SSH: ОС, права пользователя, порты, Docker, состояние сервисов.',
    'content.agent3': 'Выполняет установку пошагово и проверяет результат каждого шага.',
    'content.agent4': 'Помогает с диагностикой: подсказывает, что проверять при конкретном симптоме.',
    'content.agent5': 'Спрашивает подтверждение перед опасными действиями.',
    'content.why_title': 'Почему не просто инструкция',
    'content.why_desc': 'Инструкции быстро устаревают, а сервер у всех разный: где-то нет Docker, порт занят, пользователь без sudo. Поэтому агент держит три вещи отдельно — документацию, реальное состояние сервера и собственные выводы. А в установщике модель почти не получает свободы: план и команды берутся из документации, а результат шага проверяется в трёх состояниях — выполнено, не выполнено или проверить невозможно.',
    'content.for_title': 'Для кого',
    'content.for_desc': 'Проект подходит и для личной связи, и для компании или сообщества: узел рассчитан не на пару аккаунтов, а на тысячи абонентов, с админами и подадминами. Можно поднять свой SIP-сервер и не зависеть от сторонних мессенджеров — или разобраться, как узел телефонии устроен изнутри.',
    'meta.title': 'SolPlatform — SIP-сервер на Flexisip и клиент на базе Linphone',
    'meta.description': 'SolPlatform — открытый проект для быстрого развёртывания защищённого SIP/IM-узла. Flexisip, SolSIP на базе Linphone и AI-агент для управления сервером.',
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
    'apps.feature.windows': 'Сборка для Windows (ZIP)',
    'apps.download': 'Скачать APK',
    'apps.download.windows': 'Скачать для Windows',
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
    'meta.description': 'Скачайте SolSIP и SolAgent — открытые приложения для Android и Windows',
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
    'stats.title-advertisers': 'Статистика рекламы',
    'stats.promo': 'Показов рекламы',
    'stats.impressions': 'Показов рекламы',
    'stats.clicks': 'Кликов по рекламе',
    'stats.how-it-works': 'Как работает счётчик:',
    'stats.how-it-works.desc': 'Приложение при каждом запуске загружает рекламный баннер и отправляет анонимную метрику показа.<br>Клики по баннерам учитываются отдельно.<br>Никаких персональных данных не собирается.',
    'footer.opensource': 'Open Source'
  }
};

// Navigation config per page
const navConfig = {
  home: [
    { key: 'nav.apps', href: '#apps' },
    { key: 'nav.platform', href: 'about.html' },
    // Stats page is hidden for now — re-enable by adding this entry back:
    // { key: 'nav.stats', href: 'stats.html' },
    { key: 'nav.donate', href: '#donate' },
    // Advertisers page is hidden for now — re-enable by adding this entry back:
    // { key: 'nav.advertisers', href: 'advertisers.html' },
    // RAG article page is hidden for now — re-enable by adding this entry back:
    // { key: 'nav.rag', href: 'rag.html' },
    { key: 'nav.github', href: 'https://github.com/solplatform', external: true }
  ],
  platform: [
    { key: 'nav.apps', href: 'index.html' },
    { key: 'nav.platform', href: 'about.html' },
    { key: 'nav.donate', href: 'index.html#donate' },
    { key: 'nav.github', href: 'https://github.com/solplatform', external: true }
  ],
  advertisers: [
    { key: 'nav.home', href: 'index.html' },
    { key: 'nav.hash-calc', href: '#hash-calc' },
    { key: 'nav.strategy', href: '#strategy' },
    { key: 'nav.architecture', href: '#architecture' },
    { key: 'nav.stats', href: '#stats-section' }
  ],
  // RAG article pages (rag.html / rag-ru.html / rag-en.html) render no menu
  // items at all — only the language switch (their content is a static
  // per-language file). The entry is hidden for now:
  rag: [
    // { key: 'nav.rag', href: 'stats.html' },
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

function getPageId() {
  // Explicit page id on <body data-page="…"> wins (hidden pages like rag.html)
  const explicit = document.body.getAttribute('data-page');
  if (explicit && navConfig[explicit]) return explicit;
  // Legacy markup-based detection
  if (document.querySelector('#hash-calc')) return 'advertisers';
  if (document.querySelector('[data-i18n-placeholder]')) return 'platform';
  return 'home';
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

function setLanguage(lang, { staticContent = false } = {}) {
  if (!translations[lang]) lang = 'en';

  // 1. Update <html lang="..."> — important for browser translators
  document.documentElement.lang = lang;

  // 2. Persist choice — pages with static-language content (rag-ru.html /
  // rag-en.html) must not overwrite the language chosen on the rest of the site
  if (!staticContent) {
    localStorage.setItem('solplatform-lang', lang);
  }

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

  // 4. Meta tags — static-language pages keep their own <title> and description
  if (!staticContent) {
    document.title = t['meta.title'] || document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && t['meta.description']) {
      metaDesc.setAttribute('content', t['meta.description']);
    }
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
  renderNav(getPageId(), lang);
}

document.addEventListener('DOMContentLoaded', () => {
  // Pages whose content is a static per-language file (rag-ru.html / rag-en.html)
  // declare their language with <body data-fixed-lang="…">: the file wins over
  // the stored preference, otherwise the chrome would contradict the article
  const fixedLang = document.body.getAttribute('data-fixed-lang');
  const lang = fixedLang || getInitialLanguage();

  // Single entry point: setLanguage handles all translations + nav rendering
  setLanguage(lang, { staticContent: Boolean(fixedLang) });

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
      const nextLang = btn.getAttribute('data-lang');
      // Static-language article pages live in language-specific files
      // (rag-ru.html / rag-en.html), so the switch navigates to the sibling file
      const langPage = document.body.getAttribute('data-lang-page');
      if (langPage) {
        if (nextLang === document.documentElement.lang) return;
        setLanguage(nextLang);
        window.location.href = `${langPage}-${nextLang}.html`;
        return;
      }
      setLanguage(nextLang);
    });
  });
});

// ===== Promo Stats =====
const STATS_API = 'https://dns.xdexboard.com/v1/admin/promo-stats';

function formatNumber(n) {
  if (n == null || isNaN(n)) return '—';
  return n.toLocaleString('en-US');
}

async function loadPromoStats() {
  const promoCount = document.getElementById('promo-count');
  const clickCount = document.getElementById('click-count');
  // advertisers.html uses its own card ids
  const adImpressions = document.getElementById('ad-impressions');
  const adClicks = document.getElementById('ad-clicks');

  [promoCount, clickCount, adImpressions, adClicks]
    .forEach(el => { if (el) el.textContent = '—'; });

  try {
    // Impressions: one promo request per app launch (banner lives for the whole session)
    const dailyResp = await fetch(`${STATS_API}/daily?days=7`);
    if (!dailyResp.ok) throw new Error('daily stats failed');
    const dailyData = await dailyResp.json();
    const totalImpressions = dailyData.total || 0;
    if (promoCount) promoCount.textContent = formatNumber(totalImpressions);
    if (adImpressions) adImpressions.textContent = formatNumber(totalImpressions);

    // Clicks
    const clickResp = await fetch(`${STATS_API}/clicks?days=7`);
    if (!clickResp.ok) throw new Error('clicks stats failed');
    const clickData = await clickResp.json();
    if (clickCount) clickCount.textContent = formatNumber(clickData.total_clicks || 0);
    if (adClicks) adClicks.textContent = formatNumber(clickData.total_clicks || 0);
  } catch (err) {
    console.error('loadPromoStats:', err);
  }
}

// Initialize promo stats on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  loadPromoStats();
});
