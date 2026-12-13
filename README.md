# Password Security System

A lightweight, client-side password strength analyzer, cryptographic generator, and common-password checker. Originally built as a first-semester CSE mini-project in C and ported to HTML, CSS, and vanilla JavaScript.

**Live Site:** [https://password-strength-analyzer.amplify.app](https://password-strength-analyzer.amplify.app)

Everything runs locally in your browser — passwords are never transmitted or stored.

## Features

- **Live Strength Analyzer:** Real-time `0–100` score, 4-tier rating (`Weak`, `Medium`, `Strong`, `Very Strong`), bit entropy estimate, online/offline brute-force time estimates, character-type token breakdown, and pattern detection (repeats, sequences like `abc`/`123`, keyboard runs like `qwerty`).
- **Cryptographic Generator:** Uses `window.crypto.getRandomValues()` with unbiased rejection sampling in two modes:
  - **Random Characters:** `8–64` characters, category toggles, and an option to exclude ambiguous characters (`0 O l 1 I`).
  - **Passphrase Mode:** `3–8` dictionary words, customizable separator, capitalization, and optional trailing number + symbol.
- **Common Password & Variant Checker:** Checks against `260` known weak passwords and uses multi-pass `normalizeLeet` decoding to catch leetspeak (`p@ssw0rd`, `1etmein`, `he11o`, `8atman`), year suffixes (`Admin2026!`), stretched repeats (`passssword`), and embedded dictionary words.
- **Saved Reports & Export:** Save anonymized summaries (without the password itself) in `localStorage`, or download `.txt` / `.json` reports.
- **Light & Dark Themes:** Respects system color scheme and includes a persistent manual toggle.

## Scoring Overview

| Factor | Contribution / Rule |
| :--- | :--- |
| Length | Up to `34` pts (`16+` chars); capped at `39` if `< 8` chars |
| Character Variety | Uppercase (`+8`), Lowercase (`+8`), Digits (`+8`), Symbols (`+12`) |
| Uniqueness & Cleanliness | Up to `15` pts for unique character ratio + `15` pts if pattern-free |
| Penalties & Caps | `-5` per repeat (max `-15`), `-10` sequence, `-10` keyboard run; common match caps at `10` |

## Project Structure

```text
password-security-system/
├── index.html   # Main application page
├── style.css    # Light/dark theme styles and responsive layout
├── app.js       # Analysis engine, generator, and UI logic
├── README.md    # Project documentation
└── .gitignore   # Ignores OS metadata files
```
