export function readNumber(raw) {
  if (typeof raw !== 'string') {
    return typeof raw === 'number' ? raw : NaN;
  }
  if (raw.trim() === '') return NaN;
  return Number(raw);
}

export function formatPeso(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return '—';
  return `₱${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatInt(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return '—';
  return Math.round(value).toLocaleString('en-US');
}

export function formatPct(amount) {
  if (amount == null || !Number.isFinite(amount)) return '—';
  return `${amount.toFixed(1)}%`;
}
