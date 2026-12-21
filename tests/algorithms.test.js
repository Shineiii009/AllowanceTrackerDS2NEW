const test = require('node:test');
const assert = require('node:assert/strict');

const recursion = require('../js/recursion_induction.js');
const combinatorics = require('../js/combinatorics.js');
const suite = require('../js/test_cases.js');
const dates = require('../js/dates.js');
const catalog = require('../js/catalog.js');
const goals = require('../js/goal_projection.js');
const expenses = require('../js/expense_analytics.js');
const literacy = require('../js/literacy.js');

test('step-up defaults: recursion and induction both equal 275', () => {
  const result = recursion.runRecursionAndInductionEngine(5, 100, 20, 5);
  assert.equal(result.valid, true);
  assert.equal(result.recursiveTotal, 275);
  assert.equal(result.inductionTotal, 275);
  assert.equal(result.isProvenEqual, true);
  assert.deepEqual(
    result.schedule.map((row) => row.totalSavings),
    [100, 125, 155, 190, 230, 275]
  );
});

test('default campus routines: 3×3×3 = 27 and 12 meet the 110 cap', () => {
  const result = combinatorics.evaluateDailyAllowanceFCP(
    150,
    40,
    catalog.meals,
    catalog.drinks,
    catalog.transports
  );
  assert.equal(result.valid, true);
  assert.equal(result.counts.totalPossibleWays, 27);
  assert.equal(result.counts.affordableCount, 12);
  assert.equal(result.maxSpendBudget, 110);
});

test('saving days: C(5,3) = 10 and P(5,3) = 60', () => {
  const result = combinatorics.computeCombinationsAndPermutations(5, 3);
  assert.equal(result.valid, true);
  assert.equal(result.combinations, 10);
  assert.equal(result.permutations, 60);
  const chips = combinatorics.generateSampleCombinations(
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    3,
    15
  );
  assert.equal(chips.length, 10);
  assert.deepEqual(chips[0], ['Mon', 'Tue', 'Wed']);
});

test('official rubric suite: five passing cases', () => {
  const results = suite.runOfficialTestSuite();
  assert.equal(results.length, 5);
  results.forEach((row) => {
    assert.equal(row.passed, true, row.actualOutput);
    assert.equal(row.statusText, 'PASS');
  });
});

test('boundary r > n is rejected', () => {
  const result = combinatorics.computeCombinationsAndPermutations(5, 7);
  assert.equal(result.valid, false);
  assert.match(result.error, /r > n/);
});

test('goal projection compares flat and step-up with the closed form', () => {
  const result = goals.projectStrategies(
    recursion.computeSavingsByInductionFormula,
    {
      target: 275,
      current: 100,
      frequency: 'daily',
      flatAmount: 20,
      stepBase: 20,
      stepIncrement: 5
    },
    recursion.runRecursionAndInductionEngine
  );
  assert.equal(result.ok, true);
  assert.equal(result.flat.periods, 9);
  assert.equal(result.flat.total, 280);
  assert.equal(result.flat.provenEqual, true);
  assert.equal(result.step.periods, 5);
  assert.equal(result.step.total, 275);
  assert.equal(result.step.provenEqual, true);
  assert.equal(result.step.recursiveTotal, 275);
  assert.equal(result.pace, 'step');
});

test('goal projection rejects a zero contribution that cannot catch up', () => {
  const result = goals.projectStrategies(recursion.computeSavingsByInductionFormula, {
    target: 100,
    current: 0,
    frequency: 'weekly',
    flatAmount: 0,
    stepBase: 0,
    stepIncrement: 0
  });
  assert.equal(result.ok, true);
  assert.equal(result.flat.reachable, false);
});

test('expense week, percentage, and ratio come from recorded entries', () => {
  const summary = expenses.summarizeExpenses(
    [
      { category: 'food', amount: 50, date: '2026-12-13', note: 'FEWA' },
      { category: 'transportation', amount: 30, date: '2026-12-13', note: 'jeep' },
      { category: 'food', amount: 40, date: '2026-12-07', note: 'silog' },
      { category: 'other', amount: 99, date: '2026-12-06', note: 'outside week' }
    ],
    { daily: 150, weekly: 400 },
    '2026-12-13',
    dates.mondayOf
  );
  assert.equal(summary.todayTotal, 80);
  assert.equal(summary.weekTotal, 120);
  assert.equal(summary.total, 219);
  assert.equal(summary.daily.remaining, 70);
  assert.ok(Math.abs(summary.daily.percent - (80 / 150) * 100) < 1e-9);
  assert.equal(summary.daily.ratio.text, '8:7');
  assert.equal(dates.mondayOf('2026-12-13'), '2026-12-07');
});

test('empty expenses stay empty', () => {
  const summary = expenses.summarizeExpenses([], { daily: null, weekly: null }, '2026-12-13', dates.mondayOf);
  assert.equal(summary.isEmpty, true);
  assert.equal(summary.total, 0);
  assert.equal(summary.daily.planned, null);
});

test('literacy answers are computed from the engines', () => {
  const quiz = literacy.buildQuiz(recursion, combinatorics, catalog);
  const byId = Object.fromEntries(quiz.questions.map((question) => [question.id, question]));
  assert.equal(byId['induction-5'].answer, 275);
  assert.equal(byId['fcp-total'].answer, 27);
  assert.equal(byId['fcp-cap'].answer, 12);
  assert.equal(byId['choose-days'].answer, 10);
  assert.equal(byId['rank-days'].answer, 60);
  assert.equal(byId['cap-probability'].answer, '4/9');
  assert.equal(byId['boundary-r'].answer, 'error');
  assert.equal(literacy.checkAnswer(byId['induction-5'], '₱275.00'), true);
  assert.equal(literacy.checkAnswer(byId['cap-probability'], '12/27'), true);
  assert.equal(literacy.checkAnswer(byId['boundary-r'], 'error'), true);
  assert.equal(literacy.checkAnswer(byId['boundary-r'], 'value'), false);
});

test('rewards accumulate only from real correct answers', () => {
  let progress = literacy.emptyProgress();
  assert.deepEqual(literacy.listEarnedBadges(progress), []);

  const daily = literacy.buildDailyChallenge(
    '2026-12-13',
    recursion,
    combinatorics,
    catalog,
    dates.dayOfYear
  );
  const first = literacy.applyAnswer(progress, {
    id: daily.id,
    correct: true,
    daily: true,
    counting: daily.counting,
    today: '2026-12-13',
    quizIds: []
  });
  progress = first.progress;
  assert.equal(first.awarded, literacy.DAILY_POINTS);
  assert.equal(progress.streak, 1);

  const again = literacy.applyAnswer(progress, {
    id: daily.id,
    correct: true,
    daily: true,
    counting: false,
    today: '2026-12-13',
    quizIds: []
  });
  assert.equal(again.awarded, 0);
  assert.equal(again.progress.xp, progress.xp);

  const quiz = literacy.buildQuiz(recursion, combinatorics, catalog);
  quiz.questions.forEach((question) => {
    const applied = literacy.applyAnswer(progress, {
      id: question.id,
      correct: true,
      daily: false,
      counting: question.counting,
      today: '2026-12-13',
      quizIds: quiz.ids
    });
    progress = applied.progress;
  });
  assert.equal(progress.perfectQuiz, true);
  assert.ok(progress.xp >= 100);
  assert.ok(literacy.listEarnedBadges(progress).includes('century'));
  assert.ok(literacy.listEarnedBadges(progress).includes('perfect-paper'));
});

test('a wrong quiz attempt blocks the perfect-paper badge', () => {
  const quiz = literacy.buildQuiz(recursion, combinatorics, catalog);
  let progress = literacy.emptyProgress();
  progress = literacy.applyAnswer(progress, {
    id: quiz.ids[0],
    correct: false,
    daily: false,
    counting: false,
    today: '2026-12-13',
    quizIds: quiz.ids
  }).progress;
  quiz.ids.forEach((id) => {
    progress = literacy.applyAnswer(progress, {
      id,
      correct: true,
      daily: false,
      counting: true,
      today: '2026-12-13',
      quizIds: quiz.ids
    }).progress;
  });
  assert.equal(progress.perfectQuiz, false);
  assert.equal(literacy.listEarnedBadges(progress).includes('perfect-paper'), false);
});

test('streak resets when a day is skipped', () => {
  assert.equal(literacy.nextStreak({ streak: 2, lastDate: '2026-12-12' }, '2026-12-13'), 3);
  assert.equal(literacy.nextStreak({ streak: 2, lastDate: '2026-12-10' }, '2026-12-13'), 1);
  assert.equal(dates.isoAddDays('2026-12-13', 9), '2026-12-22');
});
