import { useMemo } from 'react';
import { BadgeCheck, CalendarDays, PiggyBank, Utensils } from 'lucide-react';
import { api } from '../lib/engines';
import { formatPeso } from '../lib/format';
import { CountUp } from './CountUp';

export function Features() {
  const worked = useMemo(() => api.recursion.runRecursionAndInductionEngine(5, 100, 20, 5), []);
  const routines = useMemo(
    () => api.combinatorics.evaluateDailyAllowanceFCP(
      150,
      40,
      api.catalog.meals,
      api.catalog.drinks,
      api.catalog.transports
    ),
    []
  );
  const choose = useMemo(() => api.combinatorics.computeCombinationsAndPermutations(5, 3), []);
  const chips = useMemo(
    () => api.combinatorics.generateSampleCombinations(api.catalog.DAY_LABELS.slice(0, 5), 3, 3),
    []
  );
  const tests = useMemo(() => api.tests.runOfficialTestSuite(), []);

  return (
    <section className="section" id="features">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Features</p>
          <h2>Four algorithms, one allowance.</h2>
          <p className="lede">Each preview is a live call. Change the inputs in the calculators and these same functions run again.</p>
        </header>
        <div className="feature-board">
          <article className="feature feature-savings" data-reveal>
            <div>
              <p className="kicker"><PiggyBank size={16} aria-hidden="true" /> Recursion and induction</p>
              <h3>Step-up savings</h3>
              <p>Today’s total is yesterday’s total plus B + d·n. The closed form is checked against that trace.</p>
              <a className="link" href="#savings">Open the calculator</a>
            </div>
            <div className="feature-figure" data-hover>
              <CountUp value={worked.recursiveTotal} kind="peso" className="num num-lg" testId="preview-savings" />
              <p>{worked.isProvenEqual ? 'PROVEN EQUAL' : 'Check the calculator'}</p>
            </div>
          </article>

          <article className="feature feature-budget" data-reveal>
            <p className="kicker"><Utensils size={16} aria-hidden="true" /> Counting principle</p>
            <h3>Daily routines</h3>
            <p className="equation" data-testid="preview-equation">
              {routines.counts.m} × {routines.counts.d} × {routines.counts.t}
            </p>
            <CountUp value={routines.counts.totalPossibleWays} className="num num-lg" testId="preview-ways" />
            <p data-testid="preview-fit">
              {routines.counts.affordableCount} of {routines.counts.totalPossibleWays} meet the {formatPeso(routines.maxSpendBudget)} cap
            </p>
            <a className="link" href="#budget">Open the planner</a>
          </article>

          <article className="feature feature-schedule" data-reveal>
            <p className="kicker"><CalendarDays size={16} aria-hidden="true" /> Combinations</p>
            <h3>Saving days</h3>
            <p data-testid="preview-counts">
              {choose.combinations} unordered · {choose.permutations} ordered
            </p>
            <div className="chips">
              {chips.map((chip) => (
                <span className="chip" key={chip.join('-')}>{`{ ${chip.join(', ')} }`}</span>
              ))}
            </div>
            <a className="link" href="#schedule">Open the schedule</a>
          </article>

          <article className="feature feature-verify" data-reveal>
            <div>
              <p className="kicker"><BadgeCheck size={16} aria-hidden="true" /> Rubric checks</p>
              <h3>Five live cases</h3>
              <p>Valid, different, minimum, large, and a boundary where r &gt; n. Status comes from running the suite.</p>
              <a className="link" href="#verification">Open verification</a>
            </div>
            <ol className="pass-row">
              {tests.map((row) => (
                <li key={row.id} data-testid={`preview-pass-${row.id}`}>
                  <span>{row.id}</span>
                  {row.statusText}
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
