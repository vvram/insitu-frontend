// app/_lib/format.js

export function decodeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&amp;/g, "&")
    .replace(/&#038;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#8217;/g, "’")
    .replace(/&#8211;/g, "–")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export function normalize(str) {
  return decodeHtml(str || "")
    .trim()
    .toLowerCase();
}

export function getTodayLocalISO() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function getDaysUntil(dateStr) {
  if (!dateStr) return null;
  const todayISO = getTodayLocalISO();
  const [ty, tm, td] = todayISO.split("-").map(Number);
  const [cy, cm, cd] = dateStr.split("-").map(Number);
  const todayUTC = Date.UTC(ty, tm - 1, td);
  const closingUTC = Date.UTC(cy, cm - 1, cd);
  return Math.round((closingUTC - todayUTC) / 86400000);
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const [y, m, d] = parts;
  return `${d}.${m}.${y}`;
}

export function formatCurrency(value) {
  if (value === null || value === undefined || value === "") return "—";
  const str = decodeHtml(String(value)).trim();
  if (!str) return "—";

  // If text like "Refer doc" or "24.58 Lakh" is entered, show as-is
  if (/[a-zA-Z]/.test(str)) return str;

  const num = Number(str.replace(/,/g, ""));
  if (Number.isNaN(num)) return str;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(num);
}
