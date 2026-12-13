import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  ComponentEvaluation,
  ComponentId,
  HealthStatus,
  PcbComponent,
  ScenarioPreset,
  TraceHealth,
} from '../types/schoolPcb';
import { getStatusLabel } from '../utils/evaluationEngine';

interface PcbBoardStageProps {
  components: PcbComponent[];
  componentEvaluations: ComponentEvaluation[];
  traceHealthList: TraceHealth[];
  selectedId: ComponentId;
  onSelectComponent: (id: ComponentId) => void;
  scenarios: ScenarioPreset[];
  activeScenarioId: string | null;
  onApplyScenario: (scenario: ScenarioPreset) => void;
  onResetDefault: () => void;
}

function getStatusStroke(status: HealthStatus): string {
  switch (status) {
    case 'optimal':
      return '#10B981';
    case 'waspada':
      return '#F59E0B';
    case 'kritis':
      return '#EF4444';
  }
}

function getStatusBg(status: HealthStatus): string {
  switch (status) {
    case 'optimal':
      return '#064E3B';
    case 'waspada':
      return '#78350F';
    case 'kritis':
      return '#7F1D1D';
  }
}

function getStatusTextLight(status: HealthStatus): string {
  switch (status) {
    case 'optimal':
      return '#6EE7B7';
    case 'waspada':
      return '#FCD34D';
    case 'kritis':
      return '#FCA5A5';
  }
}

export function PcbBoardStage({
  components,
  componentEvaluations,
  traceHealthList,
  selectedId,
  onSelectComponent,
  scenarios,
  activeScenarioId,
  onApplyScenario,
  onResetDefault,
}: PcbBoardStageProps) {
  const [mobileViewMode, setMobileViewMode] = useState<'cards' | 'diagram'>('cards');
  const evalById = new Map(componentEvaluations.map((e) => [e.id, e]));

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-4 sm:px-5 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900">
            Skema Papan Sirkuit Sekolah
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Pilih komponen IC pada papan untuk inspeksi indikator dan kalibrasi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full">
            {scenarios.map((scenario) => {
              const isActive = activeScenarioId === scenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => onApplyScenario(scenario)}
                  title={scenario.summary}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-toska-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {scenario.name}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={onResetDefault}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Mobile View Mode Switcher */}
      <div className="md:hidden px-4 py-2.5 bg-[#03201B] border-b border-[#126152] flex items-center justify-between gap-2 text-xs">
        <span className="font-mono text-[11px] text-teal-200/90">
          Tampilan Gawai
        </span>
        <div className="flex items-center gap-1 p-0.5 bg-[#05332B] border border-[#126152] rounded-md">
          <button
            type="button"
            onClick={() => setMobileViewMode('cards')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              mobileViewMode === 'cards'
                ? 'bg-toska-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Kartu Cepat
          </button>
          <button
            type="button"
            onClick={() => setMobileViewMode('diagram')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              mobileViewMode === 'diagram'
                ? 'bg-toska-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Skema PCB
          </button>
        </div>
      </div>

      {/* Mobile Interactive Component Grid (Default on Gadget) */}
      {mobileViewMode === 'cards' && (
        <div className="md:hidden p-3.5 bg-[#05332B] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {components.map((comp) => {
              const evalData = evalById.get(comp.id);
              const score = evalData?.score ?? 0;
              const status = evalData?.status ?? 'waspada';
              const voltage = evalData?.voltageEquivalent ?? '0.00 V';
              const isSelected = comp.id === selectedId;
              const strokeColor = getStatusStroke(status);
              const badgeBg = getStatusBg(status);
              const textLight = getStatusTextLight(status);
              const outgoingTraces = traceHealthList.filter(
                (t) => t.trace.from === comp.id
              );

              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => onSelectComponent(comp.id)}
                  className={`text-left p-3.5 rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-slate-900 border-toska-300 ring-1 ring-toska-300'
                      : 'bg-[#0F172A]/95 border-[#175E51] hover:border-toska-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-amber-400">
                      {comp.id} · {comp.packageType}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="font-mono text-[10px] text-slate-400">
                        {comp.ledLabel}
                      </span>
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block"
                        style={{ backgroundColor: strokeColor }}
                      />
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-white mt-1.5 leading-snug">
                    {comp.schoolUnit}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {comp.partName}
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-white tabular-nums">
                      {score}% · {voltage}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded font-mono text-[10px] font-semibold"
                      style={{ backgroundColor: badgeBg, color: textLight }}
                    >
                      {getStatusLabel(status).toUpperCase()}
                    </span>
                  </div>

                  {outgoingTraces.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {outgoingTraces.map(({ trace, status: trStatus }) => (
                        <div
                          key={trace.id}
                          className="text-[11px] text-slate-300 flex items-center justify-between gap-2"
                        >
                          <span className="truncate">
                            → {trace.to} ({trace.label})
                          </span>
                          <span
                            className="font-mono text-[10px] shrink-0"
                            style={{ color: getStatusTextLight(trStatus) }}
                          >
                            {getStatusLabel(trStatus)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Desktop / Full Schematic SVG Stage */}
      <div
        className={`p-4 bg-[#03201B] ${
          mobileViewMode === 'cards' ? 'hidden md:block' : 'block'
        }`}
      >
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 920 560"
            className="w-full h-auto min-w-[680px] select-none rounded-lg"
            role="img"
            aria-label="Diagram interaktif papan sirkuit manajemen sekolah"
          >
            <defs>
              <pattern id="pcbGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#0C4F43"
                  strokeWidth="0.75"
                />
              </pattern>
            </defs>

            {/* Solder Mask Base (Hijau Toska) */}
            <rect x="0" y="0" width="920" height="560" rx="10" fill="#05332B" />
            <rect x="0" y="0" width="920" height="560" rx="10" fill="url(#pcbGrid)" />

            {/* Copper Edge Frame */}
            <rect
              x="16"
              y="16"
              width="888"
              height="528"
              rx="6"
              fill="none"
              stroke="#B45309"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />

            {/* Brass Mounting Holes */}
            {[
              { cx: 34, cy: 34 },
              { cx: 886, cy: 34 },
              { cx: 34, cy: 526 },
              { cx: 886, cy: 526 },
            ].map((hole, idx) => (
              <g key={idx}>
                <circle cx={hole.cx} cy={hole.cy} r="9" fill="#D97706" fillOpacity="0.85" />
                <circle cx={hole.cx} cy={hole.cy} r="4.5" fill="#020617" />
              </g>
            ))}

            {/* Board Silkscreen Title */}
            <text
              x="56"
              y="36"
              fill="#6EE7C8"
              fillOpacity="0.82"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.06em"
            >
              PCB-MBS · PAPAN KENDALI MANAJEMEN SEKOLAH
            </text>

            {/* Copper Traces & Animated Signal Pulses */}
            {traceHealthList.map(({ trace, status }) => {
              const isConnectedToSelected =
                trace.from === selectedId || trace.to === selectedId;
              const strokeColor = getStatusStroke(status);
              const animClass =
                status === 'optimal'
                  ? 'animate-signal-flow'
                  : status === 'waspada'
                  ? 'animate-signal-slow'
                  : '';

              return (
                <g
                  key={trace.id}
                  opacity={isConnectedToSelected ? 1 : 0.62}
                  className="transition-opacity duration-200"
                >
                  {/* Base Copper Path */}
                  <path
                    d={trace.path}
                    fill="none"
                    stroke="#78350F"
                    strokeWidth={isConnectedToSelected ? 6 : 4.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Active Signal Overlay */}
                  <path
                    d={trace.path}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isConnectedToSelected ? 2.8 : 2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={status === 'kritis' ? '4 8' : '8 10'}
                    className={animClass}
                  />
                  {/* Trace Label Plate */}
                  <rect
                    x={trace.labelPos.x - 56}
                    y={trace.labelPos.y - 10}
                    width="112"
                    height="20"
                    rx="4"
                    fill="#04241E"
                    stroke={isConnectedToSelected ? strokeColor : '#126152'}
                    strokeWidth="1"
                  />
                  <text
                    x={trace.labelPos.x}
                    y={trace.labelPos.y + 3.5}
                    textAnchor="middle"
                    fill={isConnectedToSelected ? '#F8FAFC' : '#94A3B8'}
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {trace.label}
                  </text>
                </g>
              );
            })}

            {/* PCB Components */}
            {components.map((comp) => {
              const evalData = evalById.get(comp.id);
              const score = evalData?.score ?? 0;
              const status = evalData?.status ?? 'waspada';
              const voltage = evalData?.voltageEquivalent ?? '0.00 V';
              const isSelected = comp.id === selectedId;
              const strokeColor = getStatusStroke(status);
              const badgeBg = getStatusBg(status);
              const textLight = getStatusTextLight(status);
              const { x, y, w, h } = comp.position;

              const pinOffsets = [0.2, 0.4, 0.6, 0.8];

              return (
                <g
                  key={comp.id}
                  onClick={() => onSelectComponent(comp.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectComponent(comp.id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Pilih komponen ${comp.id} ${comp.schoolUnit}, skor ${score}%`}
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Solder Pins Left & Right */}
                  {pinOffsets.map((ratio, idx) => (
                    <g key={idx}>
                      <rect
                        x={x - 7}
                        y={y + h * ratio - 3}
                        width="7"
                        height="6"
                        rx="1"
                        fill="#D97706"
                      />
                      <rect
                        x={x + w}
                        y={y + h * ratio - 3}
                        width="7"
                        height="6"
                        rx="1"
                        fill="#D97706"
                      />
                    </g>
                  ))}

                  {/* Outer Selection Halo */}
                  {isSelected && (
                    <rect
                      x={x - 5}
                      y={y - 5}
                      width={w + 10}
                      height={h + 10}
                      rx="10"
                      fill="none"
                      stroke="#F8FAFC"
                      strokeWidth="1.5"
                      strokeDasharray="5 4"
                    />
                  )}

                  {/* IC Package Body */}
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    rx="7"
                    fill="#0F172A"
                    stroke={isSelected ? strokeColor : '#175E51'}
                    strokeWidth={isSelected ? 2.2 : 1.4}
                  />

                  {/* Pin-1 Notch */}
                  <circle cx={x + 12} cy={y + 12} r="3" fill="#475569" />

                  {/* Component Ref & Package */}
                  <text
                    x={x + 22}
                    y={y + 22}
                    fill="#F59E0B"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {comp.id} · {comp.packageType}
                  </text>

                  {/* LED Indicator */}
                  <g>
                    <circle
                      cx={x + w - 16}
                      cy={y + 18}
                      r="5"
                      fill={strokeColor}
                    />
                    <text
                      x={x + w - 26}
                      y={y + 21}
                      textAnchor="end"
                      fill="#94A3B8"
                      fontSize="9"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {comp.ledLabel}
                    </text>
                  </g>

                  {/* School Unit Title */}
                  <text
                    x={x + 14}
                    y={y + 46}
                    fill="#F8FAFC"
                    fontSize="12.5"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {comp.schoolUnit.length > 26
                      ? `${comp.schoolUnit.slice(0, 25)}…`
                      : comp.schoolUnit}
                  </text>

                  <text
                    x={x + 14}
                    y={y + 63}
                    fill="#94A3B8"
                    fontSize="10.5"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {comp.partName}
                  </text>

                  {/* Divider inside IC */}
                  <line
                    x1={x + 14}
                    y1={y + h - 42}
                    x2={x + w - 14}
                    y2={y + h - 42}
                    stroke="#1E293B"
                    strokeWidth="1"
                  />

                  {/* Live Score & Voltage */}
                  <text
                    x={x + 14}
                    y={y + h - 18}
                    fill="#FFFFFF"
                    fontSize="15"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {score}% · {voltage}
                  </text>

                  {/* Status Readout Box */}
                  <rect
                    x={x + w - 76}
                    y={y + h - 32}
                    width="64"
                    height="20"
                    rx="4"
                    fill={badgeBg}
                  />
                  <text
                    x={x + w - 44}
                    y={y + h - 18.5}
                    textAnchor="middle"
                    fill={textLight}
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {getStatusLabel(status).toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* PCB Legend Footer (clean inline items, no telemetry ticker) */}
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-5">
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-1.5 rounded-xs bg-emerald-600 inline-block" aria-hidden="true" />
            <span>Optimal (80–100% / 4.0–5.0 V)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-1.5 rounded-xs bg-amber-500 inline-block" aria-hidden="true" />
            <span>Waspada (60–79% / 3.0–3.9 V)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-1.5 rounded-xs bg-red-600 inline-block" aria-hidden="true" />
            <span>Kritis (&lt;60% / &lt;3.0 V)</span>
          </span>
        </div>
        <span className="text-slate-500">
          Garis putus-putus menandakan hambatan aliran kerja antar unit.
        </span>
      </div>
    </section>
  );
}
