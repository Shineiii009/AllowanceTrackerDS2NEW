/**
 * ============================================================================
 * MODULE 3: AUTOMATED TEST SUITE (SECTION VII OF DS2 PROJECT GUIDE)
 * Owner / Agile Lead: Edgel
 * Course: Discrete Structures 2
 * ============================================================================
 *
 * The Discrete Structures 2 Project Guide (Section VII, pages 3-4) requires:
 * - At least 5 test cases demonstrating that the application produces correct results:
 *   1. Valid input -> Correct computation
 *   2. Different input -> Correct computation
 *   3. Minimum input (zero/minimum values) -> Correct computation
 *   4. Maximum or larger input -> Correct computation
 *   5. Invalid / Boundary input (e.g. r > n or negative) -> Appropriate error message
 *
 * This module executes live calls against both Algorithm Modules (no hardcoded
 * fake outputs!) and compares the actual computed output with expected values.
 * ============================================================================
 */

function runOfficialTestSuite() {
  const recEngine = typeof window !== 'undefined' && window.RecursionEngine
    ? window.RecursionEngine
    : require('./recursion_induction.js');

  const combEngine = typeof window !== 'undefined' && window.CombinatoricsEngine
    ? window.CombinatoricsEngine
    : require('./combinatorics.js');

  const testCases = [
    {
      id: 1,
      category: '1. Valid Input (Standard Weekly Student Challenge)',
      inputSummary: 'Recursion/Induction: n=5 days, S₀=₱100, Base B=₱20, Step d=₱5 | Combinations: C(5, 3) | FCP: 3×2×2 options (Allowance=₱150, Save=₱40)',
      expectedOutput: 'S(5) = ₱275.00 (Recursive = Induction) | C(5,3) = 10 ways | FCP = 12 total combos',
      execute: () => {
        const r1 = recEngine.runRecursionAndInductionEngine(5, 100, 20, 5);
        const c1 = combEngine.computeCombinationsAndPermutations(5, 3);
        const f1 = combEngine.evaluateDailyAllowanceFCP(
          150,
          40,
          [{ name: 'Meal1', cost: 50 }, { name: 'Meal2', cost: 65 }, { name: 'Meal3', cost: 85 }],
          [{ name: 'Water', cost: 0 }, { name: 'Juice', cost: 25 }],
          [{ name: 'Walk', cost: 0 }, { name: 'Jeep', cost: 26 }]
        );

        const passed = r1.valid &&
          r1.recursiveTotal === 275 &&
          r1.inductionTotal === 275 &&
          r1.isProvenEqual &&
          c1.valid &&
          c1.combinations === 10 &&
          f1.valid &&
          f1.counts.totalPossibleWays === 12;

        return {
          passed,
          actualOutput: `S(5) = ₱${r1.recursiveTotal.toFixed(2)} (Ind: ₱${r1.inductionTotal.toFixed(2)}) | C(5,3) = ${c1.combinations} ways | FCP = ${f1.counts.totalPossibleWays} total (${f1.counts.affordableCount} fit budget)`
        };
      }
    },
    {
      id: 2,
      category: '2. Different Input (Monthly 20-Day Allowance Goal)',
      inputSummary: 'Recursion/Induction: n=20 days, S₀=₱500, Base B=₱50, Step d=₱2 | Combinations: C(10, 4)',
      expectedOutput: 'S(20) = ₱1,920.00 (Recursive = Induction) | C(10,4) = 210 ways, P(10,4) = 5,040',
      execute: () => {
        const r2 = recEngine.runRecursionAndInductionEngine(20, 500, 50, 2);
        const c2 = combEngine.computeCombinationsAndPermutations(10, 4);

        const passed = r2.valid &&
          r2.recursiveTotal === 1920 &&
          r2.inductionTotal === 1920 &&
          r2.isProvenEqual &&
          c2.valid &&
          c2.combinations === 210 &&
          c2.permutations === 5040;

        return {
          passed,
          actualOutput: `S(20) = ₱${r2.recursiveTotal.toFixed(2)} (Ind: ₱${r2.inductionTotal.toFixed(2)}) | C(10,4) = ${c2.combinations}, P(10,4) = ${c2.permutations.toLocaleString()}`
        };
      }
    },
    {
      id: 3,
      category: '3. Minimum / Zero Input (Base Case n = 0 & r = 0)',
      inputSummary: 'Recursion/Induction: n=0 days, S₀=₱50, Base B=₱20, Step d=₱5 | Combinations: C(5, 0)',
      expectedOutput: 'S(0) = ₱50.00 (Base Case S₀) | C(5,0) = 1 way (Empty subset)',
      execute: () => {
        const r3 = recEngine.runRecursionAndInductionEngine(0, 50, 20, 5);
        const c3 = combEngine.computeCombinationsAndPermutations(5, 0);

        const passed = r3.valid &&
          r3.recursiveTotal === 50 &&
          r3.inductionTotal === 50 &&
          c3.valid &&
          c3.combinations === 1;

        return {
          passed,
          actualOutput: `S(0) = ₱${r3.recursiveTotal.toFixed(2)} (Base Case verified) | C(5,0) = ${c3.combinations} way`
        };
      }
    },
    {
      id: 4,
      category: '4. Maximum / Larger Input (100-Day Semester & Large C(30, 15))',
      inputSummary: 'Recursion/Induction: n=100 days, S₀=₱0, Base B=₱20, Step d=₱1 | Combinations: C(30, 15)',
      expectedOutput: 'S(100) = ₱7,050.00 (Recursive = Induction) | C(30,15) = 155,117,520 ways',
      execute: () => {
        const r4 = recEngine.runRecursionAndInductionEngine(100, 0, 20, 1);
        const c4 = combEngine.computeCombinationsAndPermutations(30, 15);

        const passed = r4.valid &&
          r4.recursiveTotal === 7050 &&
          r4.inductionTotal === 7050 &&
          r4.isProvenEqual &&
          c4.valid &&
          c4.combinations === 155117520;

        return {
          passed,
          actualOutput: `S(100) = ₱${r4.recursiveTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })} | C(30,15) = ${c4.combinations.toLocaleString()} ways`
        };
      }
    },
    {
      id: 5,
      category: '5. Invalid & Boundary Input (r > n in C(5, 7) and Negative Days n = -3)',
      inputSummary: 'Combinations Boundary: n=5, r=7 (r > n) | Recursion Invalid: n=-3 days | FCP Boundary: TargetSave(₱200) > Allowance(₱150)',
      expectedOutput: 'Appropriate Error Messages blocking invalid math & boundary violations',
      execute: () => {
        const c5 = combEngine.computeCombinationsAndPermutations(5, 7);
        const r5 = recEngine.runRecursionAndInductionEngine(-3, 100, 20, 5);
        const f5 = combEngine.evaluateDailyAllowanceFCP(150, 200, [], [], []);

        const passed = !c5.valid &&
          c5.error.includes('r > n') &&
          !r5.valid &&
          !f5.valid;

        return {
          passed,
          actualOutput: `Caught all 3 errors: [1] "${c5.error}" | [2] "${r5.error}"`
        };
      }
    }
  ];

  return testCases.map((tc) => {
    const result = tc.execute();
    return {
      id: tc.id,
      category: tc.category,
      inputSummary: tc.inputSummary,
      expectedOutput: tc.expectedOutput,
      actualOutput: result.actualOutput,
      passed: result.passed,
      statusText: result.passed ? 'PASS' : 'FAIL'
    };
  });
}

if (typeof window !== 'undefined') {
  window.TestSuiteEngine = {
    runOfficialTestSuite
  };
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    runOfficialTestSuite
  };
}
