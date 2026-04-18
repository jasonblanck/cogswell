import React, { useState } from 'react';
import TopBar from './components/TopBar.jsx';
import Sidebar from './components/Sidebar.jsx';
import ActivityRail from './components/ActivityRail.jsx';
import PortfolioHealth from './views/PortfolioHealth.jsx';
import MajorExpirations from './views/MajorExpirations.jsx';
import LoanDebt from './views/LoanDebt.jsx';
import CapitalProjects from './views/CapitalProjects.jsx';
import Operations from './views/Operations.jsx';

export default function App() {
  const [view, setView] = useState('health');
  const [focusLease, setFocusLease] = useState(null);

  const go = (next, lease) => {
    setView(next);
    if (lease) setFocusLease(lease);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-navy-950 bg-vignette text-ivory flex flex-col">
      <TopBar />
      <div className="flex flex-1 min-h-0">
        <Sidebar current={view} onSelect={(v) => go(v)} />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1600px] mx-auto px-6 py-8">
            {view === 'health' && <PortfolioHealth onGo={go} />}
            {view === 'expirations' && <MajorExpirations focus={focusLease} />}
            {view === 'debt' && <LoanDebt />}
            {view === 'capital' && <CapitalProjects />}
            {view === 'operations' && <Operations />}
          </div>
          <footer className="border-t border-navy-700/60 px-6 py-6 text-center text-[11px] text-slate-500 tracking-[0.3em] uppercase">
            Cogswell Realty · Institutional Portfolio Intelligence · Confidential
          </footer>
        </main>
        <ActivityRail />
      </div>
    </div>
  );
}
