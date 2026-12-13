// Side-effect imports. The algorithm files are plain scripts: they attach
// their API to window and also to module.exports for the Node tests.
// Their math is not rewritten here.
import '../../js/dates.js';
import '../../js/catalog.js';
import '../../js/recursion_induction.js';
import '../../js/combinatorics.js';
import '../../js/test_cases.js';
import '../../js/goal_projection.js';
import '../../js/expense_analytics.js';
import '../../js/literacy.js';

export const api = {
  dates: window.IskoDates,
  catalog: window.IskoCatalog,
  recursion: window.RecursionEngine,
  combinatorics: window.CombinatoricsEngine,
  tests: window.TestSuiteEngine,
  goals: window.GoalProjection,
  expenses: window.ExpenseAnalytics,
  literacy: window.Literacy,
};

if (!api.recursion || !api.combinatorics || !api.tests || !api.goals) {
  throw new Error('IskoSave algorithm modules did not load.');
}
