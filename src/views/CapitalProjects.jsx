import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Building2,
  CheckCircle2,
  CircleDashed,
  Hammer,
  HardHat,
  MapPin,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { capitalProjects, fmt, manhattanFootprint } from '../data/portfolio.js';

function ProjectCard({ p }) {
  const pctComplete = Math.round(p.complete * 100);
  return (
    <div className="panel p-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="panel-eyebrow flex items-center gap-2">
            <HardHat className="h-3 w-3" /> {p.stage}
          </div>
          <div className="font-display text-lg text-ivory mt-1">{p.name}</div>
        </div>
        <span className={p.on ? 'chip-emerald' : 'chip-crimson'}>
          {p.on ? <CheckCircle2 className="h-3 w-3" /> : <CircleDashed className="h-3 w-3" />}
          {p.on ? 'On plan' : 'Watch'}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4">
        <div>
          <div className="stat-label">Budget</div>
          <div className="font-display text-lg text-ivory">${p.budget.toFixed(1)}M</div>
        </div>
        <div>
          <div className="stat-label">Spent</div>
          <div className="font-display text-lg text-ivory">${p.spent.toFixed(1)}M</div>
        </div>
        <div>
          <div className="stat-label">% Complete</div>
          <div className="font-display text-lg brass-text">{pctComplete}%</div>
        </div>
      </div>

      <div className="mt-4">
        <div className="h-1.5 rounded-full bg-navy-700/60 overflow-hidden">
          <div className="h-full bg-brass" style={{ width: `${pctComplete}%` }} />
        </div>
      </div>
    </div>
  );
}

export default function CapitalProjects() {
  return (
    <>
      <PageHeader
        eyebrow="Capital Projects"
        title="Active Developments · Manhattan"
        subtitle="Vertical integration across ownership, construction, and leasing. Each asset is tracked with its own capital plan, budget, and schedule."
      />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="panel p-5">
          <div className="stat-label">Active Projects</div>
          <div className="stat-value mt-2">{capitalProjects.length}</div>
          <div className="text-xs text-slate-400 mt-1">All boroughs · Manhattan only</div>
        </div>
        <div className="panel p-5">
          <div className="stat-label">Total Capital Deployed</div>
          <div className="stat-value mt-2">
            ${capitalProjects.reduce((sum, p) => sum + p.spent, 0).toFixed(1)}M
          </div>
          <div className="text-xs text-slate-400 mt-1">
            of ${capitalProjects.reduce((sum, p) => sum + p.budget, 0).toFixed(1)}M committed
          </div>
        </div>
        <div className="panel p-5">
          <div className="stat-label">Manhattan SF Under Management</div>
          <div className="stat-value mt-2">
            {(manhattanFootprint.reduce((s, p) => s + p.sqft, 0) / 1_000_000).toFixed(2)}M
          </div>
          <div className="text-xs text-slate-400 mt-1">Across {manhattanFootprint.length} assets</div>
        </div>
        <div className="panel p-5">
          <div className="stat-label">Construction In Progress</div>
          <div className="stat-value mt-2">3</div>
          <div className="text-xs text-slate-400 mt-1">Self-performed construction arm</div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="panel p-5 xl:col-span-2">
          <div className="panel-eyebrow">Capital Deployment</div>
          <div className="panel-title">Budget vs Spent ($M)</div>
          <div className="mt-4">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                data={capitalProjects.map((p) => ({ name: p.name.split('·')[0].trim(), Budget: p.budget, Spent: p.spent }))}
                margin={{ top: 10, right: 10, left: -10, bottom: 40 }}
              >
                <CartesianGrid stroke="#15314f" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  tick={{ fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  angle={-18}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis
                  stroke="#64748b"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}M`}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(201,169,97,0.06)' }}
                  contentStyle={{
                    background: '#0a1628',
                    border: '1px solid #c9a961',
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
                <Bar dataKey="Budget" fill="#274f7a" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Spent" fill="#c9a961" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <div className="panel-eyebrow">Vertical Integration</div>
          <div className="panel-title">One House · One Table</div>
          <ul className="mt-5 space-y-4">
            <li className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-md bg-navy-800 border border-gold-500/40 flex items-center justify-center">
                <Building2 className="h-4 w-4 text-gold-400" />
              </div>
              <div>
                <div className="text-sm text-ivory">Ownership &amp; Asset Management</div>
                <div className="text-xs text-slate-400">
                  Principal-driven, long-hold institutional orientation.
                </div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-md bg-navy-800 border border-gold-500/40 flex items-center justify-center">
                <Hammer className="h-4 w-4 text-gold-400" />
              </div>
              <div>
                <div className="text-sm text-ivory">In-house Construction</div>
                <div className="text-xs text-slate-400">
                  Self-performed tenant build-outs; accelerates medical lease deliveries.
                </div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-md bg-navy-800 border border-gold-500/40 flex items-center justify-center">
                <MapPin className="h-4 w-4 text-gold-400" />
              </div>
              <div>
                <div className="text-sm text-ivory">Leasing &amp; Tenant Relations</div>
                <div className="text-xs text-slate-400">
                  Direct tenant cultivation — medical, legal, financial counterparties.
                </div>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="panel-eyebrow">Project Book</div>
            <div className="panel-title">Live Capital Plans</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {capitalProjects.map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
        </div>
      </section>

      <section>
        <div className="panel p-5">
          <div className="panel-eyebrow">Manhattan Footprint</div>
          <div className="panel-title">Active Developments</div>
          <div className="mt-4 overflow-x-auto rounded-md border border-navy-700/60">
            <table className="w-full text-sm">
              <thead className="bg-navy-900/70">
                <tr className="text-[10px] uppercase tracking-[0.25em] text-slate-400">
                  <th className="text-left font-medium px-4 py-2.5">Asset</th>
                  <th className="text-left font-medium px-4 py-2.5">Neighborhood</th>
                  <th className="text-left font-medium px-4 py-2.5">Class</th>
                  <th className="text-left font-medium px-4 py-2.5">RSF</th>
                  <th className="text-left font-medium px-4 py-2.5">Integration</th>
                  <th className="text-left font-medium px-4 py-2.5">Initiative</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-700/40">
                {manhattanFootprint.map((p) => (
                  <tr key={p.name} className="hover:bg-navy-800/40 transition">
                    <td className="px-4 py-3 text-ivory">{p.name}</td>
                    <td className="px-4 py-3 text-slate-300">{p.neighborhood}</td>
                    <td className="px-4 py-3 text-slate-300">{p.asset}</td>
                    <td className="px-4 py-3 font-mono text-slate-300">{fmt.sqft(p.sqft)}</td>
                    <td className="px-4 py-3">
                      <span className="chip-navy">{p.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="chip-gold">{p.flag}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
