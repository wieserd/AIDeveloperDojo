# Running the App

No build step or installation is required.

1. Open `index.html` directly in any modern browser.
2. Or serve the folder locally if you prefer:
   ```bash
   python3 -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

### Notes
- **CodeMirror 6** loads from `https://esm.sh` when online and automatically falls back to a plain `<textarea>` editor when offline.
- Progress, drafts, and quiz answers are stored in browser `localStorage`.
