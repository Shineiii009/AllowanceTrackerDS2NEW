import * as Tooltip from '@radix-ui/react-tooltip';
import { useRoute } from './lib/route';
import { Dock, Sidebar } from './components/Nav';
import { Home } from './components/Home';
import { SavingsCalculator } from './components/SavingsCalculator';
import { BudgetPlanner } from './components/BudgetPlanner';
import { SavingSchedule } from './components/SavingSchedule';
import { Verification } from './components/Verification';
import { GoalTracker } from './components/GoalTracker';
import { Expenses } from './components/Expenses';
import { Challenges } from './components/Challenges';

const VIEWS = {
  home: Home,
  savings: SavingsCalculator,
  budget: BudgetPlanner,
  schedule: SavingSchedule,
  verification: Verification,
  goals: GoalTracker,
  expenses: Expenses,
  challenges: Challenges,
};

export default function App() {
  const route = useRoute();
  const View = VIEWS[route] || Home;

  return (
    <Tooltip.Provider delayDuration={200}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="shell">
        <Sidebar active={route} />
        <div className="stage">
          <main id="main">
            <View />
          </main>
        </div>
        <Dock active={route} />
      </div>
    </Tooltip.Provider>
  );
}
