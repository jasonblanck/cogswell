import React, { useState } from 'react';
import TopBar from './components/TopBar.jsx';
import Sidebar from './components/Sidebar.jsx';
import ActivityRail from './components/ActivityRail.jsx';
import PortfolioHealth from './views/PortfolioHealth.jsx';
import MajorExpirations from './views/MajorExpirations.jsx';
import LoanDebt from './views/LoanDebt.jsx';
import CapitalProjects from './views/CapitalProjects.jsx';
import Operations from './views/Operations.jsx';
import { useTheme } from './hooks/useTheme.js';

export default function App() {
  const [view, setView] = useState('health');
  const [focusLease, setFocusLease] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { theme, toggle: toggleTheme } = useTheme();

  const go = (next, lease) => {
    setView(next);
    if (lease) setFocusLease(lease);
    setDrawerOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-navy-950 bg-vignette text-ivory flex flex-col">
      <TopBar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <div className="flex flex-1 min-h-0">
        {/* Desktop sidebar */}
        <Sidebar current={view} onSelect={(v) => go(v)} />

        {/* Mobile drawer */}
        {drawerOpen && (
          <>
            <div className="drawer-overlay lg:hidden" onClick={() => setDrawerOpen(false)} />
            <div className="fixed inset-y-0 left-0 z-50 w-72 lg:hidden">
              <Sidebar
                current={view}
                onSelect={(v) => go(v)}
                mobile
                onClose={() => setDrawerOpen(false)}
              />
            </div>
          </>
        )}

        <main className="flex-1 overflow-y-auto min-w-0">
          <div className="max-w-[1600px] mx-auto px-4 md:px-6 py-6 md:py-8">
            {view === 'health' && <PortfolioHealth onGo={go} />}
            {view === 'expirations' && <MajorExpirations focus={focusLease} />}
            {view === 'debt' && <LoanDebt />}
            {view === 'capital' && <CapitalProjects />}
            {view === 'operations' && <Operations />}
          </div>
          <footer className="border-t border-navy-700/60 px-4 md:px-6 py-6 text-center text-[10px] md:text-[11px] text-slate-500 tracking-[0.3em] uppercase">
            Cogswell Realty · Institutional Portfolio Intelligence · Confidential
          </footer>
        </main>

        <ActivityRail />
      </div>
    </div>
  );
}
