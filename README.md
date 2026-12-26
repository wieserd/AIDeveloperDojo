![AI Developer Dojo Header](assets/header.jpg)

# AI Developer Dojo

An offline-first, zero-build web app combining **14 AI development career paths** with a full **7-language programming learning space**.

**Live site:** https://wieserd.github.io/AIDeveloperDojo/

## Two Spaces

Switch anytime using the **Career Paths | Learning** toggle in the top bar:

1. **Career Paths** (`data/career/`)
   - **5 Tiers:** `Beginner` → `Intermediate` → `Advanced` → `Professional` → `Expert`
   - **14 Career Paths** across 16 manual chapters, 14 practice tasks, 4 cheat sheet cards, and 15 quiz questions
     - **Beginner:** Stage 1 Foundation, AI Application Engineer, AI Product Engineer
     - **Intermediate:** Stage 2 AI Foundations, LLM / GenAI Engineer, Data Engineer (AI / ML)
     - **Advanced:** ML Engineer, MLOps Engineer, Computer Vision Engineer, NLP / Speech Engineer
     - **Professional:** AI Platform Engineer, AI Evaluation / Quality Engineer, AI Security Engineer
     - **Expert:** Applied Scientist / Research Engineer, AI Infrastructure / Inference Engineer, Robotics / Autonomous Systems AI Engineer

2. **Learning** (`data/` + `data/langs/`)
   - **7 Programming Languages** switchable in **Settings → Programming Language**: `Java`, `Python`, `Rust`, `JavaScript`, `C`, `C++`, `C#`
   - Full chapters, practice tasks, cheat sheets, and quizzes for each language

## Features

- **5 Tabs:** `Lessons`, `Practice` (CodeMirror 6 + offline `<textarea>` fallback + static checker), `Cheat Sheet`, `Quiz`, and `Settings`.
- **Zero-build & offline-first:** Open `index.html` directly or use GitHub Pages.
- **Native macOS wrapper:** SwiftUI + `WKWebView` source included in `macos/`.
- **CI & Security:** GitHub Actions workflows for **GitHub Pages** deployment and **CodeQL** security analysis (`.github/workflows/`).

## Documentation

- [Features](README/features.md)
- [Running the App](README/running.md)
- [Adding Lessons](README/lessons.md)
- [Architecture](README/architecture.md)

## License

MIT — see [license.md](license.md).
