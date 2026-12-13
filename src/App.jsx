import { useRef, useState } from 'react';
import * as Tooltip from '@radix-ui/react-tooltip';
import { NAV_IDS } from './navItems';
import { useActiveSection, usePageMotion } from './lib/motion';
import { loadJSON, saveJSON } from './lib/storage';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Education } from './components/Education';
import { SavingsCalculator } from './components/SavingsCalculator';
import { BudgetPlanner } from './components/BudgetPlanner';
import { SavingSchedule } from './components/SavingSchedule';
import { Verification } from './components/Verification';
import { GoalTracker } from './components/GoalTracker';
import { Expenses } from './components/Expenses';
import { Challenges } from './components/Challenges';
import { FinalCta, Footer } from './components/FinalCta';

function Banner() {
  const [visible, setVisible] = useState(() => loadJSON('guide-seen', false) !== true);
  if (!visible) return null;
  return (
    <div className="banner" role="note">
      <div className="wrap banner-inner">
        <p>Goal tracker, expenses, and challenges start empty. They save in this browser only.</p>
        <a href="#goals">Set a goal</a>
        <button
          type="button"
          onClick={() => {
            saveJSON('guide-seen', true);
            setVisible(false);
          }}
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const active = useActiveSection(NAV_IDS);
  const mainRef = useRef(null);
  usePageMotion(mainRef);

  return (
    <Tooltip.Provider delayDuration={200}>
      <a className="skip" href="#main">Skip to content</a>
      <Nav active={active} />
      <Banner />
      <main id="main" ref={mainRef}>
        <div id="home">
          <Hero />
          <Features />
          <HowItWorks />
          <Education />
        </div>
        <SavingsCalculator />
        <BudgetPlanner />
        <SavingSchedule />
        <Verification />
        <GoalTracker />
        <Expenses />
        <Challenges />
        <FinalCta />
      </main>
      <Footer />
    </Tooltip.Provider>
  );
}
