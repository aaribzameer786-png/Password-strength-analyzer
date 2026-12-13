"use strict";

/* Expanded list of widely breached passwords (numeric runs, keyboard walks, defaults, common words) */
const COMMON = new Set([
  "password", "password1", "password12", "password123", "password1234", "password1!", "password@123",
  "p@ssw0rd", "p@ssword", "passw0rd", "p@ssw0rd123", "pass", "pass123", "pass@123", "passpass",
  "1234", "12345", "123456", "1234567", "12345678", "123456789", "1234567890", "0123456789",
  "12345678910", "987654321", "12344321", "111111", "11111111", "000000", "00000000",
  "222222", "333333", "444444", "555555", "666666", "7777777", "888888", "88888888", "999999",
  "123123", "123123123", "654321", "121212", "112233", "102030", "147258369", "2580", "1212", "1313",
  "2020", "2021", "2022", "2023", "2024", "2025", "2026", "aa123456", "a123456", "a1b2c3", "abcd1234",
  "abc123", "abc12345", "abcd12345", "1234abcd", "1234qwer", "123qwe", "qwe123", "qweqwe",
  "qwerty", "qwerty1", "qwerty123", "qwerty12345", "qwerty@123", "qwertyuiop", "qwertyui",
  "1q2w3e", "1q2w3e4r", "1q2w3e4r5t", "1qaz2wsx", "zaq12wsx", "qazwsx", "qazwsxedc",
  "asdf", "asdfgh", "asdfghjkl", "asdf1234", "asdfasdf", "zxcvbnm", "zxcvbnm123",
  "poiuytrewq", "lkjhgfdsa", "mnbvcxz", "azerty", "azerty123",
  "admin", "admin123", "admin1234", "admin@123", "admin@1234", "administrator",
  "root", "root123", "toor", "user", "user123", "guest", "login", "manager", "system",
  "support", "service", "demo", "default", "default123", "changeme", "changeme123",
  "test", "test123", "test1234", "test@123", "temp123", "oracle", "cisco", "access",
  "welcome", "welcome1", "welcome123", "welcome@123", "letmein", "letmein123",
  "hello", "hello123", "hello@123", "iloveyou", "iloveyou1", "lovely", "sweetheart",
  "babygirl", "angel", "forever", "always", "friends", "family", "happy", "smile",
  "monkey", "dragon", "master", "sunshine", "princess", "trustno1", "shadow", "freedom",
  "secret", "magic", "heaven", "starlight", "diamond", "platinum", "whatever", "nothing", "nobody", "unknown",
  "football", "baseball", "soccer", "cricket", "liverpool", "arsenal", "chelsea", "barcelona",
  "realmadrid", "manutd", "cristiano", "messi", "sachin", "virat", "kohli", "dhoni",
  "superman", "batman", "spiderman", "ironman", "avengers", "starwars", "matrix", "pokemon", "naruto",
  "michael", "jennifer", "jordan", "hunter", "harley", "ranger", "buster", "thomas", "tigger",
  "robert", "charlie", "andrew", "daniel", "matthew", "jessica", "ashley", "nicole",
  "anthony", "william", "david", "richard", "joseph", "charles", "alex", "taylor",
  "cheese", "chocolate", "strawberry", "pepper", "ginger", "apple", "banana", "coffee",
  "summer", "winter", "spring", "autumn", "flower", "butterfly", "sunflower", "mustang", "killer",
  "computer", "internet", "security", "hacker", "samsung", "iphone", "google", "facebook",
  "instagram", "linkedin", "youtube", "netflix", "amazon", "microsoft", "windows",
  "india", "india123", "india@123", "bharat", "mumbai", "delhi", "bangalore", "hyderabad",
  "chennai", "kolkata", "pakistan", "london", "paris", "newyork", "super123"
]);

const COMMON_ALPHA_WORDS = Array.from(COMMON).filter((w) => /^[a-z]{5,}$/.test(w));

const KB_PATTERNS = [
  "qwerty", "qwert", "asdf", "zxcv", "qaz", "wsx", "1qaz",
  "pass", "admin", "login", "iloveyou", "letmein", "welcome", "azerty", "1234", "0000"
];

/* Wordlist for offline passphrase generation */
const WORDS = [
  "amber", "anchor", "apple", "arctic", "arrow", "atlas", "autumn", "badge",
  "bamboo", "beacon", "berry", "bison", "blade", "breeze", "bridge", "bronze",
  "canyon", "carbon", "castle", "cedar", "chalk", "cipher", "citrus", "cliff",
  "cloud", "clover", "cobalt", "comet", "copper", "coral", "crater", "creek",
  "delta", "desert", "dodge", "drift", "eagle", "ember", "falcon", "fable",
  "field", "flint", "forest", "fossil", "frost", "garden", "geyser", "glacier",
  "granite", "harbor", "hazel", "horizon", "island", "ivory", "jasper", "kernel",
  "lantern", "lapis", "laurel", "ledger", "lemon", "linen", "lotus", "lunar",
  "magnet", "maple", "marble", "meadow", "meteor", "mineral", "mint", "mirror",
  "mortar", "nebula", "nickel", "nimbus", "nordic", "oak", "oasis", "olive",
  "onyx", "orbit", "orchid", "otter", "oxygen", "paddle", "pebble", "pepper",
  "pine", "planet", "plasma", "plume", "pocket", "polar", "prism", "quartz",
  "radar", "raven", "reef", "ridge", "ripple", "river", "rocket", "saffron",
  "sage", "sailor", "sand", "sapphire", "saturn", "scarlet", "shield", "signal",
  "silver", "slate", "solar", "spruce", "static", "steam", "stone", "summit",
  "sunset", "timber", "topaz", "torch", "trail", "tundra", "umbra", "valley",
  "velvet", "vertex", "vessel", "violet", "walnut", "wave", "willow", "zenith"
];

const $ = (sel) => document.querySelector(sel);
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

/* Theme persistence */
(function initTheme() {
  const saved = (() => {
    try { return localStorage.getItem("pss_theme"); } catch { return null; }
  })();
  if (saved === "dark" || saved === "light") {
    document.documentElement.setAttribute("data-theme", saved);
  }
  const updateBtn = () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const sysDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = cur === "dark" || (!cur && sysDark);
    $("#themeLabel").textContent = isDark ? "Light" : "Dark";
    $("#themeIcon").textContent = isDark ? "☀" : "☾";
  };
  updateBtn();
  $("#themeToggle").onclick = () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const sysDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = cur === "dark" || (!cur && sysDark);
    const next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("pss_theme", next); } catch {}
    updateBtn();
  };
})();

/* Sequential check (abc, 123, 987) */
function findSequence(pw) {
  for (let i = 2; i < pw.length; i++) {
    const tri = [pw[i - 2], pw[i - 1], pw[i]].map((x) => x.toLowerCase());
    if (!tri.every((x) => /[a-z0-9]/.test(x))) continue;
    const [a, b, c] = tri.map((x) => x.charCodeAt(0));
    if ((b === a + 1 && c === b + 1) || (b === a - 1 && c === b - 1)) {
      return pw.slice(i - 2, i + 1);
    }
  }
  return null;
}

/*
 * Normalize leetspeak into plain lowercase letters.
 * `oneChar` controls ambiguous "1", "!", "|" mapping ("i" or "l").
 */
function normalizeLeet(s, oneChar = "i") {
  const map = {
    "@": "a", "4": "a", "&": "a",
    "8": "b",
    "(": "c",
    "3": "e",
    "6": "g", "9": "g",
    "1": oneChar, "!": oneChar, "|": oneChar,
    "0": "o",
    "$": "s", "5": "s",
    "7": "t", "+": "t",
    "2": "z"
  };
  return s
    .toLowerCase()
    .replace(/ph/g, "f")
    .replace(/[@4&8(3691!|0$57+2]/g, (c) => map[c] || c)
    .replace(/[^a-z]/g, "");
}

/*
 * Check exact database match plus trimmed/leetspeak/collapsed-repeat/embedded variants.
 * Returns { kind: "exact" | "variant", match: string } or null.
 */
function findCommonMatch(pw) {
  const lower = pw.toLowerCase();
  if (COMMON.has(lower)) return { kind: "exact", match: lower };
  if (pw.length < 4) return null;

  /* Trim leading/trailing digits & symbols before decoding so "Admin2026!" -> "admin" */
  const edgeTrimmed = lower.replace(/^[^a-z]+|[^a-z]+$/g, "");
  const suffixTrimmed = lower.replace(/[\d\W_]+$/g, "").replace(/^[\W_]+/g, "");
  const inputs = Array.from(new Set([lower, edgeTrimmed, suffixTrimmed].filter((x) => x.length >= 4)));

  const candidates = new Set();
  for (const src of inputs) {
    for (const oneChar of ["i", "l"]) {
      const norm = normalizeLeet(src, oneChar);
      if (norm.length >= 4) {
        candidates.add(norm);
        /* Collapse 3+ repeated letters (e.g. "passssword" -> "password" / "pasword") */
        candidates.add(norm.replace(/(.)\1{2,}/g, "$1$1"));
        candidates.add(norm.replace(/(.)\1+/g, "$1"));
      }
    }
  }

  for (const cand of candidates) {
    if (COMMON.has(cand)) return { kind: "variant", match: cand };
  }

  /* Check if a strong-looking wrapper hides a full >=5-letter common word (e.g. "My_P@ssw0rd_2026") */
  for (const cand of candidates) {
    for (const word of COMMON_ALPHA_WORDS) {
      if (cand.includes(word)) return { kind: "variant", match: word };
    }
  }

  return null;
}

/* Human-readable duration formatter */
function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 1) return "Instant (< 1 sec)";
  if (seconds < 60) return `${Math.round(seconds)} sec`;
  const mins = seconds / 60;
  if (mins < 60) return `${Math.round(mins)} min`;
  const hrs = mins / 60;
  if (hrs < 24) return `${Math.round(hrs)} hr`;
  const days = hrs / 24;
  if (days < 365) return `${Math.round(days)} days`;
  const yrs = days / 365.25;
  if (yrs < 1e3) return `${Math.round(yrs)} years`;
  if (yrs < 1e6) return `${(yrs / 1e3).toFixed(1)}k years`;
  if (yrs < 1e9) return `${(yrs / 1e6).toFixed(1)}M years`;
  return "Centuries (1B+ yrs)";
}

/* Core analysis logic (matches C mini-project heuristic + entropy estimates) */
function analyze(pw) {
  const counts = { up: 0, lo: 0, di: 0, sp: 0 };
  for (const ch of pw) {
    if (/[A-Z]/.test(ch)) counts.up++;
    else if (/[a-z]/.test(ch)) counts.lo++;
    else if (/[0-9]/.test(ch)) counts.di++;
    else counts.sp++;
  }

  const r = {
    length: pw.length,
    counts,
    up: counts.up > 0,
    lo: counts.lo > 0,
    di: counts.di > 0,
    sp: counts.sp > 0,
    rep: 0,
    seqMatch: findSequence(pw),
    kbMatch: null,
    common: false,
    nearCommon: null
  };

  for (let i = 1; i < pw.length; i++) {
    if (pw[i] === pw[i - 1]) r.rep++;
  }
  r.seq = Boolean(r.seqMatch);

  const lower = pw.toLowerCase();
  for (const k of KB_PATTERNS) {
    if (lower.includes(k)) {
      r.kbMatch = k;
      break;
    }
  }
  r.kb = Boolean(r.kbMatch);
  const cm = findCommonMatch(pw);
  r.common = Boolean(cm && cm.kind === "exact");
  r.nearCommon = cm && cm.kind === "variant" ? cm.match : null;

  const uniqueCount = new Set(pw).size;
  const n = pw.length;
  let s = 0;

  s += n < 6 ? 3 : n < 8 ? 6 : n < 12 ? 12 : n < 16 ? 20 : 34;
  if (r.up) s += 8;
  if (r.lo) s += 8;
  if (r.di) s += 8;
  if (r.sp) s += 12;
  if (n) s += Math.floor((uniqueCount * 15) / n);
  if (!r.rep && !r.seq && !r.kb) s += 15;

  s -= Math.min(15, r.rep * 5);
  if (r.seq) s -= 10;
  if (r.kb) s -= 10;
  if (n < 8 && s > 39) s = 39;
  if (r.common && s > 10) s = 10;

  r.score = Math.max(0, Math.min(100, s));
  r.cls = r.score < 40 ? "Weak" : r.score < 65 ? "Medium" : r.score < 85 ? "Strong" : "Very Strong";

  /* Pool size & Shannon-style combinatorial entropy */
  let pool = 0;
  if (r.up) pool += 26;
  if (r.lo) pool += 26;
  if (r.di) pool += 10;
  if (r.sp) pool += 32;
  r.pool = pool;
  r.entropy = n > 0 && pool > 0 ? Math.round(n * Math.log2(pool)) : 0;

  const combos = pool > 0 ? Math.pow(pool, n) : 0;
  r.crackOnline = r.common ? "Instant (dictionary)" : formatDuration(combos / 100);
  r.crackOffline = r.common ? "Instant (dictionary)" : formatDuration(combos / 1e10);

  const tips = [];
  if (r.common) tips.push("This appears in common-password lists — pick something unpredictable.");
  else if (r.nearCommon) tips.push(`Closely resembles common word "${r.nearCommon}" with substitutions/digits.`);
  if (n < 12) tips.push("Increase length to at least 12 characters (16+ is stronger).");
  if (!r.up) tips.push("Add uppercase letters (A-Z).");
  if (!r.lo) tips.push("Add lowercase letters (a-z).");
  if (!r.di) tips.push("Include numbers (0-9).");
  if (!r.sp) tips.push("Include special characters such as ! @ # $ %.");
  if (r.rep) tips.push("Avoid repeated characters like 'aaa' or '111'.");
  if (r.seq) tips.push(`Avoid sequential characters like "${r.seqMatch}".`);
  if (r.kb) tips.push(`Avoid keyboard or common words like "${r.kbMatch}".`);
  if (!tips.length) tips.push("Solid composition. Use a unique password for every account.");
  r.tips = tips;

  return r;
}

const ratingStyle = (cls) =>
  ({
    Weak: { color: "var(--red)", bg: "var(--red-soft)", segs: 1 },
    Medium: { color: "var(--amber)", bg: "var(--amber-soft)", segs: 2 },
    Strong: { color: "var(--blue)", bg: "var(--accent-soft)", segs: 3 },
    "Very Strong": { color: "var(--green)", bg: "var(--green-soft)", segs: 4 }
  }[cls]);

function checkRow(label, ok, yesText, noText) {
  return `<div class="check-row">
    <span>${label}</span>
    <span class="${ok ? "ok" : "no"}">${ok ? "✓ " : "✕ "}${yesText === noText ? yesText : ok ? yesText : noText}</span>
  </div>`;
}

function renderTokenStrip(pw, reveal) {
  if (!pw) return "";
  const shown = pw.slice(0, 48);
  const tokens = Array.from(shown).map((ch) => {
    const cls = /[A-Z]/.test(ch) ? "u" : /[a-z]/.test(ch) ? "l" : /[0-9]/.test(ch) ? "d" : "s";
    const glyph = reveal ? esc(ch) : "•";
    const title = cls === "u" ? "Uppercase" : cls === "l" ? "Lowercase" : cls === "d" ? "Digit" : "Symbol";
    return `<span class="tok ${cls}" title="${title}">${glyph}</span>`;
  });
  const extra = pw.length > 48 ? `<span class="muted" style="align-self:center;margin-left:4px;">+${pw.length - 48} more</span>` : "";
  return `<div class="char-strip" aria-label="Character breakdown">${tokens.join("")}${extra}</div>`;
}

function renderDashboard(r, pw, reveal) {
  const st = ratingStyle(r.cls);
  const segHtml = [1, 2, 3, 4]
    .map((idx) => `<span style="background:${idx <= st.segs ? st.color : "var(--line)"}"></span>`)
    .join("");

  const warnings = [];
  if (r.common) {
    warnings.push(`<div class="warn-box">Exact match found in the built-in common password database.</div>`);
  } else if (r.nearCommon) {
    warnings.push(`<div class="warn-box">Variant of common password "${esc(r.nearCommon)}" detected (trivial substitutions do not hide it).</div>`);
  }

  return `
    ${warnings.join("")}
    <div class="card">
      <div class="score-head">
        <div>
          <span class="score-num" style="color:${st.color}">${r.score}/100</span>
          <span class="rating-tag" style="color:${st.color};background:${st.bg}">${r.cls}</span>
        </div>
        <span class="muted">${r.entropy} bits estimated entropy (pool: ${r.pool})</span>
      </div>

      <div class="segments" aria-hidden="true">${segHtml}</div>

      <div class="metrics">
        <div class="metric"><div class="metric-lbl">Online (100/s)</div><div class="metric-val">${r.crackOnline}</div></div>
        <div class="metric"><div class="metric-lbl">Offline (10B/s)</div><div class="metric-val">${r.crackOffline}</div></div>
        <div class="metric"><div class="metric-lbl">Upper / Lower</div><div class="metric-val">${r.counts.up} / ${r.counts.lo}</div></div>
        <div class="metric"><div class="metric-lbl">Digits / Symbols</div><div class="metric-val">${r.counts.di} / ${r.counts.sp}</div></div>
      </div>

      ${renderTokenStrip(pw, reveal)}
    </div>

    <div class="card">
      <div class="card-head"><h3 class="card-title">Security Checklist</h3></div>
      ${checkRow("Minimum length (12+ chars)", r.length >= 12, `${r.length} characters`, `${r.length} characters`)}
      ${checkRow("Uppercase letters (A-Z)", r.up, `${r.counts.up} present`, "Missing")}
      ${checkRow("Lowercase letters (a-z)", r.lo, `${r.counts.lo} present`, "Missing")}
      ${checkRow("Numbers (0-9)", r.di, `${r.counts.di} present`, "Missing")}
      ${checkRow("Special characters", r.sp, `${r.counts.sp} present`, "Missing")}
      ${checkRow("No repeated characters", !r.rep, "None detected", `${r.rep} adjacent repeat(s)`)}
      ${checkRow("No sequence / keyboard run", !(r.seq || r.kb), "None detected", r.seqMatch ? `Sequence "${esc(r.seqMatch)}"` : `Pattern "${esc(r.kbMatch)}"`)}
      ${checkRow("Not in common password list", !r.common, "Clean", "Found in database")}
    </div>

    <div class="card">
      <div class="card-head"><h3 class="card-title">Recommendations</h3></div>
      <ol class="clean-list">${r.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
    </div>
  `;
}

function getReports() {
  try { return JSON.parse(localStorage.getItem("pss_reports") || "[]"); } catch { return []; }
}

function saveReport(r) {
  try {
    const arr = getReports();
    arr.push({
      d: new Date().toLocaleString(),
      score: r.score,
      cls: r.cls,
      len: r.length,
      entropy: r.entropy,
      up: r.up,
      lo: r.lo,
      di: r.di,
      sp: r.sp,
      rep: r.rep,
      pat: r.seq || r.kb,
      common: r.common,
      tips: r.tips
    });
    localStorage.setItem("pss_reports", JSON.stringify(arr));
    return true;
  } catch {
    return false;
  }
}

function formatReportText(x) {
  return [
    `Date/Time      : ${x.d}`,
    `Security Score : ${x.score} / 100 (${x.cls})`,
    `Length         : ${x.len} characters`,
    `Entropy        : ${x.entropy ?? "—"} bits`,
    `Uppercase      : ${x.up ? "Present" : "Missing"}`,
    `Lowercase      : ${x.lo ? "Present" : "Missing"}`,
    `Numbers        : ${x.di ? "Present" : "Missing"}`,
    `Special chars  : ${x.sp ? "Present" : "Missing"}`,
    `Repeated chars : ${x.rep} found`,
    `Patterns       : ${x.pat ? "Detected" : "None"}`,
    `Common password: ${x.common ? "YES" : "No"}`,
    `Recommendations:`,
    ...x.tips.map((t, i) => `  ${i + 1}. ${t}`)
  ].join("\n");
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* Unbiased cryptographic integer in [0, max) */
function cryptoRand(max) {
  const buf = new Uint32Array(1);
  const limit = Math.floor(4294967296 / max) * max;
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % max;
}

let lastAnalysis = null;

const Views = {
  analyse() {
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Analyze Password Strength</h2>
          <span class="muted">Live scoring as you type</span>
        </div>
        <div class="input-row">
          <div class="field-wrap">
            <input type="password" id="pwInput" placeholder="Type or paste a password to test..." autocomplete="off" maxlength="127" />
            <button type="button" class="eye-btn" id="toggleEye">Show</button>
          </div>
          <button type="button" class="btn" id="analyseBtn">Analyze</button>
        </div>
        <div class="btn-row" id="actionBar" style="display:none;">
          <button type="button" class="btn ghost" id="saveBtn">Save Report (no password stored)</button>
          <button type="button" class="btn ghost" id="exportTxtBtn">Download .txt</button>
          <span class="muted" id="saveMsg"></span>
        </div>
        <div class="muted" id="emptyMsg" style="margin-top:8px;"></div>
      </div>
      <div id="out"></div>
    `;

    const input = $("#pwInput");
    const eye = $("#toggleEye");
    let reveal = false;

    const run = (explicit) => {
      const pw = input.value;
      if (!pw) {
        lastAnalysis = null;
        $("#out").innerHTML = "";
        $("#actionBar").style.display = "none";
        $("#emptyMsg").innerHTML = explicit ? `<span class="no">Enter a password to evaluate.</span>` : "";
        return;
      }
      $("#emptyMsg").textContent = "";
      lastAnalysis = analyze(pw);
      $("#out").innerHTML = renderDashboard(lastAnalysis, pw, reveal);
      $("#actionBar").style.display = "flex";
      $("#saveMsg").textContent = "";
    };

    eye.onclick = () => {
      reveal = !reveal;
      input.type = reveal ? "text" : "password";
      eye.textContent = reveal ? "Hide" : "Show";
      if (input.value) run(false);
    };

    input.addEventListener("input", () => run(false));
    $("#analyseBtn").onclick = () => run(true);
    input.onkeydown = (e) => { if (e.key === "Enter") run(true); };

    $("#saveBtn").onclick = () => {
      if (!lastAnalysis) return;
      $("#saveMsg").textContent = saveReport(lastAnalysis)
        ? "Saved to browser history."
        : "Storage unavailable.";
    };

    $("#exportTxtBtn").onclick = () => {
      if (!lastAnalysis) return;
      const rep = { ...lastAnalysis, d: new Date().toLocaleString(), len: lastAnalysis.length, pat: lastAnalysis.seq || lastAnalysis.kb };
      downloadFile("password-security-report.txt", formatReportText(rep), "text/plain");
    };
  },

  generate() {
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Cryptographic Password Generator</h2>
          <span class="muted">crypto.getRandomValues()</span>
        </div>

        <div class="mode-switch" role="group" aria-label="Generator mode">
          <button type="button" class="on" id="modeRandom">Random Characters</button>
          <button type="button" id="modePhrase">Passphrase (Words)</button>
        </div>

        <div id="genControls"></div>

        <div class="btn-row">
          <button type="button" class="btn" id="genBtn">Generate</button>
          <button type="button" class="btn ghost" id="copyBtn" style="display:none;">Copy</button>
          <span class="muted" id="genErr"></span>
        </div>

        <div id="genOut"></div>
      </div>
    `;

    let mode = "random";
    let currentGenerated = "";

    const renderControls = () => {
      if (mode === "random") {
        $("#genControls").innerHTML = `
          <div class="range-row">
            <label for="lenRange">Length</label>
            <input type="range" id="lenRange" min="8" max="64" value="16" />
            <span class="range-val" id="lenVal">16 chars</span>
          </div>
          <div class="opt-grid">
            <label class="chk"><input type="checkbox" id="optU" checked /> Uppercase (A-Z)</label>
            <label class="chk"><input type="checkbox" id="optL" checked /> Lowercase (a-z)</label>
            <label class="chk"><input type="checkbox" id="optN" checked /> Numbers (0-9)</label>
            <label class="chk"><input type="checkbox" id="optS" checked /> Symbols (!@#$%)</label>
            <label class="chk"><input type="checkbox" id="optAmb" /> Avoid ambiguous (0 O l 1 I)</label>
          </div>
        `;
        $("#lenRange").oninput = (e) => {
          $("#lenVal").textContent = `${e.target.value} chars`;
          generateNow();
        };
        document.querySelectorAll("#genControls input[type=checkbox]").forEach((cb) => {
          cb.onchange = generateNow;
        });
      } else {
        $("#genControls").innerHTML = `
          <div class="range-row">
            <label for="wordRange">Words</label>
            <input type="range" id="wordRange" min="3" max="8" value="4" />
            <span class="range-val" id="wordVal">4 words</span>
          </div>
          <div class="opt-grid">
            <label class="chk">
              <span>Separator</span>
              <select id="sepSelect" style="padding:4px 8px;">
                <option value="-">Hyphen (-)</option>
                <option value="_">Underscore (_)</option>
                <option value=".">Dot (.)</option>
                <option value=" ">Space</option>
              </select>
            </label>
            <label class="chk"><input type="checkbox" id="optCap" checked /> Capitalize words</label>
            <label class="chk"><input type="checkbox" id="optNum" checked /> Append number + symbol</label>
          </div>
        `;
        $("#wordRange").oninput = (e) => {
          $("#wordVal").textContent = `${e.target.value} words`;
          generateNow();
        };
        $("#sepSelect").onchange = generateNow;
        $("#optCap").onchange = generateNow;
        $("#optNum").onchange = generateNow;
      }
    };

    const generateNow = () => {
      $("#genErr").textContent = "";
      if (mode === "random") {
        const len = parseInt($("#lenRange").value, 10);
        const noAmb = $("#optAmb").checked;
        const clean = (str) => (noAmb ? str.replace(/[0Ol1I]/g, "") : str);
        const sets = [];
        if ($("#optU").checked) sets.push(clean("ABCDEFGHIJKLMNOPQRSTUVWXYZ"));
        if ($("#optL").checked) sets.push(clean("abcdefghijklmnopqrstuvwxyz"));
        if ($("#optN").checked) sets.push(clean("0123456789"));
        if ($("#optS").checked) sets.push("!@#$%^&*()-_=+[]{};:,.?");

        if (!sets.length || len < sets.length) {
          $("#genErr").innerHTML = `<span class="no">Select at least one character group.</span>`;
          $("#genOut").innerHTML = "";
          $("#copyBtn").style.display = "none";
          return;
        }
        const pool = sets.join("");
        const out = sets.map((s) => s[cryptoRand(s.length)]);
        while (out.length < len) out.push(pool[cryptoRand(pool.length)]);
        for (let i = out.length - 1; i > 0; i--) {
          const j = cryptoRand(i + 1);
          [out[i], out[j]] = [out[j], out[i]];
        }
        currentGenerated = out.join("");
      } else {
        const count = parseInt($("#wordRange").value, 10);
        const sep = $("#sepSelect").value;
        const cap = $("#optCap").checked;
        const addNum = $("#optNum").checked;
        const picked = [];
        for (let i = 0; i < count; i++) {
          let w = WORDS[cryptoRand(WORDS.length)];
          if (cap) w = w[0].toUpperCase() + w.slice(1);
          picked.push(w);
        }
        let phrase = picked.join(sep);
        if (addNum) {
          const syms = "!@#$%&*?";
          phrase += cryptoRand(90) + 10 + syms[cryptoRand(syms.length)];
        }
        currentGenerated = phrase;
      }

      const res = analyze(currentGenerated);
      const st = ratingStyle(res.cls);
      $("#copyBtn").style.display = "inline-block";
      $("#copyBtn").textContent = "Copy";
      $("#genOut").innerHTML = `
        <div class="gen-output">${esc(currentGenerated)}</div>
        <div class="muted">
          <strong style="color:${st.color}">${res.cls} (${res.score}/100)</strong>
          · ${res.entropy} bits · Est. offline crack: ${res.crackOffline}
        </div>
      `;
    };

    $("#modeRandom").onclick = () => {
      mode = "random";
      $("#modeRandom").classList.add("on");
      $("#modePhrase").classList.remove("on");
      renderControls();
      generateNow();
    };
    $("#modePhrase").onclick = () => {
      mode = "phrase";
      $("#modePhrase").classList.add("on");
      $("#modeRandom").classList.remove("on");
      renderControls();
      generateNow();
    };
    $("#genBtn").onclick = generateNow;
    $("#copyBtn").onclick = async () => {
      try {
        await navigator.clipboard.writeText(currentGenerated);
        $("#copyBtn").textContent = "Copied";
      } catch {
        $("#copyBtn").textContent = "Select & Ctrl+C";
      }
    };

    renderControls();
    generateNow();
  },

  common() {
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Common Password &amp; Variant Check</h2>
          <span class="muted">${COMMON.size} known weak entries</span>
        </div>
        <div class="input-row">
          <div class="field-wrap">
            <input type="password" id="cmpPw" placeholder="Check if a password or leetspeak variant is common..." autocomplete="off" />
            <button type="button" class="eye-btn" id="cmpEye">Show</button>
          </div>
          <button type="button" class="btn" id="cmpBtn">Check</button>
        </div>
        <div id="cmpOut" style="margin-top:12px;"></div>
      </div>
    `;

    const input = $("#cmpPw");
    let shown = false;
    $("#cmpEye").onclick = () => {
      shown = !shown;
      input.type = shown ? "text" : "password";
      $("#cmpEye").textContent = shown ? "Hide" : "Show";
    };

    const run = () => {
      const p = input.value;
      if (!p) {
        $("#cmpOut").innerHTML = `<div class="warn-box">Enter a password to check.</div>`;
        return;
      }
      const cm = findCommonMatch(p);
      if (cm && cm.kind === "exact") {
        $("#cmpOut").innerHTML = `<div class="warn-box">Exact match found in the common-password database. Do not use this password.</div>`;
      } else if (cm && cm.kind === "variant") {
        $("#cmpOut").innerHTML = `<div class="warn-box">Variant of common password "${esc(cm.match)}" detected (leetspeak, padding, or year suffixes are guessed immediately).</div>`;
      } else {
        $("#cmpOut").innerHTML = `<div class="good-box">Not found in the built-in common password list. Run the Analyze tab for a full length &amp; pattern check.</div>`;
      }
    };

    $("#cmpBtn").onclick = run;
    input.onkeydown = (e) => { if (e.key === "Enter") run(); };
  },

  tips() {
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head"><h2 class="card-title">Practical Password Guidelines</h2></div>
        <ol class="clean-list">
          <li><strong>Length beats complexity:</strong> Aim for 12–16+ characters; a 4-word passphrase is easier to remember and harder to brute-force than 8 clever symbols.</li>
          <li><strong>Never reuse passwords:</strong> One breached site compromises every other account sharing that password.</li>
          <li><strong>Skip predictable patterns:</strong> Avoid names, birth years, keyboard runs (<code>qwerty</code>), and simple leetspeak (<code>p@ssw0rd</code>).</li>
          <li><strong>Use a password manager:</strong> Store unique random passwords safely without memorizing them.</li>
          <li><strong>Enable 2FA / Passkeys:</strong> Turn on two-factor authentication (especially authenticator apps or hardware keys) on important accounts.</li>
          <li><strong>Rotate compromised passwords:</strong> Change a password immediately if a service reports a breach.</li>
        </ol>
      </div>
    `;
  },

  reports() {
    const arr = getReports();
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Saved Analysis Reports</h2>
          <span class="muted">Stored locally in browser · passwords never saved</span>
        </div>
        ${
          arr.length
            ? `<div class="btn-row" style="margin-top:0;">
                <button type="button" class="btn ghost" id="exportJsonBtn">Export JSON</button>
                <button type="button" class="btn ghost" id="clearRepBtn">Clear All</button>
               </div>`
            : `<p class="muted" style="margin:6px 0 0;">No saved reports yet. Analyze a password and click Save Report.</p>`
        }
      </div>
      ${arr
        .slice()
        .reverse()
        .map((x) => `<div class="card"><pre class="rep">${esc(formatReportText(x))}</pre></div>`)
        .join("")}
    `;

    const exp = $("#exportJsonBtn");
    if (exp) exp.onclick = () => downloadFile("password-reports.json", JSON.stringify(arr, null, 2), "application/json");
    const clr = $("#clearRepBtn");
    if (clr) {
      clr.onclick = () => {
        try { localStorage.removeItem("pss_reports"); } catch {}
        Views.reports();
      };
    }
  },

  about() {
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head"><h2 class="card-title">About This Project</h2></div>
        <p>This tool is a browser port of a first-semester CSE mini-project originally written in C. It evaluates password strength locally without transmitting or persisting any input.</p>
        <p><strong>Scoring Breakdown (0–100):</strong></p>
        <ol class="clean-list">
          <li><strong>Length:</strong> up to 34 pts (16+ chars)</li>
          <li><strong>Character variety:</strong> uppercase (8), lowercase (8), digits (8), symbols (12)</li>
          <li><strong>Uniqueness &amp; cleanliness:</strong> up to 15 pts for unique character ratio + 15 pts if no repeats, sequences, or keyboard runs</li>
          <li><strong>Caps &amp; penalties:</strong> length &lt; 8 caps at 39 (Weak); common-password match caps at 10</li>
        </ol>
        <p class="muted" style="margin-top:12px;">
          Note: While the original C version used <code>rand()</code> for generation, this web version uses <code>crypto.getRandomValues()</code> with rejection sampling. Scores and crack-time figures are educational estimates, not a formal security audit.
        </p>
      </div>
    `;
  }
};

const NAV_ITEMS = [
  ["analyse", "Analyze"],
  ["generate", "Generate"],
  ["common", "Common Check"],
  ["tips", "Guidelines"],
  ["reports", "Reports"],
  ["about", "About"]
];

function showTab(key) {
  if (!Views[key]) key = "analyse";
  $("#nav").innerHTML = NAV_ITEMS.map(
    ([id, label]) =>
      `<button type="button" role="tab" aria-selected="${id === key}" class="${id === key ? "on" : ""}" data-k="${id}">${label}</button>`
  ).join("");
  document.querySelectorAll("#nav button").forEach((btn) => {
    btn.onclick = () => { location.hash = btn.dataset.k; };
  });
  Views[key]();
}

window.addEventListener("hashchange", () => showTab(location.hash.slice(1)));
showTab(location.hash.slice(1));
