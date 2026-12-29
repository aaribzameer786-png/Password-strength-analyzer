# Password Security System

[![CI](https://github.com/aaribzameer786-png/Password-strength-analyzer/actions/workflows/ci.yml/badge.svg)](https://github.com/aaribzameer786-png/Password-strength-analyzer/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A lightweight, client-side password strength analyzer, cryptographic generator, and common-password checker. Originally built as a first-semester CSE mini-project in C and ported to HTML, CSS, and vanilla JavaScript.

**Live Site:** [https://password-strength-analyzer.amplify.app](https://password-strength-analyzer.amplify.app)

Everything runs locally in your browser — passwords are never transmitted or stored.

## Features

- **Live Strength Analyzer:** Real-time `0–100` score, 4-tier rating (`Weak`, `Medium`, `Strong`, `Very Strong`), effective entropy estimate, online/offline brute-force time estimates, character-type token breakdown (including explicit whitespace detection), and pattern detection (repeats, repeating chunks, forward/reverse sequences like `abc`/`321`, forward/reverse keyboard walks like `qwerty`/`ytrewq`/`1qaz`).
- **Cryptographic Generator:** Uses `window.crypto.getRandomValues()` with unbiased rejection sampling in two modes:
  - **Random Characters:** `8–64` characters, category toggles, and an option to exclude ambiguous characters (`0 O l 1 I`).
  - **Passphrase Mode:** `3–8` words from a `512`-word dictionary (`9.0` bits/word), customizable separator, capitalization, and optional trailing number + symbol, displaying honest word-list entropy.
- **Common Password & Variant Checker:** Checks against `264` known weak passwords and uses multi-pass `normalizeLeet` decoding to catch leetspeak (`p@ssw0rd`, `1etmein`, `he11o`, `8atman`), reversed passwords (`drowssap`), year suffixes (`Admin2026!`), stretched repeats (`passssword`), and embedded dictionary words.
- **Saved Reports & Export:** Save anonymized summaries (last 50 reports, without the password itself) in `localStorage`, or download `.txt` / `.json` reports.
- **Hardened Security & Accessibility:** Strict Content Security Policy (`script-src 'self'`, `style-src 'self'`), `customHttp.yml` headers for AWS Amplify (`frame-ancestors 'none'`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy`), FOUC-free theme persistence, and full keyboard-navigable ARIA tabs.

## Scoring Overview

| Factor | Contribution / Rule |
| :--- | :--- |
| Length | Up to `38` pts (`24+` chars); capped at `39` if `< 8` chars |
| Character Variety / Passphrase | Upper (`+8`), Lower (`+8`), Digits (`+8`), Symbols (`+12`), or multi-word passphrase bonus (up to `+20`) |
| Uniqueness & Cleanliness | Up to `15` pts for unique character ratio + `15` pts if pattern-free |
| Penalties & Caps | Repeat runs, sequences, keyboard walks, repeating chunks; exact common match caps at `10`, variant match caps at `20` (`Weak`) |

## Project Structure

```text
password-security-system/
├── index.html                  # Main application page with CSP, Open Graph, and theme init
├── style.css                   # Light/dark theme styles and responsive layout
├── theme-init.js               # Synchronous pre-render theme setup (no inline script)
├── app.js                      # Analysis engine, generator, and UI logic
├── favicon.svg                 # Vector padlock favicon
├── robots.txt                  # Search crawler rules
├── sitemap.xml                 # Sitemap for search engines
├── package.json                # Test and build scripts
├── amplify.yml                 # AWS Amplify build configuration
├── customHttp.yml              # AWS Amplify HTTP security headers configuration
├── LICENSE                     # MIT license
├── tests/
│   └── analyzer.test.js        # Zero-dependency Node test suite
└── .github/
    └── workflows/
        └── ci.yml              # GitHub Actions CI (tests + build verification)
```

## Run & Test Locally

```bash
npm test
npm run build
python3 -m http.server 8080
```

## Notes

- Built with zero external libraries or backend dependencies.
- Scores and crack-time figures are educational estimates rather than a formal security audit.
