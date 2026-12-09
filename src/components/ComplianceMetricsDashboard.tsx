import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  COMPLIANCE_CORRIDOR_LABELS,
  COMPLIANCE_HORIZON_LABELS,
  COMPLIANCE_SERIES_BY_HORIZON,
  COMPLIANCE_SUMMARY_BY_FILTER,
  ComplianceCorridorKey,
  ComplianceHorizonKey,
  SITE_COMPLIANCE_LEDGER,
  SUSTAINABILITY_CONTROLS,
} from '../data/siteData';

type ChartMetricKey = 'materialRecoveryPct' | 'ppeCompliancePct' | 'toolboxAudits';
type ControlFilterKey = 'All' | 'HSE' | 'Sustainability';
type LedgerDomainKey = 'All' | 'HSE Safety' | 'Sustainability';

const CHART_SERIES_META: Record<
  ChartMetricKey,
  {
    label: string;
    unit: string;
    targetValue: number;
    targetLabel: string;
    minDomain: number;
    maxDomain: number;
  }
> = {
  materialRecoveryPct: {
    label: 'Steel & Earth Material Recovery Rate',
    unit: '%',
    targetValue: 82,
    targetLabel: '82% Target',
    minDomain: 65,
    maxDomain: 100,
  },
  ppeCompliancePct: {
    label: 'Gate PPE & Permit Audit Pass Rate',
    unit: '%',
    targetValue: 98,
    targetLabel: '98% Target',
    minDomain: 95,
    maxDomain: 100,
  },
  toolboxAudits: {
    label: 'Logged Site Toolbox & Rigging Briefings',
    unit: ' audits',
    targetValue: 260,
    targetLabel: 'Baseline Cadence',
    minDomain: 0,
    maxDomain: 1100,
  },
};

export function ComplianceMetricsDashboard() {
  const [corridor, setCorridor] = useState<ComplianceCorridorKey>('all');
  const [horizon, setHorizon] = useState<ComplianceHorizonKey>('ytd');
  const [chartMetric, setChartMetric] = useState<ChartMetricKey>('materialRecoveryPct');
  const [hoveredPeriodIdx, setHoveredPeriodIdx] = useState<number | null>(null);
  const [controlFilter, setControlFilter] = useState<ControlFilterKey>('All');
  const [ledgerDomain, setLedgerDomain] = useState<LedgerDomainKey>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedAuditId, setExpandedAuditId] = useState<string | null>(
    SITE_COMPLIANCE_LEDGER[0].id
  );

  const summary = COMPLIANCE_SUMMARY_BY_FILTER[corridor][horizon];
  const rawSeries = COMPLIANCE_SERIES_BY_HORIZON[horizon];

  // Apply modest deterministic corridor scaling to toolbox/hours counts so corridor switches visibly update chart figures
  const series = useMemo(() => {
    const corridorFactor =
      corridor === 'lagos' ? 0.46 : corridor === 'ogun' ? 0.3 : corridor === 'abuja' ? 0.24 : 1;
    const ppeOffset = corridor === 'lagos' ? 0.1 : corridor === 'ogun' ? -0.2 : 0;
    const recOffset = corridor === 'lagos' ? 1.8 : corridor === 'ogun' ? -1.4 : -0.6;

    return rawSeries.map((pt) => ({
      ...pt,
      toolboxAudits: Math.max(48, Math.round(pt.toolboxAudits * corridorFactor)),
      safeHoursK: Number((pt.safeHoursK * corridorFactor).toFixed(1)),
      ppeCompliancePct: Number(
        Math.min(100, Math.max(96, pt.ppeCompliancePct + (corridor === 'all' ? 0 : ppeOffset))).toFixed(1)
      ),
      materialRecoveryPct: Number(
        Math.min(99, Math.max(70, pt.materialRecoveryPct + (corridor === 'all' ? 0 : recOffset))).toFixed(1)
      ),
    }));
  }, [rawSeries, corridor]);

  const activeSeriesMeta = useMemo(() => {
    const base = CHART_SERIES_META[chartMetric];
    if (chartMetric === 'toolboxAudits') {
      const maxVal = Math.max(...series.map((s) => s.toolboxAudits), 100);
      const roundedMax = Math.ceil((maxVal * 1.18) / 50) * 50;
      const targetVal = Math.round(roundedMax * 0.72);
      return {
        ...base,
        maxDomain: roundedMax,
        targetValue: targetVal,
        targetLabel: `${targetVal} Baseline`,
      };
    }
    return base;
  }, [chartMetric, series]);

  const activePointIdx =
    hoveredPeriodIdx !== null && hoveredPeriodIdx < series.length
      ? hoveredPeriodIdx
      : series.length - 1;
  const activePoint = series[activePointIdx] || series[0];

  const filteredControls = useMemo(() => {
    if (controlFilter === 'All') return SUSTAINABILITY_CONTROLS;
    return SUSTAINABILITY_CONTROLS.filter((c) => c.domain === controlFilter);
  }, [controlFilter]);

  const filteredAudits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SITE_COMPLIANCE_LEDGER.filter((row) => {
      if (corridor !== 'all' && row.corridor !== corridor) return false;
      if (ledgerDomain !== 'All' && row.domain !== ledgerDomain) return false;
      if (q) {
        const hay = `${row.id} ${row.projectTitle} ${row.corridorLabel} ${row.standard} ${row.measurement}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [corridor, ledgerDomain, searchQuery]);

  const handleExportCsv = () => {
    const headers = [
      'Audit ID',
      'Corridor',
      'Project',
      'Domain',
      'Period',
      'Key Measurement',
      'Standard',
      'Status',
    ];
    const csvRows = [
      headers.join(','),
      ...filteredAudits.map((row) =>
        [
          row.id,
          row.corridorLabel,
          row.projectTitle,
          row.domain,
          row.date,
          row.measurement,
          row.standard,
          row.status,
        ]
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `focal-point-compliance-${corridor}-${horizon}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resetLedgerFilters = () => {
    setCorridor('all');
    setLedgerDomain('All');
    setSearchQuery('');
  };

  return (
    <section
      aria-labelledby="compliance-dashboard-heading"
      className="py-24 lg:py-28 bg-white dark:bg-[#050810] border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Primary Action Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Sustainability &amp; Safety Compliance Telemetry</span>
            </div>
            <h2
              id="compliance-dashboard-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              Auditable environmental, safety, and material QA performance across corridors.
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Filter by regional operations hub and reporting horizon to inspect zero-incident man-hours, circular material diversion, concrete reductions, and individual site QA logs.
            </p>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:border-[#14367D] dark:hover:border-[#60A5FA] hover:text-[#14367D] dark:hover:text-[#60A5FA] whitespace-nowrap shrink-0 transition-colors cursor-pointer self-start lg:self-auto"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export Audit CSV ({filteredAudits.length})</span>
          </button>
        </div>

        {/* Corridor & Horizon Controls Toolbar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          {/* Corridor Filter */}
          <div
            role="tablist"
            aria-label="Filter compliance telemetry by operational corridor"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(Object.keys(COMPLIANCE_CORRIDOR_LABELS) as ComplianceCorridorKey[]).map((key) => {
              const active = key === corridor;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCorridor(key)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#14367D] dark:bg-[#2D82C9] border-[#14367D] dark:border-[#2D82C9] text-white'
                      : 'bg-[#F6F8FA] dark:bg-[#080D18] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
                >
                  {COMPLIANCE_CORRIDOR_LABELS[key]}
                </button>
              );
            })}
          </div>

          {/* Time Horizon Segmented Control */}
          <div
            role="group"
            aria-label="Select compliance reporting horizon"
            className="inline-flex items-center p-1 bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800 rounded-sm self-start xl:self-auto"
          >
            {(Object.keys(COMPLIANCE_HORIZON_LABELS) as ComplianceHorizonKey[]).map((key) => {
              const active = key === horizon;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setHorizon(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#0D1526] text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
                  }`}
                >
                  {COMPLIANCE_HORIZON_LABELS[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Top 4-Column Tabular KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 bg-[#F6F8FA] dark:bg-[#080D18] divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
          <div className="p-6 space-y-2">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Safe Man-Hours &amp; LTI Record
            </div>
            <div className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-white">
              {summary.safeManHours}
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-mono-tabular">{summary.ltiCount}</span>
            </div>
          </div>

          <div className="p-6 space-y-2">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Gate PPE &amp; Permit Audits
            </div>
            <div className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#14367D] dark:text-[#60A5FA]">
              {summary.ppeAuditRate}
            </div>
            <div className="text-xs font-mono-tabular text-slate-600 dark:text-slate-300">
              {summary.toolboxCompletion}
            </div>
          </div>

          <div className="p-6 space-y-2">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Suspended Slab Concrete Saved
            </div>
            <div className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-teal-700 dark:text-teal-400">
              {summary.concreteReduction}
            </div>
            <div className="text-xs font-mono-tabular text-slate-600 dark:text-slate-300">
              {summary.cubePassRate}
            </div>
          </div>

          <div className="p-6 space-y-2">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Steel &amp; Earth Diversion Rate
            </div>
            <div className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-white">
              {summary.materialDiversion}
            </div>
            <div className="text-xs font-mono-tabular text-slate-600 dark:text-slate-300">
              Runoff Containment: {summary.stormwaterContainment}
            </div>
          </div>
        </div>

        {/* Asymmetric 2-Panel Visualization Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel (7 cols): Interactive Quarterly Performance SVG Chart */}
          <div className="lg:col-span-7 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050810] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-slate-50">
                    {activeSeriesMeta.label}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {COMPLIANCE_CORRIDOR_LABELS[corridor]} · {COMPLIANCE_HORIZON_LABELS[horizon]}
                  </p>
                </div>

                {/* Metric Selector */}
                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800 rounded-sm">
                  {(
                    [
                      ['materialRecoveryPct', 'Material Recovery'],
                      ['ppeCompliancePct', 'PPE Audits'],
                      ['toolboxAudits', 'Briefings'],
                    ] as [ChartMetricKey, string][]
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setChartMetric(key)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        chartMetric === key
                          ? 'bg-[#14367D] dark:bg-[#2D82C9] text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Interval Inspection Readout */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3.5 px-4 bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800">
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Selected Period</div>
                  <div className="font-mono-tabular text-sm font-semibold text-slate-950 dark:text-white">
                    {activePoint.period}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Primary Metric</div>
                  <div className="font-mono-tabular text-sm font-semibold text-[#14367D] dark:text-[#60A5FA]">
                    {activePoint[chartMetric]}
                    {activeSeriesMeta.unit}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Safe Hours</div>
                  <div className="font-mono-tabular text-sm font-semibold text-slate-950 dark:text-white">
                    {activePoint.safeHoursK}k hrs
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">28-Day Cube QA</div>
                  <div className="font-mono-tabular text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {activePoint.qaCubePassPct}% Pass
                  </div>
                </div>
              </div>
            </div>

            {/* Responsive Accessible Bar Chart with Target Baseline */}
            <div className="pt-2 space-y-4">
              <div className="relative h-56 flex items-end gap-4 sm:gap-7 pt-6 pb-2 border-b border-slate-200 dark:border-slate-800">
                {/* Target Threshold Line */}
                {(() => {
                  const pct =
                    ((activeSeriesMeta.targetValue - activeSeriesMeta.minDomain) /
                      (activeSeriesMeta.maxDomain - activeSeriesMeta.minDomain)) *
                    100;
                  const clampedPct = Math.min(92, Math.max(8, pct));
                  return (
                    <div
                      aria-hidden="true"
                      style={{ bottom: `${clampedPct}%` }}
                      className="absolute inset-x-0 border-t border-dashed border-teal-600/70 dark:border-teal-400/70 pointer-events-none flex justify-end"
                    >
                      <span className="-translate-y-5 bg-white dark:bg-[#050810] px-1.5 font-mono-tabular text-[10px] font-medium text-teal-700 dark:text-teal-300">
                        {activeSeriesMeta.targetLabel}
                      </span>
                    </div>
                  );
                })()}

                {series.map((point, idx) => {
                  const value = point[chartMetric];
                  const normalized =
                    ((value - activeSeriesMeta.minDomain) /
                      (activeSeriesMeta.maxDomain - activeSeriesMeta.minDomain)) *
                    100;
                  const heightPct = Math.min(100, Math.max(10, normalized));
                  const isSelected = idx === activePointIdx;

                  return (
                    <button
                      key={point.period}
                      type="button"
                      onMouseEnter={() => setHoveredPeriodIdx(idx)}
                      onFocus={() => setHoveredPeriodIdx(idx)}
                      onClick={() => setHoveredPeriodIdx(idx)}
                      aria-label={`${point.period}: ${value}${activeSeriesMeta.unit}`}
                      className="group relative flex-1 h-full flex flex-col justify-end items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B8FD6]"
                    >
                      <span
                        className={`font-mono-tabular text-[11px] font-medium transition-colors ${
                          isSelected
                            ? 'text-[#14367D] dark:text-[#60A5FA]'
                            : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-950 dark:group-hover:text-white'
                        }`}
                      >
                        {value}
                        {chartMetric === 'toolboxAudits' ? '' : '%'}
                      </span>

                      <div className="w-full max-w-[64px] h-36 flex items-end bg-slate-100/70 dark:bg-slate-900/60">
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full transition-all duration-200 ${
                            isSelected
                              ? 'bg-[#14367D] dark:bg-[#3B8FD6]'
                              : 'bg-slate-300 dark:bg-slate-700 group-hover:bg-[#14367D]/70 dark:group-hover:bg-[#3B8FD6]/75'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4 sm:gap-7">
                {series.map((point, idx) => (
                  <div
                    key={`${point.period}-lbl`}
                    className={`flex-1 text-center font-mono-tabular text-[11px] ${
                      idx === activePointIdx
                        ? 'font-semibold text-slate-950 dark:text-white'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {point.period}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel (5 cols): Environmental & HSE Control Threshold Bars */}
          <div className="lg:col-span-5 border border-slate-200 dark:border-slate-800 bg-[#F6F8FA] dark:bg-[#080D18] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-slate-50">
                  Control Standards
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Benchmark vs. audited site execution
                </p>
              </div>

              <div className="inline-flex items-center gap-1">
                {(['All', 'HSE', 'Sustainability'] as ControlFilterKey[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setControlFilter(tab)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-sm border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      controlFilter === tab
                        ? 'bg-white dark:bg-[#050810] border-[#14367D] dark:border-[#60A5FA] text-[#14367D] dark:text-[#60A5FA]'
                        : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              {filteredControls.map((ctrl) => (
                <div
                  key={ctrl.id}
                  className="pt-4 first:pt-0 border-t first:border-t-0 border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs sm:text-sm font-semibold text-slate-950 dark:text-slate-100 leading-snug">
                      {ctrl.label}
                    </span>
                    <span className="font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA] whitespace-nowrap shrink-0">
                      {ctrl.readout}
                    </span>
                  </div>

                  {/* Meter bar with target notch */}
                  <div className="relative h-2 w-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      style={{ width: `${ctrl.achievedPct}%` }}
                      className={`h-full transition-all duration-300 ${
                        ctrl.domain === 'Sustainability'
                          ? 'bg-teal-600 dark:bg-teal-400'
                          : 'bg-[#14367D] dark:bg-[#3B8FD6]'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      style={{ left: `${ctrl.targetPct}%` }}
                      className="absolute top-0 bottom-0 w-[2px] bg-slate-950/70 dark:bg-white/80"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{ctrl.standard}</span>
                    <span className="font-mono-tabular">Target {ctrl.targetPct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Searchable Site Audit & Material QA Verification Ledger */}
        <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050810]">
          <div className="p-5 sm:px-6 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-base font-bold text-slate-950 dark:text-slate-50">
                Site Compliance &amp; Material Audit Ledger
              </h3>
              <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                · {filteredAudits.length} Records
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="inline-flex items-center gap-1 p-1 bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800 rounded-sm self-start sm:self-auto">
                {(['All', 'HSE Safety', 'Sustainability'] as LedgerDomainKey[]).map((dom) => (
                  <button
                    key={dom}
                    type="button"
                    onClick={() => setLedgerDomain(dom)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      ledgerDomain === dom
                        ? 'bg-white dark:bg-[#0D1526] text-slate-950 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {dom}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search project, ID, standard..."
                  aria-label="Search site audit records"
                  className="w-full sm:w-60 min-h-[40px] pl-8 pr-3 py-1.5 text-base sm:text-xs rounded-sm bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800 text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                />
              </div>
            </div>
          </div>

          {filteredAudits.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                No site audit records match the active corridor, domain, or search filter.
              </p>
              <button
                type="button"
                onClick={resetLedgerFilters}
                className="px-4 py-2 text-xs font-semibold rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors cursor-pointer"
              >
                Reset Ledger Filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredAudits.map((row) => {
                const isExpanded = expandedAuditId === row.id;
                return (
                  <div key={row.id} className="transition-colors hover:bg-[#F6F8FA]/60 dark:hover:bg-[#080D18]/70">
                    <button
                      type="button"
                      onClick={() => setExpandedAuditId(isExpanded ? null : row.id)}
                      aria-expanded={isExpanded}
                      className="w-full px-5 sm:px-6 py-4 text-left grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-center cursor-pointer"
                    >
                      <div className="lg:col-span-2 flex items-center gap-2 font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                        <span>{row.id}</span>
                      </div>

                      <div className="lg:col-span-4 space-y-0.5">
                        <div className="text-sm font-semibold text-slate-950 dark:text-slate-100">
                          {row.projectTitle}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {row.corridorLabel} · {row.domain} · {row.date}
                        </div>
                      </div>

                      <div className="lg:col-span-3 font-mono-tabular text-xs text-slate-700 dark:text-slate-300">
                        {row.measurement}
                      </div>

                      <div className="lg:col-span-2 font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                        {row.standard}
                      </div>

                      <div className="lg:col-span-1 flex items-center justify-between lg:justify-end gap-2">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${
                            row.status === 'Verified'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : row.status === 'Compliant'
                                ? 'text-[#14367D] dark:text-[#60A5FA]'
                                : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{row.status}</span>
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-5 sm:px-6 pb-5 pt-2 bg-[#F6F8FA] dark:bg-[#080D18] border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                        <div className="space-y-1">
                          <div className="font-semibold text-slate-950 dark:text-slate-100">
                            Inspector Verification Notes
                          </div>
                          <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                            {row.inspectorNotes}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <div className="font-semibold text-slate-950 dark:text-slate-100">
                            Preventive &amp; Environmental Control Log
                          </div>
                          <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                            {row.correctiveAction}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
