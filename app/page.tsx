'use client';

import { useEffect, useState } from 'react';
import ClarityPanel from '@/components/ClarityPanel';
import WorkItems from '@/components/WorkItems';

type Theme = 'dark' | 'light';

export default function Page() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === 'light' || current === 'dark') {
      setTheme(current);
    }
  }, []);

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">SprintKit</p>
          <h1>Clarity for the 24-hour sprint</h1>
          <p className="lede">
            Turn messy input into action, then keep the sprint moving with a lightweight work tracker.
          </p>
        </div>
        <button type="button" className="button ghost theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </header>

      <div className="dashboard-grid">
        <ClarityPanel />
        <WorkItems />
      </div>
    </main>
  );
}
