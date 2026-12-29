# Структура проекта SolPlatform

## Файлы

| Файл | Назначение |
|------|-----------|
| `index.html` | Главная страница (two-language: EN/RU) |
| `advertisers.html` | Страница для рекламодателей (two-language: EN/RU) |
| `style.css` | Общие стили для обеих страниц |
| `script.js` | Общая логика: переводы, навигация, переключатель языков |
| `rag.html` | Точка входа скрытой статьи про архитектуру SolAgent (JS-переход на языковую версию) |
| `rag-ru.html` | Статья про RAG — русская версия (скрытая страница) |
| `rag-en.html` | Статья про RAG — английская версия (скрытая страница) |

## Локализация

### Система переводов (script.js)

**translations** — объект с двумя языками (`en`, `ru`). Ключи имеют префикс по секции:

```
nav.*          — навигация
hero.*         — hero-секция
apps.*         — секция приложений
about.*        — секция "почему GitHub"
stats.*        — статистика (разные ключи для index и advertisers)
donate.*       — пожертвования
advertisers.*  — advertisers page hero
hash-calc.*    — калькулятор хэшей
strategy.*     — стратегия
architecture.* — архитектура
footer.*       — футер
meta.*         — title и description
```

### Переключение языков

- Кнопки EN/RU в `.lang-switch`
- `data-i18n="ключ"` — текстовый контент
- `data-i18n-html="ключ"` — контент с HTML-разметкой
- `data-lang-only="ru"` — показать только на русском (SBP QR, Сбер)

### Навигация

Генерируется динамически из `navConfig`:

```js
navConfig = {
  home: [...],       // index.html
  platform: [...],   // about.html
  advertisers: [...],// advertisers.html
  rag: [...]         // rag.html / rag-ru.html / rag-en.html
}
```

Функция `renderNav(page, lang)` создаёт ссылки и добавляет `.lang-switch`.

### Скрытые страницы

Скрытая страница не показывается в меню: её пункт лежит в `navConfig` закомментированным
(паттерн `// { key: '…', href: 'page.html' }`), сама страница нигде в UI не анонсируется.
Так сделано для `stats.html`, `advertisers.html` и статьи про RAG (`rag*.html`).

Страница сама сообщает свой id и параметры через `<body>`:

| Атрибут | Назначение |
|---------|-----------|
| `data-page="rag"` | id страницы для `renderNav()` (у `rag` пустой список пунктов — рендерится только переключатель языка) |
| `data-fixed-lang="ru"` | контент страницы статичен в одном языке: язык файла важнее сохранённого выбора, `<title>`/`description` не перезаписываются, `localStorage` не меняется |
| `data-lang-page="rag"` | кнопки EN/RU не переводят текст, а переходят на файл `rag-<lang>.html` |

### Язык по умолчанию

- **index.html** — системный язык (или сохранённый в localStorage)
- **advertisers.html** — всегда русский (ru)

## Секции index.html

1. **Hero** — заголовок + кнопки
2. **Apps** — SolSIP + SolAgent (карточки); у SolAgent две кнопки загрузки: APK (`solagent-release.apk`) и Windows (ZIP, `solagent-windows-x64.zip`) — обе через `releases/latest/download/...`
3. **About** — 3 преимущества
4. **Stats** — показы рекламы (`/v1/admin/promo-stats/daily`) и клики по рекламе (`/v1/admin/promo-stats/clicks`) с `dns.xdexboard.com`
5. **Donate** — SBP (только RU) + Сбер (только RU) + DonationAlerts

## Секции advertisers.html

1. **Hero** — "Для рекламодателей"
2. **Hash Calculator** — расчёт SHA256
3. **Strategy** — 4 карточки стратегии
4. **Architecture** — 4 компонента системы
5. **Stats** — статистика рекламной кампании

## Статика

| Папка/файл | Назначение |
|-----------|-----------|
| `assets/` | Иконки, favicon, QR-код СБП |
| `assets/promo/` | Промо-изображения |
| `docs/` | Документация |
| `promo/` | JSON-конфиги рекламных кампаний |

## Зависимости

- Нет внешних зависимостей (чистый HTML/CSS/JS)
- Google Fonts (Inter) — подключается через CDN
