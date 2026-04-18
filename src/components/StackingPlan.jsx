import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { harlemBuilding } from '../data/portfolio.js';

const KEYS = [
  { key: 'anchor', label: 'Anchor Tenant (expiring)', color: '#d48a7a' },
  { key: 'nursing', label: 'College of Nursing (pre-leased)', color: '#c9a961' },
  { key: 'multi', label: 'Multi-tenant Medical', color: '#274f7a' },
  { key: 'retail', label: 'Ground Floor Retail', color: '#7a5f28' },
  { key: 'vacancy', label: 'Vacancy', color: '#3b1f1f' },
];

export default function StackingPlan() {
  const [view, setView] = useState('today'); // today | swap

  const data =
    view === 'today' ? harlemBuilding.stackingPlan : harlemBuilding.stackingPlanPostSwap;

  return (
    <div className="panel p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="panel-eyebrow">Stacking Plan · Harlem Medical Tower</div>
          <div className="panel-title">{harlemBuilding.address} · {harlemBuilding.totalRsf.toLocaleString()} RSF</div>
          <p className="text-sm text-slate-300 max-w-xl mt-1">
            Floor-by-floor composition of the tower. Toggle between today's occupancy and the
            post-swap configuration once the College of Nursing takes possession of floors 3–6.
          </p>
        </div>
        <div className="flex items-center rounded-md border border-navy-700/70 bg-navy-900/70 p-1">
          <button
            onClick={() => setView('today')}
            className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] rounded ${
              view === 'today' ? 'bg-brass text-navy-950' : 'text-slate-300 hover:text-gold-300'
            }`}
          >
            Today
          </button>
          <button
            onClick={() => setView('swap')}
            className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] rounded ${
              view === 'swap' ? 'bg-brass text-navy-950' : 'text-slate-300 hover:text-gold-300'
            }`}
          >
            Post-Swap · 2031
          </button>
        </div>
      </div>

      <div className="gold-hairline my-4" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <ResponsiveContainer width="100%" height={440}>
            <BarChart
              data={data}
              layout="vertical"
              stackOffset="expand"
              margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
            >
              <CartesianGrid stroke="#15314f" strokeDasharray="3 3" horizontal={false} />
              <XAxis
                type="number"
                stroke="#64748b"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${Math.round(v * 100)}%`}
              />
              <YAxis
                type="category"
                dataKey="floor"
                stroke="#94a3b8"
                tick={{ fontSize: 11 }}
                width={50}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: '#0a1628',
                  border: '1px solid #c9a961',
                  borderRadius: 6,
                  fontSize: 12,
                }}
                formatter={(v, n) => [`${Number(v).toLocaleString()} SF`, n]}
              />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              {KEYS.map((k) => (
                <Bar key={k.key} dataKey={k.key} name={k.label} stackId="stack" fill={k.color}>
                  {data.map((_, i) => (
                    <Cell key={i} />
                  ))}
                </Bar>
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          <div className="rounded-md border border-navy-700/60 bg-navy-900/60 p-4">
            <div className="panel-eyebrow mb-1">Building Spec</div>
            <div className="text-sm text-slate-200">
              {harlemBuilding.floors} floors · built {harlemBuilding.yearBuilt}
            </div>
            <div className="text-[11px] text-slate-400">
              Modernized {harlemBuilding.lastRenovated} · medical-grade envelope
            </div>
          </div>
          <div className="rounded-md border border-gold-500/30 bg-gradient-to-br from-navy-800/70 to-navy-900/70 p-4">
            <div className="panel-eyebrow mb-1">Why the Swap Matters</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Floors 3–6 are the medical core. Releasing that block to an accredited nursing
              institution maintains institutional-grade credit and unlocks a 10-year fixed
              financing package.
            </p>
          </div>
          <div className="rounded-md border border-navy-700/60 bg-navy-900/60 p-4">
            <div className="panel-eyebrow mb-1">Vacancy at Swap</div>
            <div className="font-display text-2xl text-ivory">0 SF</div>
            <div className="text-[11px] text-slate-400">
              Pre-leasing eliminates re-leasing risk.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
