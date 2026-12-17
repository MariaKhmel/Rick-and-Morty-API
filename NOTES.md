# Notes

## Feature 1

### Prompt

Створи сторінку-каталог з картками [що на картках].
Дані бери з [назва API].
Документація API: [посилання].
Стек: [твій стек і чим стилізувати].
Готово, коли [що видно на сторінці: картки, індикатор завантаження, повідомлення про помилку, і як це перевірити].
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

### After review

- Ви запитали, чому так із фотографіями. Пояснення: API сам віддає для Antenna Rick сірий силует замість портрета (`avatar/19.jpeg`), це не помилка сторінки.
- Ви попросили протестувати сторінку в Chrome через Claude in Chrome.

### Browser check

- Відкрила http://localhost:5173: 20 карток з фото й іменами, усі 20 фото завантажились, битих немає.
- Клікнула в поле пошуку й ввела «rick»: залишилось 4 картки (Rick Sanchez, Adjudicator Rick, Alien Rick, Antenna Rick).
- Виділила текст у полі й ввела «zzz»: з'явилось повідомлення «No characters match "zzz".».
- Тимчасово додала в `src/api.js` затримку на 4 секунди й зіпсовану адресу, перезавантажила сторінку: індикатор із написом «Loading…».
- Через 5 секунд на тій самій сторінці: червоний блок «Could not load characters. Request failed: 404» з кнопкою «Try again».
- Повернула `src/api.js` до початкового вигляду й клікнула «Try again»: знову 20 карток.
- Прочитала консоль браузера після кожної перевірки: помилок немає.
