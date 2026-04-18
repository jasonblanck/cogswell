import React from 'react';
import {
  Area,
  AreaChart,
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
import {
  AlertCircle,
  Banknote,
  CheckCircle2,
  CircleDashed,
  Clock,
  CreditCard,
  FileSpreadsheet,
  Landmark,
  Receipt,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import {
  arAging,
  cashFlow90,
  closeChecklist,
  collectionsByAsset,
  fmt,
  glSummary,
  operationsKpis,
  payablesQueue,
} from '../data/portfolio.js';

const STATUS_CHIP = {
  paid: 'chip-emerald',
  partial: 'chip-gold',
  delinquent: 'chip-crimson',
  approved: 'chip-emerald',
  pending: 'chip-gold',
  scheduled: 'chip-navy',
  done: 'chip-emerald',
  'in-progress': 'chip-gold',
};

function Stat({ label, value, sub, icon: Icon, tone = 'gold' }) {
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

function Collections() {
  const totalBilled = collectionsByAsset.reduce((s, a) => s + a.billed, 0);
  const totalCollected = collectionsByAsset.reduce((s, a) => s + a.collected, 0);
  const pct = (totalCollected / totalBilled) * 100;

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="panel-eyebrow">Rent Collections</div>
          <div className="panel-title">April 2026 · Property-Level</div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="stat-label">Collection Rate</div>
            <div className="font-display text-2xl brass-text">{pct.toFixed(1)}%</div>
          </div>
          <span className="chip-emerald">
            <ShieldCheck className="h-3 w-3" /> On pace
          </span>
        </div>
      </div>

      <div className="gold-hairline my-4" />

      <div className="overflow-hidden rounded-md border border-navy-700/60">
        <table className="w-full text-sm">
          <thead className="bg-navy-900/60">
            <tr className="text-[10px] uppercase tracking-[0.25em] text-slate-400">
              <th className="text-left font-medium px-4 py-2.5">Asset</th>
              <th className="text-right font-medium px-4 py-2.5">Billed</th>
              <th className="text-right font-medium px-4 py-2.5">Collected</th>
              <th className="text-right font-medium px-4 py-2.5">Outstanding</th>
              <th className="text-left font-medium px-4 py-2.5 w-52">% Collected</th>
              <th className="text-left font-medium px-4 py-2.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-700/40">
            {collectionsByAsset.map((a) => {
              const p = (a.collected / a.billed) * 100;
              return (
                <tr key={a.property} className="hover:bg-navy-800/40 transition">
                  <td className="px-4 py-3 text-ivory">{a.property}</td>
                  <td className="px-4 py-3 text-right font-mono text-slate-300">
                    {fmt.compact(a.billed)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-slate-200">
                    {fmt.compact(a.collected)}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-mono ${
                      a.outstanding === 0 ? 'text-slate-500' : 'text-crimson-accent'
                    }`}
                  >
                    {a.outstanding === 0 ? '—' : fmt.compact(a.outstanding)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 flex-1 rounded-full bg-navy-700/60 overflow-hidden">
                        <div
                          className={`h-full ${
                            p === 100
                              ? 'bg-emerald-accent'
                              : p >= 90
                              ? 'bg-brass'
                              : 'bg-crimson-accent'
                          }`}
                          style={{ width: `${p}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs text-slate-300 w-10 text-right">
                        {p.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={STATUS_CHIP[a.status]}>{a.status}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="bg-navy-900/70">
            <tr className="text-sm text-ivory">
              <td className="px-4 py-3 font-medium">Portfolio total</td>
              <td className="px-4 py-3 text-right font-mono">{fmt.compact(totalBilled)}</td>
              <td className="px-4 py-3 text-right font-mono brass-text">
                {fmt.compact(totalCollected)}
              </td>
              <td className="px-4 py-3 text-right font-mono text-crimson-accent">
                {fmt.compact(totalBilled - totalCollected)}
              </td>
              <td />
              <td className="px-4 py-3">
                <span className="chip-gold">{pct.toFixed(1)}% collected</span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

function AgingChart() {
  return (
    <div className="panel p-5">
      <div className="panel-eyebrow">Receivables Aging</div>
      <div className="panel-title">A/R by Bucket</div>
      <div className="mt-4">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={arAging} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#15314f" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="bucket" stroke="#64748b" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              stroke="#64748b"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1_000_000).toFixed(1)}M`}
            />
            <Tooltip
              cursor={{ fill: 'rgba(201,169,97,0.08)' }}
              contentStyle={{
                background: '#0a1628',
                border: '1px solid #c9a961',
                borderRadius: 6,
                fontSize: 12,
              }}
              formatter={(v) => [fmt.compact(Number(v)), 'Outstanding']}
            />
            <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
              {arAging.map((b, i) => (
                <Cell
                  key={i}
                  fill={
                    b.bucket === 'Current'
                      ? '#274f7a'
                      : b.bucket === '1–30 days'
                      ? '#c9a961'
                      : b.bucket === '31–60 days'
                      ? '#d4b65f'
                      : '#d48a7a'
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-md border border-navy-700/60 bg-navy-900/60 p-3">
          <div className="stat-label">DSO</div>
          <div className="font-display text-xl text-ivory">3.1 days</div>
        </div>
        <div className="rounded-md border border-gold-500/30 bg-navy-900/60 p-3">
          <div className="stat-label">Past Due &gt; 30</div>
          <div className="font-display text-xl brass-text">
            {fmt.compact(operationsKpis.arOver30)}
          </div>
        </div>
      </div>
    </div>
  );
}

function Payables() {
  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="panel-eyebrow">Accounts Payable</div>
          <div className="panel-title">Bill Pay Queue · This Week</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="chip-gold">
            <Clock className="h-3 w-3" /> {payablesQueue.filter((p) => p.status === 'pending').length} pending
          </span>
          <span className="chip-emerald">
            <CheckCircle2 className="h-3 w-3" /> {payablesQueue.filter((p) => p.status === 'approved').length} approved
          </span>
        </div>
      </div>

      <div className="gold-hairline my-4" />

      <div className="overflow-hidden rounded-md border border-navy-700/60">
        <table className="w-full text-sm">
          <thead className="bg-navy-900/60">
            <tr className="text-[10px] uppercase tracking-[0.25em] text-slate-400">
              <th className="text-left font-medium px-4 py-2.5">Vendor</th>
              <th className="text-left font-medium px-4 py-2.5">Category</th>
              <th className="text-right font-medium px-4 py-2.5">Amount</th>
              <th className="text-left font-medium px-4 py-2.5">Due</th>
              <th className="text-left font-medium px-4 py-2.5">Status</th>
              <th className="text-right font-medium px-4 py-2.5">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-700/40">
            {payablesQueue.map((p) => (
              <tr key={p.vendor + p.amount} className="hover:bg-navy-800/40 transition">
                <td className="px-4 py-3">
                  <div className="text-ivory">{p.vendor}</div>
                  <div className="text-[11px] text-slate-500">{p.memo}</div>
                </td>
                <td className="px-4 py-3">
                  <span className="chip-navy">{p.category}</span>
                </td>
                <td className="px-4 py-3 text-right font-mono text-slate-200">
                  {fmt.compact(p.amount)}
                </td>
                <td className="px-4 py-3 text-slate-300 font-mono text-xs">{fmt.date(p.due)}</td>
                <td className="px-4 py-3">
                  <span className={STATUS_CHIP[p.status]}>{p.status}</span>
                </td>
                <td className="px-4 py-3 text-right">
                  {p.status === 'pending' ? (
                    <button className="btn-ghost">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                    </button>
                  ) : p.status === 'approved' ? (
                    <button className="btn-gold">
                      <Banknote className="h-3.5 w-3.5" /> Pay
                    </button>
                  ) : (
                    <span className="text-[11px] text-slate-500 uppercase tracking-[0.2em]">
                      Queued
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CashFlow() {
  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="panel-eyebrow">Treasury · 12-Week Cash</div>
          <div className="panel-title">Inflow vs Outflow ($M)</div>
        </div>
        <span className="chip-gold">
          <Sparkles className="h-3 w-3" /> Forecast-aligned
        </span>
      </div>
      <div className="mt-4">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={cashFlow90} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="inflow-g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c9a961" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#c9a961" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="outflow-g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d48a7a" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#d48a7a" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#15314f" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="d" stroke="#64748b" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              stroke="#64748b"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v}M`}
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
            <Area type="monotone" dataKey="inflow" name="Rent Inflow" stroke="#c9a961" strokeWidth={2} fill="url(#inflow-g)" />
            <Area type="monotone" dataKey="outflow" name="A/P Outflow" stroke="#d48a7a" strokeWidth={2} fill="url(#outflow-g)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-md border border-navy-700/60 bg-navy-900/60 p-3">
          <div className="stat-label">Operating Cash</div>
          <div className="font-display text-xl text-ivory">
            {fmt.compact(operationsKpis.cashOperating)}
          </div>
        </div>
        <div className="rounded-md border border-navy-700/60 bg-navy-900/60 p-3">
          <div className="stat-label">Reserves</div>
          <div className="font-display text-xl text-ivory">
            {fmt.compact(operationsKpis.cashReserves)}
          </div>
        </div>
        <div className="rounded-md border border-gold-500/30 bg-navy-900/60 p-3">
          <div className="stat-label">12W Net</div>
          <div className="font-display text-xl brass-text">+$12.1M</div>
        </div>
      </div>
    </div>
  );
}

function GLSnapshot() {
  return (
    <div className="panel p-5">
      <div className="panel-eyebrow flex items-center gap-2">
        <FileSpreadsheet className="h-3 w-3" /> General Ledger
      </div>
      <div className="panel-title">April 2026 · Snapshot</div>
      <div className="gold-hairline my-4" />
      <div className="overflow-hidden rounded-md border border-navy-700/60">
        <table className="w-full text-sm">
          <thead className="bg-navy-900/60">
            <tr className="text-[10px] uppercase tracking-[0.25em] text-slate-400">
              <th className="text-left font-medium px-4 py-2.5">Account</th>
              <th className="text-right font-medium px-4 py-2.5">MTD</th>
              <th className="text-right font-medium px-4 py-2.5">Budget</th>
              <th className="text-right font-medium px-4 py-2.5">YTD</th>
              <th className="text-right font-medium px-4 py-2.5">Prior YTD</th>
              <th className="text-right font-medium px-4 py-2.5">Δ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-700/40">
            {glSummary.map((l) => {
              const delta = l.ytd - l.prior;
              const pctDelta = (delta / Math.abs(l.prior)) * 100;
              const emphasize = /net operating income|free cash flow/i.test(l.line);
              return (
                <tr
                  key={l.line}
                  className={`hover:bg-navy-800/40 transition ${
                    emphasize ? 'bg-navy-800/30' : ''
                  }`}
                >
                  <td
                    className={`px-4 py-3 ${
                      emphasize ? 'font-display text-ivory' : 'text-slate-200'
                    }`}
                  >
                    {l.line}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-slate-200">
                    {l.mtd >= 0 ? '' : '('}
                    ${Math.abs(l.mtd).toFixed(2)}M
                    {l.mtd >= 0 ? '' : ')'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-slate-400">
                    {l.budget >= 0 ? '' : '('}
                    ${Math.abs(l.budget).toFixed(2)}M
                    {l.budget >= 0 ? '' : ')'}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-mono ${
                      emphasize ? 'brass-text' : 'text-slate-200'
                    }`}
                  >
                    {l.ytd >= 0 ? '' : '('}
                    ${Math.abs(l.ytd).toFixed(1)}M
                    {l.ytd >= 0 ? '' : ')'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-slate-500">
                    {l.prior >= 0 ? '' : '('}
                    ${Math.abs(l.prior).toFixed(1)}M
                    {l.prior >= 0 ? '' : ')'}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-mono text-xs ${
                      delta >= 0 ? 'text-emerald-accent' : 'text-crimson-accent'
                    }`}
                  >
                    {delta >= 0 ? '▲' : '▼'} {Math.abs(pctDelta).toFixed(1)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MonthCloseChecklist() {
  const done = closeChecklist.filter((c) => c.status === 'done').length;
  const pct = (done / closeChecklist.length) * 100;
  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="panel-eyebrow">Month-End Close</div>
          <div className="panel-title">Day {operationsKpis.closeDay} of {operationsKpis.closeDayTarget}</div>
        </div>
        <span className="chip-emerald">
          <CheckCircle2 className="h-3 w-3" /> On schedule
        </span>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
          <span className="uppercase tracking-[0.22em]">Progress</span>
          <span className="font-mono text-gold-300">{pct.toFixed(0)}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-navy-700/60 overflow-hidden">
          <div className="h-full bg-brass" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <ul className="mt-5 space-y-2">
        {closeChecklist.map((c) => {
          const Icon =
            c.status === 'done'
              ? CheckCircle2
              : c.status === 'in-progress'
              ? CircleDashed
              : AlertCircle;
          return (
            <li
              key={c.task}
              className="flex items-center gap-3 rounded-md border border-navy-700/50 bg-navy-900/50 px-3 py-2"
            >
              <Icon
                className={`h-4 w-4 ${
                  c.status === 'done'
                    ? 'text-emerald-accent'
                    : c.status === 'in-progress'
                    ? 'text-gold-400'
                    : 'text-slate-500'
                }`}
              />
              <div className="flex-1 text-sm text-slate-200">{c.task}</div>
              <span className="text-[11px] text-slate-500">{c.owner}</span>
              <span className={STATUS_CHIP[c.status]}>{c.status}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Operations() {
  return (
    <>
      <PageHeader
        eyebrow="Operations · Controller's Desk"
        title="Rent · Bill Pay · Accounting"
        subtitle="Back-office discipline that keeps institutional covenants clean. Rent collection, A/P queue, treasury cash, and the month-end close — live."
      />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat
          label="Collections MTD"
          value={fmt.compact(operationsKpis.collectionsMtd)}
          sub={`${(operationsKpis.collectionRate * 100).toFixed(1)}% of billed · ${fmt.compact(operationsKpis.collectionsBudget)} budget`}
          icon={Receipt}
          tone="emerald"
        />
        <Stat
          label="A/R Outstanding"
          value={fmt.compact(operationsKpis.arBalance)}
          sub={`${fmt.compact(operationsKpis.arOver30)} past 30 days`}
          icon={Wallet}
          tone="gold"
        />
        <Stat
          label="A/P Due This Week"
          value={fmt.compact(operationsKpis.payablesDue)}
          sub={`${fmt.compact(operationsKpis.payablesApproved)} approved`}
          icon={CreditCard}
        />
        <Stat
          label="Cash Position"
          value={fmt.compact(operationsKpis.cashOperating + operationsKpis.cashReserves)}
          sub={`${fmt.compact(operationsKpis.cashOperating)} operating · ${fmt.compact(operationsKpis.cashReserves)} reserves`}
          icon={Landmark}
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="xl:col-span-2">
          <Collections />
        </div>
        <AgingChart />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="xl:col-span-2">
          <Payables />
        </div>
        <CashFlow />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <GLSnapshot />
        </div>
        <MonthCloseChecklist />
      </section>
    </>
  );
}
