import { useMemo, useState } from 'react';
import { api } from '../lib/engines';
import { formatPct, formatPeso, readNumber } from '../lib/format';
import { loadJSON, removeJSON, saveJSON } from '../lib/storage';
import { Field } from './ui';

const LABELS = {
  food: 'Food',
  transportation: 'Transportation',
  'school supplies': 'School supplies',
  other: 'Other',
};

function loadPlan() {
  const plan = loadJSON('plan', null);
  if (!plan || typeof plan !== 'object') return { daily: null, weekly: null };
  return {
    daily: typeof plan.daily === 'number' ? plan.daily : null,
    weekly: typeof plan.weekly === 'number' ? plan.weekly : null,
  };
}

function parsePlan(raw) {
  if (String(raw).trim() === '') return { value: null };
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) {
    return { error: 'A plan must be blank or a number that is at least zero.' };
  }
  return { value };
}

export function Expenses() {
  const today = api.dates.localISODate();
  const [entries, setEntries] = useState(() => api.expenses.sanitizeExpenses(loadJSON('expenses', [])));
  const [plan, setPlan] = useState(loadPlan);
  const [draft, setDraft] = useState({ category: 'food', amount: '', note: '', date: today });
  const [planDraft, setPlanDraft] = useState(() => {
    const saved = loadPlan();
    return {
      daily: saved.daily == null ? '' : String(saved.daily),
      weekly: saved.weekly == null ? '' : String(saved.weekly),
    };
  });
  const [error, setError] = useState('');
  const [planError, setPlanError] = useState('');
  const [filter, setFilter] = useState('all');

  const summary = useMemo(
    () => api.expenses.summarizeExpenses(entries, plan, today, api.dates.mondayOf),
    [entries, plan, today]
  );

  function addExpense(event) {
    event.preventDefault();
    const amount = readNumber(draft.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Enter an amount greater than zero.');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.date)) {
      setError('Choose a valid date.');
      return;
    }
    const entry = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      category: draft.category,
      amount,
      note: draft.note.trim().slice(0, 80),
      date: draft.date,
    };
    const next = [entry, ...entries];
    setEntries(next);
    setError(saveJSON('expenses', next) ? '' : 'This browser blocked saving. The entry is on screen only.');
    setDraft({ ...draft, amount: '', note: '' });
  }

  function removeEntry(id) {
    const next = entries.filter((entry) => entry.id !== id);
    setEntries(next);
    saveJSON('expenses', next);
  }

  function savePlan(event) {
    event.preventDefault();
    const daily = parsePlan(planDraft.daily);
    const weekly = parsePlan(planDraft.weekly);
    if (daily.error || weekly.error) {
      setPlanError(daily.error || weekly.error);
      return;
    }
    const next = { daily: daily.value, weekly: weekly.value };
    setPlan(next);
    setPlanError(saveJSON('plan', next) ? '' : 'This browser blocked saving the plan.');
  }

  function clearAll() {
    removeJSON('expenses');
    removeJSON('plan');
    setEntries([]);
    setPlan({ daily: null, weekly: null });
    setPlanDraft({ daily: '', weekly: '' });
    setFilter('all');
    setError('');
    setPlanError('');
  }

  const visible = filter === 'all' ? entries : entries.filter((entry) => entry.category === filter);
  const showAnalytics = entries.length > 0 || plan.daily != null || plan.weekly != null;

  return (
    <section className="section" id="expenses">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Expenses</p>
          <h2>Expense breakdown and analytics</h2>
          <p className="kicker">Problem</p>
          <p>
            Where did today’s allowance go, and how does that spending compare with the plan you actually set? Percentages and ratios are computed from recorded entries.
          </p>
        </header>
        <div className="tool">
          {entries.length === 0 && plan.daily == null && plan.weekly == null ? (
            <div className="empty" data-testid="expense-empty">
              <h3>No expenses recorded</h3>
              <p>
                Add a food, transportation, school supply, or other cost. Summaries stay empty until an entry or a plan exists. Nothing on this page is sample history.
              </p>
            </div>
          ) : null}

          <form className="stack" onSubmit={addExpense}>
            <fieldset>
              <legend>Inputs · record an expense</legend>
              <div className="fields fields-2">
                <Field id="exp-category" label="Category">
                  <select id="exp-category" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })}>
                    {api.expenses.CATEGORIES.map((category) => (
                      <option key={category} value={category}>{LABELS[category]}</option>
                    ))}
                  </select>
                </Field>
                <Field id="exp-amount" label="Amount (₱)" hint="Greater than zero.">
                  <input id="exp-amount" inputMode="decimal" autoComplete="off" placeholder="e.g. 50" value={draft.amount} aria-describedby="exp-amount-hint" onChange={(event) => setDraft({ ...draft, amount: event.target.value })} />
                </Field>
                <Field id="exp-date" label="Date">
                  <input id="exp-date" type="date" value={draft.date} onChange={(event) => setDraft({ ...draft, date: event.target.value })} />
                </Field>
                <Field id="exp-note" label="Note" hint="Optional. Up to 80 characters.">
                  <input id="exp-note" autoComplete="off" value={draft.note} aria-describedby="exp-note-hint" onChange={(event) => setDraft({ ...draft, note: event.target.value })} />
                </Field>
              </div>
            </fieldset>
            {error ? <p className="error" role="alert">{error}</p> : null}
            <div className="actions">
              <button type="submit" className="btn btn-primary" data-pulse>Add expense</button>
            </div>
          </form>

          <form className="stack" onSubmit={savePlan}>
            <fieldset>
              <legend>Inputs · planned allowance</legend>
              <div className="fields fields-2">
                <Field id="plan-daily" label="Planned daily allowance (₱)" hint="Leave blank if you do not want a daily comparison.">
                  <input id="plan-daily" inputMode="decimal" autoComplete="off" value={planDraft.daily} aria-describedby="plan-daily-hint" onChange={(event) => setPlanDraft({ ...planDraft, daily: event.target.value })} />
                </Field>
                <Field id="plan-weekly" label="Planned weekly allowance (₱)" hint="Monday through Sunday. Not forced to equal seven daily plans.">
                  <input id="plan-weekly" inputMode="decimal" autoComplete="off" value={planDraft.weekly} aria-describedby="plan-weekly-hint" onChange={(event) => setPlanDraft({ ...planDraft, weekly: event.target.value })} />
                </Field>
              </div>
            </fieldset>
            {planError ? <p className="error" role="alert">{planError}</p> : null}
            <div className="actions">
              <button type="submit" className="btn btn-ghost">Save plan</button>
              <button type="button" className="btn btn-danger" onClick={clearAll}>Clear expenses and plan</button>
            </div>
          </form>

          {showAnalytics ? (
            <div data-testid="expense-analytics">
              <h3>Results</h3>
              {entries.length === 0 ? (
                <p>No expenses recorded yet, so spent totals are {formatPeso(0)}.</p>
              ) : (
                <>
                  <p className="stat-label">Recorded total</p>
                  <p className="stat-value" data-testid="expense-total">{formatPeso(summary.total)}</p>
                  <div className="share-list">
                    {summary.shares.map((share) => {
                      const slug = share.category.replace(/\s+/g, '-');
                      return (
                        <button
                          key={share.category}
                          type="button"
                          className="share"
                          aria-pressed={filter === share.category}
                          data-testid={`share-${slug}`}
                          onClick={() => setFilter(filter === share.category ? 'all' : share.category)}
                        >
                          <span>{LABELS[share.category]}</span>
                          <span className="meter" aria-hidden="true">
                            <span style={{ width: `${share.percent}%` }} />
                          </span>
                          <span>{formatPeso(share.amount)}</span>
                          <span>{formatPct(share.percent)}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="hint">Select a category to filter the list. Percentages are shares of recorded spending.</p>
                </>
              )}

              <div className="stat-row">
                <PlanBlock
                  title="Today"
                  spent={summary.todayTotal}
                  side={summary.daily}
                  testPrefix="daily"
                  range={today}
                />
                <PlanBlock
                  title="This week"
                  spent={summary.weekTotal}
                  side={summary.weekly}
                  testPrefix="weekly"
                  range={`${summary.weekStart} to ${summary.weekEndNote}`}
                />
              </div>
            </div>
          ) : null}

          <div className="stack">
            <h3>Recorded entries</h3>
            {entries.length === 0 ? <p className="hint">The list is empty.</p> : null}
            {entries.length > 0 && visible.length === 0 ? <p>No entries in this category.</p> : null}
            <ul className="entry-list">
              {visible.map((entry) => (
                <li key={entry.id} data-testid="expense-row">
                  <div>
                    <strong>{LABELS[entry.category]}</strong>
                    <span> · {formatPeso(entry.amount)} · {entry.date}</span>
                    {entry.note ? <span> · {entry.note}</span> : null}
                  </div>
                  <button type="button" className="btn btn-ghost" onClick={() => removeEntry(entry.id)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="explanation">
            <h3>Explanation</h3>
            <p>
              Today is the sum of entries dated {today}. The week runs Monday {summary.weekStart} through Sunday {summary.weekEndNote}. Remaining allowance is planned minus spent. The percent used is spent ÷ planned. The ratio spent : remaining is those two amounts in lowest terms, using cents so a peso fraction does not drift.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanBlock({ title, spent, side, testPrefix, range }) {
  return (
    <div className="stat">
      <p className="stat-label">{title}</p>
      <p className="hint">{range}</p>
      <p>Spent {formatPeso(spent)}</p>
      {side.planned == null ? <p>No plan saved for this period.</p> : null}
      {side.planned != null ? (
        <>
          <p>Planned {formatPeso(side.planned)}</p>
          <p data-testid={`${testPrefix}-remaining`}>
            {side.over ? `Over plan by ${formatPeso(Math.abs(side.remaining))}` : `Remaining ${formatPeso(side.remaining)}`}
          </p>
          <p data-testid={`${testPrefix}-percent`}>
            {side.percent == null ? 'Percentage needs a plan above ₱0.' : `${formatPct(side.percent)} of the plan used.`}
          </p>
          {side.ratio ? <p data-testid={`${testPrefix}-ratio`}>Ratio spent : remaining = {side.ratio.text}</p> : null}
        </>
      ) : null}
    </div>
  );
}
