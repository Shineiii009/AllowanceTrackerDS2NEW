import { useState } from 'react';
import { COURSE, EXTRA, HOME } from '../navItems';

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="#6f2232" />
      <rect x="7" y="18" width="4" height="8" fill="#f6f1e8" />
      <rect x="14" y="12" width="4" height="14" fill="#f6f1e8" />
      <rect x="21" y="7" width="4" height="19" fill="#f3d7b0" />
    </svg>
  );
}

function Item({ item, active, onPick }) {
  return (
    <a
      href={item.href}
      aria-current={active === item.id ? 'page' : undefined}
      onClick={onPick}
    >
      {item.label}
    </a>
  );
}

export function TopNav({ active }) {
  const links = [HOME, ...COURSE, ...EXTRA];
  return (
    <header className="topnav">
      <div className="topnav-inner">
        <a className="brand" href="#/">
          <Mark />
          <span>IskoSave</span>
        </a>
        <nav className="top-links" aria-label="Primary">
          {links.map((item) => (
            <Item key={item.id} item={item} active={active} />
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Dock({ active }) {
  const [open, setOpen] = useState(false);
  const moreOn = EXTRA.some((item) => item.id === active) || active === 'verification';
  const primary = [HOME, COURSE[0], COURSE[1], COURSE[2]];

  return (
    <>
      {open ? (
        <div className="sheet" role="dialog" aria-label="More tools">
          <p className="nav-label">Course</p>
          <a href="#/verification" aria-current={active === 'verification' ? 'page' : undefined} onClick={() => setOpen(false)}>
            Verification
          </a>
          <p className="nav-label">More tools</p>
          {EXTRA.map((item) => (
            <Item key={item.id} item={item} active={active} onPick={() => setOpen(false)} />
          ))}
        </div>
      ) : null}
      <nav className="dock" aria-label="Primary">
        {primary.map((item) => (
          <a key={item.id} href={item.href} aria-current={active === item.id ? 'page' : undefined}>
            {item.short}
          </a>
        ))}
        <button type="button" aria-expanded={open} aria-current={moreOn && !open ? 'page' : undefined} onClick={() => setOpen((value) => !value)}>
          More
        </button>
      </nav>
    </>
  );
}
