import { useSyncExternalStore } from 'react';

export const navItems = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['journey', 'Journey'],
  ['contact', 'Contact'],
] as const;

export function readHash() {
  return window.location.hash;
}

function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

export const useHash = () => useSyncExternalStore(subscribe, readHash, () => '');

export function closeRoute() {
  if (history.state?.portfolioReturn !== undefined) {
    history.back();
  } else {
    history.replaceState(null, '', '#work');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    document.getElementById('work')?.scrollIntoView();
  }
}

export function followOverlayLink(event: React.MouseEvent<HTMLElement>) {
  const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
    'a[href^="#project/"], a[href="#resume"]',
  );
  if (
    !anchor ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  )
    return;
  const target = anchor.getAttribute('href');
  if (target === window.location.hash) return;
  event.preventDefault();
  history.pushState({ portfolioReturn: window.location.hash }, '', target);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
