import { useLayoutEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { api } from '../lib/engines';
import { formatPeso } from '../lib/format';
import { useReducedMotion } from '../lib/motion';
import { CountUp } from './CountUp';

function WorkedChart({ schedule, reduced }) {
  const pathRef = useRef(null);
  const width = 520;
  const height = 248;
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

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return undefined;
    const length = path.getTotalLength();
    if (reduced || length === 0) {
      path.style.strokeDasharray = 'none';
      path.style.strokeDashoffset = '0';
      return undefined;
    }
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    const tween = gsap.to(path, { strokeDashoffset: 0, duration: 1.05, ease: 'power2.out' });
    return () => tween.kill();
  }, [reduced, line]);

  return (
    <svg className="chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Savings from day 0 through day 5 for the class example">
      <title>Worked example, day 0 to day 5</title>
      {bars.map((bar) => (
        <g key={bar.day}>
          <rect
            x={bar.x}
            y={bar.y}
            width={barW}
            height={bar.barH}
            rx="4"
            fill={bar.day === schedule.length - 1 ? '#6f2232' : '#1c1916'}
            opacity={bar.day === schedule.length - 1 ? 1 : 0.78}
          />
          <text x={bar.cx} y={bar.y - 8} textAnchor="middle" className="chart-value">
            {Math.round(bar.totalSavings)}
          </text>
          <text x={bar.cx} y={height - 8} textAnchor="middle" className="chart-label">
            Day {bar.day}
          </text>
        </g>
      ))}
      <path ref={pathRef} d={line} fill="none" stroke="#f3d7b0" strokeWidth="2.5" />
    </svg>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const worked = useMemo(() => api.recursion.runRecursionAndInductionEngine(5, 100, 20, 5), []);

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="kicker">PUP · Discrete Structures 2</p>
          <h1>
            IskoSave
            <span className="display">Smart saving, decided with mathematics.</span>
          </h1>
          <p className="lede">
            A campus allowance tracker that runs recursion, induction, the counting principle, and combinations on numbers you can change.
          </p>
          <div className="problem">
            <h2>Problem</h2>
            <p>
              PUP students stretch a small allowance across Teresa Street meals, Lagoon snacks, and commutes such as the Stop &amp; Shop jeepney or LRT-2 Pureza. If you set aside a base amount and a little more each day, what is the total, and can induction prove it? Of every meal, drink, and ride, how many stay under your cap? If you only save on r of n school days, how many schedules exist?
            </p>
          </div>
          <div className="cta-row">
            <a className="btn btn-primary" href="#savings">Start Saving</a>
            <a className="btn btn-secondary" href="#features">Explore Features</a>
          </div>
          <p className="byline">Sydney, Edizon, Ashley, Edgel, and Krylle</p>
        </div>
        <div className="hero-visual" data-parallax>
          <div className="chart-card" data-hover>
            <p className="kicker">Class example · 5 days</p>
            <CountUp value={worked.recursiveTotal} kind="peso" className="num num-xl" testId="hero-total" />
            <p className="chart-caption" data-testid="hero-agreement">
              Recursive {formatPeso(worked.recursiveTotal)} · Closed form {formatPeso(worked.inductionTotal)}
              {worked.isProvenEqual ? ' · PROVEN EQUAL' : ''}
            </p>
            <WorkedChart schedule={worked.schedule} reduced={reduced} />
            <a className="link" href="#savings">Open the day-by-day proof</a>
          </div>
        </div>
      </div>
    </section>
  );
}
