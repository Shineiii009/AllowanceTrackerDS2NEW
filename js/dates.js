/**
 * Calendar helpers for projections, expense weeks, and the daily streak.
 * Dates are treated as plain YYYY-MM-DD values so a timezone cannot shift the day.
 */

function localISODate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseISODate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  return { y: Number(match[1]), m: Number(match[2]), d: Number(match[3]) };
}

function isoAddDays(iso, delta) {
  const parts = parseISODate(iso);
  if (!parts) return null;
  const dt = new Date(Date.UTC(parts.y, parts.m - 1, parts.d));
  dt.setUTCDate(dt.getUTCDate() + delta);
  return dt.toISOString().slice(0, 10);
}

function mondayOf(iso) {
  const parts = parseISODate(iso);
  if (!parts) return null;
  const dt = new Date(Date.UTC(parts.y, parts.m - 1, parts.d));
  const weekday = dt.getUTCDay();
  const delta = weekday === 0 ? -6 : 1 - weekday;
  return isoAddDays(iso, delta);
}

function dayOfYear(iso) {
  const parts = parseISODate(iso);
  if (!parts) return 0;
  const start = Date.UTC(parts.y, 0, 1);
  const current = Date.UTC(parts.y, parts.m - 1, parts.d);
  return Math.floor((current - start) / 86400000);
}

const api = { localISODate, parseISODate, isoAddDays, mondayOf, dayOfYear };

if (typeof window !== 'undefined') {
  window.IskoDates = api;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
}
