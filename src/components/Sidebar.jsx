import React from 'react';
import {
  Building2,
  CalendarClock,
  Landmark,
  HardHat,
  Receipt,
  FileText,
  Users,
  Briefcase,
  ShieldCheck,
  X,
} from 'lucide-react';

const PRIMARY = [
  { id: 'health', label: 'Portfolio Health', icon: Building2 },
  { id: 'expirations', label: 'Major Expirations', icon: CalendarClock, badge: 2 },
  { id: 'debt', label: 'Loan / Debt Tracking', icon: Landmark },
  { id: 'capital', label: 'Capital Projects', icon: HardHat },
  { id: 'operations', label: 'Operations', icon: Receipt },
];

const SECONDARY = [
  { id: 'memos', label: 'Investor Memos', icon: FileText, disabled: true },
  { id: 'relationships', label: 'Relationships', icon: Users, disabled: true },
  { id: 'fund', label: 'Fund Strategy', icon: Briefcase, disabled: true },
];

export default function Sidebar({ current, onSelect, mobile = false, onClose }) {
  const containerClass = mobile
    ? 'h-full w-full flex flex-col bg-navy-950 border-r border-navy-700/60 shadow-elev-lg'
    : 'hidden lg:flex w-64 flex-col border-r border-navy-700/60 bg-navy-950/80';

  return (
    <aside className={containerClass}>
      {mobile && (
        <div className="flex items-center justify-between px-4 py-4 border-b border-navy-700/60">
          <div className="panel-eyebrow">Command Center</div>
          <button
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-navy-700/60 text-slate-300 hover:text-gold-300 hover:border-gold-500/60 transition"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      <nav className="flex-1 px-4 py-6 overflow-y-auto">
        <div className="panel-eyebrow px-3 mb-3">Command</div>
        <ul className="space-y-1">
          {PRIMARY.map((item) => {
            const Icon = item.icon;
            const active = item.id === current;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSelect(item.id)}
                  className={`group w-full flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left transition ${
                    active
                      ? 'bg-navy-800/80 border border-gold-500/40 text-ivory shadow-inner-gold'
                      : 'text-slate-300 hover:bg-navy-800/50 border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 ${active ? 'text-gold-400' : 'text-slate-400 group-hover:text-gold-300'}`}
                    />
                    <span className="text-sm tracking-wide">{item.label}</span>
                  </span>
                  {item.badge && <span className="chip-gold">{item.badge}</span>}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 panel-eyebrow px-3 mb-3">Desk</div>
        <ul className="space-y-1 opacity-70">
          {SECONDARY.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <div className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-slate-400 cursor-default">
                  <Icon className="h-4 w-4 text-slate-500" />
                  <span>{item.label}</span>
                  <span className="ml-auto text-[9px] uppercase tracking-[0.3em] text-slate-500">
                    soon
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-navy-700/60 p-4">
        <div className="rounded-md border border-gold-500/30 bg-gradient-to-br from-navy-800/90 to-navy-900/90 p-4">
          <div className="flex items-center gap-2 panel-eyebrow">
            <ShieldCheck className="h-3 w-3" />
            Confidential
          </div>
          <p className="mt-2 text-xs text-slate-300 leading-relaxed">
            For internal use by the Office of the Principal. Data reflects consolidated
            Cogswell Realty interests.
          </p>
        </div>
      </div>
    </aside>
  );
}
