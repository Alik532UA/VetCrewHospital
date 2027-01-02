---
Назва: Контекст проєкту VetCrewHospital
Канон: selection_criteria/archive/v10 та product_criteria/archive/v10
Дата оновлення: 2026-12-02
---

# Vet Crew Hospital — Project Context

## 1. Загальні відомості

- **Назва**: Vet Crew Hospital
- **Опис**: Офіційний інтерактивний веб-портал ветеринарного госпіталю Vet Crew (динамічне 3D лого, інтерактивні контакти ветеринарного госпіталю, двостадійний скрол-інтерфейс, підтримка темної та світлої тем, багатомовність UA/EN).
- **Стек**: SvelteKit 3 + Svelte 5 (Runes), TypeScript 6, Vite 8, adapter-static 4, @lucide/svelte, Node 24 LTS, CSS Variables.
- **Хостинг**: GitHub Pages (власний домен `https://vet-crew-hospital.org/`).
- **Гілка деплою**: `main`.

## 2. Конфігурація адресації та базового шляху (SEO-v10 § 1.2, CUSTOM-DOMAIN-v10)

| Поле                  | Значення                                                    |
| --------------------- | ----------------------------------------------------------- |
| Основна адреса        | https://vet-crew-hospital.org/                              |
| Переадресована адреса | https://alik532ua.github.io/VetCrewHospital/ (301 redirect) |

- **SITE_ORIGIN**: `https://vet-crew-hospital.org`
- **SITE_BASE**: `''` (порожній рядок — сайт розташовано у корені власного домену)
- **paths.relative**: `false` (гарантує абсолютні шляхи при гідрації)

## 3. Реєстр префіксів сховища (STORAGE-NAMESPACE-v10 § 1)

Сайт розміщено на власному домені `vet-crew-hospital.org`, усі ключі веб-сховища мають суворий унікальний префікс.

| Поле                      | Значення               |
| ------------------------- | ---------------------- |
| **PROJECT_PREFIX**        | `vetcrewhospital_`     |
| **STORAGE_PREFIX (prod)** | `vetcrewhospital_`     |
| **STORAGE_PREFIX (dev)**  | `vetcrewhospital-dev_` |

### Реєстр префіксів на спільному GitHub Pages origin

Власний домен переадресовує також на `alik532ua.github.io/VetCrewHospital/`, де
сховище спільне з іншими шляхами GitHub Pages. Префікси не перетинаються:

| Проєкт           | Префікс (prod)      | Префікс (dev)           |
| ---------------- | ------------------- | ----------------------- |
| adoptananimal    | `adoptananimal_`    | `adoptananimal-dev_`    |
| VetCrew          | `vetcrew_`          | `vetcrew-dev_`          |
| VetCrewEmergency | `vetcrewemergency_` | `vetcrewemergency-dev_` |
| VetCrewGames     | `vetcrewgames_`     | `vetcrewgames-dev_`     |
| VetCrewHospital  | `vetcrewhospital_`  | `vetcrewhospital-dev_`  |

`VITE_ENV=dev` вибирає dev-префікс; для локального Vite dev-сервера він також
вибирається автоматично. За замовчуванням у prod використовується prod-префікс.

### Реєстр ключів сховища

| Ключ (без префікса) | Повний ключ у сховищі         | Призначення                                                        | Дозволені значення                                                                                                                                                                                                           |
| ------------------- | ----------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `theme`             | `vetcrewhospital_theme`       | Тема оформлення інтерфейсу                                         | `'dark'`, `'light'`                                                                                                                                                                                                          |
| `lang`              | `vetcrewhospital_lang`        | Мова інтерфейсу                                                    | `'uk'`, `'en'`                                                                                                                                                                                                               |
| `bg_settings`       | `vetcrewhospital_bg_settings` | Налаштування фону (режим, розмиття, пелена, палітра, капсула меню) | JSON `{ mode: 'image' \| 'solid', blur: number, lightOpacity: number, darkOpacity: number, lightOverlayColor: string, darkOverlayColor: string, lightSolidColor: string, darkSolidColor: string, showMenuCapsule: boolean }` |

## 4. Контактні канали та Графік роботи

1. **Телефон**: `+380 77 501 01 01` (`tel:+380775010101`)
2. **Telegram**: `https://t.me/VetCrewHospital` (`@VetCrewHospital`)
3. **Instagram**: `https://www.instagram.com/vet.crew.hospital`
4. **Карта (Google Maps)**: `https://maps.app.goo.gl/sTe5ePLTwwwQEZQz6`

### Графік роботи госпіталю (CRITICAL INVARIANT):

- **Понеділок – П'ятниця: 10:00 – 18:00**
- **Субота – Неділя: вихідні**
- **СУВОРА ЗАБОРОНА**: Госпіталь **НІКОЛИ НЕ ЗАЯВЛЯЄТЬСЯ ЯК ЦІЛОДОБОВИЙ (НЕ 24/7)**. Будь-які формулювання на кшталт «цілодобово», «24/7», «цілодобовий прийом/стаціонар» СУВОРО ЗАБОРОНЕНІ в усьому проєкті (коді, текстах, бейджах та генераціях AI). Госпіталь веде прийом виключно за графіком Пн–Пт 10:00–18:00.

## 5. Двостадійний скрол-інтерфейс та Динамічний фон

- **Стан 1 (State 1: Hero Logo)**: Центральний акцент на динамічному 3D логотипі з відстеженням миші та гіроскопа, компактний док дій внизу.
- **Стан 2 (State 2: Actions Focus)**: Логотип плавно зменшується й підіймається вгору, відкриваючи великі інтерактивні картки дій (дзвінок, інстаграм, навігація на мапі).
- **Динамічний фон та налаштування**:
  - Тематичні фонові зображення Vet Crew Hospital (`/bg/vetcrew-bg-light.webp` для світлої теми та `/bg/vetcrew-bg-dark.webp` для темної теми) з ізольованим шаром оверлею (адаптивна пелена) та апаратним розмиттям.
  - Секретна комбінація з 7 натискань клавіші `s` викликає плаваючу панель налаштувань фону (перемикання фото/суцільний колір, повзунок розмиття `0..20px`, повзунок пелени `0..100%`, вибір фірмових та довільних кольорів, перемикач фону-капсули меню, скидання).

## 5.1 Інтерактивна студія брендбуку (`src/lib/components/brand/`)

Розділ `/brandbook` є повноцінною дизайн- та виробничою платформою фізичної навігації госпіталю:

- **Навігаційна стела (`DirectoryStele.svelte`)**: інтерактивний конфігуратор двосторонньої фізичної стели в реальних розмірах (420x800 мм), розрахунок лазерного крою та фрезерування, оракалові пресети.
- **Таблички кабінетів (`DoorSignage.svelte`)**: параметричні таблички з піктограмами та шрифтом Vet Crew, розрахунок швів та написів.
- **QR-генератор бренду (`QrShowcase.svelte`, `QrTransformControls.svelte`)**: векторне налаштування брендових QR-кодів із контролем радіусів, форм та лого-вставок.
- **Студія фірмової візитки (`BusinessCardStudio.svelte`, `businessCardData.ts`)**: інтерактивна дизайн- та поліграфічна студія для прозорого матового акрилу (frosted acrylic з фізикою скла) та класичних картонних візиток (90×50 мм та 85×55 мм), з вибором кутів (закруглені 3 мм / гострі) та сторін (одна / дві: лого та інфо / дві з лого з обох боків), адаптивний векторний QR Telegram (`telegram-qr.svg`), експорт для друку у векторний SVG та растровий PNG (Print 300 DPI / 4K).
- **Палітра Oracal 641 (`OracalColorPicker.svelte`, `oracal641Data.ts`)**: сертифіковані виробничі кольори та коди плівок.
- **Студія шпалер (`WallpaperStudio.svelte`)**: фірмові шпалери для ПК і смартфона (FHD, 2K, 4K) з логотипом, метеликом або твариною, експорт у SVG та PNG.
- **Будова великих студій**: стела, QR-таблички та шпалери мають однаковий поділ. Обчислення без DOM лежать у `src/lib/data/{steleStudio,qrStudio,wallpaperStudio}.ts`, стан — у класах `src/lib/controllers/{steleDesign,qrDesign,wallpaperDesign}.svelte.ts` (обидва шари мають юніт-тести), а розмітка — у частинах `brand/stele/`, `brand/qr/`, `brand/wallpaper/`, що отримують `design` пропсом. Вікно імпорту `ImportConfigModal.svelte` спільне для стели та QR.
- **Імпорт конфігурацій**: код від клієнта або з посилання читає лише `src/lib/utils/configToken.ts`, а парсери в `directorySteleData.ts` та `qrShowcase.ts` пропускають тільки відомі значення.
- **Архітектурні рішення**: [ADR 0003: Brandbook Studio Architecture](docs/adr/0003-brandbook-studio-architecture.md).

## 5.2 Студія Favicon екосистеми (`/favicon`, `src/lib/components/favicon/`)

Внутрішня лабораторія порівняння та уніфікації фавіконок для 7 сайтів екосистеми Vet Crew (`vet-crew.org`, `vet-crew-hospital.org`, `vet-crew-emergency.org`, `adoptananimal.in.ua`, `VetCrewGames`, заплановані `vet-crew-store.org` та `vet-crew-donation.org`):

- **Прямий симулятор «Як зараз» vs «Пропозиція» (`BrowserTabSimulator.svelte`)**: відкривається одразу у першому екрані (`#browser-tabs`), показуючи одночасно поточні й нові іконки у вкладках світлого/темного браузера (`16×16 px`) та на екрані смартфона (`48×48 px`).
- **Єдина модель SVG-рендера (`src/lib/data/faviconShowcase.ts` + `FaviconSvg.svelte`)**: функція `getFaviconSvgModel()` є єдиним джерелом істини як для реактивного прев'ю Svelte, так і для експорту (`buildFaviconSvg()`, SVG, PNG 180/512).
- **Спільний каркас дизайн-студій**: навігація `SectionToc.svelte` та стилі оболонки `src/lib/styles/studio-shell.css` перевикористовуються між `/brandbook` та `/favicon`.
- **Архітектурні рішення**: [ADR 0004: Ecosystem Favicon Studio](docs/adr/0004-ecosystem-favicon-studio.md).

## 6. Пошукова оптимізація та безпека (SEO-v10 & SECURITY-v10 § 6.3.1)

- **Single Ownership метаданих (SEO-v10 § 4.1 & § 4.4)**: `app.html` містить лише глобальні OG/Theming теги, а `<title>`, `<meta name="description">`, `canonical`, `og:url`, `og:title`, `og:description` керуються суворо на рівні сторінки `src/routes/+page.svelte`.
- **Захист внутрішнього брендбука та дизайн-лабораторій від індексації**:
  - `src/routes/brandbook/+page.svelte` та `src/routes/favicon/+page.svelte` містять `<meta name="robots" content="noindex, nofollow" />`.
  - `static/robots.txt` блокує сканування шляхів `/brandbook`, `/brandbook/`, `/favicon` та `/favicon/`.
  - `static/sitemap.xml` та `scripts/generate-sitemap.mjs` виключають сторінки з `noindex` і публікують лише індексовані маршрути.
- **Файли індексації та AI-сумісності**:
  - `static/robots.txt`: керує правами ботів та вказує шлях до `sitemap.xml`.
  - `static/sitemap.xml`: індексує виключно публічний головний портал госпіталю.
  - `static/llms.txt`: стандартизований маніфест вмісту сайту для AI пошукових агентів (реальні контакти, посилання, послуги без згадки 24/7).
- **Структуровані дані Schema.org (SEO-v10 § 3 & SECURITY-v10 § 5.3)**:
  - Головна сторінка розмічена схемою типу `VeterinaryCare` (назва, телефон, гео-координати, адреса, посилання на соцмережі).
  - Вставка здійснюється через компонент `src/lib/components/JsonLd.svelte` та функцію `jsonLdScript()` (`src/lib/security/jsonLd.ts`), що екранує небезпечні символи (`<`, `>`, `&`, Unicode-розділювачі) для запобігання XSS.
- **Content-Security-Policy (CSP) sha256-хешування (SECURITY-v10 § 6.3.1)**:
  - `vite.config.ts` (плагін `sveltekit`) автоматично обчислює SHA-256 хеші для всіх інлайн-скриптів у `src/app.html` із нормалізацією CRLF -> LF для сумісності з розбором HTML у браузері.
  - Інваріант перевіряється юніт-тестом `src/csp-hash.test.ts`.
- **Захист від XSS та ізоляція сховища (SECURITY-v10 & STORAGE-NAMESPACE-v10)**:
  - Автоматичний тест `src/security.test.ts` перевіряє сувору заборону небезпечного сирого `{@html}` та правильність префікса `vetcrewhospital_`.

## 7. Стандарти якості коду та CI/CD (CODE-QUALITY-v10 & CI-CD-AND-TOOLS-v10)

- **TypeScript Strictness (CODE-QUALITY-v10 § 1.1)**:
  - `"strict": true`
  - `"noUncheckedIndexedAccess": true` (захист від runtime помилок доступу до невизначених індексів масивів)
  - `"noImplicitReturns": true`
- **Лінтинг та форматування (CODE-QUALITY-v10 § 1.2)**:
  - ESLint 9+ Flat Config (`eslint.config.js`) із плагінами `typescript-eslint`, `eslint-plugin-svelte`, `eslint-config-prettier`.
  - Prettier (`.prettierrc`) із підтримкою форматування синтаксису Svelte 5 (`prettier-plugin-svelte`).
  - Команди перевірки: `npm run lint` (`lint:format` + `lint:code`), `npm run format`.
- **Архітектурні рішення (ADR)**:
  - `docs/adr/0001-two-stage-scroll-and-3d-logo.md` (фізика 3D-лого, стани скролу, prefers-reduced-motion).
  - `docs/adr/0002-brandbook-and-wallpaper-studio.md` (внутрішній брендбук, захист від ботів, 4K Canvas студія).
  - `docs/adr/0003-brandbook-studio-architecture.md` (архітектура виробничої студії брендбуку, Oracal 641, векторний експорт).
  - `docs/adr/0004-ecosystem-favicon-studio.md` (студія фавіконок екосистеми, єдина SVG-модель, спільний `SectionToc`).
- **CI/CD Автоматизація**:
  - GitHub Actions Workflow (`.github/workflows/deploy.yml`) запускається при `push` та `pull_request` до гілки `main`.
  - Розділені завдання найменших привілеїв: `build` (`permissions: contents: read`) та `deploy` (`permissions: pages: write, id-token: write`).
  - Обов'язкові кроки перевірки: `npm run audit:ci`, `npm run check`, `npm run lint`, `npm run test:unit`, `npm run build`.
  - Автоматичне оновлення залежностей через Dependabot (`.github/dependabot.yml`).
- **Тестування та надійність**:
  - Юніт-тести Vitest (`npm run test:unit`): 25 файлів, 160+ тестів (перевірка CSP, доменів, сховища, fluid-sizing, hotkeys, logService, faviconShowcase).
  - End-to-end та доступність: Playwright (`playwright.config.ts`, `tests/hospital.spec.ts`) з інтеграцією `@axe-core/playwright` для верифікації WCAG 2.2 AA.

### Матриця перевірок якості коду

| Скрипт                | Гейт canon.json   | Опис перевірки                                                |
| :-------------------- | :---------------- | :------------------------------------------------------------ |
| `npm run check`       | GATE-SVELTE-CHECK | Сувора перевірка типів TypeScript та синтаксису Svelte        |
| `npm run lint`        | GATE-ESLINT       | Повний лінтинг ESLint Flat Config та Prettier                 |
| `npm run format`      | —                 | Автоматичне виправлення стилю коду                            |
| `npm test`            | GATE-TEST-RUNNERS | Запуск Vitest тестів над логікою та даними                    |
| `npm run test:unit`   | GATE-TEST-RUNNERS | Інваріантні та модульні тести (25 тестових файлів)            |
| `npm run test:e2e`    | GATE-A11Y-AXE     | Браузерні тести Playwright з перевіркою WCAG 2.2 AA           |
| `npm run check:build` | GATE-BUILD-OUTPUT | Перевірка цілісності артефактів `build/` та доменної політики |
| `npm run audit:ci`    | GATE-AUDIT        | Аудит безпеки залежностей npm на наявність вразливостей       |
| `npm run bump`        | GATE-VERSIONING   | Бамп patch-версії на коміт на чистому Node ESM                |

## 8. Обробка помилок та Error Boundaries (ERROR-HANDLING-v10 § 2.2)

- **Клієнтський обробник помилок (`src/hooks.client.ts`)**:
  - Перехоплює неперехоплені клієнтські помилки роутингу, завантаження модулів і рендеру.
  - Логує контекст помилки через `logService.error('app', 'Unhandled client error', { message, status, route })` для збору у діагностичний звіт.
  - Реалізує автоматичне перезавантаження на свіжу сторінку при виявленні застарілих/зниклих чанків (`chunkMissing` + `reloadOnce`).
- **Межа рендеру помилок Svelte 5 (`<svelte:boundary>`)**:
  - Усі сторінки в `src/routes/+layout.svelte` огорнуті в `<svelte:boundary>`.
  - У разі виникнення помилки рендеру показується компонент `src/lib/components/ErrorFallback.svelte` із кнопкою «Спробувати знову» та посиланням на головну, запобігаючи білому екрану смерті.
- **Фірмова сторінка помилок (`src/routes/+error.svelte`)**:
  - Відображає статуси 404 та неочікувані помилки у фірмовому стилі Vet Crew.
  - Повна підтримка темної та світлої тем (`themeStore`) та двомовності UA/EN (`langStore`).
  - Містить пряму кнопку повернення на головну сторінку та блок контактів клініки з номером `+380 77 501 01 01`.

## 9. Доступність (ACCESSIBILITY-v10 § 7)

- **Підтримка `prefers-reduced-motion`**:
  - У `src/lib/components/VetCrewLogo.svelte` цикл 3D-нахилу автоматично зупиняє розгойдування та динамічні зміщення елементів при ввімкненні системного налаштування зниження руху.
  - У `src/app.css` визначено глобальні правила мінімізації тривалості анімацій і переходів для користувачів із чутливим вестибулярним апаратом.

## 10. Мобільна PWA інтеграція (PWA-v10)

- **Маніфест (`static/manifest.webmanifest`)**:
  - Містить метадані встановлюваного веб-додатка (`name`, `short_name: "Vet Crew"`, `theme_color: "#598f3a"`, `background_color: "#070e09"`, векторні іконки з підтримкою маскування).
  - У `src/app.html` підключено теги `manifest`, `apple-touch-icon`, `mobile-web-app-capable`, `apple-mobile-web-app-capable` та `apple-mobile-web-app-title`.

## 11. Доступність фокусу (ACCESSIBILITY-v10 § 3)

- **Кільця фокусування (`:focus-visible`)**:
  - У `src/app.css` визначено видимий висококонтрастний золотий контур (`outline: 2px solid var(--brand-gold); outline-offset: 3px`) для всіх кнопок і посилань при навігації з клавіатури (WCAG 2.2 AA).

## 12. Версіонування та Stale-Build захист (VERSIONING-v10 § 1–6)

- **Модель «бамп на коміт»**:
  - `scripts/bump-version.mjs` піднімає patch-версію `+0.0.1` на чистому Node ESM без дочірніх процесів `npm`, синхронізуючи `package.json`, `package-lock.json`, `static/app-version.json` та `src/lib/config/version.ts`.
  - `.husky/pre-commit` автоматично викликає бамп перед створенням коміту (або `--sync-only` при ручному піднятті minor/major).
- **Stale-Build Recovery**:
  - `version: { pollInterval: 60000 }` у `vite.config.ts` періодично опитує сервер про наявність нової версії.
  - `beforeNavigate` у `src/routes/+layout.svelte` переводить перехід на свіже завантаження (`freshLoad` із `cache: 'reload'`), якщо на сервері вже є новий деплой.
  - `src/lib/utils/staleBuild.ts` надає функції `chunkMissing`, `freshLoad` та `reloadOnce` із захистом від зациклення через `sessionStore`.
  - Інваріант перевіряється юніт-тестом `src/stale-build.test.ts`.

## 13. Міжпроєктна екосистема Vet Crew (I18N-v10 § 3)

- **Таблиця споріднених сайтів (`src/lib/siblings.ts`)**:
  - Містить реєстр 9 взаємопов'язаних веб-додатків (`VetCrewEmergency`, `vetcrewgames`, `vetcrewhospital`, `digitalworkshop`, `cv`, `mindstep`, `slovko`, `as5`, `teatralo4ka`).
  - Утиліти `resolveSiblingLocale` та `siblingUrl` гарантують, що перехід між сайтами передає обрану мову користувача (`UK`/`EN`) у сегменті шляху або `?lang=` параметрі.
  - Контролер `src/lib/controllers/lang.svelte.ts` читає `?lang=` з URL при першому візиті та зберігає його у безпечне сховище.
  - Інваріант перевіряється юніт-тестом `src/lib/siblings.test.ts`.

## 14. Організація структури коду (PROJECT-STRUCTURE-v10 § 4.1 & § 7)

- **Канонічний розподіл `src/lib/`**:
  - `src/lib/controllers/`: реактивні класи стану на базі Svelte 5 Runes (`lang.svelte.ts`, `theme.svelte.ts`, `steleDesign.svelte.ts`, `qrDesign.svelte.ts`, `wallpaperDesign.svelte.ts`).
  - `src/lib/config/`: системні константи та налаштування середовища (`version.ts`).
  - `src/lib/data/`: статичні масиви даних, реєстри та дизайн-пресети (`typography.ts`, `doorSignage.ts`, `animals.ts`, `qrShowcase.ts`, `departments.ts`, `faviconShowcase.ts` — мультисайтова колекція favicon екосистеми), що винесені з компонентів для збереження чистоти шаблонів та легкої масштабованості.
  - `src/lib/styles/`: спільні стилі дизайн-студій (`studio-shell.css`).
  - `src/lib/security/`: безпека даних та екранування (`jsonLd.ts`).
  - `src/lib/services/`: нереактивні сервіси та адаптери (`storage.ts`, `fullscreen.ts`, `logService.svelte.ts`).
  - `src/lib/utils/`: чисті допоміжні функції (`exportPng.ts`, `staleBuild.ts`, `configToken.ts`).
  - `src/lib/siblings.ts`: навігація між сайтами екосистеми.

## 15. Опціональні критерії інженерного та продуктового пакетів

| Критерій              | Застосовано | Причина / Локація                                                  |
| :-------------------- | :---------: | :----------------------------------------------------------------- |
| **I18N**              |     Так     | Двомовність UA/EN, `src/lib/controllers/lang.svelte.ts`            |
| **CUSTOM-DOMAIN**     |     Так     | Власний домен `vet-crew-hospital.org`, `src/custom-domain.test.ts` |
| **DEPENDENCIES**      |     Так     | Регулярний аудит, Dependabot, `scripts/check-audit.js`             |
| **VERSIONING**        |     Так     | `__APP_VERSION__`, `scripts/bump-version.mjs`                      |
| **ACCESSIBILITY**     |     Так     | WCAG 2.2 AA, `:focus-visible`, `prefers-reduced-motion`            |
| **STORAGE-NAMESPACE** |     Так     | Префікс `vetcrewhospital_`, `src/lib/services/storage.ts`          |
| **ERROR-HANDLING**    |     Так     | `<svelte:boundary>`, stale-build захист у `hooks.client.ts`        |
| **SECURITY-SCAN**     |     Так     | `src/security.test.ts`, `src/csp-hash.test.ts`                     |
| **BRAND-STUDIO**      |     Так     | Інтерактивна студія брендбуку, експорт шпалер                      |

## 16. Свідомі відхилення від канону

1. **Двостадійний скрол-інтерфейс (ADR 0001)**:
   - _Причина_: На відміну від стандартних лендінгів, перша стадія фіксує 3D-лого для візуального брендингу, а друга стадія плавно розгортає контактну матрицю без ривків сторінки.
2. **Локальний рендеринг шпалер у Canvas без сервера**:
   - _Причина_: Генерація шпалер високої роздільної здатності (4K) безпосередньо у клієнтському браузері без передачі на бекенд гарантує приватність та миттєвий експорт.

## 17. Прийняті рішення (Decisions)

| Питання                   | Обрано                                   | Причина                                                                    | Дата       |
| :------------------------ | :--------------------------------------- | :------------------------------------------------------------------------- | :--------- |
| **Міжпроєктна навігація** | Реєстр `src/lib/siblings.ts`             | Уніфікована передача мовної локалі між 9 проєктами Vet Crew                | 2026-11-01 |
| **Студія брендбуку**      | Ізольований контекст `ownScope`          | Запобігання витоку стилів брендбуку на основний лендінг клініки            | 2026-11-01 |
| **Політика CSP**          | `mode: 'hash'` у `vite.config.ts`        | Захист від XSS та безпека медичних контактних даних без `unsafe-inline`    | 2026-11-01 |
| **Ізоляція сховища**      | Префікс `vetcrewhospital_`               | Сувора ізоляція простору імен згідно з STORAGE-NAMESPACE-v10               | 2026-11-01 |
| **Студія Favicon**        | Єдина модель `getFaviconSvgModel()`      | Гарантований збіг прев'ю та експорту SVG/PNG і пряме порівняння 16px у ТОП | 2026-12-02 |
| **Міграція платформи**    | SvelteKit 3 + Node 24 + `@lucide/svelte` | Єдина конфігурація в `vite.config.ts`, subpath imports `#lib`, `asset()`   | 2026-12-02 |
