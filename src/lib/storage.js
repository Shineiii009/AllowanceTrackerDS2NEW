const PREFIX = 'iskosave:';

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeJSON(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* Storage can be blocked in private mode. The page still works in memory. */
  }
}
