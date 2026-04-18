import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CircleDot,
  Gauge,
  Percent,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import {
  fmt,
  majorExpirations,
  manhattanFootprint,
  portfolioKpis,
  portfolioValueSeries,
} from '../data/portfolio.js';

const assetClassMix = [
  { name: 'Office', value: 41, fill: '#c9a961' },
  { name: 'Medical', value: 27, fill: '#e4cf8a' },
  { name: 'Residential', value: 14, fill: '#9c7a36' },
  { name: 'Retail', value: 11, fill: '#7a5f28' },
  { name: 'Mixed-Use', value: 7, fill: '#d48a7a' },
];

const rollForward = [
  { yr: '2026', roll: 68 },
  { yr: '2027', roll: 181 },
  { yr: '2028', roll: 96 },
  { yr: '2029', roll: 112 },
  { yr: '2030', roll: 140 },
  { yr: '2031', roll: 77 },
  { yr: '2032', roll: 55 },
];

function StatCard({ label, value, sub, icon: Icon, tone = 'gold' }) {
  const toneClasses = {
    gold: 'from-gold-500/10 to-transparent border-gold-500/30',
    emerald: 'from-emerald-accent/10 to-transparent border-emerald-accent/30',
    crimson: 'from-crimson-accent/10 to-transparent border-crimson-accent/30',
    navy: 'from-navy-700/40 to-transparent border-navy-600/40',
  }[tone];
  return (
    <div className={`panel p-5 bg-gradient-to-br ${toneClasses}`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="stat-label">{label}</div>
          <div className="stat-value mt-2">{value}</div>
          {sub && <div className="mt-1 text-xs text-slate-400">{sub}</div>}
        </div>
        {Icon && <Icon className="h-5 w-5 text-gold-400" />}
      </div>
    </div>
  );
}

function Sparkline() {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={portfolioValueSeries} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="gold-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c9a961" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#c9a961" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#15314f" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="m" stroke="#64748b" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis
          stroke="#64748b"
          tick={{ fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          domain={['dataMin - 0.05', 'dataMax + 0.05']}
          tickFormatter={(v) => `$${v.toFixed(2)}B`}
        />
        <Tooltip
          contentStyle={{
            background: '#0a1628',
            border: '1px solid #c9a961',
            borderRadius: 6,
            fontSize: 12,
          }}
          formatter={(v) => [`$${Number(v).toFixed(2)}B`, 'GAV']}
        />
        <Area type="monotone" dataKey="v" stroke="#c9a961" strokeWidth={2} fill="url(#gold-fill)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default function PortfolioHealth({ onGo }) {
  const actionItems = majorExpirations.filter((m) => m.priority === 'ACTION REQUIRED');

  return (
    <>
      <PageHeader
        eyebrow="Portfolio Health · Office of the Principal"
        title="Institutional Portfolio Intelligence"
        subtitle="Consolidated view of the Cogswell Realty balance sheet — 17 Manhattan assets, institutional debt, large-block lease roll, and active capital plans."
      />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Gross Asset Value" value={fmt.compact(portfolioKpis.aum)} sub="+4.8% YoY · appraised" icon={TrendingUp} />
        <StatCard label="Portfolio NOI (LTM)" value={fmt.compact(portfolioKpis.noiLtm)} sub="+3.1% same-store" icon={Activity} />
        <StatCard label="Weighted Occupancy" value={fmt.pct(portfolioKpis.occupancy)} sub={`${portfolioKpis.assets} assets · ${(portfolioKpis.sqft / 1_000_000).toFixed(2)}M SF`} icon={Percent} />
        <StatCard label="Weighted DSCR" value={`${portfolioKpis.dscrWeighted.toFixed(2)}x`} sub="institutional covenants in compliance" icon={ShieldCheck} tone="emerald" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="panel p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="panel-eyebrow">Trailing 12 Months</div>
              <div className="panel-title">Portfolio Valuation Arc</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="chip-gold">Appraised Monthly</span>
              <span className="chip-navy">Debt-adjusted</span>
            </div>
          </div>
          <div className="mt-4">
            <Sparkline />
          </div>
        </div>

        <div className="panel p-5">
          <div className="panel-eyebrow">Asset Class Mix</div>
          <div className="panel-title">Strategic Allocation</div>
          <div className="mt-2">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={assetClassMix}
                  dataKey="value"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={2}
                  stroke="#0a1628"
                >
                  {assetClassMix.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#0a1628',
                    border: '1px solid #c9a961',
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                  formatter={(v, n) => [`${v}%`, n]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-1">
            {assetClassMix.map((a) => (
              <div key={a.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-300">
                  <span className="inline-block h-2 w-2 rounded-sm" style={{ background: a.fill }} />
                  {a.name}
                </span>
                <span className="font-mono text-slate-400">{a.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="panel p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="panel-eyebrow">Lease Expiration Schedule</div>
              <div className="panel-title">Roll-Forward (000s SF)</div>
            </div>
            <button onClick={() => onGo('expirations')} className="btn-ghost">
              Open Heat Map <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-4">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={rollForward} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid stroke="#15314f" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="yr" stroke="#64748b" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(201,169,97,0.08)' }}
                  contentStyle={{
                    background: '#0a1628',
                    border: '1px solid #c9a961',
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                  formatter={(v) => [`${v}k SF`, 'Expiring']}
                />
                <Bar dataKey="roll" radius={[4, 4, 0, 0]}>
                  {rollForward.map((e, i) => (
                    <Cell
                      key={i}
                      fill={
                        e.yr === '2027'
                          ? '#d48a7a'
                          : e.yr === '2031'
                          ? '#e4cf8a'
                          : '#274f7a'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-sm bg-crimson-accent" /> 2027 · Emblem vacancy
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-sm bg-gold-200" /> 2031 · Harlem swap window
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-sm bg-navy-500" /> Balance of roll
            </span>
          </div>
        </div>

        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <div className="panel-eyebrow">Principal Priorities</div>
            <span className="chip-crimson">
              <AlertTriangle className="h-3 w-3" /> {actionItems.length} action
            </span>
          </div>
          <div className="panel-title">Top of Desk</div>
          <div className="mt-4 space-y-3">
            {actionItems.map((a) => (
              <button
                key={a.id}
                onClick={() => onGo('expirations', a.id)}
                className="w-full text-left rounded-md border border-gold-500/30 bg-gradient-to-br from-navy-800/80 to-navy-900/80 p-4 hover:border-gold-500/70 transition group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="chip-gold">{a.tag}</span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
                    Exp. {fmt.date(a.expiry)}
                  </span>
                </div>
                <div className="font-display text-lg text-ivory">{a.tenant}</div>
                <div className="text-xs text-slate-300">{a.property}</div>
                <div className="mt-2 grid grid-cols-3 gap-2 text-[11px]">
                  <div>
                    <div className="text-slate-500 uppercase tracking-[0.2em] text-[9px]">Block</div>
                    <div className="font-mono text-ivory">{fmt.sqft(a.sqft)}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 uppercase tracking-[0.2em] text-[9px]">In-place</div>
                    <div className="font-mono text-ivory">${a.rentPsf}/sf</div>
                  </div>
                  <div>
                    <div className="text-slate-500 uppercase tracking-[0.2em] text-[9px]">Status</div>
                    <div className="text-gold-300 capitalize">{a.status}</div>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-400 italic">{a.strategy}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="panel p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="panel-eyebrow">Manhattan Footprint</div>
              <div className="panel-title">Vertical Integration · Own / Manage / Construct / Lease</div>
            </div>
            <button onClick={() => onGo('capital')} className="btn-ghost">
              Detail <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-4 divide-y divide-navy-700/50">
            {manhattanFootprint.slice(0, 6).map((p) => (
              <div key={p.name} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-md border border-navy-700/70 bg-navy-900 flex items-center justify-center">
                    <Building2 className="h-4 w-4 text-gold-400" />
                  </div>
                  <div>
                    <div className="text-sm text-ivory">{p.name}</div>
                    <div className="text-[11px] text-slate-400">
                      {p.neighborhood} · {p.asset}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="font-mono text-xs text-slate-300">{fmt.sqft(p.sqft)}</div>
                  <span className="chip-navy">{p.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-5">
          <div className="panel-eyebrow">Risk Meter</div>
          <div className="panel-title">Covenants &amp; Signal</div>
          <ul className="mt-4 space-y-4">
            <li className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-200">
                <Gauge className="h-4 w-4 text-emerald-accent" /> DSCR floor
              </div>
              <span className="chip-emerald">1.41x vs 1.20x covenant</span>
            </li>
            <li className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-200">
                <CircleDot className="h-4 w-4 text-gold-400" /> Concentration
              </div>
              <span className="chip-gold">No asset &gt; 14% GAV</span>
            </li>
            <li className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-200">
                <Sparkles className="h-4 w-4 text-gold-400" /> AI Signal
              </div>
              <span className="chip-gold">Medical demand · rising</span>
            </li>
            <li className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-200">
                <AlertTriangle className="h-4 w-4 text-crimson-accent" /> Rollover Exposure
              </div>
              <span className="chip-crimson">2027 concentrated</span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
