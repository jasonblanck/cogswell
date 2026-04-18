import React, { useEffect, useState } from 'react';
import { Wordmark } from './Brand.jsx';
import {
  Activity,
  ArrowUpRight,
  BellDot,
  Globe2,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { fmt, portfolioKpis } from '../data/portfolio.js';

function useLiveAum(base) {
  const [value, setValue] = useState(base);
  const [delta, setDelta] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      const drift = (Math.random() - 0.45) * 1_400_000;
      setValue((v) => {
        const next = Math.max(base - 4_000_000, Math.min(base + 28_000_000, v + drift));
        setDelta(next - base);
        return next;
      });
    }, 1800);
    return () => clearInterval(id);
  }, [base]);
  return { value, delta };
}

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function Ticker({ label, value, trend }) {
  const positive = trend >= 0;
  return (
    <div className="flex items-center gap-2 whitespace-nowrap">
      <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400">{label}</span>
      <span className="font-mono text-sm text-ivory">{value}</span>
      <span
        className={`font-mono text-[11px] ${
          positive ? 'text-emerald-accent' : 'text-crimson-accent'
        }`}
      >
        {positive ? '▲' : '▼'} {Math.abs(trend).toFixed(2)}%
      </span>
    </div>
  );
}

export default function TopBar({ theme, onToggleTheme, onOpenDrawer }) {
  const { value, delta } = useLiveAum(portfolioKpis.aum);
  const now = useClock();
  const deltaPct = (delta / portfolioKpis.aum) * 100;

  return (
    <header className="relative z-20 border-b border-navy-700/60 bg-navy-950/90 backdrop-blur">
      <div className="flex items-center justify-between px-4 md:px-6 py-3 gap-3">
        <div className="flex items-center gap-3 md:gap-8 min-w-0">
          <button
            onClick={onOpenDrawer}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-navy-700/60 text-slate-200 hover:text-gold-300 hover:border-gold-500/60 transition"
            aria-label="Open navigation"
          >
            <Menu className="h-4 w-4" />
          </button>
          <Wordmark />
          <div className="hidden xl:flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
            Office of the Principal · Secure Session
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden lg:flex items-center gap-2 rounded-md border border-navy-700/70 bg-navy-900/80 px-3 py-1.5">
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <input
              placeholder="Search assets, tenants, covenants…"
              className="bg-transparent text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none w-56 xl:w-72"
            />
            <span className="text-[10px] text-slate-500 font-mono">⌘ K</span>
          </div>
          <button className="hidden xl:inline-flex btn-ghost">
            <Sparkles className="h-3.5 w-3.5" />
            Ask Cogswell AI
          </button>

          <button
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-navy-700/60 text-slate-200 hover:text-gold-300 hover:border-gold-500/60 transition"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <div className="relative hidden md:block">
            <BellDot className="h-5 w-5 text-slate-300" />
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-gold-400 animate-pulseGold" />
          </div>

          <div className="hidden md:flex items-center gap-3 md:pl-4 md:border-l md:border-navy-700/60">
            <div className="hidden lg:block text-right leading-tight">
              <div className="text-xs text-ivory">J. Cogswell</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-gold-400/80">Principal</div>
            </div>
            <div className="h-9 w-9 rounded-full bg-brass flex items-center justify-center text-navy-950 font-semibold">
              JC
            </div>
          </div>
        </div>
      </div>

      <div className="gold-hairline" />

      {/* Live ticker strip */}
      <div className="flex items-center gap-4 md:gap-6 overflow-x-auto no-scrollbar px-4 md:px-6 py-2 text-xs bg-navy-900/60">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-accent animate-tickerPulse" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-slate-400">Live</span>
        </div>

        <div className="flex items-center gap-2 whitespace-nowrap">
          <Activity className="h-3.5 w-3.5 text-gold-400" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400">GAV</span>
          <span className="font-display text-base md:text-lg brass-text">{fmt.compact(value)}</span>
          <span
            className={`font-mono text-[11px] ${
              delta >= 0 ? 'text-emerald-accent' : 'text-crimson-accent'
            }`}
          >
            {delta >= 0 ? '▲' : '▼'} {fmt.compact(Math.abs(delta))} ({deltaPct.toFixed(2)}%)
          </span>
        </div>

        <Ticker label="NOI LTM" value={fmt.compact(portfolioKpis.noiLtm)} trend={3.1} />
        <Ticker label="DSCR" value={portfolioKpis.dscrWeighted.toFixed(2) + 'x'} trend={1.4} />
        <Ticker label="Occupancy" value={fmt.pct(portfolioKpis.occupancy)} trend={0.6} />
        <Ticker label="WAULT" value={`${portfolioKpis.waultYears.toFixed(1)} yrs`} trend={-0.3} />
        <Ticker label="NYC Office Index" value="118.4" trend={0.42} />
        <Ticker label="10Y UST" value="4.27%" trend={-0.03} />

        <div className="ml-auto hidden md:flex items-center gap-2 text-slate-400 whitespace-nowrap">
          <Globe2 className="h-3.5 w-3.5" />
          <span className="font-mono text-[11px]">
            {now.toLocaleString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })} · NYC
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-gold-400" />
        </div>
      </div>
    </header>
  );
}
