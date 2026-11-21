/**
 * ============================================================================
 * MODULE 4: UI CONTROLLER & EVENT HANDLERS
 * Owner / Agile Lead: Sydney
 * Course: Discrete Structures 2
 * ============================================================================
 * Connects user inputs in index.html to the mathematical engines:
 *   1. RecursionEngine (js/recursion_induction.js - Edizon)
 *   2. CombinatoricsEngine (js/combinatorics.js - Ashley)
 *   3. TestSuiteEngine (js/test_cases.js - Edgel)
 * ============================================================================
 */

// Default editable daily budget items for the Fundamental Counting Principle tool (PUP Sta. Mesa Iskolar Context)
let studentMeals = [
  { name: 'Teresa St. FEWA (Footlong Egg Wrap)', cost: 50 },
  { name: 'Lagoon / Linear Park Student Silog', cost: 65 },
  { name: 'Pureza / Teresa Budget Fast Food Meal', cost: 85 }
];

let studentDrinks = [
  { name: 'Refillable Tumbler Water', cost: 0 },
  { name: 'Lagoon Palamig / Buko Juice', cost: 20 },
  { name: 'Teresa Street Iced Coffee / Milk Tea', cost: 45 }
];

let studentTransports = [
  { name: 'Walk from Dorm / Teresa St.', cost: 0 },
  { name: 'Stop & Shop / Punta Jeepney (Roundtrip)', cost: 26 },
  { name: 'LRT-2 Pureza + Tricycle (Roundtrip)', cost: 50 }
];

/**
 * Formats a number as Philippine Peso currency (₱).
 */
function formatPeso(amount) {
  return '₱' + Number(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

/**
 * Executes Module 1: Recursive Savings & Mathematical Induction Proof
 */
function handleExecuteRecursion() {
  const initialSavings = parseFloat(document.getElementById('rec-initial').value);
  const baseDaily = parseFloat(document.getElementById('rec-base').value);
  const dailyIncrement = parseFloat(document.getElementById('rec-step').value);
  const daysRaw = Number(document.getElementById('rec-days').value);

  const errorBox = document.getElementById('rec-error');
  const resultsBox = document.getElementById('rec-results');

  const res = window.RecursionEngine.runRecursionAndInductionEngine(
    daysRaw,
    initialSavings,
    baseDaily,
    dailyIncrement
  );

  if (!res.valid) {
    errorBox.textContent = res.error;
    errorBox.classList.remove('hidden');
    resultsBox.classList.add('hidden');
    return;
  }

  errorBox.classList.add('hidden');
  resultsBox.classList.remove('hidden');

  // Populate summary cards
  document.getElementById('out-rec-total').textContent = formatPeso(res.recursiveTotal);
  document.getElementById('out-ind-total').textContent = formatPeso(res.inductionTotal);
  document.getElementById('out-proof-badge').textContent = res.isProvenEqual
    ? '✓ PROVEN EQUAL: Recursive Output === Mathematical Induction Formula'
    : '✗ Mismatch Detected';

  // Populate Step-by-Step Mathematical Induction Proof Explanation
  const { n } = res.inputs;
  const p = res.proofDetails;
  document.getElementById('out-induction-explanation').innerHTML = `
    <div class="proof-steps">
      <div class="proof-step">
        <strong>1. Recursive Definition:</strong><br/>
        <code>S(0) = ${formatPeso(initialSavings)}</code> (Base Case)<br/>
        <code>S(n) = S(n - 1) + (${formatPeso(baseDaily)} + ${formatPeso(dailyIncrement)} × n)</code> for <code>n ≥ 1</code>
      </div>
      <div class="proof-step">
        <strong>2. Closed-Form Formula (Proven by Mathematical Induction):</strong><br/>
        <code>S(n) = S₀ + n·B + d · [ n(n + 1) / 2 ]</code><br/>
        Substitute <code>n = ${n}</code>, <code>S₀ = ${initialSavings}</code>, <code>B = ${baseDaily}</code>, <code>d = ${dailyIncrement}</code>:<br/>
        <code>S(${n}) = ${initialSavings} + (${n} × ${baseDaily}) + ${dailyIncrement} × [ ${n}(${n} + 1) / 2 ]</code><br/>
        <code>S(${n}) = ${initialSavings} + ${p.baseContribution} + ${dailyIncrement} × ${p.triangularNumber} = <strong>${formatPeso(res.inductionTotal)}</strong></code>
      </div>
      <div class="proof-step">
        <strong>3. Inductive Step Verification (k = ${p.inductiveCheckK} → k + 1 = ${p.inductiveCheckK + 1}):</strong><br/>
        Assuming Inductive Hypothesis holds at <code>k = ${p.inductiveCheckK}</code>: <code>S(${p.inductiveCheckK}) = ${formatPeso(p.sk)}</code>.<br/>
        Adding Day <code>k + 1</code> deposit (<code>${formatPeso(p.nextDeposit)}</code>) gives <code>${formatPeso(p.skPlus1FromHypothesis)}</code>, which matches the closed-form formula <code>S(${p.inductiveCheckK + 1}) = ${formatPeso(p.skPlus1FromClosedForm)}</code>!
      </div>
    </div>
  `;

  // Populate Day-by-Day Recursive Trace Table
  const tbody = document.getElementById('rec-schedule-body');
  tbody.innerHTML = '';

  // If n is huge, show first 15 and last 5 rows so UI stays snappy
  const schedule = res.schedule;
  const shouldTruncate = schedule.length > 25;

  schedule.forEach((row, idx) => {
    if (shouldTruncate && idx > 15 && idx < schedule.length - 5) {
      if (idx === 16) {
        const trDots = document.createElement('tr');
        trDots.innerHTML = `<td colspan="4" class="text-center muted-cell">... (${schedule.length - 20} intermediate recursive calls executed) ...</td>`;
        tbody.appendChild(trDots);
      }
      return;
    }

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="day-pill">Day ${row.day}</span></td>
      <td>${row.day === 0 ? '— (Initial)' : '+' + formatPeso(row.depositToday)}</td>
      <td><code>${row.formulaText}</code></td>
      <td class="amount-col"><strong>${formatPeso(row.totalSavings)}</strong></td>
    `;
    tbody.appendChild(tr);
  });
}

/**
 * Renders the editable FCP option lists (Meals, Drinks, Transports)
 */
function renderFCPItemsList() {
  const renderList = (items, containerId) => {
    const el = document.getElementById(containerId);
    el.innerHTML = items
      .map((item) => `<span class="option-chip">${item.name}: <strong>₱${item.cost}</strong></span>`)
      .join('');
  };

  renderList(studentMeals, 'fcp-meals-list');
  renderList(studentDrinks, 'fcp-drinks-list');
  renderList(studentTransports, 'fcp-transports-list');
}

/**
 * Adds a custom budget option to Meals, Drinks, or Transports
 */
function handleAddFCPOption() {
  const category = document.getElementById('fcp-new-category').value;
  const nameInput = document.getElementById('fcp-new-name');
  const costInput = document.getElementById('fcp-new-cost');

  const name = nameInput.value.trim();
  const cost = parseFloat(costInput.value);

  if (!name || isNaN(cost) || cost < 0) {
    alert('Please enter a valid option name and a non-negative peso cost.');
    return;
  }

  const newItem = { name, cost };
  if (category === 'meal') studentMeals.push(newItem);
  else if (category === 'drink') studentDrinks.push(newItem);
  else if (category === 'transport') studentTransports.push(newItem);

  nameInput.value = '';
  costInput.value = '';
  renderFCPItemsList();
  handleExecuteFCP();
}

/**
 * Executes Module 2A: Fundamental Counting Principle (Daily Allowance Budget Combinations)
 */
function handleExecuteFCP() {
  const allowance = parseFloat(document.getElementById('fcp-allowance').value);
  const targetSave = parseFloat(document.getElementById('fcp-target-save').value);

  const errorBox = document.getElementById('fcp-error');
  const resultsBox = document.getElementById('fcp-results');

  const res = window.CombinatoricsEngine.evaluateDailyAllowanceFCP(
    allowance,
    targetSave,
    studentMeals,
    studentDrinks,
    studentTransports
  );

  if (!res.valid) {
    errorBox.textContent = res.error;
    errorBox.classList.remove('hidden');
    resultsBox.classList.add('hidden');
    return;
  }

  errorBox.classList.add('hidden');
  resultsBox.classList.remove('hidden');

  document.getElementById('out-fcp-total').textContent = `${res.counts.totalPossibleWays} Ways`;
  document.getElementById('out-fcp-Formula').textContent =
    `${res.counts.m} Meals × ${res.counts.d} Drinks × ${res.counts.t} Transports`;
  document.getElementById('out-fcp-affordable').textContent =
    `${res.counts.affordableCount} of ${res.counts.totalPossibleWays} Combos`;
  document.getElementById('out-fcp-max-budget').textContent =
    `Max Spend: ${formatPeso(res.maxSpendBudget)}`;

  const tbody = document.getElementById('fcp-combos-body');
  tbody.innerHTML = '';

  const allCombos = [...res.affordableCombos, ...res.overBudgetCombos];
  allCombos.forEach((c, idx) => {
    const tr = document.createElement('tr');
    tr.className = c.meetsGoal ? 'row-pass' : 'row-fail';
    tr.innerHTML = `
      <td>#${idx + 1}</td>
      <td>${c.meal}</td>
      <td>${c.drink}</td>
      <td>${c.transport}</td>
      <td><strong>${formatPeso(c.totalCost)}</strong></td>
      <td><strong>${formatPeso(c.actualSaved)}</strong></td>
      <td>
        <span class="status-pill ${c.meetsGoal ? 'pill-pass' : 'pill-fail'}">
          ${c.meetsGoal ? '✓ Meets Goal' : '✗ Over Budget'}
        </span>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

/**
 * Executes Module 2B: Combinations C(n, r) & Permutations P(n, r)
 */
function handleExecuteCombinations() {
  const n = Number(document.getElementById('comb-n').value);
  const r = Number(document.getElementById('comb-r').value);

  const errorBox = document.getElementById('comb-error');
  const resultsBox = document.getElementById('comb-results');

  const res = window.CombinatoricsEngine.computeCombinationsAndPermutations(n, r);

  if (!res.valid) {
    errorBox.textContent = res.error;
    errorBox.classList.remove('hidden');
    resultsBox.classList.add('hidden');
    return;
  }

  errorBox.classList.add('hidden');
  resultsBox.classList.remove('hidden');

  document.getElementById('out-comb-val').textContent = res.combinations.toLocaleString();
  document.getElementById('out-perm-val').textContent = res.permutations.toLocaleString();

  document.getElementById('out-comb-explanation').innerHTML = `
    <div class="proof-steps">
      <div class="proof-step">
        <strong>Combination Formula (Order Does NOT Matter — Choosing <code>r = ${r}</code> saving days out of <code>n = ${n}</code> school days):</strong><br/>
        <code>C(n, r) = n! / [ r! × (n - r)! ]</code><br/>
        <code>${res.formulaText} distinct saving schedules</code>
      </div>
      <div class="proof-step">
        <strong>Permutation Formula (Order DOES Matter — Assigning <code>r = ${r}</code> ranked saving priorities across <code>n = ${n}</code> days):</strong><br/>
        <code>P(n, r) = n! / (n - r)!</code><br/>
        <code>${res.permFormulaText} ordered arrangements</code>
      </div>
    </div>
  `;

  // Generate visual sample day combinations if n <= 10
  const sampleContainer = document.getElementById('comb-samples-box');
  if (n <= 10 && r > 0) {
    const defaultDayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Day8', 'Day9', 'Day10'];
    const labels = defaultDayNames.slice(0, n);
    const samples = window.CombinatoricsEngine.generateSampleCombinations(labels, r, 15);
    sampleContainer.innerHTML = `
      <p class="sample-title">Sample Generated Day-Combinations (showing ${samples.length} of ${res.combinations}):</p>
      <div class="chip-grid">
        ${samples.map((s) => `<span class="combo-chip">{ ${s.join(', ')} }</span>`).join('')}
      </div>
    `;
  } else if (r === 0) {
    sampleContainer.innerHTML = `<p class="sample-title">Subset for r = 0: <code>{ ∅ }</code> (1 way: choosing no saving days).</p>`;
  } else {
    sampleContainer.innerHTML = `<p class="sample-title">(${res.combinations.toLocaleString()} distinct combinations computed via factorial reduction).</p>`;
  }
}

/**
 * Executes Module 3: Official 5 Test Cases Runner (Section VII of PDF)
 */
function handleRunTestCases() {
  const results = window.TestSuiteEngine.runOfficialTestSuite();
  const tbody = document.getElementById('test-cases-body');
  tbody.innerHTML = '';

  results.forEach((tc) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>Test #${tc.id}</strong><br/><span class="muted-small">${tc.category}</span></td>
      <td><code>${tc.inputSummary}</code></td>
      <td>${tc.expectedOutput}</td>
      <td><code>${tc.actualOutput}</code></td>
      <td>
        <span class="status-pill ${tc.passed ? 'pill-pass' : 'pill-fail'}">
          ${tc.statusText}
        </span>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Initialize everything on page load
window.addEventListener('DOMContentLoaded', () => {
  renderFCPItemsList();

  document.getElementById('btn-exec-recursion').addEventListener('click', handleExecuteRecursion);
  document.getElementById('btn-exec-fcp').addEventListener('click', handleExecuteFCP);
  document.getElementById('btn-add-fcp-item').addEventListener('click', handleAddFCPOption);
  document.getElementById('btn-exec-comb').addEventListener('click', handleExecuteCombinations);
  document.getElementById('btn-run-tests').addEventListener('click', handleRunTestCases);

  // Quick preset buttons for Recursion
  document.getElementById('preset-rec-min').addEventListener('click', () => {
    document.getElementById('rec-initial').value = 50;
    document.getElementById('rec-base').value = 20;
    document.getElementById('rec-step').value = 5;
    document.getElementById('rec-days').value = 0;
    handleExecuteRecursion();
  });

  document.getElementById('preset-rec-std').addEventListener('click', () => {
    document.getElementById('rec-initial').value = 100;
    document.getElementById('rec-base').value = 20;
    document.getElementById('rec-step').value = 5;
    document.getElementById('rec-days').value = 5;
    handleExecuteRecursion();
  });

  document.getElementById('preset-rec-invalid').addEventListener('click', () => {
    document.getElementById('rec-days').value = -3;
    handleExecuteRecursion();
  });

  // Quick preset buttons for Combinations
  document.getElementById('preset-comb-std').addEventListener('click', () => {
    document.getElementById('comb-n').value = 5;
    document.getElementById('comb-r').value = 3;
    handleExecuteCombinations();
  });

  document.getElementById('preset-comb-boundary').addEventListener('click', () => {
    document.getElementById('comb-n').value = 5;
    document.getElementById('comb-r').value = 7;
    handleExecuteCombinations();
  });

  // Run initial default calculations so the user sees immediate live output
  handleExecuteRecursion();
  handleExecuteFCP();
  handleExecuteCombinations();
  handleRunTestCases();
});
