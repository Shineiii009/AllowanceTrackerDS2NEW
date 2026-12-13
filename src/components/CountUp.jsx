import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { formatInt, formatPeso } from '../lib/format';
import { useReducedMotion } from '../lib/motion';

export function CountUp({ value, kind = 'int', className, testId }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const finalText = kind === 'peso' ? formatPeso(value) : formatInt(value);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (reduced) {
      element.textContent = finalText;
      return undefined;
    }
    const state = { n: 0 };
    element.textContent = kind === 'peso' ? formatPeso(0) : '0';
    const tween = gsap.to(state, {
      n: value,
      duration: 0.85,
      ease: 'power2.out',
      onUpdate: () => {
        element.textContent = kind === 'peso' ? formatPeso(state.n) : formatInt(state.n);
      },
      onComplete: () => {
        element.textContent = finalText;
      },
    });
    return () => tween.kill();
  }, [value, kind, reduced, finalText]);

  return (
    <span className={className} data-testid={testId} data-final={finalText}>
      <span className="sr-only">{finalText}</span>
      <span ref={ref} aria-hidden="true" />
    </span>
  );
}
