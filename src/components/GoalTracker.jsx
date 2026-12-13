import { useLayoutEffect, useRef, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import gsap from 'gsap';
import { api } from '../lib/engines';
import { formatPeso, formatPct, readNumber } from '../lib/format';
import { loadJSON, removeJSON, saveJSON } from '../lib/storage';
import { useReducedMotion } from '../lib/motion';
import { Field } from './ui';

const EMPTY = {
  target: '',
  current: '',
  frequency: 'daily',
  flatAmount: '',
  stepBase: '',
  stepIncrement: '',
};

const EXAMPLE = {
  target: '275',
  current: '100',
  frequency: 'daily',
  flatAmount: '20',
  stepBase: '20',
  stepIncrement: '5',
};

function projectFrom(fields) {
  return api.goals.projectStrategies(
    api.recursion.computeSavingsByInductionFormula,
    {
      target: readNumber(fields.target),
      current: readNumber(fields.current),
      frequency: fields.frequency,
      flatAmount: readNumber(fields.flatAmount),
      stepBase: readNumber(fields.stepBase),
      stepIncrement: readNumber(fields.stepIncrement),
    },
    api.recursion.runRecursionAndInductionEngine
  );
}

function periodLabel(strategy) {
  if (!strategy?.reachable) return 'Does not reach the target';
  const noun = strategy.periods === 1 ? strategy.unit : `${strategy.unit}s`;
  return `${strategy.periods} ${noun}`;
}

function finishDate(strategy) {
  if (!strategy?.reachable) return null;
  const today = api.dates.localISODate();
  const days = strategy.unit === 'week' ? strategy.periods * 7 : strategy.periods;
  return api.dates.isoAddDays(today, days);
}

const PACE = {
  step: 'The step-up series reaches the target in fewer deposits.',
  flat: 'The flat deposit reaches the target in fewer deposits.',
  tie: 'Both strategies reach the target in the same number of deposits.',
  neither: 'Neither strategy reaches the target with these amounts.',
  weekly: 'Weekly mode uses the closed form with d = 0, counted in weeks. Switch to daily to compare the step-up series.',
};

export function GoalTracker() {
  const stored = loadJSON('goal', null);
  const [fields, setFields] = useState(stored || EMPTY);
  const [started, setStarted] = useState(Boolean(stored));
  const [result, setResult] = useState(() => (stored ? projectFrom(stored) : null));
  const [note, setNote] = useState('');
  const reduced = useReducedMotion();

  function commit(next, persist) {
    setFields(next);
    setStarted(true);
    const output = projectFrom(next);
    setResult(output);
    if (persist && output.ok) {
      setNote(saveJSON('goal', next) ? '' : 'This browser blocked saving. The projection is on screen only.');
    }
    return output;
  }

  function update(key, value) {
    const next = { ...fields, [key]: value };
    setFields(next);
    if (!started) return;
    const output = projectFrom(next);
    setResult(output);
    if (output.ok) saveJSON('goal', next);
  }

  function clearGoal() {
    removeJSON('goal');
    setFields(EMPTY);
    setResult(null);
    setStarted(false);
    setNote('');
  }

  return (
    <section className="section" id="goals">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Goal Tracker</p>
          <h2>Savings goal tracker and projection</h2>
          <p className="kicker">Problem</p>
          <p>
            How many deposits until you hit a target, and is a flat amount faster or slower than the step-up series S(n) = S₀ + nB + d·n(n+1)/2?
          </p>
        </header>
        <div className="tool">
          <div className="tool-grid">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                commit(fields, true);
              }}
            >
              <fieldset>
                <legend>Inputs</legend>
                <Tabs.Root value={fields.frequency} onValueChange={(value) => update('frequency', value)}>
                  <Tabs.List className="tabs" aria-label="Contribution frequency">
                    <Tabs.Trigger className="tab" value="daily">Daily</Tabs.Trigger>
                    <Tabs.Trigger className="tab" value="weekly">Weekly</Tabs.Trigger>
                  </Tabs.List>
                </Tabs.Root>
                <div className="fields">
                  <Field id="goal-target" label="Target (₱)" hint="The amount you want saved.">
                    <input id="goal-target" inputMode="decimal" placeholder="e.g. 275" autoComplete="off" value={fields.target} aria-describedby="goal-target-hint" onChange={(event) => update('target', event.target.value)} />
                  </Field>
                  <Field id="goal-current" label="Current savings (₱)" hint="What is already set aside. This is not filled in for you.">
                    <input id="goal-current" inputMode="decimal" placeholder="e.g. 100" autoComplete="off" value={fields.current} aria-describedby="goal-current-hint" onChange={(event) => update('current', event.target.value)} />
                  </Field>
                  <Field id="goal-flat" label={fields.frequency === 'weekly' ? 'Weekly contribution (₱)' : 'Flat daily contribution (₱)'} hint="Same amount every period. The step d is 0.">
                    <input id="goal-flat" inputMode="decimal" placeholder="e.g. 20" autoComplete="off" value={fields.flatAmount} aria-describedby="goal-flat-hint" onChange={(event) => update('flatAmount', event.target.value)} />
                  </Field>
                  {fields.frequency === 'daily' ? (
                    <>
                      <Field id="goal-step-base" label="Step-up base B (₱)" hint="Deposit on day n is B + d·n.">
                        <input id="goal-step-base" inputMode="decimal" placeholder="e.g. 20" autoComplete="off" value={fields.stepBase} aria-describedby="goal-step-base-hint" onChange={(event) => update('stepBase', event.target.value)} />
                      </Field>
                      <Field id="goal-step-d" label="Step-up increment d (₱)" hint="The same d used in the induction formula.">
                        <input id="goal-step-d" inputMode="decimal" placeholder="e.g. 5" autoComplete="off" value={fields.stepIncrement} aria-describedby="goal-step-d-hint" onChange={(event) => update('stepIncrement', event.target.value)} />
                      </Field>
                    </>
                  ) : null}
                </div>
              </fieldset>
              <div className="actions">
                <button type="submit" className="btn btn-primary" data-pulse>
                  Execute projection
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => commit(EXAMPLE, true)}>
                  Load the class example
                </button>
                <button type="button" className="btn btn-danger" onClick={clearGoal}>
                  Clear saved goal
                </button>
              </div>
              {note ? <p className="hint">{note}</p> : null}
            </form>

            <div>
              {result == null ? (
                <div className="empty" data-testid="goal-empty">
                  <h3>No goal on this device yet</h3>
                  <p>
                    Enter a target, what you have saved, and a contribution, then execute the projection. Nothing is stored until you do. The class example button uses S₀ = ₱100 and a ₱275 target so you can compare it with the calculator.
                  </p>
                </div>
              ) : null}
              {result && !result.ok ? <p className="error" role="alert">{result.error}</p> : null}
              {result?.ok ? (
                <GoalResult result={result} reduced={reduced} />
              ) : null}
            </div>
          </div>
          <div className="explanation">
            <h3>Explanation</h3>
            <p>
              Flat deposits are an arithmetic sequence with common difference 0, so the total is S₀ + nB. Step-up deposits are B + d, B + 2d, … which sum to nB + d·n(n+1)/2. Both totals are computed with the closed form from the induction module. When the horizon is 365 periods or fewer, that module also runs the recursive trace and checks that the two totals match.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function GoalResult({ result, reduced }) {
  const flatWhen = finishDate(result.flat);
  const stepWhen = result.step ? finishDate(result.step) : null;
  return (
    <div data-testid="goal-result">
      <h3>Results</h3>
      <p className="stat-label">Saved toward the target</p>
      <p className="stat-value" data-testid="goal-progress">{formatPct(result.percent)}</p>
      <div
        className="meter"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(result.percent)}
        aria-label="Percent of the savings target already saved"
      >
        <span style={{ width: `${Math.min(100, Math.max(0, result.percent))}%` }} />
      </div>
      <p className="stat-note">
        {formatPeso(result.current)} saved of {formatPeso(result.target)}. Still to go: {formatPeso(result.gap)}.
      </p>
      <p data-testid="goal-pace">{PACE[result.pace]}</p>
      <div className="stat-row">
        <StrategyStat title="Flat" strategy={result.flat} when={flatWhen} testId="goal-flat-periods" />
        {result.step ? (
          <StrategyStat title="Step-up" strategy={result.step} when={stepWhen} testId="goal-step-periods" />
        ) : null}
      </div>
      <SeriesChart flat={result.flat} step={result.step} reduced={reduced} />
    </div>
  );
}

function StrategyStat({ title, strategy, when, testId }) {
  return (
    <div className="stat">
      <p className="stat-label">{title}</p>
      <p className="stat-value" data-testid={testId}>{strategy.reachable ? strategy.periods : '—'}</p>
      <p className="stat-note">{periodLabel(strategy)}</p>
      {strategy.reachable ? <p className="stat-note">Total then: {formatPeso(strategy.total)}</p> : null}
      {when ? <p className="stat-note">If you start today: {when}</p> : null}
      {strategy.reason ? <p className="stat-note">{strategy.reason}</p> : null}
      {strategy.proof === 'checked' && strategy.provenEqual ? (
        <p className="stat-note">
          Recursive {formatPeso(strategy.recursiveTotal)} matches the closed form {formatPeso(strategy.inductionTotal)}.
        </p>
      ) : null}
      {strategy.proof === 'closed-form-only' && strategy.reachable ? (
        <p className="stat-note">
          Longer than 365 periods, so this line uses the closed form only. The induction proof already covers every n ≥ 0; the recursive trace stops at 365 to protect the call stack.
        </p>
      ) : null}
    </div>
  );
}

function SeriesChart({ flat, step, reduced }) {
  const ref = useRef(null);
  const lines = [
    flat?.reachable ? { name: 'Flat', color: '#1c1916', points: flat.series } : null,
    step?.reachable ? { name: 'Step-up', color: '#6f2232', points: step.series } : null,
  ].filter(Boolean);
  const signature = JSON.stringify(lines.map((line) => line.points));

  useLayoutEffect(() => {
    const paths = ref.current ? [...ref.current.querySelectorAll('path')] : [];
    const tweens = [];
    paths.forEach((path) => {
      const length = path.getTotalLength();
      if (reduced || length === 0) {
        path.style.strokeDasharray = 'none';
        path.style.strokeDashoffset = '0';
        return;
      }
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      tweens.push(gsap.to(path, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' }));
    });
    return () => tweens.forEach((tween) => tween.kill());
  }, [reduced, signature]);

  if (lines.length === 0) return null;
  const width = 640;
  const height = 200;
  const pad = { l: 8, r: 8, t: 12, b: 22 };
  const maxPeriod = Math.max(1, ...lines.flatMap((line) => line.points.map((point) => point.period)));
  const maxTotal = Math.max(1, ...lines.flatMap((line) => line.points.map((point) => point.total)));
  const innerW = width - pad.l - pad.r;
  const innerH = height - pad.t - pad.b;
  const place = (point) => {
    const x = pad.l + (point.period / maxPeriod) * innerW;
    const y = pad.t + innerH - (point.total / maxTotal) * innerH;
    return [x, y];
  };

  return (
    <div className="series">
      <svg ref={ref} className="chart" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        {lines.map((line) => {
          const coords = line.points.map(place);
          const d = coords.map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
          return (
            <g key={line.name}>
              <path d={d} fill="none" stroke={line.color} strokeWidth="2.5" />
              {coords.map(([x, y], index) => (
                <circle key={`${line.name}-${index}`} cx={x} cy={y} r="3" fill={line.color} />
              ))}
            </g>
          );
        })}
      </svg>
      <ul className="legend">
        {lines.map((line) => (
          <li key={line.name}>
            <span className="swatch" style={{ background: line.color }} />
            {line.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
