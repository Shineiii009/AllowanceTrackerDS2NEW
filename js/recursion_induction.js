/**
 * ============================================================================
 * MODULE 1: RECURSIVE DEFINITIONS & MATHEMATICAL INDUCTION
 * Owner / Agile Lead: Edizon
 * Course: Discrete Structures 2
 * ============================================================================
 *
 * REAL-WORLD PROBLEM:
 * Students struggle to see how small daily allowance savings accumulate over
 * time, especially when they do a "Step-Up Savings Challenge" (saving a base
 * amount B every day, plus an extra step amount d for each consecutive day).
 *
 * MATHEMATICAL CONCEPT 1: RECURSIVE DEFINITION
 * Let S(n) be the total savings after day n.
 * - Base Case (Day 0):
 *     S(0) = S0  (Initial savings before starting the challenge)
 * - Recursive Step (for n >= 1):
 *     S(n) = S(n - 1) + (B + d * n)
 *     where:
 *       B = Fixed daily base savings from allowance (e.g., ₱20)
 *       d = Daily step-up increment (e.g., ₱5 extra per day)
 *       n = Current saving day (1, 2, 3, ..., N)
 *
 * MATHEMATICAL CONCEPT 2: MATHEMATICAL INDUCTION (PROVEN GROWTH FORMULA)
 * By Mathematical Induction, we prove that the recursive definition above
 * has the exact closed-form formula for any integer n >= 0:
 *     S(n) = S0 + (n * B) + d * [ n * (n + 1) / 2 ]
 *
 * Proof Sketch by Induction on n:
 * 1. Basis Step (n = 0):
 *    Closed form gives S(0) = S0 + 0*B + d*(0*1/2) = S0. Matches Base Case!
 * 2. Inductive Hypothesis (n = k):
 *    Assume S(k) = S0 + k*B + d * [ k(k + 1) / 2 ] holds for some k >= 0.
 * 3. Inductive Step (n = k + 1):
 *    From recursion: S(k + 1) = S(k) + B + d*(k + 1)
 *    Substitute S(k):
 *      S(k + 1) = [ S0 + k*B + d * k(k + 1)/2 ] + B + d*(k + 1)
 *      S(k + 1) = S0 + (k + 1)*B + d * (k + 1) * [ k/2 + 1 ]
 *      S(k + 1) = S0 + (k + 1)*B + d * [ (k + 1)(k + 2) / 2 ]
 *    Thus P(k + 1) is true! Q.E.D.
 * ============================================================================
 */

/**
 * Computes total savings on day n using a true Recursive Algorithm,
 * while also recording each day's trace for the UI table.
 *
 * @param {number} n - Number of saving days (integer >= 0)
 * @param {number} initialSavings - S0: Starting savings (number >= 0)
 * @param {number} baseDaily - B: Fixed base savings per day (number >= 0)
 * @param {number} dailyIncrement - d: Step-up increase per day (number >= 0)
 * @returns {number} Total savings S(n) computed recursively
 */
function computeSavingsRecursive(n, initialSavings, baseDaily, dailyIncrement) {
  // Base Case: n === 0
  if (n === 0) {
    return initialSavings;
  }
  // Recursive Step: S(n) = S(n - 1) + (B + d * n)
  const previousSavings = computeSavingsRecursive(n - 1, initialSavings, baseDaily, dailyIncrement);
  const todayDeposit = baseDaily + (dailyIncrement * n);
  return previousSavings + todayDeposit;
}

/**
 * Generates the full day-by-day recursive execution trace from Day 0 to Day n.
 *
 * @param {number} n
 * @param {number} initialSavings
 * @param {number} baseDaily
 * @param {number} dailyIncrement
 * @returns {Array<Object>} List of daily step objects
 */
function getRecursiveSavingsSchedule(n, initialSavings, baseDaily, dailyIncrement) {
  const schedule = [];
  for (let day = 0; day <= n; day++) {
    const totalAtDay = computeSavingsRecursive(day, initialSavings, baseDaily, dailyIncrement);
    const depositToday = day === 0 ? 0 : baseDaily + (dailyIncrement * day);
    const formulaText = day === 0
      ? `S(0) = ₱${initialSavings.toFixed(2)} (Base Case)`
      : `S(${day}) = S(${day - 1}) + (₱${baseDaily} + ₱${dailyIncrement}×${day}) = ₱${(totalAtDay - depositToday).toFixed(2)} + ₱${depositToday.toFixed(2)}`;

    schedule.push({
      day,
      depositToday,
      totalSavings: totalAtDay,
      formulaText
    });
  }
  return schedule;
}

/**
 * Computes total savings on day n using the Closed-Form Mathematical Induction Formula:
 * S(n) = S0 + n*B + d * [ n(n + 1) / 2 ]
 *
 * @param {number} n - Number of saving days
 * @param {number} initialSavings - S0
 * @param {number} baseDaily - B
 * @param {number} dailyIncrement - d
 * @returns {number} Total savings S(n) via closed-form formula
 */
function computeSavingsByInductionFormula(n, initialSavings, baseDaily, dailyIncrement) {
  const baseAccumulation = n * baseDaily;
  const triangularSum = (n * (n + 1)) / 2;
  const stepAccumulation = dailyIncrement * triangularSum;
  return initialSavings + baseAccumulation + stepAccumulation;
}

/**
 * Validates and executes both the Recursive Algorithm and the Mathematical Induction
 * formula, proving that both yield the exact same result for user inputs.
 *
 * @param {number} n
 * @param {number} initialSavings
 * @param {number} baseDaily
 * @param {number} dailyIncrement
 * @returns {Object} Validation status, recursive output, induction output, proof steps
 */
function runRecursionAndInductionEngine(n, initialSavings, baseDaily, dailyIncrement) {
  // Input Validation (Boundary & Invalid checks required by rubric)
  if (
    typeof n !== 'number' || isNaN(n) ||
    typeof initialSavings !== 'number' || isNaN(initialSavings) ||
    typeof baseDaily !== 'number' || isNaN(baseDaily) ||
    typeof dailyIncrement !== 'number' || isNaN(dailyIncrement)
  ) {
    return {
      valid: false,
      error: 'Invalid Input: All fields must be valid numeric values.'
    };
  }

  if (!Number.isInteger(n) || n < 0) {
    return {
      valid: false,
      error: 'Invalid Input: Number of saving days (n) must be a non-negative whole number (n ≥ 0).'
    };
  }

  if (n > 365) {
    return {
      valid: false,
      error: 'Boundary Limit: Please enter n ≤ 365 days (1 year) to keep the recursive call stack safe and fast.'
    };
  }

  if (initialSavings < 0 || baseDaily < 0 || dailyIncrement < 0) {
    return {
      valid: false,
      error: 'Invalid Input: Allowance amounts (Initial Savings, Base Daily Savings, Step-Up Increment) cannot be negative.'
    };
  }

  const recursiveTotal = computeSavingsRecursive(n, initialSavings, baseDaily, dailyIncrement);
  const inductionTotal = computeSavingsByInductionFormula(n, initialSavings, baseDaily, dailyIncrement);
  const schedule = getRecursiveSavingsSchedule(n, initialSavings, baseDaily, dailyIncrement);

  // Compare with tiny epsilon for floating point safety
  const isProvenEqual = Math.abs(recursiveTotal - inductionTotal) < 1e-9;

  // Also verify Inductive Step at k = n - 1 -> n (if n >= 1)
  const k = n > 0 ? n - 1 : 0;
  const sk = computeSavingsByInductionFormula(k, initialSavings, baseDaily, dailyIncrement);
  const nextDeposit = baseDaily + dailyIncrement * (k + 1);
  const skPlus1FromHypothesis = sk + nextDeposit;
  const skPlus1FromClosedForm = computeSavingsByInductionFormula(k + 1, initialSavings, baseDaily, dailyIncrement);

  return {
    valid: true,
    inputs: { n, initialSavings, baseDaily, dailyIncrement },
    recursiveTotal,
    inductionTotal,
    isProvenEqual,
    schedule,
    proofDetails: {
      baseCaseValue: initialSavings,
      triangularNumber: (n * (n + 1)) / 2,
      baseContribution: n * baseDaily,
      stepContribution: dailyIncrement * ((n * (n + 1)) / 2),
      inductiveCheckK: k,
      sk,
      nextDeposit,
      skPlus1FromHypothesis,
      skPlus1FromClosedForm
    }
  };
}

// Export for browser window and Node testing
if (typeof window !== 'undefined') {
  window.RecursionEngine = {
    computeSavingsRecursive,
    getRecursiveSavingsSchedule,
    computeSavingsByInductionFormula,
    runRecursionAndInductionEngine
  };
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    computeSavingsRecursive,
    getRecursiveSavingsSchedule,
    computeSavingsByInductionFormula,
    runRecursionAndInductionEngine
  };
}
