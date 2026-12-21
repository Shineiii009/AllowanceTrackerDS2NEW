import { useEffect, useState } from 'react';

export const ROUTES = new Set([
  'home',
  'savings',
  'budget',
  'schedule',
  'verification',
  'goals',
  'expenses',
  'challenges',
]);

export function parseHash() {
  let raw = window.location.hash.replace(/^#/, '');
  if (raw.startsWith('/')) raw = raw.slice(1);
  raw = raw.split(/[?#]/)[0];
  if (!raw || raw === 'home') return 'home';
  return ROUTES.has(raw) ? raw : 'home';
}

export function useRoute() {
  const [route, setRoute] = useState(parseHash);

  useEffect(() => {
    const sync = () => setRoute(parseHash());
    window.addEventListener('hashchange', sync);
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/');
    }
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    const main = document.getElementById('main');
    if (main) main.scrollTop = 0;
    window.scrollTo(0, 0);
  }, [route]);

  return route;
}
