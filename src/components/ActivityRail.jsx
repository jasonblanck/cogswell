import React from 'react';
import {
  BadgeCheck,
  Building2,
  FileText,
  Handshake,
  Landmark,
  LineChart,
  Wrench,
} from 'lucide-react';
import { activityFeed } from '../data/portfolio.js';

const ICON = {
  tenant: Building2,
  debt: Landmark,
  lease: FileText,
  capital: Wrench,
  deal: Handshake,
  market: LineChart,
};

export default function ActivityRail() {
  return (
    <aside className="hidden xl:flex w-80 flex-col border-l border-navy-700/60 bg-navy-950/60">
      <div className="px-5 py-4 flex items-center justify-between">
        <div>
          <div className="panel-eyebrow">Desk Activity</div>
          <div className="font-display text-lg text-ivory">Today, in motion</div>
        </div>
        <span className="chip-emerald">
          <BadgeCheck className="h-3 w-3" /> Live
        </span>
      </div>
      <div className="gold-hairline" />

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {activityFeed.map((a, idx) => {
          const Icon = ICON[a.kind] || FileText;
          return (
            <div key={idx} className="flex gap-3">
              <div className="h-8 w-8 shrink-0 rounded-md border border-navy-700/60 bg-navy-900/70 flex items-center justify-center">
                <Icon className="h-4 w-4 text-gold-400" />
              </div>
              <div className="text-xs text-slate-200 leading-relaxed">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-slate-400">{a.t}</span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gold-400/80">
                    {a.kind}
                  </span>
                </div>
                <p className="mt-0.5 text-slate-300">{a.note}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-5 border-t border-navy-700/60">
        <div className="rounded-md border border-navy-700/70 bg-navy-900/70 p-4">
          <div className="panel-eyebrow mb-2">Principal's Note</div>
          <p className="text-xs text-slate-300 italic leading-relaxed">
            "We secure the Nursing College this quarter and the 10-year paper writes itself.
            Let's not let Emblem drift."
          </p>
        </div>
      </div>
    </aside>
  );
}
