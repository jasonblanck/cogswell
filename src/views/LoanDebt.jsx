import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Banknote,
  Building2,
  FileSignature,
  Landmark,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import {
  debtSchedule,
  fmt,
  harlemBuilding,
  nursingTransition,
  portfolioKpis,
} from '../data/portfolio.js';
import StackingPlan from '../components/StackingPlan.jsx';

function ProformaLine({ label, today, stabilized, unit = '$' }) {
  return (
    <div className="data-row">
      <div className="text-sm text-slate-300">{label}</div>
      <div className="flex items-center gap-6">
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Today</div>
          <div className="font-mono text-sm text-slate-200">
            {unit === '$' ? fmt.compact(today) : today}
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-[0.22em] text-gold-400/80">Stabilized</div>
          <div className="font-mono text-sm text-gold-200">
            {unit === '$' ? fmt.compact(stabilized) : stabilized}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoanDebt() {
  const { loan } = harlemBuilding;

  return (
    <>
      <PageHeader
        eyebrow="Loan / Debt Tracking"
        title="Bank-Ready · Institutional Pro-Forma"
        subtitle="The ten-year fixed debt package written against Harlem Medical Tower. Pre-leasing the College of Nursing today stabilizes the debt service for the next decade."
      />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="panel p-5">
          <div className="stat-label">Harlem Debt Balance</div>
          <div className="stat-value mt-2">{fmt.compact(loan.balance)}</div>
          <div className="text-xs text-slate-400 mt-1">{loan.lender} · {loan.term}</div>
        </div>
        <div className="panel p-5">
          <div className="stat-label">Coupon</div>
          <div className="stat-value mt-2">{fmt.pct(loan.rate, 2)}</div>
          <div className="text-xs text-slate-400 mt-1">Fixed · matures {fmt.date(loan.maturity)}</div>
        </div>
        <div className="panel p-5">
          <div className="stat-label">LTV</div>
          <div className="stat-value mt-2">{fmt.pct(loan.ltv)}</div>
          <div className="text-xs text-slate-400 mt-1">Appraised · conservative</div>
        </div>
        <div className="panel p-5 bg-gradient-to-br from-emerald-accent/10 to-transparent border-emerald-accent/30 border">
          <div className="stat-label">DSCR Trajectory</div>
          <div className="stat-value mt-2">
            {loan.dscrCurrent.toFixed(2)}x
            <span className="text-gold-300 font-mono text-base ml-2">→ {loan.dscrProjected.toFixed(2)}x</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">Floor {loan.dscrRequired.toFixed(2)}x · covenant healthy</div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="panel p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="panel-eyebrow">10-Year Debt Service Coverage</div>
              <div className="panel-title">Nursing Swap · DSCR Lift</div>
            </div>
            <span className="chip-emerald">
              <ShieldCheck className="h-3 w-3" /> Covenant Safe
            </span>
          </div>
          <div className="mt-4">
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={debtSchedule} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="noi-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c9a961" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#c9a961" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#15314f" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="yr" stroke="#64748b" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis
                  yAxisId="left"
                  stroke="#64748b"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}M`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#64748b"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  domain={[1.2, 2]}
                  tickFormatter={(v) => `${v.toFixed(2)}x`}
                />
                <Tooltip
                  contentStyle={{
                    background: '#0a1628',
                    border: '1px solid #c9a961',
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="noi"
                  name="NOI ($M)"
                  stroke="#c9a961"
                  strokeWidth={2}
                  fill="url(#noi-fill)"
                />
                <Bar yAxisId="left" dataKey="service" name="Debt Service ($M)" fill="#274f7a" radius={[3, 3, 0, 0]} />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="coverage"
                  name="DSCR"
                  stroke="#e4cf8a"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#e4cf8a' }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <div className="panel-eyebrow flex items-center gap-2">
            <FileSignature className="h-3 w-3" /> Bank-Ready Pro-Forma
          </div>
          <div className="panel-title">250,000 SF · Consolidated</div>
          <div className="mt-4 space-y-1">
            <ProformaLine label="Gross Revenue" today={16_200_000} stabilized={19_400_000} />
            <ProformaLine label="Operating Expense" today={5_600_000} stabilized={6_300_000} />
            <ProformaLine label="Net Operating Income" today={10_600_000} stabilized={13_100_000} />
            <ProformaLine label="Debt Service" today={7_800_000} stabilized={7_800_000} />
            <ProformaLine label="Free Cash Flow" today={2_800_000} stabilized={5_300_000} />
            <ProformaLine label="Implied Cap Rate" today="6.1%" stabilized="7.5%" unit="%" />
            <ProformaLine label="DSCR" today="1.36x" stabilized="1.68x" unit="%" />
          </div>

          <div className="gold-hairline my-4" />

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-brass flex items-center justify-center text-navy-950">
              <Landmark className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-ivory">Institutional Life Co.</div>
              <div className="text-[11px] text-slate-400">10-yr fixed · 5.48% · IG rated</div>
            </div>
            <button className="btn-ghost">
              <Banknote className="h-3.5 w-3.5" />
              Term Sheet
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="panel p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="panel-eyebrow">Five-Year Transition Runway</div>
              <div className="panel-title">Anchor Vacate · Nursing Build-Out</div>
            </div>
            <span className="chip-gold">
              <Sparkles className="h-3 w-3" /> Pre-leased today
            </span>
          </div>
          <div className="mt-4">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={nursingTransition} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="anchor-fade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d48a7a" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="#d48a7a" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="nursing-rise" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c9a961" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="#c9a961" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#15314f" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" stroke="#64748b" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={{
                    background: '#0a1628',
                    border: '1px solid #c9a961',
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
                <Area
                  type="monotone"
                  dataKey="anchorOccupancy"
                  name="Anchor Occupancy"
                  stroke="#d48a7a"
                  fill="url(#anchor-fade)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="nursingBuildout"
                  name="Nursing College Build-out"
                  stroke="#c9a961"
                  fill="url(#nursing-rise)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <div className="panel-eyebrow">Phase Detail</div>
          <div className="panel-title">5-Year Runway</div>
          <ul className="mt-4 space-y-3">
            {nursingTransition.map((p) => (
              <li key={p.year} className="flex items-start gap-3">
                <div className="mt-1 h-6 w-6 shrink-0 rounded-full bg-brass text-navy-950 text-[11px] font-semibold flex items-center justify-center">
                  {p.year.slice(0, 2)}
                </div>
                <div className="flex-1 border-b border-navy-700/40 pb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-ivory">{p.phase}</span>
                    <span className="font-mono text-xs text-gold-300">
                      DSCR {p.debtCoverage.toFixed(2)}x
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">{p.year}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <StackingPlan />
      </section>

      <section className="mt-6">
        <div className="panel p-5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-navy-800 border border-gold-500/40 flex items-center justify-center">
              <Building2 className="h-5 w-5 text-gold-400" />
            </div>
            <div className="flex-1">
              <div className="panel-eyebrow">Portfolio-Level Debt</div>
              <div className="panel-title">Consolidated Leverage Posture</div>
            </div>
            <div className="flex items-center gap-6">
              <div>
                <div className="stat-label">Total Debt</div>
                <div className="font-display text-2xl text-ivory">{fmt.compact(portfolioKpis.debtBalance)}</div>
              </div>
              <div>
                <div className="stat-label">Wtd DSCR</div>
                <div className="font-display text-2xl brass-text">{portfolioKpis.dscrWeighted.toFixed(2)}x</div>
              </div>
              <div>
                <div className="stat-label">Unused Capacity</div>
                <div className="font-display text-2xl text-ivory">{fmt.compact(380_000_000)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
