import { ArrowUpRight, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../content/profile';
import { homeUrl, navItems } from '../features/navigation';
import { useTheme } from '../features/theme';

export function Mark() {
  return (
    <span className="monogram" aria-hidden="true">
      <svg viewBox="0 0 30 28" fill="none">
        <path
          d="M3 22V6l7.5 8L18 6v16M22 7h5m-5 7h5m-5 7h5"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Header({
  hash,
  caseOpen,
  staticPage,
  onAsk,
}: {
  hash: string;
  caseOpen: boolean;
  staticPage: boolean;
  onAsk: () => void;
}) {
  const homeHref = staticPage ? homeUrl : '';
  const [theme, toggle] = useTheme();
  const [active, setActive] = useState('');
  const [menu, setMenu] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (caseOpen) return;
    const update = () => {
      const line = Math.min(window.innerHeight * 0.32, 240);
      const current = [...navItems]
        .reverse()
        .find(
          ([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < line,
        );
      setActive(current?.[0] ?? '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [caseOpen]);
  useEffect(() => {
    if (!menu) return;
    firstLink.current?.focus();
    const handle = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenu(false);
      button.current?.focus();
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [menu]);

  const navLink = ([id, label]: (typeof navItems)[number], index: number, mobile = false) => (
    <a
      key={id}
      ref={mobile && index === 0 ? firstLink : undefined}
      href={`${homeHref}#${id}`}
      aria-current={(caseOpen ? 'work' : active) === id ? 'location' : undefined}
      onClick={mobile ? () => setMenu(false) : undefined}
    >
      {label}
    </a>
  );
  return (
    <header className="header">
      <div className="header-inner wrap">
        <a className="brand" href={`${homeHref}#top`} aria-label={`${profile.name}, home`}>
          <Mark />
          <span>{profile.name}</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item, index) => navLink(item, index))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button header-assistant"
            type="button"
            onClick={onAsk}
            aria-haspopup="dialog"
            aria-label="Ask Minza"
            title="Ask Minza"
          >
            <Sparkles size={18} aria-hidden="true" />
            <span>Ask</span>
          </button>
          <button
            className="icon-button theme-switch"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={toggle}
          >
            <Sun className="sun" size={19} />
            <Moon className="moon" size={18} />
          </button>
          <a
            id="header-resume"
            className="header-resume"
            href="#resume"
            aria-current={hash === '#resume' ? 'location' : undefined}
          >
            Resume <ArrowUpRight size={15} />
          </a>
          <button
            ref={button}
            className="icon-button menu-trigger"
            type="button"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="mobile-navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!menu}
      >
        {navItems.map((item, index) => navLink(item, index, true))}
        <a href="#resume" onClick={() => setMenu(false)}>
          Resume <ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  );
}
