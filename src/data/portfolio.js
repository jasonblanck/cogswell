// Cogswell Realty — institutional portfolio dataset
// All figures are illustrative for the Command Center demo.

export const firm = {
  name: 'Cogswell Realty',
  tagline: 'Institutional Portfolio Intelligence',
  principal: 'Office of the Principal',
  founded: 1958,
  vertical: ['Ownership', 'Asset Management', 'Construction', 'Leasing'],
  hq: '505 Fifth Avenue, New York, NY',
};

export const portfolioKpis = {
  aum: 2_840_000_000, // $2.84B gross asset value
  sqft: 4_620_000,
  occupancy: 0.923,
  waultYears: 7.4,
  noiLtm: 168_400_000,
  debtBalance: 1_612_000_000,
  dscrWeighted: 1.41,
  assets: 17,
};

export const portfolioValueSeries = [
  { m: 'May', v: 2.71 },
  { m: 'Jun', v: 2.73 },
  { m: 'Jul', v: 2.76 },
  { m: 'Aug', v: 2.78 },
  { m: 'Sep', v: 2.79 },
  { m: 'Oct', v: 2.81 },
  { m: 'Nov', v: 2.80 },
  { m: 'Dec', v: 2.82 },
  { m: 'Jan', v: 2.83 },
  { m: 'Feb', v: 2.83 },
  { m: 'Mar', v: 2.84 },
  { m: 'Apr', v: 2.84 },
];

// Large-block leases flagged for principal review
export const majorExpirations = [
  {
    id: 'harlem-anchor',
    tenant: 'Harlem Anchor Institution',
    property: '125th Street · Harlem Medical Tower',
    sqft: 67_000,
    floors: '3–6',
    expiry: '2031-04-30',
    rentPsf: 64,
    priority: 'ACTION REQUIRED',
    status: 'pre-lease pipeline',
    strategy: 'Pre-leased swap to College of Nursing · secures 10-yr institutional debt',
    highlight: true,
    tag: 'HARLEM SWAP',
  },
  {
    id: 'emblem-suite',
    tenant: 'EmblemHealth',
    property: '55 Water Street · Financial District',
    sqft: 112_400,
    floors: '14–19',
    expiry: '2027-09-30',
    rentPsf: 78,
    priority: 'ACTION REQUIRED',
    status: 'medical-to-medical conversion',
    strategy: 'Preserve medical classification · plug-and-play lead-gen to institutional health systems',
    highlight: true,
    tag: 'MEDICAL PRESERVATION',
  },
  {
    id: 'midtown-law',
    tenant: 'Whitfield & Greer LLP',
    property: '505 Fifth Avenue',
    sqft: 48_200,
    floors: '22–24',
    expiry: '2028-12-31',
    rentPsf: 96,
    priority: 'Monitor',
    status: 'renewal dialogue Q2',
    strategy: 'Blend-and-extend discussion in motion',
    highlight: false,
  },
  {
    id: 'soho-creative',
    tenant: 'Meridian Studios',
    property: '430 Broadway · SoHo',
    sqft: 24_800,
    floors: 'PH + 7',
    expiry: '2026-06-30',
    rentPsf: 88,
    priority: 'Monitor',
    status: 'market test',
    strategy: 'Creative-class retention · holdover risk modeled',
    highlight: false,
  },
  {
    id: 'fidi-tech',
    tenant: 'Relay Systems',
    property: '88 Pine Street',
    sqft: 36_500,
    floors: '9–11',
    expiry: '2029-03-31',
    rentPsf: 71,
    priority: 'Stable',
    status: 'on plan',
    strategy: 'Mark-to-market at expiry · +11% underwriting',
    highlight: false,
  },
  {
    id: 'uws-retail',
    tenant: 'Halsted & Co.',
    property: '2180 Broadway · UWS',
    sqft: 12_400,
    floors: 'Ground + Mezz',
    expiry: '2030-01-31',
    rentPsf: 180,
    priority: 'Stable',
    status: 'on plan',
    strategy: 'Long-dated · inflation-indexed',
    highlight: false,
  },
];

export const harlemBuilding = {
  address: '125th Street · Harlem Medical Tower',
  totalRsf: 250_000,
  floors: 14,
  yearBuilt: 1978,
  lastRenovated: 2019,
  loan: {
    balance: 142_000_000,
    lender: 'Institutional Life Co.',
    maturity: '2036-05-01',
    rate: 0.0548,
    term: '10-yr fixed',
    ltv: 0.58,
    dscrRequired: 1.35,
    dscrCurrent: 1.42,
    dscrProjected: 1.67,
  },
  medicalSpecs: {
    floorLoadLbs: 150,
    clearHeightFt: 11.5,
    medicalGas: true,
    redundantHvac: 'N+1 · 200 tons',
    emergencyPower: '2MW diesel · 72hr runtime',
    imagingReady: true,
    bioWasteLine: true,
    adaCompliant: true,
  },
  stackingPlan: [
    { floor: 'PH', anchor: 0, nursing: 0, multi: 8_500, vacancy: 0, retail: 0 },
    { floor: '14', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '13', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '12', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '11', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '10', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '9', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '8', anchor: 0, nursing: 0, multi: 13_400, vacancy: 3_400, retail: 0 },
    { floor: '7', anchor: 0, nursing: 0, multi: 11_900, vacancy: 4_900, retail: 0 },
    { floor: '6', anchor: 16_750, nursing: 0, multi: 0, vacancy: 0, retail: 0 },
    { floor: '5', anchor: 16_750, nursing: 0, multi: 0, vacancy: 0, retail: 0 },
    { floor: '4', anchor: 16_750, nursing: 0, multi: 0, vacancy: 0, retail: 0 },
    { floor: '3', anchor: 16_750, nursing: 0, multi: 0, vacancy: 0, retail: 0 },
    { floor: '2', anchor: 0, nursing: 0, multi: 14_200, vacancy: 2_600, retail: 0 },
    { floor: 'G', anchor: 0, nursing: 0, multi: 0, vacancy: 0, retail: 8_700 },
  ],
  // The post-swap stacking plan that the principal is pre-leasing today
  stackingPlanPostSwap: [
    { floor: 'PH', anchor: 0, nursing: 0, multi: 8_500, vacancy: 0, retail: 0 },
    { floor: '14', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '13', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '12', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '11', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '10', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '9', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '8', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '7', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: '6', anchor: 0, nursing: 16_750, multi: 0, vacancy: 0, retail: 0 },
    { floor: '5', anchor: 0, nursing: 16_750, multi: 0, vacancy: 0, retail: 0 },
    { floor: '4', anchor: 0, nursing: 16_750, multi: 0, vacancy: 0, retail: 0 },
    { floor: '3', anchor: 0, nursing: 16_750, multi: 0, vacancy: 0, retail: 0 },
    { floor: '2', anchor: 0, nursing: 0, multi: 16_800, vacancy: 0, retail: 0 },
    { floor: 'G', anchor: 0, nursing: 0, multi: 0, vacancy: 0, retail: 8_700 },
  ],
};

export const nursingTransition = [
  { year: 'Y0 · 2026', anchorOccupancy: 100, nursingBuildout: 0, debtCoverage: 1.42, phase: 'LOI signed' },
  { year: 'Y1 · 2027', anchorOccupancy: 100, nursingBuildout: 5, debtCoverage: 1.44, phase: 'Lease executed' },
  { year: 'Y2 · 2028', anchorOccupancy: 100, nursingBuildout: 10, debtCoverage: 1.46, phase: 'Design development' },
  { year: 'Y3 · 2029', anchorOccupancy: 85, nursingBuildout: 30, debtCoverage: 1.51, phase: 'Phased build-out' },
  { year: 'Y4 · 2030', anchorOccupancy: 40, nursingBuildout: 70, debtCoverage: 1.58, phase: 'Accreditation · cohort 1' },
  { year: 'Y5 · 2031', anchorOccupancy: 0, nursingBuildout: 100, debtCoverage: 1.67, phase: 'Full occupancy · rent commencement' },
];

export const debtSchedule = [
  { yr: 2026, noi: 10.6, service: 7.8, coverage: 1.36 },
  { yr: 2027, noi: 10.9, service: 7.8, coverage: 1.40 },
  { yr: 2028, noi: 11.3, service: 7.8, coverage: 1.45 },
  { yr: 2029, noi: 11.8, service: 7.8, coverage: 1.51 },
  { yr: 2030, noi: 12.4, service: 7.8, coverage: 1.59 },
  { yr: 2031, noi: 13.1, service: 7.8, coverage: 1.68 },
  { yr: 2032, noi: 13.5, service: 7.8, coverage: 1.73 },
  { yr: 2033, noi: 13.9, service: 7.8, coverage: 1.78 },
  { yr: 2034, noi: 14.3, service: 7.8, coverage: 1.83 },
  { yr: 2035, noi: 14.7, service: 7.8, coverage: 1.88 },
];

export const medicalLeads = [
  {
    name: 'Mount Sinai Health System',
    type: 'Multi-specialty clinical',
    demandSqft: '95k–130k',
    fit: 96,
    stage: 'Warm intro · Real estate committee',
    notes: 'Downtown ambulatory expansion — mandate Q3.',
  },
  {
    name: 'NYU Langone Ambulatory',
    type: 'Outpatient / imaging',
    demandSqft: '80k–110k',
    fit: 92,
    stage: 'Broker briefing scheduled',
    notes: 'Infrastructure spec aligns — oxygen + imaging ready.',
  },
  {
    name: 'Memorial Sloan Kettering',
    type: 'Oncology satellite',
    demandSqft: '60k–90k',
    fit: 88,
    stage: 'Inbound inquiry',
    notes: 'Seeking dedicated loading + bio-waste routing.',
  },
  {
    name: 'Hospital for Special Surgery',
    type: 'Orthopedic ASC',
    demandSqft: '70k–100k',
    fit: 85,
    stage: 'Qualified · mapping phasing',
    notes: 'Floor load 150psf meets surgical equipment spec.',
  },
  {
    name: 'CityMD / Summit Health',
    type: 'Urgent care network',
    demandSqft: '40k–60k',
    fit: 74,
    stage: 'Passive interest',
    notes: 'Better fit for partial floor — back-up scenario.',
  },
  {
    name: 'Hackensack Meridian',
    type: 'Regional expansion',
    demandSqft: '85k–115k',
    fit: 81,
    stage: 'Cold outreach · NDA pending',
    notes: 'Manhattan beachhead strategy — advisor engaged.',
  },
];

export const manhattanFootprint = [
  { name: '505 Fifth Avenue', neighborhood: 'Midtown', asset: 'Class-A Office', sqft: 540_000, status: 'Own / Manage / Lease', flag: 'Flagship HQ' },
  { name: '55 Water Street', neighborhood: 'Financial District', asset: 'Medical / Office', sqft: 720_000, status: 'Own / Manage / Lease', flag: 'Emblem repositioning' },
  { name: '125th Street Medical Tower', neighborhood: 'Harlem', asset: 'Medical / Institutional', sqft: 250_000, status: 'Own / Construct / Lease', flag: 'Nursing swap' },
  { name: '430 Broadway', neighborhood: 'SoHo', asset: 'Creative Office / Retail', sqft: 185_000, status: 'Own / Manage', flag: 'Retail repositioning' },
  { name: '2180 Broadway', neighborhood: 'Upper West Side', asset: 'Mixed-Use', sqft: 145_000, status: 'Own / Manage', flag: 'Street retail stabilized' },
  { name: '88 Pine Street', neighborhood: 'FiDi', asset: 'Office', sqft: 410_000, status: 'Own / Manage / Lease', flag: 'Tech anchor' },
  { name: '1245 Park Avenue', neighborhood: 'Carnegie Hill', asset: 'Residential', sqft: 180_000, status: 'Own / Construct', flag: 'Condo conversion · 2027' },
  { name: '14-22 Vestry', neighborhood: 'Tribeca', asset: 'Boutique Office', sqft: 92_000, status: 'Own / Lease', flag: 'Full lease-up' },
];

export const capitalProjects = [
  { name: 'Harlem Medical Tower · Nursing Build-Out', budget: 48.2, spent: 6.4, stage: 'Design Development', complete: 0.12, on: true },
  { name: '55 Water · Medical Infrastructure Upgrade', budget: 22.7, spent: 4.1, stage: 'Procurement', complete: 0.18, on: true },
  { name: '505 Fifth · Lobby + Amenity Reposition', budget: 31.4, spent: 14.8, stage: 'Construction', complete: 0.47, on: true },
  { name: '1245 Park Ave · Condo Conversion', budget: 86.9, spent: 11.2, stage: 'Entitlements', complete: 0.13, on: true },
  { name: '88 Pine · Tenant Amenity Floor', budget: 14.3, spent: 9.1, stage: 'Construction', complete: 0.64, on: true },
  { name: '430 Broadway · Ground Floor Retail', budget: 9.8, spent: 2.3, stage: 'Permitting', complete: 0.23, on: false },
];

export const activityFeed = [
  { t: '08:14', kind: 'tenant', note: 'Mount Sinai real estate committee confirmed meeting · 55 Water repositioning.' },
  { t: '08:39', kind: 'debt', note: 'Harlem Tower DSCR updated to 1.42 following Q1 NOI true-up.' },
  { t: '09:02', kind: 'lease', note: 'Whitfield & Greer — inbound signal on 10-yr renewal at 505 Fifth.' },
  { t: '09:47', kind: 'capital', note: '88 Pine amenity floor · framing 62% complete · tracking on budget.' },
  { t: '10:15', kind: 'deal', note: 'Nursing College — draft LOI circulated to Chairman of the Board.' },
  { t: '10:48', kind: 'market', note: 'Manhattan medical office asking rents up 4.2% YoY (CBRE, Q1).' },
];

// ────────────────────────────────────────────────────────────────────────────
// Operations · rent collection · A/P · accounting

export const operationsKpis = {
  collectionsMtd: 14_820_000,
  collectionsBudget: 15_200_000,
  collectionRate: 0.974,
  arBalance: 2_180_000,
  arOver30: 820_000,
  payablesDue: 3_640_000,
  payablesApproved: 2_110_000,
  cashOperating: 38_900_000,
  cashReserves: 22_400_000,
  closeDay: 4,
  closeDayTarget: 5,
};

export const collectionsByAsset = [
  { property: '505 Fifth Avenue', billed: 4_180_000, collected: 4_180_000, outstanding: 0, status: 'paid' },
  { property: '55 Water Street', billed: 4_860_000, collected: 4_720_000, outstanding: 140_000, status: 'partial' },
  { property: '125th Medical Tower', billed: 1_740_000, collected: 1_705_000, outstanding: 35_000, status: 'partial' },
  { property: '88 Pine Street', billed: 2_210_000, collected: 2_210_000, outstanding: 0, status: 'paid' },
  { property: '430 Broadway', billed: 980_000, collected: 720_000, outstanding: 260_000, status: 'delinquent' },
  { property: '2180 Broadway', billed: 640_000, collected: 640_000, outstanding: 0, status: 'paid' },
  { property: '14-22 Vestry', billed: 420_000, collected: 395_000, outstanding: 25_000, status: 'partial' },
  { property: '1245 Park Avenue', billed: 380_000, collected: 250_000, outstanding: 130_000, status: 'delinquent' },
];

export const arAging = [
  { bucket: 'Current', amount: 1_360_000 },
  { bucket: '1–30 days', amount: 480_000 },
  { bucket: '31–60 days', amount: 220_000 },
  { bucket: '61–90 days', amount: 80_000 },
  { bucket: '90+ days', amount: 40_000 },
];

export const payablesQueue = [
  { vendor: 'Turner Construction', memo: 'Harlem Tower · nursing build-out · draw #2', amount: 1_420_000, due: '2026-04-22', status: 'approved', category: 'Capital' },
  { vendor: 'Con Edison', memo: 'Portfolio · April utilities', amount: 386_400, due: '2026-04-25', status: 'approved', category: 'Utilities' },
  { vendor: 'Cushman & Wakefield', memo: 'Leasing commission · Mount Sinai LOI', amount: 240_000, due: '2026-04-30', status: 'pending', category: 'Leasing' },
  { vendor: 'ABM Industries', memo: 'Janitorial · 505 Fifth · April', amount: 118_200, due: '2026-04-27', status: 'approved', category: 'Operating' },
  { vendor: 'Marsh McLennan', memo: 'Portfolio insurance · Q2 renewal', amount: 742_000, due: '2026-05-01', status: 'pending', category: 'Insurance' },
  { vendor: 'Institutional Life Co.', memo: 'Harlem Tower · mortgage P&I', amount: 650_000, due: '2026-05-01', status: 'scheduled', category: 'Debt Service' },
  { vendor: 'NYC Dept of Finance', memo: 'Real estate taxes · 55 Water', amount: 412_000, due: '2026-05-05', status: 'pending', category: 'Taxes' },
  { vendor: 'Otis Elevator', memo: 'Modernization · 88 Pine', amount: 89_400, due: '2026-04-29', status: 'approved', category: 'Capital' },
];

export const cashFlow90 = [
  { d: 'W-12', inflow: 3.4, outflow: 2.9 },
  { d: 'W-11', inflow: 3.9, outflow: 2.6 },
  { d: 'W-10', inflow: 3.6, outflow: 3.1 },
  { d: 'W-9', inflow: 4.1, outflow: 3.4 },
  { d: 'W-8', inflow: 3.8, outflow: 2.8 },
  { d: 'W-7', inflow: 4.2, outflow: 3.0 },
  { d: 'W-6', inflow: 3.9, outflow: 3.6 },
  { d: 'W-5', inflow: 4.0, outflow: 2.7 },
  { d: 'W-4', inflow: 4.3, outflow: 3.2 },
  { d: 'W-3', inflow: 4.1, outflow: 2.9 },
  { d: 'W-2', inflow: 4.4, outflow: 3.5 },
  { d: 'W-1', inflow: 4.2, outflow: 3.1 },
];

export const closeChecklist = [
  { task: 'Tenant receipts reconciled', owner: 'Controller', status: 'done' },
  { task: 'Bank reconciliations (12 accounts)', owner: 'AP Lead', status: 'done' },
  { task: 'CAM / escalation true-ups', owner: 'Asset Mgmt', status: 'done' },
  { task: 'Accrual journal entries', owner: 'Controller', status: 'in-progress' },
  { task: 'Capital project WIP roll-forward', owner: 'Construction', status: 'in-progress' },
  { task: 'NOI variance memo · Principal review', owner: 'CFO', status: 'pending' },
  { task: 'Lender compliance certificates', owner: 'Treasury', status: 'pending' },
  { task: 'Investor distribution calculation', owner: 'CFO', status: 'pending' },
];

export const glSummary = [
  { line: 'Rental income', mtd: 14.82, budget: 15.20, ytd: 58.9, prior: 56.1 },
  { line: 'Operating expense', mtd: -4.62, budget: -4.70, ytd: -18.1, prior: -17.3 },
  { line: 'Real estate taxes', mtd: -2.10, budget: -2.10, ytd: -8.4, prior: -8.0 },
  { line: 'Net operating income', mtd: 8.10, budget: 8.40, ytd: 32.4, prior: 30.8 },
  { line: 'Debt service', mtd: -3.04, budget: -3.04, ytd: -12.2, prior: -12.2 },
  { line: 'Capital expenditures', mtd: -1.52, budget: -2.10, ytd: -6.1, prior: -4.2 },
  { line: 'Free cash flow', mtd: 3.54, budget: 3.26, ytd: 14.1, prior: 14.4 },
];

// Friendly number formatters (kept here so every view is consistent)
export const fmt = {
  compact(n) {
    if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`;
    if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
    return `$${n}`;
  },
  sqft(n) {
    return `${(n / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })}k SF`;
  },
  pct(n, digits = 1) {
    return `${(n * 100).toFixed(digits)}%`;
  },
  money(n, digits = 0) {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: digits });
  },
  date(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  },
};
