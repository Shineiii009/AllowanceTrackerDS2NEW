import { useMemo } from 'react';
import { api } from '../lib/engines';
import { formatPeso } from '../lib/format';

export function Education() {
  const proved = useMemo(() => api.recursion.runRecursionAndInductionEngine(5, 100, 20, 5), []);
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
  const sample = useMemo(
    () => api.combinatorics.generateSampleCombinations(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], 3, 1)[0],
    []
  );
  const passed = useMemo(() => api.tests.runOfficialTestSuite().filter((row) => row.passed).length, []);

  return (
    <section className="section" id="learn">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Educational value</p>
          <h2>The math is the product.</h2>
          <p className="lede">Short readings for the presentation. Every figure uses the same engines as the calculators.</p>
        </header>
        <div className="lessons">
          <article className="lesson" data-reveal>
            <div className="lesson-visual" aria-hidden="true">
              <p>S(0) = {formatPeso(proved.schedule[0].totalSavings)}</p>
              <p>S(5) = {formatPeso(proved.schedule[5].totalSavings)}</p>
              <p>d · n(n+1)/2</p>
            </div>
            <div>
              <p className="kicker">Induction</p>
              <h3>A closed form you can defend</h3>
              <p>
                Base case S(0) = S₀. Assume it holds at day k, then day k+1 adds B + d·(k+1) and lands on the same formula. For the class example both sides equal {formatPeso(proved.inductionTotal)}{proved.isProvenEqual ? ', so the check reads proven equal.' : '.'}
              </p>
            </div>
          </article>
          <article className="lesson" data-reveal>
            <div className="lesson-visual" aria-hidden="true">
              <p>{routines.counts.m} meals</p>
              <p>× {routines.counts.d} drinks</p>
              <p>× {routines.counts.t} rides</p>
              <p className="lesson-total">= {routines.counts.totalPossibleWays}</p>
            </div>
            <div>
              <p className="kicker">Fundamental counting principle</p>
              <h3>Independent choices multiply</h3>
              <p>
                One meal, one drink, and one commute. The product is {routines.counts.totalPossibleWays} routines. {routines.counts.affordableCount} of them cost at most {formatPeso(routines.maxSpendBudget)}.
              </p>
            </div>
          </article>
          <article className="lesson" data-reveal>
            <div className="lesson-visual" aria-hidden="true">
              <p>{`{ ${sample.join(', ')} }`}</p>
              <p>same set, any order</p>
            </div>
            <div>
              <p className="kicker">Combinations</p>
              <h3>Unordered saving days</h3>
              <p>
                C(5, 3) counts subsets. {`{ ${sample.join(', ')} }`} is one schedule, not six. The algorithm reports {choose.combinations} schedules.
              </p>
            </div>
          </article>
          <article className="lesson" data-reveal>
            <div className="lesson-visual" aria-hidden="true">
              <p>{sample.join(' → ')}</p>
              <p>ranked tiers</p>
            </div>
            <div>
              <p className="kicker">Permutations</p>
              <h3>Order becomes a tier</h3>
              <p>
                If the three days are first, second, and third priority, order matters. P(5, 3) = {choose.permutations}. That is C(5, 3) × 3!.
              </p>
            </div>
          </article>
          <article className="lesson" data-reveal>
            <div className="lesson-visual" aria-hidden="true">
              <p className="lesson-total">{passed} PASS</p>
              <p>live comparison</p>
            </div>
            <div>
              <p className="kicker">Algorithmic verification</p>
              <h3>Expected versus actual</h3>
              <p>
                Five cases call the modules and compare the returned values, including n = 0, a large n, and r &gt; n. A PASS is that comparison, not a stored grade. Right now {passed} of 5 pass.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
