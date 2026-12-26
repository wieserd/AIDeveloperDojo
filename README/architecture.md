# Architecture

- **`index.html` / `styles.css`** — Zero-build dark split-pane UI with 5 tabs (`Lessons`, `Practice`, `Cheat Sheet`, `Quiz`, `Settings`) and 5 tier filters (`Beginner` → `Expert`).
- **`js/app.js`** — Tab navigation, tier filtering, sidebar search, CodeMirror 6 integration with offline `<textarea>` fallback, quiz runner, and `localStorage` persistence.
- **`js/checker.js`** — Client-side static checker that strips comments, validates delimiter balance (`{}`, `()`, `[]`), and evaluates regex-based task rules.
- **`data/levels.js`** — Maps the 5 tiers to roadmap stages (`Stage 1`, `Stage 2`, `Stage 3A–3C`).
- **`data/manual.js`** — 16 chapters covering Stage 1 & Stage 2 roadmaps plus all 14 AI career path profiles.
- **`data/lessons.js`** — 14 hands-on practice tasks (1 per career path).
- **`data/cheatsheet.js`** — 4 reference cards (*Choosing a Path*, *Recommended Routes*, *Key Distinctions*, *Core Reference Sources*).
- **`data/quiz.js`** — 15 recall quiz questions (3 per tier).
- **`data/languages.js`** — Empty language metadata stub (`window.DOJO_LANGUAGES = {}`).
