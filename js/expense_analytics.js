/**
 * Expense summaries. Totals, percentages, and ratios are computed from the
 * entries the student actually recorded. Nothing here is a sample history.
 */

const CATEGORIES = ['food', 'transportation', 'school supplies', 'other'];

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

function ratioPair(spent, remaining) {
  const a = Math.max(0, Math.round(spent * 100));
  const b = Math.max(0, Math.round(remaining * 100));
  const g = gcd(a, b) || 1;
  return { spent: a / g, remaining: b / g, text: `${a / g}:${b / g}` };
}

function sanitizeExpenses(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((entry) => {
    if (!entry || typeof entry !== 'object') return false;
    if (!CATEGORIES.includes(entry.category)) return false;
    if (typeof entry.amount !== 'number' || !Number.isFinite(entry.amount) || entry.amount < 0) return false;
    if (typeof entry.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) return false;
    return true;
  });
}

function sum(entries) {
  return entries.reduce((total, entry) => total + entry.amount, 0);
}

function planSide(spent, plan) {
  if (plan == null) {
    return { planned: null, remaining: null, percent: null, ratio: null, over: false };
  }
  const remaining = plan - spent;
  const percent = plan > 0 ? (spent / plan) * 100 : null;
  const ratio = remaining >= 0 ? ratioPair(spent, remaining) : null;
  return {
    planned: plan,
    remaining,
    percent,
    ratio,
    over: remaining < 0
  };
}

function summarizeExpenses(expenses, plan, today, mondayOf) {
  const clean = sanitizeExpenses(expenses);
  const byCategory = { food: 0, transportation: 0, 'school supplies': 0, other: 0 };
  clean.forEach((entry) => {
    byCategory[entry.category] += entry.amount;
  });
  const weekStart = mondayOf(today);
  const todayEntries = clean.filter((entry) => entry.date === today);
  const weekEntries = clean.filter((entry) => entry.date >= weekStart && entry.date <= addWeekEnd(weekStart));
  const todayTotal = sum(todayEntries);
  const weekTotal = sum(weekEntries);
  const total = sum(clean);
  const dailyPlan = plan && typeof plan.daily === 'number' ? plan.daily : null;
  const weeklyPlan = plan && typeof plan.weekly === 'number' ? plan.weekly : null;

  return {
    categories: CATEGORIES,
    byCategory,
    total,
    count: clean.length,
    isEmpty: clean.length === 0,
    today,
    weekStart,
    weekEndNote: addWeekEnd(weekStart),
    todayTotal,
    weekTotal,
    todayEntries,
    weekEntries,
    daily: planSide(todayTotal, dailyPlan),
    weekly: planSide(weekTotal, weeklyPlan),
    shares: CATEGORIES.map((category) => ({
      category,
      amount: byCategory[category],
      percent: total > 0 ? (byCategory[category] / total) * 100 : 0
    }))
  };
}

function addWeekEnd(weekStart) {
  const [y, m, d] = weekStart.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + 6);
  return dt.toISOString().slice(0, 10);
}

const api = {
  CATEGORIES,
  gcd,
  ratioPair,
  sanitizeExpenses,
  summarizeExpenses
};

if (typeof window !== 'undefined') {
  window.ExpenseAnalytics = api;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
}
