# Notes

## Feature 1

### Prompt

Створи сторінку-каталог з картками персонажів «Рік і Морті»: на кожній картці зображення персонажа, його ім'я (name), статус (status) і вид (species).
Дані бери з Rick and Morty API (https://rickandmortyapi.com/api/character).
Документація API: https://rickandmortyapi.com/documentation.
Стек: Vite + React (JavaScript), стилі — Tailwind CSS v4.
Готово, коли на сторінці є 20 карток, і на кожній є зображення, ім'я, рядок Status (Alive, Dead або Unknown) і рядок Species (наприклад, Human або Alien), без null, undefined і порожніх значень; поки дані завантажуються, видно індикатор «Loading…»; якщо запит не вдався, з'являється повідомлення про помилку з кнопкою «Try again». Як перевірити: відкрити сторінку в браузері й побачити спершу індикатор, потім 20 карток; увімкнути в DevTools → Network режим Offline, перезавантажити сторінку і побачити повідомлення про помилку.
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 1» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

- Використовувати саме документацію https://rickandmortyapi.com/documentation як джерело для API.

### Plan

#### Plan: Rick and Morty character catalog

##### Decisions
- Data: Rick and Morty API, first page only: `GET https://rickandmortyapi.com/api/character` (20 characters). Docs: https://rickandmortyapi.com/documentation (the only source for the API).
- From those docs: response has `info` and `results`. Each character has `id` (React key), `name` and `image` (300x300 avatar URL). No API key needed.
- Stack: Vite + React (JavaScript) + Tailwind CSS v4 via the `@tailwindcss/vite` plugin.
- Card: character image and name only.
- Search: a text field that filters the 20 loaded characters by name as you type (case-insensitive, no extra requests).

##### Steps
1. In `NOTES.md`, add a "Feature 1" section with Prompt (your prompt unchanged), Plan changes (in Ukrainian, or None) and Plan (this plan with headings three levels lower).
2. Scaffold Vite + React into `C:\Projects\Rick-and-Morty-API` without touching `NOTES.md` or `.git`, then add Tailwind and the `.gitignore` for `node_modules` and `dist`.
3. `src/api.js`: `fetchCharacters()` fetches `https://rickandmortyapi.com/api/character`, checks `response.ok`, and returns `results`. Nothing from outside those docs (no GraphQL, no client library).
4. `src/App.jsx`: three states: loading, error, loaded. Fetches on mount and ignores a late response if the component unmounts.
5. `src/components/CharacterCard.jsx`: image (with `alt` = name, `loading="lazy"`) and name.
6. Layout: page title, search field, responsive grid (1 column on phones up to 4 on desktop).
7. Loading: a spinner with the text "Loading…". Error: a red message with the error text and a "Try again" button that refetches.
8. Empty search result: the message "No characters match …".
9. `npm run build` must finish without errors.

##### Done when
- The page shows 20 cards with image and name.
- A loading indicator shows while the request runs.
- An error message and "Try again" appear when the request fails.
- Typing in search narrows the cards. A name that matches nothing shows the empty message.

##### Checking in the browser
- Run `npm run dev` and open the page in Chrome via Claude in Chrome. That extension is disconnected right now, so you need to reconnect it before this step.
- Check: 20 cards, search for "rick" and for "zzz", loading state with network throttling, and error state by temporarily breaking the API URL (reverted afterwards).
- Read the browser console and quote any errors.
- Report what I checked, what I saw, and what I did not check.
- I will not commit or push until you ask.

### Code review

- /code-review не знайшов важливих зауважень. Рішень щодо знахідок не було, бо знахідок не було.
- Після доопрацювання (поля Status і Species) /code-review не знайшов важливих зауважень.

### After review

- Ви запитали, чому так із фотографіями. Пояснення: API сам віддає для Antenna Rick сірий силует замість портрета (`avatar/19.jpeg`), це не помилка сторінки.
- Ви попросили протестувати сторінку в Chrome через Claude in Chrome.
- Доопрацювання після рев'ю ментора: на картки додано ще два поля з даними персонажа — Status (з кольоровою позначкою: зелена Alive, червона Dead, сіра Unknown) і Species. Якщо API віддає порожнє значення або "unknown", на картці показується «Unknown», а не порожній рядок чи null. Зміна в `src/components/CharacterCard.jsx`, без нових запитів до API. `npm run build` проходить без помилок.

### Browser check

- Відкрила http://localhost:5173: 20 карток з фото й іменами, усі 20 фото завантажились, битих немає.
- Клікнула в поле пошуку й ввела «rick»: залишилось 4 картки (Rick Sanchez, Adjudicator Rick, Alien Rick, Antenna Rick).
- Виділила текст у полі й ввела «zzz»: з'явилось повідомлення «No characters match "zzz".».
- Тимчасово додала в `src/api.js` затримку на 4 секунди й зіпсовану адресу, перезавантажила сторінку: індикатор із написом «Loading…».
- Через 5 секунд на тій самій сторінці: червоний блок «Could not load characters. Request failed: 404» з кнопкою «Try again».
- Повернула `src/api.js` до початкового вигляду й клікнула «Try again»: знову 20 карток.
- Прочитала консоль браузера після кожної перевірки: помилок немає.

Перевірка після доопрацювання (поля Status і Species, Claude in Chrome, http://localhost:5173):

- Відкрила сторінку: 20 карток, на кожній є зображення, ім'я, Status і Species; на жодній картці немає тексту null чи undefined і порожніх рядків.
- Побачила всі три статуси: Rick Sanchez — Alive (зелена позначка), Adjudicator Rick — Dead (червона), Abradolf Lincler — Unknown (сіра); види Human і Alien.
- Перемкнула темну тему: поля Status і Species добре читаються; повернула світлу тему.
- Ввела в пошук «rick»: на картках результатів (Rick Sanchez, Adjudicator Rick, Alien Rick, Antenna Rick та інші) теж є Status і Species.
- Клікнула на картку Adjudicator Rick: відкрилось вікно деталей (Status Dead, Species Human, Gender Male), закрила його клавішею Escape.
- Прочитала консоль браузера: помилок немає.
- Не перевіряла: вигляд карток на мобільному екрані.

## Feature 2

### Prompt

Додай над каталогом поле пошуку за ім'ям персонажа.
Якщо пошук іде через API, використай наявну функцію запиту fetchCharacters з src/api.js.
Коли нічого не знайдено, сторінка показує повідомлення про це.
Готово, коли після введення «rick» сторінка показує лише картки персонажів, в імені яких є «Rick» (з усього API, а не лише з перших 20), і рядок «Found N characters»; після введення «zzz» показується повідомлення «No characters match "zzz".» без блоку помилки; після очищення поля знову видно початкові 20 карток. Як перевірити: ввести в браузері «rick», потім «zzz», потім очистити поле; у DevTools → Network переконатися, що запит іде з параметром ?name=.
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 2» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

None

### Plan

#### Plan: Search characters by name through the API

##### Decisions
- Search by name across all characters via the API: `GET https://rickandmortyapi.com/api/character/?name=<text>` (per https://rickandmortyapi.com/documentation).
- Reuse `fetchCharacters` in `src/api.js`: add an optional `name` param; it returns `{ results, count }`.
- The API answers 404 when nothing matches: `fetchCharacters` turns that into `{ results: [], count: 0 }`, not an error.
- The current local filter over 20 cards is replaced by the API search; the search field stays above the catalog.
- Requests start 400 ms after typing stops (debounce); an older request is aborted when a new one starts.
- Only the first page of results (up to 20 cards) is shown; the count comes from `info.count`.

##### Steps
1. In `NOTES.md`, add a "Feature 2" section with Prompt (your prompt unchanged), Plan changes (in Ukrainian, or None) and Plan (this plan, headings three levels lower).
2. `src/api.js`: build the URL with `URLSearchParams` when `name` is set; handle 404 as an empty result; other errors still throw.
3. `src/App.jsx`: fetch on mount and whenever the debounced query changes; keep loading / error / loaded states and "Try again".
4. Search field stays enabled while loading so typing isn't interrupted.
5. Above the grid show "Found N characters" (singular for 1) when a query is set.
6. No results: "No characters match "…"." Empty field: the first 20 characters again, no count line.
7. `npm run build` must finish without errors.

##### Done when
- Typing "rick" shows Rick cards from the whole API (not just the first 20) and a "Found N characters" line.
- Typing "zzz" shows "No characters match "zzz"." and no error block.
- Clearing the field shows the original 20 cards.
- A failed request (not 404) still shows the red error and "Try again".

##### Checking in the browser
- Run `npm run dev`, open the page in Chrome via Claude in Chrome.
- Check "rick", "zzz", clearing the field, and the network requests (one per pause, with `?name=`).
- Read the console and quote any errors; report what I checked, saw and did not check.
- No commit or push until you ask.

### Code review

- /code-review знайшов три важливі зауваження в коді повторних спроб.
- 1. `src/components/CharacterCard.jsx`: усі картки, що не завантажились одночасно, повторюють запит одночасно (рівно через 1, 2, 4 с), тож сервер може знову їх відхилити. Рішення: виправити. Додано випадкову додаткову паузу до кожного очікування.
- 2. `src/components/CharacterCard.jsx`: повторна спроба може не дійти до сервера, бо браузер віддасть фото зі свого кешу; рев'ю радило додати до адреси `?retry=…`. Рішення: `?retry` не додавати (адреса оминала б кеш Cloudflare і навантажувала б сервер, що ставить обмеження), а лише перевірити в браузері, що повторні запити справді йдуть. Перевірено: йдуть.
- 3. `src/api.js`: якщо сервер відповідає 429 і після останньої спроби, сторінка показувала «Request failed: 429», а заголовок `Retry-After` не читається. Рішення: виправити повідомлення — тепер і 429, і «Failed to fetch» після останньої спроби показують «The server is busy or unreachable. Please try again in a moment.». `Retry-After` не додано: у відповіді 429, яку я перевірила, його не було, а без CORS-заголовків браузер його не прочитав би.

### After review

- Ви написали: якщо пошук фільтрує вже завантажені картки або я не знаю, де в коді запит до API, видалити рядок «Якщо пошук іде через API…». Пояснення: жодна умова не виконалась (пошук іде через API, запит у `src/api.js`), тож рядок залишився.
- Ви написали, що поки дані завантажуються, має бути видно індикатор. Пояснення: спінер «Loading…» уже показується під час кожного запиту, зокрема під час пошуку.
- Ви попросили перевірити все, що я не перевірила: індикатор завантаження, блок помилки з «Try again» і пошук «Rick» з великої літери.
- Ви повідомили, що після введення «Beth» картинка є лише на першій картці, а на інших значок поламаної картинки, і попросили це виправити. Причина: сервер фото відповідає `429 Too Many Requests`, і Chrome блокує таку відповідь (`ERR_BLOCKED_BY_ORB`). Виправлення: картка повторює запит фото через 1, 2, 4 с, ховає значок під час очікування, а якщо всі спроби невдалі — показує «Image unavailable».
- Ви запитали, чому після введення «summer» немає карток, а є лише блок помилки «Failed to fetch». Причина: сервер API теж відповідав 429 без CORS-заголовків, тож браузер показував лише «Failed to fetch». Виправлення: `src/api.js` повторює запит через 1, 2, 4 с, а після останньої невдалої спроби показує зрозуміліше повідомлення.
- Ви запитали, про яке обмеження йдеться. Пояснення: сервер rickandmortyapi.com відхиляє частину запитів з однієї адреси відповіддю `429 Too Many Requests`; у документації API про це нічого не сказано, тож точних чисел я не знаю; ваші й мої тестові запити йшли з одного комп'ютера.
- Ви запитали, чи я зараз роблю рев'ю. Відповідь: /code-review працює у фоні, до результатів я нічого не змінюю.
- Ви погодились виправити знахідки 1 і 3, а знахідку 2 лише перевірити в браузері.
- Ви дозволили надіслати на rickandmortyapi.com дві хвилі по 40 запитів на фото, щоб перевірити повторні спроби для фото (без дозволу режим auto це заблокував).
- Ви попросили відкрити сторінку в браузері, щоб потестувати самостійно.
- Ви написали, що після введення «мм» довго тривало завантаження й у консолі були помилки, а потім картинки з'явились. Пояснення: найімовірніше, сервер API обмежив запити (429), сторінка повторювала запит через 1, 2, 4 с, а помилки в консолі — це повідомлення самого Chrome про відхилені запити (CORS, `ERR_BLOCKED_BY_ORB`). Сам запит «мм» я не бачила, бо журнал мережі на тій вкладці ще не вівся.
- Ви попросили додати в розділ «Feature 2» (номер уточнили окремо) підрозділи Code review, After review і Browser check, а потім — записати в After review усі ваші прохання й запитання.

### Browser check

- Відкрила http://localhost:5173 і ввела «rick»: пішов один запит `?name=rick` (200), з'явились «Found 107 characters» і картки не лише з перших 20 (Bootleg Portal Chemist Rick).
- Виділила текст і ввела «zzz»: запит `?name=zzz` повернув 404, на сторінці «No characters match "zzz".», блоку помилки немає.
- Очистила поле: запит без `name` (200), знову перші 20 карток без рядка з кількістю.
- Обгорнула `fetch` на сторінці (затримка 4 с) і ввела «Rick»: видно «Loading…», потім «Failed to fetch» — цю перевірку не зараховую, бо помилку спричинила сама обгортка.
- Перезавантажила сторінку без обгортки й ввела «Rick»: запит `?name=Rick` (200), «Found 107 characters».
- Тимчасово додала в `src/api.js` затримку 4 с і неправильну адресу, перезавантажила сторінку: спінер «Loading…», потім червоний блок «Could not load characters. Request failed: 404» з кнопкою «Try again».
- Повернула `src/api.js` з копії й клікнула «Try again»: знову 20 карток, усі фото 200.
- Ввела «Rick» ще раз і прокрутила вниз: 20 фото, зламаних немає, помилок у консолі немає.
- Перезавантажила сторінку й ввела «beth» (до виправлення): 18 карток, 2 фото (`40.jpeg`, `691.jpeg`) заблоковані `ERR_BLOCKED_BY_ORB`. Через curl `40.jpeg` повернув `429 Too Many Requests`.
- Після виправлення фото ввела по черзі «beth», «morty», «summer»: усі фото завантажились, але запит `?name=summer` не пройшов (CORS) — червоний блок «Failed to fetch».
- Клікнула «Try again» і ввела «jerry», потім «alien»: «summer» і «jerry» пройшли (200), «alien» не пройшов (CORS) — знову «Failed to fetch».
- Після повторних спроб у `src/api.js` перезавантажила сторінку й ввела «summer»: 12 карток, усі фото 200, блоку помилки й помилок у консолі немає.
- Після виправлень з рев'ю надіслала 40 запитів на фото через curl (16 — 200, 24 — 429) і ввела «mr»: запит `?name=mr` двічі відхилено, третя спроба 200, «Found 26 characters», 20 карток без зламаних фото.
- Ввела «smith»: 19 карток, усі фото 200.
- Під час двох хвиль по 40 запитів через curl ввела «alien»: запит пройшов з третьої спроби, 10 з 12 фото заблоковані `ERR_BLOCKED_BY_ORB`, кожне з них запитано вдруге в різний час і отримано 200; через 10 с — 12 фото, 0 зламаних, 0 заглушок «Image unavailable».
- Відкрила http://localhost:5173 для вас: 20 карток, порожнє поле пошуку.

## Feature 3

### Prompt

Додай перемикач світлої і темної теми.
Вибрана тема зберігається після перезавантаження сторінки.
Готово, коли на сторінці є перемикач теми в правому верхньому куті; у світлій темі фон світлий, картки білі, текст темний; у темній темі фон темний, картки темні, текст світлий; клік на перемикач одразу змінює тему всієї сторінки (картки, поле пошуку, повідомлення); після перезавантаження сторінки лишається вибрана тема, без мерехтіння іншої теми. Як перевірити: перемкнути тему в браузері, перезавантажити сторінку і побачити ту саму тему; у DevTools → Application → Local Storage є ключ theme зі значенням light або dark.
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 3» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

None

### Plan

#### Plan: Light/dark theme toggle and a more polished design

##### Decisions
- Theme is a `dark` class on `<html>`; Tailwind v4 dark variant via `@custom-variant dark (&:where(.dark, .dark *));` in `src/index.css`.
- Saved choice: `localStorage` key `theme` = `light` | `dark`. No saved choice: follow the system (`prefers-color-scheme`), and keep following it if the system changes.
- No flash on reload: a small inline script in `index.html` `<head>` sets the class before React loads.
- Toggle: round icon button top right (sun in dark theme, moon in light), `aria-label` and `title` "Switch to light/dark theme", visible focus ring.
- Dark theme: as now (slate-950 background, light text, lime accent).
- Light theme: slate-50 background, white cards with a soft border and shadow, slate-900 text, darker lime (lime-600/700) for contrast.
- Design polish (your extra request), same content and features:
  - Sticky top bar with the title on the left and the toggle on the right; slightly blurred background.
  - Cleaner type: system font stack, smaller bolder title, a short subtitle ("Browse characters from the Rick and Morty API").
  - Search field with a magnifier icon, larger, consistent focus ring.
  - Cards: rounded corners, subtle border, gentle lift and image zoom on hover, name below with better spacing.
  - Loading, error, "No characters match…" and "Found N characters" restyled for both themes; same texts.
  - Smooth colour transition when switching theme (respects `prefers-reduced-motion`).

##### Steps
1. In `NOTES.md`, add "Feature 3" with Prompt (unchanged), Plan changes (Ukrainian, or None) and Plan (headings three levels lower).
2. `src/index.css`: dark variant, base colours, transitions.
3. `index.html`: inline theme script; remove fixed `bg-slate-950` from `<body>`.
4. `src/useTheme.js`: read/apply/save theme, listen to system changes while nothing is saved.
5. `src/components/ThemeToggle.jsx`: the icon button.
6. `src/App.jsx` and `CharacterCard.jsx`: header bar, `dark:` classes, design polish.
7. `npm run build` must finish without errors.

##### Done when
- Dark theme looks as described above; light theme looks as described above; both are readable.
- Clicking the toggle switches the theme instantly and `localStorage.theme` changes.
- After reload the chosen theme stays, with no flash of the other theme.
- With `localStorage` cleared, the page follows the system theme.

##### Checking in the browser
- `npm run dev`, open in Chrome via Claude in Chrome.
- Toggle both ways, reload after each, read `localStorage`, clear it and reload; screenshot both themes; check search, empty result and card hover in both.
- Read the console and quote errors; report what I checked, saw and did not check (e.g. other browsers, real system-theme change).
- No commit or push until you ask.

### Code review

- Перший /code-review знайшов одне важливе зауваження. `src/App.jsx`: під час пошуку сторінка пише, наприклад, «Found 107 characters», але показує лише 20 карток, і решту відкрити ніяк. Рішення: варіант 2, кнопка «Load more», яка довантажує наступні 20 карток. Згодом ви додали: коли картки закінчились, кнопка має бути сірою й неактивною.
- Другий /code-review знайшов два важливі зауваження.
- 1. `src/useTheme.js`: у старих версіях Safari (iOS 13 і старіших) немає `MediaQueryList.addEventListener`, тому сторінка може стати порожньою. Моя пропозиція: не виправляти, бо Tailwind CSS v4 і так працює лише з Safari 16.4 і новіших. Рішення: не виправляти.
- 2. `src/App.jsx`: відповідь «Load more» може потрапити в список уже після зміни пошуку. Моя пропозиція: виправити, додавши перевірку `controller.signal.aborted`, хоча відтворити таку ситуацію не вдалось. Рішення: не виправляти, вас усе влаштовує.

### After review

- Ви написали, що інколи я не записую початок вашого речення, зокрема слово «я». Пояснення: я не розпізнаю голос, а отримую вже готовий текст, тож слово губиться ще під час диктування. Порада: перевіряти текст перед надсиланням, після ввімкнення мікрофона робити коротку паузу, а про проблему повідомити через `/feedback`.
- Ви попросили відкрити сторінку в Chrome, щоб тестувати разом, і перевірити все, що я раніше позначив як неперевірене.
- Ви попросили перевірити все, що можна, в браузері, бо до телефона доступу немає.
- Ви погодились, щоб інші відкриті вкладки одразу брали нову тему. Додано в `src/useTheme.js`.
- Після першого /code-review ви вибрали кнопку «Load more» (варіант 2), щоб можна було довантажувати нові картки. Додано в `src/api.js` і `src/App.jsx`.
- Ви попросили, щоб кнопка «Load more» була сірою й неактивною, коли картки закінчились, і уточнили, що головне — саме цей стан. Зроблено: кнопка завжди видна, а коли картки закінчились, стає сірою й вимкненою.
- Ви уточнили, що в цій сесії йдеться про розділ «Feature 3».
- Ви вирішили не виправляти зауваження з другого /code-review: вас усе влаштовує.

### Browser check

- Відкрито http://localhost:5173 без збереженої теми, система світла: світла тема, 20 карток, у `localStorage` немає `theme`.
- Клік на перемикач: темна тема, у `localStorage` записано `dark`, підказка кнопки змінилась на «Switch to light theme».
- Перезавантаження: тема лишилась темною, скрипт теми стоїть у `<head>` перед кодом застосунку.
- Клік на перемикач і перезавантаження: тема лишилась світлою, у `localStorage` записано `light`.
- Введено «rick» у світлій темі: «Found 107 characters», картки Rick; під курсором картка піднімається, рамка стає салатовою.
- Перемкнуто на темну тему й введено «zzz»: «No characters match "zzz".», текст добре видно.
- Видалено `theme` з `localStorage` і перезавантажено: сторінка взяла світлу тему системи; помилок у консолі немає.
- Тимчасовий код у `index.html` записав тему й фон на першому кадрі. У збірці (`vite preview`) перший кадр темної теми одразу темний. У режимі розробки перший кадр темної теми був білим (стилі ще не завантажились).
- Після доданого в `<head>` рядка стилю з темним фоном перезавантажено в темній темі в режимі розробки: перший кадр темний (`rgb(2, 6, 23)`). Тимчасовий код прибрано.
- Тимчасово додано в `src/api.js` затримку 4 с і неправильну адресу, сторінку перезавантажено у світлій і в темній темі: спінер «Loading…», потім червоний блок «Could not load characters. Request failed: 404» з кнопкою «Try again».
- Повернуто `src/api.js` з копії й клікнуто «Try again»: 20 карток, блоку помилки немає.
- Спроба звузити вікно Chrome до 420 px: вікно не змінилось, бо розгорнуте на весь екран.
- Сторінку відкрито у вбудованому фреймі шириною 390 px: одна колонка, нічого не виходить за край, в обох темах перемикач працює, верхня панель лишається вгорі під час прокрутки.
- Перемикання теми: кольори змінюються плавно, потім ефект знімається. Правило для «менше анімацій» є в стилях, але як воно спрацьовує, не перевірено (у системі це налаштування вимкнене).
- Чисте перезавантаження, консоль: лише службові повідомлення Vite і React, помилок немає.
- Відкрито другу вкладку, перемикач у ній двічі клікнуто через JavaScript: перша вкладка щоразу брала ту саму тему без перезавантаження.
- У другій вкладці видалено `theme` з `localStorage`: перша вкладка взяла тему системи (світлу).
- У першій вкладці консоль показала «Rendered more hooks than during the previous render» одразу після повідомлення Vite `hot updated: /src/App.jsx`. Після чистого перезавантаження обох вкладок тест повторено, помилки не було.
- Введено «rick» і прокручено донизу: «Showing 20 of 107» і кнопка «Load more».
- Клік «Load more»: запит `?name=rick&page=2` (200), 40 карток, «Showing 40 of 107», позиція на сторінці не змінилась.
- Кліки «Load more» через JavaScript до кінця списку: на 80 картках сервер відхилив запит, з'явились «Could not load more characters. The server is busy or unreachable…» і «Try again»; після кліку на «Try again» довантаження пішло далі до «Showing 107 of 107», і кнопка зникла (це було до зміни на сіру кнопку).
- Після зміни введено «mr»: «Showing 20 of 26». Кнопка показала «Loading…» без мого кліку (схоже, ви тестували в тій самій вкладці), запит другої сторінки пройшов після повторних спроб.
- Кінець «mr»: «Showing 26 of 26», кнопка сіра, вимкнена, курсор «not-allowed»; після кліку лишилось 26 карток, нового запиту немає.
- Введено «summer»: «Showing 12 of 12», кнопка відразу сіра й вимкнена; у темній темі вона темно-сіра. Помилок у консолі немає.

## Feature 4

### Prompt

Додай деталі картки: клік на картку персонажа відкриває модальне вікно з докладнішими даними про цього персонажа.
У вікні показуй: велике зображення, ім'я (name), статус (status), вид (species), тип (type) і стать (gender).
Дані бери з об'єкта персонажа, який уже завантажений для каталогу, без додаткових запитів до API.
Поле, значення якого null, undefined, порожній рядок або "unknown", не показуй узагалі (ні назви поля, ні порожнього рядка).
За зразок стилю візьми src/components/CharacterCard.jsx; вікно має добре виглядати у світлій і темній темі.
Готово, коли:
- відкриття: клік на будь-яку картку відкриває вікно саме цього персонажа (зображення й ім'я збігаються з карткою);
- поля: у вікні є зображення, ім'я, а також Status, Species, Type і Gender, якщо вони мають значення; ніде немає тексту «null», «undefined», «unknown» і порожніх рядків;
- закриття: вікно закривається кнопкою «Close» (×), клавішею Escape і кліком поза вікном (на затемнений фон); клік усередині вікна його не закриває; після закриття можна знову відкрити ту саму або іншу картку;
- у консолі браузера немає помилок.
Як перевірити: відкрити картку Rick Sanchez (заповнені всі поля, крім Type) і картку персонажа зі значеннями "unknown" та прочитати текст вікна; закрити вікно кожним із трьох способів; клікнути всередині вікна; перевірити в обох темах.
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.

Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 4» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

None

### Plan

#### Plan: Character detail modal

##### Decisions
- Clicking a card opens a modal with: large image, name, and the fields Status, Species, Type, Gender.
- Data comes from the character object already loaded for the list: no extra API requests.
- A field is hidden when its value is null, undefined, an empty string or "unknown" (case-insensitive); the modal never shows "null", "undefined" or an empty row.
- No origin, location, created date or episodes (not selected); if every field is hidden, only image and name remain.
- Closing: a "Close" button (× icon with accessible label), the Escape key, and a click on the dark backdrop outside the window. A click inside the window does not close it.
- Built with the native `<dialog>` element (`showModal()`): focus moves into the modal and back to the card on close; page scroll is locked while open.
- Works in light and dark themes, same style as the cards.

##### Steps
1. In `NOTES.md`, add a "Feature 4" section with Prompt (your prompt unchanged), Plan changes (in Ukrainian, or None) and Plan (this plan, headings three levels lower).
2. `src/components/CharacterCard.jsx`: make the card a `<button>` (keyboard accessible, Enter/Space open it) that calls `onSelect(character)`.
3. New `src/components/CharacterModal.jsx`: `<dialog>` with image, name, a list of the visible fields, and the Close button; handles Escape (`cancel` event) and backdrop click.
4. A small helper builds the field list and filters out null / undefined / "" / "unknown".
5. `src/App.jsx`: `selectedCharacter` state; render the modal when set; clear it on close. A new search also closes it.
6. `npm run build` must finish without errors.

##### Done when
- Clicking any card opens its details; the modal shows no null, undefined, empty or "unknown" values.
- The modal closes with the button, with Escape, and with a click outside it.
- No errors in the browser console.

##### Checking in the browser
- Run `npm run dev`, open the page in Chrome via Claude in Chrome.
- Open a card with all fields (Rick Sanchez) and one with empty type / "unknown" values; read the modal text for null / undefined / empty rows.
- Close it each of the three ways; check that a click inside does not close it; check both themes.
- Read the console and quote any errors; report what I checked, saw and did not check.
- No commit or push until you ask.

### Code review

- Перший /code-review знайшов чотири важливі зауваження. Рішення щодо всіх чотирьох: виправити.
- 1. `src/components/CharacterCard.jsx`: довге ім'я могло перетворитися на «…», а картка — перестати відкриватися, бо обрізався заголовок, у якому лежить кнопка. Виправлено: текст обрізає сама кнопка (`block w-full truncate`).
- 2. `src/components/CharacterModal.jsx`: на низькому екрані низ вікна обрізався й не прокручувався. Виправлено: вікно не вище за екран і прокручується, фото не вище ~55% висоти екрана; клік по смузі прокрутки не закриває вікно, бо «поза вікном» визначається за координатами кліку.
- 3. `src/components/CharacterModal.jsx`: якщо браузер закривав вікно сам, вибрана картка лишалась, сторінка не прокручувалась, а ту саму картку не можна було відкрити знову. Виправлено: будь-яке закриття вікна (подія `close`) прибирає вибрану картку.
- 4. `src/components/CharacterModal.jsx`: фото у вікні не мало повторних спроб і могло показати значок зламаної картинки. Виправлено: логіку повторних спроб і напис «Image unavailable» винесено в спільний компонент `src/components/CharacterImage.jsx` для картки й вікна.
- Другий /code-review знайшов одне важливе зауваження. `src/App.jsx`: якщо клікнути картку менш ніж за 400 мс після введення тексту в пошук, новий пошук одразу закривав вікно, а фокус губився. Моя пропозиція: пошук більше не закриває вікно, а якщо картки вже немає на сторінці, фокус після закриття переходить у поле пошуку; це змінює пункт плану «A new search also closes it». Рішення: виправити так, вас усе влаштовує.

### After review

- Під час роботи ви попросили зробити хрестик «Закрити» інтерактивнішим: додати ховер і тінь. Зроблено: тінь, при наведенні кнопка збільшується, стає салатовою зі світінням, хрестик повертається; при натисканні трохи зменшується.
- Ви попросили перевірити Tab і Enter та «Load more».
- Ви попросили перевіряти кнопками, а не скриптом. Пояснення: натискання я робила справжніми клавішами й мишею, скриптом лише читала, що у фокусі; далі перевіряла тільки за скриншотами.
- Ви повідомили, що йде /code-review; до його результатів я код не змінювала.
- Після першого /code-review ви попросили виправити всі чотири зауваження.
- Ви згорнули вікно Chrome з повноекранного режиму, щоб я могла перевірити вузьке й низьке вікно.
- Ви написали, що з тестуванням усе нормально, і повідомили, що закінчується другий /code-review.
- Після другого /code-review ви погодились із запропонованим виправленням.
- Ви запитали, навіщо я дивлюсь розділ «Feature 3», і уточнили, що йдеться про Feature 4. Пояснення: Feature 3 я лише прочитала як зразок оформлення, усі записи додано в розділ «Feature 4», Feature 3 не змінено.

### Browser check

- Відкрито http://localhost:5173 (сервер розробки вже працював, його запустила не я): 20 карток.
- Клік на фото Rick Sanchez: відкрилось вікно з «Status Alive, Species Human, Gender Male», рядка Type немає (у Ріка він порожній), фокус на хрестику, прокрутку сторінки заблоковано.
- Клік по імені всередині вікна: вікно не закрилось.
- Перша спроба кліку по хрестику: висота сторінки змінилась (732 → 686), клік влучив не туди, після нього відкритим було вікно Beth Smith; причину не з'ясовано.
- Клік по хрестику з новими координатами: вікно закрилось, фокус на картці Rick, прокрутка повернулась.
- Escape у вікні Beth Smith: вікно закрилось, але фокус перейшов на всю сторінку. Виправлено: вікно запам'ятовує картку й повертає на неї фокус.
- Клік на темний фон у вікні Morty Smith: вікно закрилось, фокус на картці Morty.
- Наведено курсор на хрестик у світлій і темній темах: салатова рамка, світіння, кнопка більшає, хрестик повертається.
- Скриптом по черзі відкрито всі 20 карток першої сторінки: ніде немає «null», «undefined» чи «unknown» (наприклад, в Alien Googah лише «Species Alien», в Abradolf Lincler є «Type Genetic experiment»).
- Клік у поле пошуку й Tab двічі: фокус на картці Morty Smith, але рамки фокусу не видно. Виправлено: рамка малюється всередині картки; після цього салатову рамку видно.
- Enter на картці Morty: відкрились деталі, фокус на хрестику.
- Tab у вікні: фокус пішов у сам браузер (хрестик — єдина кнопка у вікні); ще один Tab повернув його на хрестик.
- Enter на хрестику: вікно закрилось, фокус на картці Morty.
- Tab і пробіл: відкрились деталі Summer Smith; Escape закрив вікно, фокус на картці Summer.
- Прокручено колесом донизу й клікнуто «Load more»: з'явились нові картки (Aqua Morty, Aqua Rick, Arcade Alien, Armagheadon та інші).
- Клік на Arcade Alien: «Species Alien, Gender Male», рядка Status немає («unknown»); клік на фон закрив вікно, місце прокрутки не змінилось.
- Після першого /code-review: відкрито Rick і двічі натиснуто Escape: вікно закрилось, сторінка прокручується колесом, фокус на картці Rick.
- Клік на ту саму картку Rick: вікно знову відкрилось; клік усередині не закрив, клік на фон закрив.
- Спроба змінити вікно Chrome до 800×450: розмір не змінився (вікно на весь екран).
- Тимчасово зіпсовано адресу фото у вікні й відкрито Morty: під час повторних спроб на місці фото порожньо, без значка зламаної картинки; приблизно через 15 с з'явився «Image unavailable», ім'я й поля видно. Адресу повернуто.
- Після того як ви згорнули вікно, його змінено до 793×520 (сторінка 770×382): на першій сторінці всі імена вміщаються, зокрема Abadango Cluster Princess і Ants in my Eyes Johnson.
- Введено «Ricktiminus»: на картці «Ricktiminus Sanchezimin…», ім'я не зникло.
- Клік на фото цієї картки: відкрилось вікно з повним ім'ям; вікно не вище за екран і має смугу прокрутки; колесом прокручено до «Status Dead, Species Human, Gender Male».
- Клік по смузі прокрутки вікна: вікно не закрилось. Клік на фон: закрилось. На низькому екрані хрестик прокручується разом із фото й частково ховається вгорі.
- Після другого /code-review: перезавантажено, введено «mor» і одразу клікнуто на картку Rick: вікно відкрилось і через 3 с було відкрите.
- Escape: вікно закрилось, фокус у полі пошуку, під ним «Found 79 characters».
- Консоль після кожної серії перевірок: помилок немає.

### Deploy

- Сайт на GitHub Pages: https://mariakhmel.github.io/Rick-and-Morty-API/
- Ви зробили репозиторій публічним, бо на безкоштовному тарифі GitHub Pages для приватного репозиторію не працює.
- Задеплоєно версію з гілки `feature-4-details`: `npm run build`, вміст `dist` разом із файлом `.nojekyll` закомічено в окрему гілку `gh-pages` і запушено. GitHub сам увімкнув Pages для цієї гілки.
- `vite.config.js`: для збірки базова адреса `/Rick-and-Morty-API/`, для `npm run dev` — як раніше `/`.
- Перевірено на сайті в Chrome: 20 карток, клік на Morty Smith відкрив деталі, Escape закрив; клік на Beth Smith і на темний фон закрив вікно; помилок у консолі немає.
