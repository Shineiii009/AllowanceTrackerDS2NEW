import * as Tooltip from '@radix-ui/react-tooltip';
import { Info } from 'lucide-react';

export function InfoTip({ label, children }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <button type="button" className="info-tip" aria-label={label}>
          <Info size={15} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content className="tip" sideOffset={6}>
          {children}
          <Tooltip.Arrow className="tip-arrow" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

export function Screen({ id, kicker, title, problem, children }) {
  return (
    <section className="screen" id={id}>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <p className="problem"><span>Problem. </span>{problem}</p>
      {children}
    </section>
  );
}

export function Fold({ title, children }) {
  return (
    <details className="fold">
      <summary>{title}</summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}

export function Field({ id, label, hint, tip, children }) {
  return (
    <div className="field">
      <div className="label-row">
        <label htmlFor={id}>{label}</label>
        {tip ? <InfoTip label={`About ${label}`}>{tip}</InfoTip> : null}
      </div>
      {children}
      {hint ? (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
