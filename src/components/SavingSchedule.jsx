import { useEffect, useState } from 'react';
import { api } from '../lib/engines';
import { formatInt, readNumber } from '../lib/format';
import { Field } from './ui';

function ordersOf(items) {
  if (items.length <= 1) return [items];
  return items.flatMap((item, index) => {
    const rest = items.filter((_, itemIndex) => itemIndex !== index);
    return ordersOf(rest).map((order) => [item, ...order]);
  });
}

export function SavingSchedule() {
  const [n, setN] = useState('5');
  const [r, setR] = useState('3');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  function execute(nextN = n, nextR = r) {
    const res = api.combinatorics.computeCombinationsAndPermutations(readNumber(nextN), readNumber(nextR));
    if (!res.valid) {
      setError(res.error);
      setResult(null);
      return;
    }
    setError('');
    setResult(res);
  }

  useEffect(() => {
    execute('5', '3');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function update(which, value) {
    const nextN = which === 'n' ? value : n;
    const nextR = which === 'r' ? value : r;
    if (which === 'n') setN(value);
    else setR(value);
    execute(nextN, nextR);
  }

  const labels = result ? api.catalog.DAY_LABELS.slice(0, result.n) : [];
  const samples = result && result.n <= 10 && result.r > 0
    ? api.combinatorics.generateSampleCombinations(labels, result.r, 15)
    : [];
  const orders = samples.length > 0 && result.r <= 3 ? ordersOf(samples[0]) : [];
  const factorialR = result && result.r <= 10 ? api.combinatorics.factorial(result.r) : null;

  return (
    <section className="section" id="schedule">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Saving Schedule</p>
          <h2>Choose r saving days out of n</h2>
          <p className="kicker">Problem</p>
          <p>
            If you only need to save on r of n school days, how many schedules can you choose, and how many are there when the order of those days is a ranking?
          </p>
        </header>
        <div className="tool">
          <div className="tool-grid">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                execute();
              }}
            >
              <fieldset>
                <legend>Inputs</legend>
                <div className="fields">
                  <Field id="comb-n" label="School days n" hint="For example, 5 weekdays.">
                    <input id="comb-n" inputMode="numeric" value={n} aria-describedby="comb-n-hint" onChange={(event) => update('n', event.target.value)} />
                  </Field>
                  <Field
                    id="comb-r"
                    label="Saving days r"
                    hint="Requires 0 ≤ r ≤ n."
                    tip="If r is greater than n, the algorithm stops. You cannot choose more saving days than days that exist."
                  >
                    <input id="comb-r" inputMode="numeric" value={r} aria-describedby="comb-r-hint" onChange={(event) => update('r', event.target.value)} />
                  </Field>
                </div>
              </fieldset>
              <div className="actions">
                <button type="submit" className="btn btn-primary" data-pulse id="btn-exec-comb">
                  Execute Combination C(n, r) &amp; Permutation P(n, r)
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => { setN('5'); setR('3'); execute('5', '3'); }}>
                  Preset: C(5, 3)
                </button>
                <button type="button" className="btn btn-danger" onClick={() => { setN('5'); setR('7'); execute('5', '7'); }}>
                  Test boundary r &gt; n
                </button>
              </div>
            </form>

            <div>
              {error ? <p className="error" role="alert" data-testid="comb-error">{error}</p> : null}
              {result ? (
                <div data-testid="comb-results">
                  <h3>Results</h3>
                  <div className="stat-row">
                    <div className="stat">
                      <p className="stat-label">Combinations · unordered</p>
                      <p className="stat-value" data-testid="comb-c">{formatInt(result.combinations)}</p>
                      <p className="stat-note">Sets of days. Order does not matter.</p>
                    </div>
                    <div className="stat">
                      <p className="stat-label">Permutations · ordered</p>
                      <p className="stat-value" data-testid="comb-p">{formatInt(result.permutations)}</p>
                      <p className="stat-note">Ranked tiers. Order matters.</p>
                    </div>
                  </div>
                  {samples.length > 0 ? (
                    <>
                      <p className="sample-title">Unordered schedules ({samples.length} of {formatInt(result.combinations)})</p>
                      <div className="chips">
                        {samples.map((sample) => (
                          <span className="chip" data-testid="combo-chip" key={sample.join('-')}>{`{ ${sample.join(', ')} }`}</span>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {result.r === 0 ? <p className="sample-title">r = 0 leaves one empty set.</p> : null}
                  {orders.length > 0 ? (
                    <>
                      <p className="sample-title">
                        The set {`{ ${samples[0].join(', ')} }`} written in every order. These {orders.length} lines are {result.r}!, not the full P({result.n}, {result.r}).
                      </p>
                      <div className="chips">
                        {orders.map((order) => (
                          <span className="chip chip-ordered" key={order.join('>')}>{order.join(' → ')}</span>
                        ))}
                      </div>
                    </>
                  ) : null}
                </div>
              ) : null}

              <div className="explanation">
                <h3>Explanation</h3>
                <p>
                  A combination is a subset: Monday, Wednesday, Friday is the same schedule as Friday, Wednesday, Monday. A permutation assigns those days to distinct tiers, so the order is a different plan. P(n, r) = C(n, r) × r! when both are defined.
                </p>
                {result ? (
                  <div className="formula" data-testid="comb-formula">
                    <p><code>{result.formulaText}</code></p>
                    <p><code>{result.permFormulaText}</code></p>
                    {factorialR != null ? (
                      <p data-testid="order-identity">
                        {formatInt(result.combinations)} × {result.r}! = {formatInt(result.combinations * factorialR)}. The algorithm’s P({result.n}, {result.r}) is {formatInt(result.permutations)}.
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
