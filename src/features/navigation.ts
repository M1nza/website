import { useSyncExternalStore } from 'react';
import { projectHref } from '../content/projects';

export const navItems = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['journey', 'Education'],
  ['contact', 'Contact'],
] as const;

export const homeUrl = import.meta.env.BASE_URL;
export const projectPageUrl = (id: string) => `${homeUrl}projects/${id}/`;
export const caseLink = (id: string) => ({ href: projectPageUrl(id), 'data-project': id });

type RouteHistory = {
  hash: string;
  scroll: number;
  focus?: string;
  depth: number;
};

export function routeHistory(): RouteHistory | undefined {
  return history.state?.portfolioRoute;
}

function readHash() {
  return window.location.hash;
}

function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

export const useHash = () => useSyncExternalStore(subscribe, readHash, () => '');

function announceRoute() {
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

export function returnToCatalogue(event: React.MouseEvent<HTMLAnchorElement>) {
  if (modified(event)) return;
  const entry = routeHistory();
  if (!entry || entry.hash.startsWith('#project/')) return;
  event.preventDefault();
  history.go(-entry.depth);
}

export function closeResume() {
  if (routeHistory()) {
    history.back();
  } else {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    announceRoute();
  }
}

function modified(event: React.MouseEvent<HTMLElement>) {
  return (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  );
}

export function followPortfolioLink(event: React.MouseEvent<HTMLElement>, staticPage = false) {
  if (modified(event)) return;
  const anchor = (event.target as Element).closest<HTMLAnchorElement>(
    'a[data-project], a[href^="#project/"], a[href="#resume"]',
  );
  if (!anchor) return;

  const href = anchor.getAttribute('href');
  if (staticPage && href !== '#resume') return;
  const target = anchor.dataset.project ? projectHref(anchor.dataset.project) : href;
  if (!target || target === window.location.hash) return;

  const origin = routeHistory();
  const next: RouteHistory = origin
    ? { ...origin, depth: origin.depth + 1 }
    : { hash: window.location.hash, scroll: window.scrollY, focus: anchor.id || undefined, depth: 1 };
  event.preventDefault();
  history.pushState({ portfolioRoute: next }, '', target);
  announceRoute();
}
