import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CalendarClock,
  Cpu,
  Droplets,
  FlaskConical,
  Flame,
  Handshake,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Thermometer,
  TriangleAlert,
  Users2,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import {
  fmt,
  harlemBuilding,
  majorExpirations,
  medicalLeads,
} from '../data/portfolio.js';

const PRIORITY_TONE = {
  'ACTION REQUIRED': 'crimson',
  Monitor: 'gold',
  Stable: 'navy',
};

function yearsBetween(iso) {
  const now = new Date('2026-04-18');
  const then = new Date(iso);
  return Math.max(0, (then - now) / (1000 * 60 * 60 * 24 * 365.25));
}

function HeatMap({ onPick, selected }) {
  const startYear = 2026;
  const endYear = 2033;
  const years = [];
  for (let y = startYear; y <= endYear; y++) years.push(y);

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="panel-eyebrow">Heat Map</div>
          <div className="panel-title">Large-Block Expiration Runway</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="chip-crimson">
            <AlertTriangle className="h-3 w-3" /> Action required
          </span>
          <span className="chip-gold">Monitor</span>
          <span className="chip-navy">Stable</span>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto no-scrollbar">
        <div className="min-w-[720px]">
        <div
          className="grid text-[10px] uppercase tracking-[0.3em] text-slate-500 px-2 mb-2"
          style={{ gridTemplateColumns: '260px repeat(8, minmax(0, 1fr))' }}
        >
          <div />
          {years.map((y) => (
            <div key={y} className="text-center">
              {y}
            </div>
          ))}
        </div>

        {majorExpirations.map((lease) => {
          const expYear = new Date(lease.expiry).getFullYear();
          const tone = PRIORITY_TONE[lease.priority] || 'navy';
          const isSelected = selected === lease.id;

          return (
            <button
              key={lease.id}
              onClick={() => onPick(lease.id)}
              className={`w-full grid items-center py-2 text-left border-b border-navy-700/40 transition ${
                isSelected ? 'bg-navy-800/60' : 'hover:bg-navy-800/30'
              }`}
              style={{ gridTemplateColumns: '260px repeat(8, minmax(0, 1fr))' }}
            >
              <div className="pr-4">
                <div className="text-sm text-ivory leading-tight">{lease.tenant}</div>
                <div className="text-[11px] text-slate-400">{lease.property}</div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-mono text-[11px] text-slate-400">
                    {fmt.sqft(lease.sqft)}
                  </span>
                  {lease.tag && <span className="chip-gold">{lease.tag}</span>}
                </div>
              </div>
              {years.map((y) => {
                const active = y === expYear;
                const leading = y < expYear;
                return (
                  <div key={y} className="px-1">
                    <div
                      className={`h-8 rounded-sm border transition ${
                        active
                          ? tone === 'crimson'
                            ? 'bg-crimson-accent/80 border-crimson-accent animate-pulseGold'
                            : tone === 'gold'
                            ? 'bg-gold-500/70 border-gold-400'
                            : 'bg-navy-500 border-navy-400'
                          : leading
                          ? tone === 'crimson'
                            ? 'bg-crimson-accent/15 border-crimson-accent/30'
                            : tone === 'gold'
                            ? 'bg-gold-500/10 border-gold-500/30'
                            : 'bg-navy-700/40 border-navy-600/40'
                          : 'bg-navy-900/40 border-navy-700/40'
                      }`}
                      title={active ? `Expires ${fmt.date(lease.expiry)}` : ''}
                    />
                  </div>
                );
              })}
            </button>
          );
        })}
        </div>
      </div>
    </div>
  );
}

function LeaseDetail({ lease }) {
  if (!lease) return null;
  const years = yearsBetween(lease.expiry);

  return (
    <div className="panel p-5">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {lease.tag ? (
              <span className="chip-gold">{lease.tag}</span>
            ) : (
              <span className="chip-navy">Large-Block</span>
            )}
            <span className="chip-navy">{lease.priority}</span>
          </div>
          <div className="panel-title">{lease.tenant}</div>
          <div className="text-sm text-slate-400">{lease.property} · Floors {lease.floors}</div>
        </div>
        <div className="sm:text-right">
          <div className="stat-label">Time to Expiry</div>
          <div className="font-display text-4xl brass-text">
            {years.toFixed(1)}<span className="text-lg text-slate-400 ml-1">yrs</span>
          </div>
          <div className="text-[11px] text-slate-400">Exp. {fmt.date(lease.expiry)}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-5">
        <div className="rounded-md border border-navy-700/60 bg-navy-900/60 p-3">
          <div className="stat-label">Block</div>
          <div className="font-display text-xl text-ivory">{fmt.sqft(lease.sqft)}</div>
        </div>
        <div className="rounded-md border border-navy-700/60 bg-navy-900/60 p-3">
          <div className="stat-label">In-place Rent</div>
          <div className="font-display text-xl text-ivory">${lease.rentPsf}/sf</div>
        </div>
        <div className="rounded-md border border-navy-700/60 bg-navy-900/60 p-3">
          <div className="stat-label">Annualized</div>
          <div className="font-display text-xl text-ivory">
            {fmt.compact(lease.sqft * lease.rentPsf)}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-md border border-gold-500/30 bg-gradient-to-br from-navy-800/70 to-navy-900/70 p-4">
        <div className="panel-eyebrow mb-2 flex items-center gap-2">
          <Sparkles className="h-3 w-3" /> Cogswell Strategy
        </div>
        <p className="text-sm text-ivory leading-relaxed">{lease.strategy}</p>
      </div>
    </div>
  );
}

function MedicalSpec({ icon: Icon, label, value }) {
  return (
    <div className="rounded-md border border-navy-700/60 bg-navy-900/60 p-3">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-gold-400/80">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <div className="mt-1 text-sm text-ivory">{value}</div>
    </div>
  );
}

function MedicalExcellence() {
  const specs = harlemBuilding.medicalSpecs;
  return (
    <div className="panel p-6">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <div className="panel-eyebrow flex items-center gap-2">
            <HeartPulse className="h-3 w-3" /> Medical Excellence · Emblem Strategy
          </div>
          <div className="panel-title">"Plug-and-Play" Medical Suite Preservation</div>
          <p className="mt-1 text-sm text-slate-300 max-w-2xl leading-relaxed">
            Institutional tenants underwrite infrastructure. This dashboard codifies the
            building's medical DNA to compress deal time and defend valuation.
          </p>
        </div>
        <span className="chip-gold self-start md:self-auto">
          <ShieldCheck className="h-3 w-3" /> Medical-Grade Certified
        </span>
      </div>

      <div className="gold-hairline my-5" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <MedicalSpec icon={Wrench} label="Floor Load" value={`${specs.floorLoadLbs} psf live load`} />
        <MedicalSpec icon={Building2} label="Slab-to-Slab" value={`${specs.clearHeightFt} ft clear`} />
        <MedicalSpec icon={Droplets} label="Medical Gas" value={specs.medicalGas ? 'O₂ · N₂O · Vacuum · Compressed Air' : 'None'} />
        <MedicalSpec icon={Thermometer} label="HVAC" value={specs.redundantHvac} />
        <MedicalSpec icon={Zap} label="Emergency Power" value={specs.emergencyPower} />
        <MedicalSpec icon={FlaskConical} label="Imaging Ready" value={specs.imagingReady ? 'MRI · CT shielding pre-engineered' : 'No'} />
        <MedicalSpec icon={Wind} label="Bio-Waste Line" value={specs.bioWasteLine ? 'Dedicated riser · compliant' : 'No'} />
        <MedicalSpec icon={Cpu} label="Tenant Systems" value="Epic / Cerner network certified" />
      </div>

      <div className="mt-6">
        <div className="panel-eyebrow mb-3">Qualified Medical / Life-Sci Tenants in Market</div>
        <div className="overflow-x-auto rounded-md border border-navy-700/60">
          <table className="w-full text-sm">
            <thead className="bg-navy-900/60">
              <tr className="text-[10px] uppercase tracking-[0.25em] text-slate-400">
                <th className="text-left font-medium px-4 py-2.5">Institution</th>
                <th className="text-left font-medium px-4 py-2.5">Profile</th>
                <th className="text-left font-medium px-4 py-2.5">Demand</th>
                <th className="text-left font-medium px-4 py-2.5">Fit</th>
                <th className="text-left font-medium px-4 py-2.5">Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-700/40">
              {medicalLeads.map((m) => (
                <tr key={m.name} className="hover:bg-navy-800/40 transition">
                  <td className="px-4 py-3">
                    <div className="text-ivory">{m.name}</div>
                    <div className="text-[11px] text-slate-500">{m.notes}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{m.type}</td>
                  <td className="px-4 py-3 font-mono text-slate-300">{m.demandSqft} SF</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 rounded-full bg-navy-700/60 overflow-hidden">
                        <div
                          className="h-full bg-brass"
                          style={{ width: `${m.fit}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs text-gold-300">{m.fit}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="chip-navy">{m.stage}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function DealRoom() {
  return (
    <div className="panel p-6 relative overflow-hidden">
      <div className="absolute inset-0 shimmer-bg pointer-events-none" />
      <div className="relative">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="panel-eyebrow flex items-center gap-2">
              <Handshake className="h-3 w-3" /> Private Deal Room
            </div>
            <div className="panel-title">Harlem · College of Nursing Transition</div>
            <p className="mt-1 text-sm text-slate-300 max-w-2xl leading-relaxed">
              A dedicated runway built for the Chairman of the Board. Five-year transition
              from the anchor tenant into a pre-leased institutional nursing school —
              underwriting the ten-year fixed loan today.
            </p>
          </div>
          <div className="md:text-right">
            <div className="stat-label">Target Debt Structure</div>
            <div className="font-display text-3xl brass-text">10-Year Fixed</div>
            <div className="text-[11px] text-slate-400">$142M · Institutional Life Co.</div>
          </div>
        </div>

        <div className="gold-hairline my-6" />

        {/* Timeline */}
        <div className="relative">
          <div className="hidden md:block absolute top-8 left-4 right-4 h-px bg-gradient-to-r from-gold-500/10 via-gold-500/60 to-gold-500/10" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-3">
            {[
              { year: '2026', label: 'LOI signed', tone: 'gold', icon: Handshake, body: 'Principal & Chairman align · 10-yr debt package initiated' },
              { year: '2027', label: 'Lease executed', tone: 'gold', icon: Building2, body: 'Institutional lease booked · pre-leasing achieved' },
              { year: '2028', label: 'Design development', tone: 'gold', icon: Wrench, body: 'Medical school programming · simulation labs' },
              { year: '2029', label: 'Phased build-out', tone: 'gold', icon: Flame, body: 'Anchor partial vacate · nursing floors deliver' },
              { year: '2030', label: 'Accreditation · Cohort 1', tone: 'gold', icon: Users2, body: 'First nursing cohort in residence' },
              { year: '2031', label: 'Rent commencement', tone: 'gold', icon: ShieldCheck, body: 'Full occupancy · 10-yr paper amortizing cleanly' },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.year} className="relative text-center">
                  <div className="mx-auto h-8 w-8 rounded-full bg-brass text-navy-950 flex items-center justify-center shadow-elev-lg relative z-10">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="mt-3 font-mono text-xs text-gold-300">{t.year}</div>
                  <div className="font-display text-base text-ivory leading-tight mt-1">
                    {t.label}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">{t.body}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="rounded-md border border-gold-500/30 bg-navy-900/70 p-4">
            <div className="panel-eyebrow">Counterparty</div>
            <div className="mt-1 font-display text-xl text-ivory">Chairman, Nursing Board</div>
            <p className="text-xs text-slate-400 mt-1">Direct principal-to-principal engagement.</p>
          </div>
          <div className="rounded-md border border-gold-500/30 bg-navy-900/70 p-4">
            <div className="panel-eyebrow">Deal Thesis</div>
            <div className="mt-1 font-display text-xl text-ivory">Medical → Educational Medical</div>
            <p className="text-xs text-slate-400 mt-1">
              Investment-grade credit, inflation-indexed, 10-yr term.
            </p>
          </div>
          <div className="rounded-md border border-gold-500/30 bg-navy-900/70 p-4">
            <div className="panel-eyebrow">Impact</div>
            <div className="mt-1 font-display text-xl text-ivory">+25bps DSCR Lift</div>
            <p className="text-xs text-slate-400 mt-1">
              1.42x today → 1.67x at stabilization · covenant headroom extended.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MajorExpirations({ focus }) {
  const [selected, setSelected] = useState(focus || 'harlem-anchor');
  const lease = useMemo(
    () => majorExpirations.find((m) => m.id === selected),
    [selected]
  );

  return (
    <>
      <PageHeader
        eyebrow="Major Expirations"
        title="Pre-Leasing the Next Decade"
        subtitle="Two large-block expirations drive the portfolio's near-term narrative. Both are being addressed proactively — preserving medical classification at 55 Water and swapping the Harlem anchor into a pre-leased College of Nursing."
      />

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="xl:col-span-2">
          <HeatMap onPick={setSelected} selected={selected} />
        </div>
        <LeaseDetail lease={lease} />
      </section>

      <section className="mb-6">
        <MedicalExcellence />
      </section>

      <section>
        <DealRoom />
      </section>
    </>
  );
}
