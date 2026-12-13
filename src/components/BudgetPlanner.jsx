import { useEffect, useState } from 'react';
import { api } from '../lib/engines';
import { formatPeso, readNumber } from '../lib/format';
import { Field } from './ui';

function copyList(list) {
  return list.map((item) => ({ ...item }));
}

export function BudgetPlanner() {
  const [allowance, setAllowance] = useState('150');
  const [target, setTarget] = useState('40');
  const [meals, setMeals] = useState(() => copyList(api.catalog.meals));
  const [drinks, setDrinks] = useState(() => copyList(api.catalog.drinks));
  const [transports, setTransports] = useState(() => copyList(api.catalog.transports));
  const [draft, setDraft] = useState({ category: 'meal', name: '', cost: '' });
  const [formError, setFormError] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [filter, setFilter] = useState('all');

  function execute(next) {
    const res = api.combinatorics.evaluateDailyAllowanceFCP(
      readNumber(next.allowance),
      readNumber(next.target),
      next.meals,
      next.drinks,
      next.transports
    );
    if (!res.valid) {
      setError(res.error);
      setResult(null);
      return;
    }
    setError('');
    setResult(res);
  }

  useEffect(() => {
    execute({
      allowance: '150',
      target: '40',
      meals: copyList(api.catalog.meals),
      drinks: copyList(api.catalog.drinks),
      transports: copyList(api.catalog.transports),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function currentLists() {
    return { allowance, target, meals, drinks, transports };
  }

  function updateMoney(key, value) {
    const next = { ...currentLists(), [key]: value };
    if (key === 'allowance') setAllowance(value);
    else setTarget(value);
    execute(next);
  }

  function replace(category, list) {
    const next = { ...currentLists(), [category]: list };
    if (category === 'meals') setMeals(list);
    if (category === 'drinks') setDrinks(list);
    if (category === 'transports') setTransports(list);
    execute(next);
  }

  function addOption(event) {
    event.preventDefault();
    const name = draft.name.trim();
    const cost = readNumber(draft.cost);
    if (!name || !Number.isFinite(cost) || cost < 0) {
      setFormError('Enter a name and a cost of zero or more.');
      return;
    }
    setFormError('');
    const item = { name, cost };
    const key = draft.category === 'meal' ? 'meals' : draft.category === 'drink' ? 'drinks' : 'transports';
    const list = key === 'meals' ? meals : key === 'drinks' ? drinks : transports;
    replace(key, [...list, item]);
    setDraft({ ...draft, name: '', cost: '' });
  }

  function resetOptions() {
    const next = {
      allowance,
      target,
      meals: copyList(api.catalog.meals),
      drinks: copyList(api.catalog.drinks),
      transports: copyList(api.catalog.transports),
    };
    setMeals(next.meals);
    setDrinks(next.drinks);
    setTransports(next.transports);
    execute(next);
  }

  const rows = result
    ? [...result.affordableCombos, ...result.overBudgetCombos].filter((row) => {
      if (filter === 'meet') return row.meetsGoal;
      if (filter === 'over') return !row.meetsGoal;
      return true;
    })
    : [];

  return (
    <section className="section" id="budget">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Budget Planner</p>
          <h2>Daily routines by the counting principle</h2>
          <p className="kicker">Problem</p>
          <p>
            From every meal, drink, and commute you might pick today, how many routines leave enough of the allowance to hit a savings goal?
          </p>
        </header>
        <div className="tool">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              execute(currentLists());
            }}
          >
            <fieldset>
              <legend>Inputs</legend>
              <div className="fields fields-2">
                <Field id="fcp-allowance" label="Daily allowance (₱)" hint="Pocket money for the day.">
                  <input id="fcp-allowance" inputMode="decimal" value={allowance} aria-describedby="fcp-allowance-hint" onChange={(event) => updateMoney('allowance', event.target.value)} />
                </Field>
                <Field
                  id="fcp-target"
                  label="Target daily savings (₱)"
                  hint="Kept unspent today."
                  tip="The cap is allowance minus this goal. A routine meets the goal when meal + drink + transport is at most that cap."
                >
                  <input id="fcp-target" inputMode="decimal" value={target} aria-describedby="fcp-target-hint" onChange={(event) => updateMoney('target', event.target.value)} />
                </Field>
              </div>
            </fieldset>

            <div className="cat-grid">
              <Category title={`Meals (${meals.length})`} items={meals} onRemove={(index) => replace('meals', meals.filter((_, i) => i !== index))} />
              <Category title={`Drinks (${drinks.length})`} items={drinks} onRemove={(index) => replace('drinks', drinks.filter((_, i) => i !== index))} />
              <Category title={`Transport (${transports.length})`} items={transports} onRemove={(index) => replace('transports', transports.filter((_, i) => i !== index))} />
            </div>

            <div className="add-bar">
              <label className="sr-only" htmlFor="fcp-new-category">Category</label>
              <select id="fcp-new-category" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })}>
                <option value="meal">Meal</option>
                <option value="drink">Drink</option>
                <option value="transport">Transport</option>
              </select>
              <label className="sr-only" htmlFor="fcp-new-name">Option name</label>
              <input id="fcp-new-name" value={draft.name} placeholder="Option name" onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
              <label className="sr-only" htmlFor="fcp-new-cost">Cost</label>
              <input id="fcp-new-cost" inputMode="decimal" value={draft.cost} placeholder="Cost (₱)" onChange={(event) => setDraft({ ...draft, cost: event.target.value })} />
              <button type="button" className="btn btn-ghost" onClick={addOption}>Add option</button>
            </div>
            {formError ? <p className="error" role="alert">{formError}</p> : null}

            <div className="actions">
              <button type="submit" className="btn btn-primary" data-pulse id="btn-exec-fcp">
                Execute Counting Principle Algorithm (m × d × t)
              </button>
              <button type="button" className="btn btn-ghost" onClick={resetOptions}>Reset campus options</button>
            </div>
          </form>

          {error ? <p className="error" role="alert" data-testid="fcp-error">{error}</p> : null}

          {result ? (
            <div data-testid="fcp-results">
              <h3>Results</h3>
              <div className="stat-row">
                <div className="stat">
                  <p className="stat-label">Total routines</p>
                  <p className="stat-value" data-testid="fcp-total">{result.counts.totalPossibleWays}</p>
                  <p className="stat-note" data-testid="fcp-formula">
                    {result.counts.m} meals × {result.counts.d} drinks × {result.counts.t} transports
                  </p>
                </div>
                <div className="stat">
                  <p className="stat-label">Within the cap</p>
                  <p className="stat-value" data-testid="fcp-affordable">{result.counts.affordableCount}</p>
                  <p className="stat-note">of {result.counts.totalPossibleWays} routines</p>
                  <p className="stat-note" data-testid="fcp-cap">Max spend {formatPeso(result.maxSpendBudget)}</p>
                </div>
              </div>
              <div className="filter-row" role="group" aria-label="Filter routines">
                {[
                  ['all', 'All'],
                  ['meet', 'Meets goal'],
                  ['over', 'Over budget'],
                ].map(([id, label]) => (
                  <button key={id} type="button" className="tab" aria-pressed={filter === id} onClick={() => setFilter(id)}>
                    {label}
                  </button>
                ))}
              </div>
              <div className="table-scroll">
                <table>
                  <caption>Every meal × drink × transport routine from the lists above</caption>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Meal</th>
                      <th>Drink</th>
                      <th>Transport</th>
                      <th>Spend</th>
                      <th>Saved</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, index) => (
                      <tr key={`${row.meal}-${row.drink}-${row.transport}`} className={row.meetsGoal ? 'meet' : undefined} data-testid="fcp-row">
                        <td>{index + 1}</td>
                        <td>{row.meal}</td>
                        <td>{row.drink}</td>
                        <td>{row.transport}</td>
                        <td>{formatPeso(row.totalCost)}</td>
                        <td>{formatPeso(row.actualSaved)}</td>
                        <td>{row.meetsGoal ? 'Meets goal' : 'Over budget'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          <div className="explanation">
            <h3>Explanation</h3>
            <p>
              By the fundamental counting principle, m meal choices, d drinks, and t commutes make m × d × t routines. A routine meets the goal when its cost is at most allowance − target savings.
            </p>
            {result ? <p className="formula"><code>{result.fcpFormulaText}</code></p> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function Category({ title, items, onRemove }) {
  return (
    <div className="cat">
      <h3>{title}</h3>
      <div className="chips">
        {items.map((item, index) => (
          <span className="option" key={`${item.name}-${index}`}>
            <span>{item.name}: {formatPeso(item.cost)}</span>
            <button type="button" onClick={() => onRemove(index)} aria-label={`Remove ${item.name}`}>×</button>
          </span>
        ))}
      </div>
    </div>
  );
}
