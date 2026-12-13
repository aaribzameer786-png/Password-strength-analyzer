# Password Security System

A lightweight, client-side password strength analyzer, cryptographic generator, and common-password checker. Originally built as a first-semester CSE mini-project in C and ported to clean HTML, CSS, and vanilla JavaScript.

Everything runs locally in the browser — passwords are never transmitted or stored.

## Features

- **Live Strength Analyzer:** Real-time 0–100 score, 4-tier rating (`Weak`, `Medium`, `Strong`, `Very Strong`), bit entropy estimate, online/offline brute-force time estimates, character-type token breakdown, and pattern detection (repeats, sequences like `abc`/`123`, keyboard runs like `qwerty`, and leetspeak variants).
- **Cryptographic Generator:** Uses `window.crypto.getRandomValues()` with unbiased rejection sampling in two modes:
  - **Random Characters** (8–64 chars, category toggles, optional exclusion of ambiguous `0 O l 1 I`).
  - **Passphrase Mode** (3–8 random dictionary words, configurable separator, optional capitalization and digits/symbols).
- **Common Password & Variant Checker:** Checks against 260+ common passwords and detects leetspeak, padding, year-suffix, or embedded-word variants.
- **Reports & Export:** Save anonymized analysis summaries (without the password itself) in `localStorage`, or download `.txt` / `.json` reports.
- **Light & Dark Themes:** Respects system preference and includes a persistent manual toggle.

## Project Structure

```text
password-security-system/
├── index.html   # Main entry page
├── style.css    # Light/dark theme styles and responsive layout
├── app.js       # Analysis engine, generator, and UI state
├── README.md    # Documentation
├── .gitignore   # Ignores OS metadata files
└── .nojekyll    # Tells GitHub Pages to serve static files directly
```

## Run Locally

Open `index.html` directly in any modern browser, or start a quick local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
