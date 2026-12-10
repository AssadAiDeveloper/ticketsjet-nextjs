import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const HE_DIR = path.join(ROOT, ".next", "server", "app", "he");
const HE_ROOT = path.join(ROOT, ".next", "server", "app", "he.html");

function walk(dir) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (p.endsWith(".html")) out.push(p);
  }
  return out;
}

function strip(html) {
  let s = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ");
  s = s.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ");
  s = s.replace(/<noscript[^>]*>[\s\S]*?<\/noscript>/gi, " ");
  s = s.replace(/<[^>]+>/g, " ");
  s = s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  s = s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
  s = s.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
  return s;
}

function loadAllowList() {
  const allow = new Set([
    "ticketsjet", "ticketsjet.com", "www.ticketsjet.com", "unsplash", "google", "adsense",
    "usd", "eur", "ils", "gbp", "aed", "try", "sar", "qar", "jod", "egp", "rub", "pln", "czk", "huf", "ron", "bgn", "sek", "nok", "dkk", "chf", "cad", "aud", "nzd", "jpy", "cny", "inr", "thb", "sgd", "hkd", "krw", "mxn", "brl", "zar",
    "km", "kg", "cm", "mm", "am", "pm", "id", "gps", "sms", "esim", "wifi", "wi-fi", "faq", "api", "vat", "eu", "uk", "usa",
    "ec", "eu261", "icelandair", "ryanair", "easyjet", "wizz", "lufthansa", "klm", "transavia", "pegasus", "turkish", "emirates", "qatar", "etihad", "elal", "el-al",
    "booking", "skyscanner", "kiwi", "kayak", "expedia", "airbnb", "getyourguide", "viator", "klook", "omio", "airalo",
    "facebook", "instagram", "linkedin", "whatsapp", "tiktok", "youtube", "x",
    "boeing", "airbus", "atr", "iata", "icao", "gdpr", "ccpa",
    "schiphol", "ben", "gurion", "eindhoven", "rotterdam",
    "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
    "january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december",
    "ok", "http", "https",
  ]);
  // Load project data to allow city/airline/brand names that appear in Latin.
  for (const rel of ["data/cities.json", "data/airports.json", "data/routes.json", "data/places.json", "data/destination-photos.json", "data/airlines.json", "lib/airlines.ts", "lib/routes.ts"]) {
    const p = path.join(ROOT, rel);
    if (!fs.existsSync(p)) continue;
    try {
      const raw = fs.readFileSync(p, "utf8");
      const words = raw.match(/[A-Za-z][A-Za-z'\-]{2,}/g) || [];
      for (const w of words) allow.add(w.toLowerCase());
    } catch {}
  }
  // Allow known product/brand names that legitimately appear in Latin.
  for (const w of ["Cookies", "Cookie", "Accept", "Decline"]) allow.add(w.toLowerCase());
  return allow;
}

function isLatinWord(token) {
  if (!/[A-Za-z]/.test(token)) return false;
  if (/[\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF]/.test(token)) return false;
  const alpha = token.replace(/[^A-Za-z\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF]/g, "");
  if (!alpha) return false;
  const latin = (alpha.match(/[A-Za-z]/g) || []).length;
  return latin === alpha.length;
}

function isAllowed(token, allow) {
  const t = token.trim();
  if (!t) return true;
  const lower = t.toLowerCase();
  if (allow.has(lower)) return true;
  if (/https?:|www\.|\.com|\.org|\.net|\.io|@/.test(lower)) return true;
  if (/^[\d$€£₪%+.,:\/\-]+$/.test(t)) return true;
  if (/^[A-Z]{2,4}$/.test(t)) return true;
  if (/^[A-Za-z0-9]{1,4}$/.test(t) && /\d/.test(t)) return true;
  if (/\d/.test(t) && /^[A-Za-z0-9._\-]+$/.test(t)) return true;
  if (t.length <= 1) return true;
  if (/^[A-Z]{2,6}$/.test(t)) return true;
  // common travel tokens (city names like Tel Aviv appear as two tokens; allow capitalized short latin names)
  // kept conservative: only allow if in allow-list or looks like code/number/url
  return false;
}

function countWords(text) {
  const tokens = text.split(/\s+/).map(x => x.replace(/^[^A-Za-z0-9\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF]+|[^A-Za-z0-9\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF]+$/g, "")).filter(Boolean);
  const words = tokens.filter(t => /[A-Za-z\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF]/.test(t));
  return { tokens, words };
}

const allow = loadAllowList();
const files = [...(fs.existsSync(HE_ROOT) ? [HE_ROOT] : []), ...walk(HE_DIR)].sort();
if (files.length === 0) {
  console.log("check-he-pages: no Hebrew HTML files found in build");
  process.exit(0);
}

const failures = [];
let passed = 0;
for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const text = strip(html);
  const { words } = countWords(text);
  const latinWords = words.filter(w => isLatinWord(w));
  const offending = latinWords.filter(w => !isAllowed(w, allow));
  const total = words.length || 1;
  const pct = (offending.length / total) * 100;
  const rel = path.relative(path.join(ROOT, ".next", "server", "app"), file).replace(/\\/g, "/");
  if (pct > 15) {
    failures.push({ rel, pct: pct.toFixed(1), total, latin: latinWords.length, offendingCount: offending.length, samples: [...new Set(offending.map(w => w.toLowerCase()))].slice(0, 8) });
  } else {
    passed++;
  }
}

console.log(`check-he-pages: ${files.length} Hebrew pages checked, ${passed} passed, ${failures.length} failed`);
for (const f of failures) {
  console.log(`FAIL ${f.rel} (${f.pct}% latin-only offending, ${f.offendingCount}/${f.total} words) samples: ${f.samples.join(", ")}`);
}

// Report failures for the quality gate. Do not fail the build; failing pages must be kept noindex and out of sitemap.
if (failures.length > 0) {
  console.log("check-he-pages: WARNING - failing pages must remain noindex and excluded from sitemap");
}
