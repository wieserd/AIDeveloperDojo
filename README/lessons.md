# Adding Lessons & Career Paths

All content lives as plain JavaScript globals in `data/` so the app works over `file://` without CORS issues.

## Adding a Chapter (`data/manual.js`)

Add an object to `window.JAVA_DOJO_MANUAL`:

```js
{
  id: "path-example",
  level: "beginner", // beginner | intermediate | advanced | professional | expert
  category: "Product & Applied AI",
  title: "Role Title",
  readTime: "4 min",
  overview: "Short summary of the role.",
  sections: [
    { heading: "Typical Work", body: "..." },
    { heading: "Core Skills", body: "..." }
  ]
}
```

## Adding a Practice Task (`data/lessons.js`)

Add an object to `window.JAVA_DOJO_LESSONS` with `id`, `level`, `category`, `title`, `difficulty`, `fileName`, `summary`, `prompt`, `starterCode`, `solution`, `hints`, and `checks` (each check has `label`, `pattern`, `flags`, `message`).

## Adding a Quiz Question (`data/quiz.js`)

Add an object to `window.JAVA_DOJO_QUIZ` with `id`, `level`, `question`, `options`, `answer` (0-based index), and `explanation`.
