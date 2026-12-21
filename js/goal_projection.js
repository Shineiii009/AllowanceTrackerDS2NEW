/**
 * Savings goal projection.
 * Every total comes from computeSavingsByInductionFormula in
 * js/recursion_induction.js (the closed form proved by induction):
 *   S(n) = S0 + n·B + d·n(n+1)/2
 * Flat saving is that formula with d = 0. Step-up saving uses B and d.
 * This file only searches for the smallest n that reaches the target.
 */

const PERIOD_CAP = 20000;

function validateProjection(input) {
  const labels = [
    ['target', 'Target'],
    ['current', 'Current savings'],
    ['flatAmount', 'Contribution']
  ];
  if (input.frequency === 'daily') {
    labels.push(['stepBase', 'Step-up base'], ['stepIncrement', 'Step-up increment']);
  }
  for (const [key, label] of labels) {
    const value = input[key];
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      return { ok: false, error: `${label} must be a valid number.` };
    }
    if (value < 0) {
      return { ok: false, error: `${label} cannot be negative.` };
    }
  }
  if (input.target <= 0) {
    return { ok: false, error: 'Target must be greater than zero.' };
  }
  if (input.frequency !== 'daily' && input.frequency !== 'weekly') {
    return { ok: false, error: 'Choose a daily or weekly contribution.' };
  }
  return { ok: true };
}

function savingsCents(compute, n, S0, B, d) {
  return Math.round(compute(n, S0, B, d) * 100);
}

function smallestPeriod(compute, S0, B, d, target) {
  const targetCents = Math.round(target * 100);
  const at = (n) => savingsCents(compute, n, S0, B, d);
  if (at(0) >= targetCents) return 0;
  if (B === 0 && d === 0) return null;
  let hi = 1;
  while (at(hi) < targetCents) {
    if (hi > PERIOD_CAP) return null;
    const next = hi * 2;
    hi = next > PERIOD_CAP ? PERIOD_CAP : next;
    if (hi === PERIOD_CAP && at(hi) < targetCents) return null;
  }
  let lo = 0;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (at(mid) >= targetCents) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

function buildSeries(compute, S0, B, d, periods) {
  if (periods == null) return [];
  const steps = Math.min(periods, 36);
  const seen = new Set();
  const points = [];
  for (let i = 0; i <= steps; i += 1) {
    const period = steps === 0 ? 0 : Math.round((periods * i) / steps);
    if (seen.has(period)) continue;
    seen.add(period);
    points.push({ period, total: compute(period, S0, B, d) });
  }
  return points;
}

function describeStrategy(compute, runEngine, S0, B, d, target, unit) {
  const periods = smallestPeriod(compute, S0, B, d, target);
  if (periods == null) {
    return {
      reachable: false,
      periods: null,
      unit,
      total: null,
      series: [],
      proof: 'none',
      reason: 'This contribution never reaches the target. Raise the amount or the step.'
    };
  }
  const total = compute(periods, S0, B, d);
  const strategy = {
    reachable: true,
    periods,
    unit,
    total,
    series: buildSeries(compute, S0, B, d, periods),
    base: B,
    step: d,
    proof: 'closed-form-only',
    recursiveTotal: null,
    inductionTotal: null,
    provenEqual: null
  };
  if (typeof runEngine === 'function' && periods <= 365) {
    const proof = runEngine(periods, S0, B, d);
    strategy.proof = proof.valid ? 'checked' : 'closed-form-only';
    strategy.recursiveTotal = proof.valid ? proof.recursiveTotal : null;
    strategy.inductionTotal = proof.valid ? proof.inductionTotal : null;
    strategy.provenEqual = Boolean(proof.valid && proof.isProvenEqual);
  }
  return strategy;
}

function comparePace(flat, step) {
  if (!step) return 'weekly';
  if (!flat.reachable && !step.reachable) return 'neither';
  if (flat.reachable && !step.reachable) return 'flat';
  if (!flat.reachable && step.reachable) return 'step';
  if (flat.periods < step.periods) return 'flat';
  if (step.periods < flat.periods) return 'step';
  return 'tie';
}

function projectStrategies(compute, input, runEngine) {
  const check = validateProjection(input);
  if (!check.ok) return { ok: false, error: check.error };

  const { target, current, frequency, flatAmount } = input;
  const gap = Math.max(0, target - current);
  const percent = Math.min(100, (current / target) * 100);
  const flat = describeStrategy(
    compute,
    runEngine,
    current,
    flatAmount,
    0,
    target,
    frequency === 'weekly' ? 'week' : 'day'
  );
  const step = frequency === 'daily'
    ? describeStrategy(compute, runEngine, current, input.stepBase, input.stepIncrement, target, 'day')
    : null;

  return {
    ok: true,
    frequency,
    current,
    target,
    gap,
    percent,
    flat,
    step,
    pace: comparePace(flat, step)
  };
}

const api = {
  validateProjection,
  smallestPeriod,
  projectStrategies
};

if (typeof window !== 'undefined') {
  window.GoalProjection = api;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
}
