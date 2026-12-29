"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");

function loadApp() {
  const root = path.resolve(__dirname, "..");
  const code = fs.readFileSync(path.join(root, "app.js"), "utf8") +
    "\n;({ WORDS, COMMON, analyze, findCommonMatch, findSequences, findKeyboardWalks, findRepeatedChunk, cryptoRand, detectPassphrase });";

  const stubEl = () => ({
    innerHTML: "",
    textContent: "",
    value: "",
    type: "password",
    tabIndex: -1,
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {} },
    setAttribute() {},
    getAttribute() { return null; },
    addEventListener() {},
    querySelectorAll() { return []; },
    scrollIntoView() {},
    focus() {}
  });

  const ctx = {
    document: {
      querySelector: () => stubEl(),
      querySelectorAll: () => [],
      documentElement: { setAttribute() {}, removeAttribute() {}, getAttribute: () => null }
    },
    window: {
      addEventListener() {},
      matchMedia: () => ({ matches: false, addEventListener() {} }),
      isSecureContext: true
    },
    location: { hash: "" },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    crypto: webcrypto,
    requestAnimationFrame: (fn) => fn(),
    Set, Array, Math, Number, String, JSON, Date, Uint32Array, Blob, URL, setTimeout, clearTimeout
  };

  return vm.runInNewContext(code, ctx);
}

const app = loadApp();

test("wordlist contains 512 unique entries", () => {
  assert.equal(app.WORDS.length, 512);
  assert.equal(new Set(app.WORDS).size, 512);
});

test("exact common passwords cap score at 10 (Weak)", () => {
  for (const pw of ["password", "p@ssw0rd", "123456", "qwerty"]) {
    const res = app.analyze(pw);
    assert.equal(res.common, true);
    assert.ok(res.score <= 10, `${pw} score ${res.score} should be <= 10`);
    assert.equal(res.cls, "Weak");
    assert.equal(res.crackOffline, "Instant (dictionary)");
  }
});

test("common password variants and reversals cap score at 20 (Weak)", () => {
  for (const pw of ["My_P@ssw0rd_2026", "Admin2026!", "drowssap", "321nimda", "passssword"]) {
    const res = app.analyze(pw);
    assert.ok(res.nearCommon, `${pw} should be flagged as nearCommon`);
    assert.ok(res.score <= 20, `${pw} score ${res.score} should be <= 20`);
    assert.equal(res.cls, "Weak");
    assert.equal(res.crackOffline, "Instant (variant dictionary)");
  }
});

test("repetitive and chunked passwords are penalized heavily", () => {
  const rep = app.analyze("Aaaaaaaaaaaa1!");
  assert.equal(rep.cls, "Weak");
  assert.ok(rep.score < 40);

  const chunk = app.analyze("abcabcabc");
  assert.equal(chunk.chunkRepeat, "abc");
  assert.equal(chunk.cls, "Weak");
});

test("forward and reverse keyboard walks and sequences are detected", () => {
  assert.deepEqual(Array.from(app.findSequences("abc987")), ["abc", "987"]);
  assert.ok(app.findKeyboardWalks("ytrewq789!").includes("ytrewq"));
  assert.ok(app.findKeyboardWalks("1qaz2wsx!").length >= 1);
});

test("spaces are tracked separately from ASCII symbols", () => {
  const res = app.analyze("hello world test");
  assert.equal(res.counts.ws, 2);
  assert.equal(res.counts.sp, 0);
  assert.equal(res.sp, false);
});

test("multi-word passphrases are recognized cleanly without double-letter penalties", () => {
  const res = app.analyze("blade_shield_vertex_static_cliff_autumn");
  assert.ok(res.passphrase);
  assert.equal(res.nearCommon, null);
  assert.equal(res.cls, "Very Strong");
  assert.ok(res.entropy >= 54 && res.entropy <= 80);
});

test("strong random 33-char password scores 100 (Very Strong)", () => {
  const res = app.analyze("X9!qW#7mP$2vL@5nR^8zK*4bT&6jH3%yF");
  assert.equal(res.score, 100);
  assert.equal(res.cls, "Very Strong");
});

test("cryptoRand stays strictly within [0, max)", () => {
  for (let i = 0; i < 200; i++) {
    const val = app.cryptoRand(512);
    assert.ok(Number.isInteger(val) && val >= 0 && val < 512);
  }
});
