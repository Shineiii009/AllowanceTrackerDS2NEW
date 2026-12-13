import { useEffect, useRef } from 'react';
import { api } from '../lib/engines';
import { formatPeso } from '../lib/format';
import { COURSE, EXTRA } from '../navItems';

const BLURB = {
  savings: 'Step-up total, checked two ways.',
  budget: 'Meal, drink, and ride routines that fit your cap.',
  schedule: 'How many ways to pick the days you will save.',
  verification: 'Five live tests, including a bad input.',
  goals: 'When a steady deposit or a growing one hits your target.',
  expenses: 'What you actually spent, against a plan you set.',
  challenges: 'Short questions. Points only after a real correct answer.',
};

const DEPTH = 8;

function HeroTitle() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let alive = true;
    let intro;
    let gsapRef;
    let ready = false;

    const onMove = (event) => {
      if (!ready || !gsapRef) return;
      const box = el.getBoundingClientRect();
      const px = (event.clientX - (box.left + box.width / 2)) / box.width;
      const py = (event.clientY - (box.top + box.height / 2)) / box.height;
      gsapRef.to(el, {
        rotateY: px * 16,
        rotateX: py * -10,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };
    const onLeave = () => {
      if (!gsapRef) return;
      gsapRef.to(el, { rotateX: 0, rotateY: 0, duration: 0.55, ease: 'power2.out', overwrite: 'auto' });
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    import('gsap').then(({ default: gsap }) => {
      if (!alive) return;
      gsapRef = gsap;
      el.classList.add('is-3d');
      intro = gsap.fromTo(
        el,
        { rotateX: 28, rotateY: -22 },
        {
          rotateX: 0,
          rotateY: 0,
          duration: 1.05,
          ease: 'power3.out',
          onComplete: () => {
            ready = true;
          },
        }
      );
    }).catch(() => {
      el.classList.remove('is-3d');
    });

    return () => {
      alive = false;
      ready = false;
      intro?.kill();
      el.classList.remove('is-3d');
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <h1 className="hero-title">
      <span className="hero-3d" ref={ref}>
        <span className="face">IskoSave</span>
        {Array.from({ length: DEPTH }, (_, index) => (
          <span
            key={index}
            className="depth"
            aria-hidden="true"
            style={{ transform: `translateZ(${-(index + 1) * 1.7}px)` }}
          >
            IskoSave
          </span>
        ))}
      </span>
      <span className="display">Smart saving, decided with mathematics.</span>
    </h1>
  );
}

function ClassChart({ schedule }) {
  const width = 520;
  const height = 240;
  const padL = 8;
  const padR = 8;
  const padT = 26;
  const padB = 28;
  const max = Math.max(...schedule.map((row) => row.totalSavings), 1);
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const gap = 12;
  const barW = (innerW - gap * (schedule.length - 1)) / schedule.length;
  const bars = schedule.map((row, index) => {
    const barH = (row.totalSavings / max) * innerH;
    const x = padL + index * (barW + gap);
    const y = padT + innerH - barH;
    return { ...row, x, y, barH, cx: x + barW / 2 };
  });
  const line = bars.map((bar, index) => `${index === 0 ? 'M' : 'L'} ${bar.cx.toFixed(1)} ${bar.y.toFixed(1)}`).join(' ');

  return (
    <svg className="chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Class example savings from day 0 to day 5">
      {bars.map((bar) => (
        <g key={bar.day}>
          <rect
            x={bar.x}
            y={bar.y}
            width={barW}
            height={bar.barH}
            rx="4"
            fill={bar.day === schedule.length - 1 ? '#6f2232' : '#1c1916'}
          />
          <text x={bar.cx} y={Math.max(12, bar.y - 8)} textAnchor="middle" className="chart-value">
            {Math.round(bar.totalSavings)}
          </text>
          <text x={bar.cx} y={height - 8} textAnchor="middle" className="chart-label">
            Day {bar.day}
          </text>
        </g>
      ))}
      <path d={line} fill="none" stroke="#c4a574" strokeWidth="2.5" />
    </svg>
  );
}

export function Home() {
  const worked = api.recursion.runRecursionAndInductionEngine(5, 100, 20, 5);

  return (
    <div className="home" id="home">
      <section className="hero-grid">
        <div>
          <p className="kicker">PUP · Discrete Structures 2</p>
          <HeroTitle />
          <p className="lede">
            A campus allowance tracker that runs recursion, induction, the counting principle, and combinations on numbers you can change.
          </p>
          <div className="problem">
            <h2>Problem</h2>
            <p>
              PUP students stretch a small allowance across Teresa Street meals, Lagoon snacks, and commutes such as the Stop &amp; Shop jeepney or LRT-2 Pureza. If you set aside a base amount and a little more each day, what is the total, and can induction prove it? Of every meal, drink, and ride, how many stay under your cap? If you only save on some of your school days, how many schedules exist?
            </p>
          </div>
          <div className="cta-row">
            <a className="btn btn-primary" href="#/savings">Start Saving</a>
            <a className="btn btn-ghost" href="#start-here">Explore Features</a>
          </div>
          <p className="byline">Sydney, Edizon, Ashley, Edgel, and Krylle</p>
        </div>
        <div className="chart-card">
          <p className="kicker">Class example · 5 days</p>
          <p className="chart-total">{formatPeso(worked.recursiveTotal)}</p>
          <p className="chart-caption" data-testid="hero-agreement">
            Recursive {formatPeso(worked.recursiveTotal)} · Closed form {formatPeso(worked.inductionTotal)}
            {worked.isProvenEqual ? ' · PROVEN EQUAL' : ''}
          </p>
          <ClassChart schedule={worked.schedule} />
          <a className="link" href="#/savings">Open the day-by-day proof</a>
        </div>
      </section>

      <section className="home-links" id="start-here">
        <div>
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
        </div>
        <div>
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
        </div>
      </section>
    </div>
  );
}
