import React, { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Info,
  MapPin,
  PhoneCall,
  Search,
  X,
} from 'lucide-react';
import {
  GOLD_CITIES,
  GOLD_MONTH_LABELS,
  GOLD_RATE_FAQS,
  GOLD_WEIGHT_UNITS,
  MARKET_INFLUENCE_FACTORS,
  PURITY_META,
  type CityRateConfig,
  type GoldPeriod,
  type GoldPurity,
} from '../data/goldRates';
import { computeGoldRateSeries, formatINR } from '../utils/commerce';
import { useStore } from '../context/StoreContext';

export function GoldRatePage() {
  const { navigate } = useStore();

  const [selectedCity, setSelectedCity] = useState<CityRateConfig>(GOLD_CITIES[1]); // Mumbai default
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [citySearch, setCitySearch] = useState('');
  const [purity, setPurity] = useState<GoldPurity>('24K');
  const [period, setPeriod] = useState<GoldPeriod>(30);
  const [monthIdx, setMonthIdx] = useState<number>(2);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Callback request form
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbCity, setCbCity] = useState('Mumbai');
  const [cbIntent, setCbIntent] = useState('Old Gold Exchange Appraisal');
  const [cbError, setCbError] = useState('');
  const [cbConfirmed, setCbConfirmed] = useState(false);

  const analytics = useMemo(
    () => computeGoldRateSeries(selectedCity.offset, purity, monthIdx, period),
    [selectedCity.offset, purity, monthIdx, period],
  );

  const filteredCities = useMemo(() => {
    const q = citySearch.trim().toLowerCase();
    if (!q) return GOLD_CITIES;
    return GOLD_CITIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q),
    );
  }, [citySearch]);

  // SVG Chart geometry
  const svgW = 760;
  const svgH = 260;
  const padL = 58;
  const padR = 22;
  const padT = 22;
  const padB = 34;

  const chartGeometry = useMemo(() => {
    const pts = analytics.points;
    const minVal = Math.min(...pts.map((p) => p.value));
    const maxVal = Math.max(...pts.map((p) => p.value));
    const spread = Math.max(20, maxVal - minVal);
    const yMin = minVal - spread * 0.14;
    const yMax = maxVal + spread * 0.14;

    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;

    const coords = pts.map((pt, i) => {
      const x =
        pts.length === 1
          ? padL + plotW / 2
          : padL + (i / (pts.length - 1)) * plotW;
      const y = padT + (1 - (pt.value - yMin) / (yMax - yMin)) * plotH;
      return { ...pt, x, y };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const areaPath =
      coords.length > 0
        ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
        : '';

    const yTicks = [0, 0.33, 0.66, 1].map((t) => {
      const value = Math.round(yMin + t * (yMax - yMin));
      const y = padT + (1 - t) * plotH;
      return { value, y };
    });

    return { coords, linePath, areaPath, yTicks, plotH };
  }, [analytics.points]);

  const activePoint =
    hoveredIdx !== null && chartGeometry.coords[hoveredIdx]
      ? chartGeometry.coords[hoveredIdx]
      : chartGeometry.coords[chartGeometry.coords.length - 1];

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cbName.trim().length < 2) {
      setCbError('Please enter your full name.');
      return;
    }
    if (cbPhone.replace(/\D/g, '').length < 10) {
      setCbError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setCbError('');
    setCbConfirmed(true);
  };

  return (
    <div className="bg-white">
      {/* 1. HERO + CITY SELECTOR BAR */}
      <section className="bg-warm-ivory border-b border-champagne/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
                Bullion Clarity & Purity Reference
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-heritage-green">
                Gold Rate Today in{' '}
                <span data-testid="gold-active-city" className="italic">
                  {selectedCity.name}
                </span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-charcoal-muted leading-relaxed">
                Track 24K, 22K, and 18K benchmark per-gram gold trends across ten major Indian
                cities, compare historical windows, and calculate standard sovereign and tola
                equivalents.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-testid="open-city-modal-btn"
                onClick={() => setCityModalOpen(true)}
                className="px-5 py-3.5 bg-white border border-heritage-green text-heritage-green hover:bg-heritage-green hover:text-white text-xs uppercase tracking-[0.16em] font-semibold inline-flex items-center gap-2 transition-colors rounded-[2px] cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-antique-gold" />
                <span>City: {selectedCity.name}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TODAY'S GOLD PRICE CARD + PURITY TABS */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="bg-heritage-green text-warm-ivory border border-antique-gold/40 p-6 sm:p-10 rounded-[2px]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b border-champagne/20">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-antique-gold font-semibold">
                {selectedCity.name}, {selectedCity.region} · Benchmark Reference
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-warm-ivory">
                Today’s Indicative Gold Rate
              </h2>
            </div>

            {/* Purity Tabs */}
            <div
              className="inline-grid grid-cols-3 bg-heritage-green-deep border border-champagne/30 p-1 rounded-[2px]"
              role="tablist"
              aria-label="Select gold purity"
            >
              {(['24K', '22K', '18K'] as GoldPurity[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  role="tab"
                  aria-selected={purity === p}
                  data-testid={`purity-tab-${p}`}
                  onClick={() => setPurity(p)}
                  className={`px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors rounded-[2px] cursor-pointer ${
                    purity === p
                      ? 'bg-antique-gold text-heritage-green'
                      : 'text-champagne hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2">
              <p className="text-xs uppercase tracking-[0.16em] text-champagne/80">
                {purity} Gold ({PURITY_META[purity].fineness}) · Per 1 Gram
              </p>
              <div className="flex flex-wrap items-baseline gap-4">
                <span
                  data-testid="gold-current-rate"
                  className="font-serif text-5xl sm:text-6xl text-white tabular-nums"
                >
                  {formatINR(analytics.latest)}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-sm font-semibold tabular-nums ${
                    analytics.dailyDiff >= 0 ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {analytics.dailyDiff >= 0 ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  <span>
                    {analytics.dailyDiff >= 0 ? '+' : ''}
                    {formatINR(analytics.dailyDiff)} ({analytics.dailyDiff >= 0 ? '+' : ''}
                    {analytics.dailyPct}%) vs prior day
                  </span>
                </span>
              </div>
              <p className="text-xs text-champagne/75 tabular-nums pt-1">
                Per 10 Grams ({purity}):{' '}
                <strong className="text-warm-ivory">{formatINR(analytics.latest * 10)}</strong> ·
                Hallmark: {PURITY_META[purity].hallmark}
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Starting', val: formatINR(analytics.start) },
                { label: 'Latest', val: formatINR(analytics.latest) },
                { label: `${period}D High`, val: formatINR(analytics.high) },
                { label: `${period}D Low`, val: formatINR(analytics.low) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 bg-heritage-green-deep border border-champagne/20 rounded-[2px]"
                >
                  <p className="text-[10px] uppercase tracking-[0.14em] text-champagne/75">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 font-serif text-xl sm:text-2xl text-warm-ivory tabular-nums">
                    {stat.val}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-champagne/20 flex items-start gap-2.5 text-[11px] text-champagne/75">
            <Info className="w-4 h-4 text-antique-gold shrink-0 mt-0.5" />
            <span>
              Rates displayed reflect Svarnam’s structured illustrative reference benchmarks (excl.
              making charges and 3% GST) for comparison and planning. Live billing rate is confirmed
              at invoicing.
            </span>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE HISTORICAL GOLD RATE TRENDS CHART */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-20">
        <div className="bg-white border border-champagne p-5 sm:p-8 rounded-[2px]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-champagne/70">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-antique-gold-dark font-semibold">
                Historical Trend Analysis
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-heritage-green">
                {selectedCity.name} · {purity} Gold ({period}-Day Window)
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="gold-month-select" className="sr-only">
                Select Reference Month
              </label>
              <select
                id="gold-month-select"
                value={monthIdx}
                onChange={(e) => {
                  setMonthIdx(Number(e.target.value));
                  setHoveredIdx(null);
                }}
                className="px-3.5 py-2 bg-warm-ivory border border-champagne text-xs text-charcoal rounded-[2px]"
              >
                {GOLD_MONTH_LABELS.map((label, idx) => (
                  <option key={label} value={idx}>
                    {label}
                  </option>
                ))}
              </select>

              <div className="inline-flex border border-champagne rounded-[2px] overflow-hidden">
                {([7, 14, 21, 30] as GoldPeriod[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    data-testid={`period-btn-${p}`}
                    onClick={() => {
                      setPeriod(p);
                      setHoveredIdx(null);
                    }}
                    className={`px-3.5 py-2 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                      period === p
                        ? 'bg-heritage-green text-warm-ivory'
                        : 'bg-white text-charcoal-muted hover:bg-warm-ivory'
                    }`}
                  >
                    {p}D
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Inspected Point Summary Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-warm-ivory/60 border border-champagne/60 text-xs rounded-[2px]">
            <div className="flex items-center gap-3">
              <span className="uppercase tracking-[0.14em] text-warm-grey">Inspected Point:</span>
              <span className="font-semibold text-heritage-green tabular-nums">
                {activePoint?.dayLabel} — {formatINR(activePoint?.value ?? analytics.latest)}/g
              </span>
            </div>
            <div className="tabular-nums text-charcoal-muted">
              {period}-Day Change:{' '}
              <strong
                className={
                  analytics.periodDiff >= 0 ? 'text-semantic-success' : 'text-semantic-error'
                }
              >
                {analytics.periodDiff >= 0 ? '+' : ''}
                {formatINR(analytics.periodDiff)} ({analytics.periodDiff >= 0 ? '+' : ''}
                {analytics.periodPct}%)
              </strong>
            </div>
          </div>

          {/* Responsive SVG Chart */}
          <div className="mt-6 w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full min-w-[540px] h-auto select-none"
              role="img"
              aria-label={`${selectedCity.name} ${purity} gold rate ${period}-day trend chart`}
            >
              <defs>
                <linearGradient id="svarnamGoldArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#B3945B" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#B3945B" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines & Y-Axis Labels */}
              {chartGeometry.yTicks.map((tick) => (
                <g key={tick.value}>
                  <line
                    x1={padL}
                    x2={svgW - padR}
                    y1={tick.y}
                    y2={tick.y}
                    stroke="#EDE6D8"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 8}
                    y={tick.y + 4}
                    textAnchor="end"
                    fill="#89847B"
                    fontSize="10"
                    className="tabular-nums"
                  >
                    {formatINR(tick.value)}
                  </text>
                </g>
              ))}

              {/* Area & Line */}
              <path d={chartGeometry.areaPath} fill="url(#svarnamGoldArea)" />
              <path
                d={chartGeometry.linePath}
                fill="none"
                stroke="#142A26"
                strokeWidth="2.2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {/* Interactive Data Points */}
              {chartGeometry.coords.map((pt, idx) => {
                const isActive = activePoint?.dayIndex === pt.dayIndex;
                const showLabel =
                  idx === 0 ||
                  idx === chartGeometry.coords.length - 1 ||
                  idx % Math.max(1, Math.floor(chartGeometry.coords.length / 5)) === 0;
                return (
                  <g key={pt.dayIndex}>
                    {showLabel && (
                      <text
                        x={pt.x}
                        y={svgH - 10}
                        textAnchor="middle"
                        fill="#89847B"
                        fontSize="10"
                        className="tabular-nums"
                      >
                        {pt.dayLabel}
                      </text>
                    )}
                    {isActive && (
                      <line
                        x1={pt.x}
                        x2={pt.x}
                        y1={padT}
                        y2={padT + chartGeometry.plotH}
                        stroke="#B3945B"
                        strokeDasharray="3 3"
                        strokeWidth="1"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 5.5 : 3}
                      fill={isActive ? '#B3945B' : '#142A26'}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={14}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onClick={() => setHoveredIdx(idx)}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </section>

      {/* 4. EXPLORE GOLD RATES ACROSS INDIA (10-CITY CLICKABLE GRID) */}
      <section className="bg-warm-ivory border-y border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              National Bullion Desk
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl text-heritage-green">
              Explore Gold Rates Across India
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Select any city below to update the live chart, purity breakdown, and weight table.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {GOLD_CITIES.map((city) => {
              const rate24 = computeGoldRateSeries(city.offset, '24K', monthIdx, 7).latest;
              const rate22 = computeGoldRateSeries(city.offset, '22K', monthIdx, 7).latest;
              const active = city.name === selectedCity.name;
              return (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => {
                    setSelectedCity(city);
                    setCbCity(city.name);
                  }}
                  className={`p-4 text-left border transition-colors rounded-[2px] cursor-pointer ${
                    active
                      ? 'bg-heritage-green text-warm-ivory border-heritage-green'
                      : 'bg-white text-charcoal border-champagne hover:border-heritage-green'
                  }`}
                >
                  <p className="font-serif text-xl">{city.name}</p>
                  <p
                    className={`text-[10px] uppercase tracking-[0.14em] ${
                      active ? 'text-champagne/80' : 'text-warm-grey'
                    }`}
                  >
                    {city.region}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-champagne/30 space-y-1 text-xs tabular-nums">
                    <div className="flex justify-between">
                      <span className={active ? 'text-champagne/80' : 'text-warm-grey'}>24K</span>
                      <span className="font-semibold">{formatINR(rate24)}/g</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={active ? 'text-champagne/80' : 'text-warm-grey'}>22K</span>
                      <span className="font-semibold">{formatINR(rate22)}/g</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. UNDERSTANDING GOLD PURITY */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
            Hallmark Education
          </p>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl text-heritage-green">
            Understanding Gold Purity
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(['24K', '22K', '18K'] as GoldPurity[]).map((key) => {
            const meta = PURITY_META[key];
            return (
              <div
                key={key}
                className="p-6 bg-white border border-champagne rounded-[2px] flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-baseline justify-between border-b border-champagne/60 pb-3">
                    <span className="font-serif text-3xl text-heritage-green">{meta.code}</span>
                    <span className="text-xs uppercase tracking-[0.14em] text-antique-gold-dark font-semibold">
                      {meta.fineness}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-charcoal">{meta.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                    {meta.description}
                  </p>
                </div>
                <p className="pt-3 border-t border-champagne/50 text-xs text-heritage-green">
                  <strong>Ideal for:</strong> {meta.idealFor}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. MARKET FACTORS + WEIGHT CONVERSION TABLE */}
      <section className="bg-warm-ivory/60 border-y border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Factors */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Market Dynamics
            </p>
            <h2 className="font-serif text-3xl text-heritage-green">
              What Influences Gold Prices in India?
            </h2>
            <div className="space-y-4 pt-2">
              {MARKET_INFLUENCE_FACTORS.map((f) => (
                <div
                  key={f.number}
                  className="p-4 bg-white border border-champagne/75 rounded-[2px] flex gap-4"
                >
                  <span className="font-serif text-2xl text-antique-gold tabular-nums shrink-0">
                    {f.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-heritage-green">{f.title}</h3>
                    <p className="mt-1 text-xs text-charcoal-muted leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Weight Conversion Table */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Standard Indian Weights · {selectedCity.name} ({purity})
            </p>
            <h2 className="font-serif text-3xl text-heritage-green">
              Gold Weight Conversion Reference
            </h2>

            <div className="bg-white border border-champagne overflow-x-auto rounded-[2px]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-warm-ivory border-b border-champagne text-[11px] uppercase tracking-[0.14em] text-heritage-green">
                    <th className="py-3.5 px-4 font-semibold">Measure</th>
                    <th className="py-3.5 px-4 font-semibold">Indicative Value ({purity})</th>
                    <th className="py-3.5 px-4 font-semibold hidden sm:table-cell">Context</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-champagne/60 text-sm">
                  {GOLD_WEIGHT_UNITS.map((row) => (
                    <tr key={row.unit} className="hover:bg-warm-ivory/40">
                      <td className="py-3.5 px-4 font-medium text-charcoal">{row.unit}</td>
                      <td className="py-3.5 px-4 font-semibold text-heritage-green tabular-nums">
                        {formatINR(Math.round(row.grams * analytics.latest))}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-charcoal-muted hidden sm:table-cell">
                        {row.context}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CALLBACK REQUEST FORM */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-heritage-green text-warm-ivory p-6 sm:p-10 lg:p-12 rounded-[2px]">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold font-semibold">
              The Svarnam Bullion Desk
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-warm-ivory leading-tight">
              Speak With a Gold Rate & Exchange Specialist
            </h2>
            <p className="text-sm text-champagne/85 leading-relaxed">
              Planning a bridal trousseau rate-lock or bringing family gold for non-destructive XRF
              karatmeter appraisal? Leave your number for a private callback from our senior salon
              advisor.
            </p>
          </div>

          <div className="lg:col-span-6">
            {cbConfirmed ? (
              <div
                data-testid="callback-confirmation"
                className="p-6 bg-heritage-green-deep border border-antique-gold/50 text-center space-y-3 rounded-[2px]"
              >
                <CheckCircle2 className="w-10 h-10 text-antique-gold mx-auto stroke-[1.4]" />
                <h3 className="font-serif text-2xl text-warm-ivory">Callback Request Received</h3>
                <p className="text-xs sm:text-sm text-champagne/85">
                  Thank you, <strong className="text-white">{cbName}</strong>. Our {cbCity} desk
                  will reach out shortly regarding <strong>{cbIntent}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} noValidate className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="cb-name" className="block text-[10px] uppercase tracking-[0.16em] text-champagne mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="cb-name"
                      type="text"
                      value={cbName}
                      onChange={(e) => setCbName(e.target.value)}
                      placeholder="e.g. Rajeshwari Nair"
                      className="w-full px-3.5 py-2.5 bg-heritage-green-deep border border-champagne/35 text-sm text-white rounded-[2px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cb-phone" className="block text-[10px] uppercase tracking-[0.16em] text-champagne mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      id="cb-phone"
                      type="tel"
                      value={cbPhone}
                      onChange={(e) => setCbPhone(e.target.value)}
                      placeholder="+91 98201 00000"
                      className="w-full px-3.5 py-2.5 bg-heritage-green-deep border border-champagne/35 text-sm text-white rounded-[2px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="cb-city" className="block text-[10px] uppercase tracking-[0.16em] text-champagne mb-1.5">
                      City
                    </label>
                    <select
                      id="cb-city"
                      value={cbCity}
                      onChange={(e) => setCbCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-heritage-green-deep border border-champagne/35 text-sm text-white rounded-[2px]"
                    >
                      {GOLD_CITIES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cb-intent" className="block text-[10px] uppercase tracking-[0.16em] text-champagne mb-1.5">
                      Topic
                    </label>
                    <select
                      id="cb-intent"
                      value={cbIntent}
                      onChange={(e) => setCbIntent(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-heritage-green-deep border border-champagne/35 text-sm text-white rounded-[2px]"
                    >
                      <option>Old Gold Exchange Appraisal</option>
                      <option>Bridal Trousseau Rate Lock</option>
                      <option>22KT Jewellery Weight Quotation</option>
                      <option>24K Gold Coin Enquiry</option>
                    </select>
                  </div>
                </div>

                {cbError && (
                  <p className="text-xs text-rose-300" role="alert">
                    {cbError}
                  </p>
                )}

                <button
                  type="submit"
                  data-testid="callback-submit-btn"
                  className="w-full py-3.5 bg-antique-gold text-heritage-green hover:bg-champagne text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center justify-center gap-2 transition-colors rounded-[2px] cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Request Specialist Callback</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. 10-ITEM FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
        <div className="text-center mb-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
            Frequently Asked Questions
          </p>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl text-heritage-green">
            Gold Purity, Hallmarking & Billing
          </h2>
        </div>

        <div className="divide-y divide-champagne border-y border-champagne">
          {GOLD_RATE_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-serif text-xl text-heritage-green">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-antique-gold shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm text-charcoal-muted leading-relaxed pr-8">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => navigate('/all-jewellery', { metal: '22KT Gold' })}
            className="px-8 py-4 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-2 transition-colors rounded-[2px] cursor-pointer"
          >
            <span>Explore 22KT Hallmarked Gold Jewellery</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* City Selector Modal */}
      {cityModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Select Indian City for Gold Rate"
          onClick={() => setCityModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white border border-champagne rounded-[2px] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-champagne flex items-center justify-between">
              <h2 className="font-serif text-2xl text-heritage-green">Select Your City</h2>
              <button
                type="button"
                onClick={() => setCityModalOpen(false)}
                aria-label="Close city selector"
                className="p-1 text-charcoal-muted hover:text-heritage-green cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-champagne/60">
              <div className="relative">
                <Search className="w-4 h-4 text-warm-grey absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={citySearch}
                  onChange={(e) => setCitySearch(e.target.value)}
                  placeholder="Search Mumbai, Chennai, Ahmedabad..."
                  className="w-full pl-9 pr-3 py-2.5 border border-champagne text-sm rounded-[2px]"
                />
              </div>
            </div>

            <div className="max-h-72 overflow-y-auto divide-y divide-champagne/50">
              {filteredCities.map((city) => (
                <button
                  key={city.name}
                  type="button"
                  data-testid={`city-option-${city.name}`}
                  onClick={() => {
                    setSelectedCity(city);
                    setCbCity(city.name);
                    setCityModalOpen(false);
                    setCitySearch('');
                  }}
                  className={`w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-warm-ivory cursor-pointer ${
                    city.name === selectedCity.name ? 'bg-warm-ivory font-semibold' : ''
                  }`}
                >
                  <div>
                    <p className="text-sm text-heritage-green">{city.name}</p>
                    <p className="text-[11px] text-warm-grey">{city.region}</p>
                  </div>
                  <span className="text-xs text-charcoal tabular-nums">
                    {formatINR(computeGoldRateSeries(city.offset, purity, monthIdx, 7).latest)}/g
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
