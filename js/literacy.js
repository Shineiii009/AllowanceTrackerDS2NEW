/**
 * Financial literacy questions.
 * Numeric answers are produced by RecursionEngine and CombinatoricsEngine
 * at the moment the question is built. They are not stored as fixed scores.
 */

const QUIZ_POINTS = 15;
const DAILY_POINTS = 25;

const BADGES = [
  { id: 'first-proof', name: 'First Proof', detail: 'Answer one question correctly.' },
  { id: 'counter', name: 'Counter', detail: 'Solve a counting question.' },
  { id: 'three-day', name: 'Three-Day Streak', detail: 'Complete the daily challenge on 3 days in a row.' },
  { id: 'century', name: 'Century', detail: 'Earn 100 XP.' },
  { id: 'perfect-paper', name: 'Perfect Paper', detail: 'Finish the quiz with no wrong attempts.' }
];

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function emptyProgress() {
  return {
    xp: 0,
    streak: 0,
    lastChallengeDate: null,
    completed: {},
    mistakes: {},
    correctCount: 0,
    countingCorrect: 0,
    perfectQuiz: false
  };
}

function nextStreak(previous, today) {
  if (!previous || !previous.lastDate) return 1;
  if (previous.lastDate === today) return previous.streak;
  const [y, m, d] = previous.lastDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + 1);
  const nextDay = dt.toISOString().slice(0, 10);
  if (today === nextDay) return previous.streak + 1;
  return 1;
}

function listEarnedBadges(progress) {
  const earned = [];
  if (progress.correctCount >= 1) earned.push('first-proof');
  if (progress.countingCorrect >= 1) earned.push('counter');
  if (progress.streak >= 3) earned.push('three-day');
  if (progress.xp >= 100) earned.push('century');
  if (progress.perfectQuiz) earned.push('perfect-paper');
  return earned;
}

function parseUserNumber(raw) {
  const cleaned = String(raw).trim().replace(/₱/g, '').replace(/,/g, '');
  if (cleaned === '') return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

function normalizeFraction(raw) {
  const match = String(raw).trim().match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (!match) return null;
  const numerator = Number(match[1]);
  const denominator = Number(match[2]);
  if (denominator === 0) return null;
  const divisor = gcd(numerator, denominator);
  const sign = numerator * denominator < 0 ? '-' : '';
  return `${sign}${Math.abs(numerator) / divisor}/${Math.abs(denominator) / divisor}`;
}

function checkAnswer(question, raw) {
  if (question.kind === 'choice') return String(raw).trim() === question.answer;
  if (question.kind === 'fraction') {
    const given = normalizeFraction(raw);
    if (!given) return false;
    return question.accept.some((choice) => normalizeFraction(choice) === given);
  }
  const value = parseUserNumber(raw);
  if (value == null) return false;
  return Math.abs(value - question.answer) < 1e-6;
}

function buildBank(recursion, combinatorics, catalog) {
  const proved = recursion.runRecursionAndInductionEngine(5, 100, 20, 5);
  const routines = combinatorics.evaluateDailyAllowanceFCP(
    150,
    40,
    catalog.meals,
    catalog.drinks,
    catalog.transports
  );
  const choose = combinatorics.computeCombinationsAndPermutations(5, 3);
  const boundary = combinatorics.computeCombinationsAndPermutations(5, 7);
  const favorable = routines.counts.affordableCount;
  const possible = routines.counts.totalPossibleWays;
  const divisor = gcd(favorable, possible);
  const simplified = `${favorable / divisor}/${possible / divisor}`;

  return [
    {
      id: 'induction-5',
      topic: 'Induction',
      kind: 'number',
      counting: false,
      prompt: 'Step-up savings use S(0) = ₱100 and S(n) = S(n − 1) + (₱20 + ₱5·n). What is S(5), in pesos?',
      answer: proved.inductionTotal,
      explanation: `The recursive total is ${proved.recursiveTotal} and the closed form is ${proved.inductionTotal}. ${proved.isProvenEqual ? 'The induction check marks them equal.' : 'The two methods do not match.'}`
    },
    {
      id: 'fcp-total',
      topic: 'Counting principle',
      kind: 'number',
      counting: true,
      prompt: `A campus day has ${catalog.meals.length} meals, ${catalog.drinks.length} drinks, and ${catalog.transports.length} commutes. How many routines are there?`,
      answer: routines.counts.totalPossibleWays,
      explanation: routines.fcpFormulaText
    },
    {
      id: 'fcp-cap',
      topic: 'Counting principle',
      kind: 'number',
      counting: true,
      prompt: `With a ₱150 allowance and a ₱40 savings goal, the cap is ₱${routines.maxSpendBudget}. How many of those routines cost at most the cap?`,
      answer: routines.counts.affordableCount,
      explanation: `${routines.counts.affordableCount} of ${routines.counts.totalPossibleWays} routines meet the cap. The algorithm checks every meal × drink × transport triple.`
    },
    {
      id: 'choose-days',
      topic: 'Combinations',
      kind: 'number',
      counting: true,
      prompt: 'Order does not matter. How many ways can you choose 3 saving days out of 5 school days?',
      answer: choose.combinations,
      explanation: choose.formulaText
    },
    {
      id: 'rank-days',
      topic: 'Permutations',
      kind: 'number',
      counting: true,
      prompt: 'Order matters (first, second, and third saving tier). How many ways can you rank 3 days out of 5?',
      answer: choose.permutations,
      explanation: choose.permFormulaText
    },
    {
      id: 'cap-probability',
      topic: 'Probability',
      kind: 'fraction',
      counting: true,
      prompt: 'One routine is picked at random from the full meal × drink × transport list, using the ₱110 cap. Write the probability it meets the cap, as a fraction in lowest terms.',
      answer: simplified,
      accept: [`${favorable}/${possible}`, simplified],
      explanation: `${favorable} favorable outcomes out of ${possible} equally likely routines. In lowest terms that is ${simplified}.`
    },
    {
      id: 'boundary-r',
      topic: 'Boundary',
      kind: 'choice',
      counting: false,
      prompt: 'A classmate asks for C(5, 7): choose 7 saving days out of 5. What should the algorithm do?',
      answer: boundary.valid ? 'value' : 'error',
      choices: [
        { id: 'value', label: 'Return a combination count' },
        { id: 'error', label: 'Reject it, because r > n' }
      ],
      explanation: boundary.valid
        ? 'The algorithm accepted C(5, 7) and returned a number.'
        : boundary.error
    }
  ];
}

function buildQuiz(recursion, combinatorics, catalog) {
  const questions = buildBank(recursion, combinatorics, catalog);
  return { questions, ids: questions.map((question) => question.id) };
}

function buildDailyChallenge(isoDate, recursion, combinatorics, catalog, dayOfYear) {
  const bank = buildBank(recursion, combinatorics, catalog);
  const index = ((dayOfYear(isoDate) % bank.length) + bank.length) % bank.length;
  const question = bank[index];
  return {
    ...question,
    id: `daily:${isoDate}`,
    sourceId: question.id,
    date: isoDate,
    daily: true
  };
}

function applyAnswer(progress, event) {
  const next = {
    ...progress,
    completed: { ...progress.completed },
    mistakes: { ...progress.mistakes }
  };
  if (next.completed[event.id]) {
    return { progress: next, awarded: 0, already: true, correct: true };
  }
  if (!event.correct) {
    next.mistakes[event.id] = true;
    return { progress: next, awarded: 0, already: false, correct: false };
  }
  const points = event.daily ? DAILY_POINTS : QUIZ_POINTS;
  next.completed[event.id] = true;
  next.xp += points;
  next.correctCount += 1;
  if (event.counting) next.countingCorrect += 1;
  if (event.daily && next.lastChallengeDate !== event.today) {
    next.streak = nextStreak(
      { streak: next.streak, lastDate: next.lastChallengeDate },
      event.today
    );
    next.lastChallengeDate = event.today;
  }
  if (event.quizIds && event.quizIds.length > 0) {
    const allCorrect = event.quizIds.every((id) => next.completed[id]);
    const noMistakes = event.quizIds.every((id) => !next.mistakes[id]);
    if (allCorrect && noMistakes) next.perfectQuiz = true;
  }
  return { progress: next, awarded: points, already: false, correct: true };
}

const api = {
  QUIZ_POINTS,
  DAILY_POINTS,
  BADGES,
  emptyProgress,
  nextStreak,
  listEarnedBadges,
  parseUserNumber,
  normalizeFraction,
  checkAnswer,
  buildQuiz,
  buildDailyChallenge,
  applyAnswer
};

if (typeof window !== 'undefined') {
  window.Literacy = api;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
}
