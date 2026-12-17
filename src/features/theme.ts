import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';
const preference = '(prefers-color-scheme: light)';
const key = 'minza-theme';
let temporary: Theme | undefined;

export function initialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  if (temporary) return temporary;
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* Storage can be disabled. */
  }
  return window.matchMedia(preference).matches ? 'light' : 'dark';
}

function subscribe(notify: () => void) {
  const media = window.matchMedia(preference);
  const sync = () => {
    document.documentElement.dataset.theme = initialTheme();
    notify();
  };
  media.addEventListener('change', sync);
  window.addEventListener('storage', sync);
  window.addEventListener('portfolio-theme', sync);
  return () => {
    media.removeEventListener('change', sync);
    window.removeEventListener('storage', sync);
    window.removeEventListener('portfolio-theme', sync);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, initialTheme, () => 'dark');
  function toggle() {
    const next = initialTheme() === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(key, next);
    } catch {
      temporary = next;
    }
    window.dispatchEvent(new Event('portfolio-theme'));
  }
  return [theme, toggle] as const;
}
