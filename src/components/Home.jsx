import { api } from '../lib/engines';
import { formatPeso } from '../lib/format';
import { COURSE, EXTRA } from '../navItems';

const BLURB = {
  savings: 'Step-up total, checked two ways.',
  budget: 'Meal × drink × ride routines that fit your cap.',
  schedule: 'How many ways to pick r saving days out of n.',
  verification: 'Five live tests, including a bad input.',
  goals: 'When a flat deposit or a step-up series hits your target.',
  expenses: 'What you actually spent, against a plan you set.',
  challenges: 'Short questions. XP only after a real correct answer.',
};

export function Home() {
  const worked = api.recursion.runRecursionAndInductionEngine(5, 100, 20, 5);

  return (
    <section className="screen home" id="home">
      <p className="kicker">PUP · Discrete Structures 2</p>
      <h1>IskoSave</h1>
      <p className="lede">
        Plan a student allowance, then check the total with the same math you can explain in class.
      </p>
      <p className="home-proof" data-testid="hero-agreement">
        The class example is already in Savings: recursive {formatPeso(worked.recursiveTotal)} and closed form {formatPeso(worked.inductionTotal)}
        {worked.isProvenEqual ? ' · PROVEN EQUAL' : ''}.
      </p>
      <h2>Start here</h2>
      <ul className="jumps">
        {COURSE.map((item) => (
          <li key={item.id}>
            <a href={item.href}>
              <strong>{item.label}</strong>
              <span>{BLURB[item.id]}</span>
            </a>
          </li>
        ))}
      </ul>
      <h2>More tools</h2>
      <p className="hint">These start empty and stay on this device.</p>
      <ul className="jumps">
        {EXTRA.map((item) => (
          <li key={item.id}>
            <a href={item.href}>
              <strong>{item.label}</strong>
              <span>{BLURB[item.id]}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
