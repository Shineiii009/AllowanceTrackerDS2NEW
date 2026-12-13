import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X } from 'lucide-react';
import { NAV } from '../navItems';

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="#6f2232" />
      <rect x="6" y="18" width="4" height="8" fill="#f6f1e8" />
      <rect x="14" y="12" width="4" height="14" fill="#f6f1e8" />
      <rect x="22" y="6" width="4" height="20" fill="#f3d7b0" />
    </svg>
  );
}

export function Nav({ active }) {
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="brand" href="#home">
          <Mark />
          <span>IskoSave</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.id}
              className="nav-link"
              href={`#${item.id}`}
              aria-current={active === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <button type="button" className="text-btn" onClick={() => setGuideOpen(true)}>
            Guide
          </button>
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button type="button" className="nav-toggle" aria-label="Open menu">
                <Menu size={20} aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="overlay" />
              <Dialog.Content className="dialog dialog-nav">
                <div className="dialog-head">
                  <Dialog.Title>Menu</Dialog.Title>
                  <Dialog.Close asChild>
                    <button type="button" className="icon-btn" aria-label="Close menu">
                      <X size={18} aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="hint">Jump to a section of IskoSave.</Dialog.Description>
                <nav className="menu-links" aria-label="Mobile">
                  {NAV.map((item) => (
                    <Dialog.Close asChild key={item.id}>
                      <a href={`#${item.id}`} aria-current={active === item.id ? 'page' : undefined}>
                        {item.label}
                      </a>
                    </Dialog.Close>
                  ))}
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>

      <Dialog.Root open={guideOpen} onOpenChange={setGuideOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay" />
          <Dialog.Content className="dialog dialog-card">
            <Dialog.Title>How the extra tools work</Dialog.Title>
            <Dialog.Description className="lede dialog-copy">
              The calculators run the course algorithms. The three tools below start empty and save only what you enter in this browser.
            </Dialog.Description>
            <ul className="guide-list">
              <li>
                <a href="#goals" onClick={() => setGuideOpen(false)}>Goal tracker</a>
                <span> compares a flat deposit with the step-up series from the induction formula.</span>
              </li>
              <li>
                <a href="#expenses" onClick={() => setGuideOpen(false)}>Expenses</a>
                <span> add up only the costs you record, then compare them with a plan you set.</span>
              </li>
              <li>
                <a href="#challenges" onClick={() => setGuideOpen(false)}>Challenges</a>
                <span> award XP when your answer matches the algorithm. A new profile starts at 0.</span>
              </li>
            </ul>
            <Dialog.Close asChild>
              <button type="button" className="btn btn-primary">Back to the page</button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}
