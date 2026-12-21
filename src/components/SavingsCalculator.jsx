import { useEffect, useState } from 'react';
import { api } from '../lib/engines';
import { formatPeso, readNumber } from '../lib/format';
import { Field, Fold, Screen } from './ui';

const DEFAULTS = { initial: '100', base: '20', step: '5', days: '5' };

function depositPreview(baseRaw, stepRaw, daysRaw) {
  const base = readNumber(baseRaw);
  const step = readNumber(stepRaw);
  const days = readNumber(daysRaw);
  if (!Number.isFinite(base) || base < 0 || !Number.isFinite(step) || step < 0) {
    return 'Enter a base deposit and an extra of zero or more to see the first days.';
  }
  if (!Number.isInteger(days) || days < 0) {
    return 'Number of days needs to be a whole number, 0 or more.';
  }
  if (days === 0) return 'Day 0 keeps only your starting savings. Nothing is added yet.';
  const sample = Math.min(days, 3);
  const res = api.recursion.runRecursionAndInductionEngine(sample, 0, base, step);
  if (!res.valid) return '';
  const bits = res.schedule
    .filter((row) => row.day > 0)
    .map((row) => `day ${row.day} adds ${formatPeso(row.depositToday)}`);
  return `With these amounts, ${bits.join(', ')}.`;
}

function visibleRows(schedule) {
  if (schedule.length <= 25) return schedule.map((row) => ({ type: 'row', row }));
  const items = [];
  schedule.forEach((row, index) => {
    if (index > 15 && index < schedule.length - 5) {
      if (index === 16) items.push({ type: 'gap', count: schedule.length - 20 });
      return;
    }
    items.push({ type: 'row', row });
  });
  return items;
}

export function SavingsCalculator() {
  const [fields, setFields] = useState(DEFAULTS);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  function execute(next = fields) {
    const res = api.recursion.runRecursionAndInductionEngine(
      readNumber(next.days),
      readNumber(next.initial),
      readNumber(next.base),
      readNumber(next.step)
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
    execute(DEFAULTS);
    // The class example should be on screen at first paint's effect, before any edit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function update(key, value) {
    const next = { ...fields, [key]: value };
    setFields(next);
    execute(next);
  }

  function apply(next) {
    setFields(next);
    execute(next);
  }

  const proof = result?.proofDetails;

  return (
    <Screen
      id="savings"
      kicker="Start here"
      title="Savings Calculator"
      problem="Save a base amount each day, add a little more on day n, and check that the shortcut matches the day-by-day total."
    >
      <div className="work">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                execute();
              }}
            >
              <fieldset>
                <legend>Inputs</legend>
                <div className="fields">
                  <Field id="rec-initial" label="Starting savings (S₀)" hint="Money already saved before day 1. On day 0 this is the whole total.">
                    <input id="rec-initial" inputMode="decimal" value={fields.initial} aria-describedby="rec-initial-hint" onChange={(event) => update('initial', event.target.value)} />
                  </Field>
                  <Field id="rec-base" label="Daily base deposit (B)" hint="The amount you put in every saving day, before any extra.">
                    <input id="rec-base" inputMode="decimal" value={fields.base} aria-describedby="rec-base-hint" onChange={(event) => update('base', event.target.value)} />
                  </Field>
                  <Field id="rec-step" label="Extra added each day (d)" hint="Day 1 you save B + d, day 2 you save B + 2d, day 3 you save B + 3d. With the class numbers that is ₱25, ₱30, ₱35.">
                    <input id="rec-step" inputMode="decimal" value={fields.step} aria-describedby="rec-step-hint" onChange={(event) => update('step', event.target.value)} />
                  </Field>
                  <Field
                    id="rec-days"
                    label="Number of days (n)"
                    hint="How many days the plan runs. Use 0 to check the starting amount only. The trace stops at 365 days."
                    tip="Day 0 is only your starting savings. Each later day adds the base deposit plus the extra times the day number."
                  >
                    <input id="rec-days" inputMode="numeric" value={fields.days} aria-describedby="rec-days-hint" onChange={(event) => update('days', event.target.value)} />
                  </Field>
                  <p className="meaning" data-testid="deposit-preview">{depositPreview(fields.base, fields.step, fields.days)}</p>
                </div>
              </fieldset>
              <div className="actions">
                <button type="submit" className="btn btn-primary btn-go" id="btn-exec-recursion">
                  Execute
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => apply(DEFAULTS)}>
                  Preset: 5-day week
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => apply({ initial: '50', base: '20', step: '5', days: '0' })}>
                  Preset: n = 0
                </button>
                <button type="button" className="btn btn-danger" onClick={() => apply({ ...fields, days: '-3' })}>
                  Try a bad number of days (−3)
                </button>
              </div>
            </form>

            <div>
              {error ? (
                <p className="error" role="alert" data-testid="rec-error">{error}</p>
              ) : null}
              {result ? (
                <div data-testid="rec-results">
                  <h3>Results</h3>
                  <div className="stat-row">
                    <div className="stat">
                      <p className="stat-label">Recursive S(n)</p>
                      <p className="stat-value" data-testid="rec-total">{formatPeso(result.recursiveTotal)}</p>
                      <p className="stat-note">S(n) = S(n − 1) + (B + d·n)</p>
                    </div>
                    <div className="stat">
                      <p className="stat-label">Closed form</p>
                      <p className="stat-value" data-testid="ind-total">{formatPeso(result.inductionTotal)}</p>
                      <p className="stat-note">S₀ + nB + d·n(n+1)/2</p>
                    </div>
                  </div>
                  <p className={result.isProvenEqual ? 'proven' : 'error'} data-testid="proof-badge">
                    {result.isProvenEqual
                      ? '✓ PROVEN EQUAL: Recursive Output === Mathematical Induction Formula'
                      : '✗ Mismatch Detected'}
                  </p>
                </div>
              ) : null}
              <Fold title="Explanation, formula, and day-by-day trace">
                <h2>Explanation</h2>
                <p>
                  S(0) = S₀. For n ≥ 1, S(n) = S(n − 1) + (B + d·n). Induction proves S(n) = S₀ + nB + d·n(n+1)/2 for every whole number n ≥ 0.
                </p>
                {result && proof ? (
                  <div className="formula" data-testid="rec-explanation">
                    <p>
                      <strong>Substitution.</strong> n = {result.inputs.n}, S₀ = {result.inputs.initialSavings}, B = {result.inputs.baseDaily}, d = {result.inputs.dailyIncrement}.
                    </p>
                    <p>
                      <code>
                        S({result.inputs.n}) = {result.inputs.initialSavings} + {proof.baseContribution} + {result.inputs.dailyIncrement} × {proof.triangularNumber} = {formatPeso(result.inductionTotal)}
                      </code>
                    </p>
                    <p>
                      <strong>Inductive step.</strong> At k = {proof.inductiveCheckK}, S(k) = {formatPeso(proof.sk)}. Adding the next deposit {formatPeso(proof.nextDeposit)} gives {formatPeso(proof.skPlus1FromHypothesis)}, which matches the closed form S({proof.inductiveCheckK + 1}) = {formatPeso(proof.skPlus1FromClosedForm)}.
                    </p>
                  </div>
                ) : null}
                {result ? (
                  <div className="table-scroll">
                    <table>
                      <caption>Day-by-day recursive trace, from the base case to day n</caption>
                      <thead>
                        <tr>
                          <th>Saving day</th>
                          <th>Deposit added</th>
                          <th>Recursive step</th>
                          <th>Total S(n)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleRows(result.schedule).map((item) => (
                          item.type === 'gap' ? (
                            <tr key="gap">
                              <td colSpan={4} className="muted-cell">… {item.count} intermediate calls executed …</td>
                            </tr>
                          ) : (
                            <tr key={item.row.day} data-testid="trace-row">
                              <td>Day {item.row.day}</td>
                              <td>{item.row.day === 0 ? '— (initial)' : `+${formatPeso(item.row.depositToday)}`}</td>
                              <td><code>{item.row.formulaText}</code></td>
                              <td><strong>{formatPeso(item.row.totalSavings)}</strong></td>
                            </tr>
                          )
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </Fold>
            </div>
          </div>
    </Screen>
  );
}
