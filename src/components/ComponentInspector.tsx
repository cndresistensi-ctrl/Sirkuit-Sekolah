import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Wrench } from 'lucide-react';
import {
  COMPONENT_CALIBRATION_PLAYBOOK,
  INDICATOR_SOLUTIONS,
} from '../data/indicatorSolutions';
import { INDICATOR_STATE_GUIDANCE } from '../data/indicatorStateGuidance';
import {
  ComponentEvaluation,
  ComponentId,
  HealthStatus,
  PcbComponent,
} from '../types/schoolPcb';
import { getHealthStatus } from '../utils/evaluationEngine';
import { StatusIndicator } from './StatusIndicator';

interface ComponentInspectorProps {
  component: PcbComponent;
  evaluation: ComponentEvaluation;
  onUpdateIndicator: (indicatorId: string, newValue: number) => void;
  onApplyComponentSolution: (componentId: ComponentId) => void;
}

function getZoneSurfaceClass(status: HealthStatus): string {
  switch (status) {
    case 'kritis':
      return 'bg-red-50/75 border-red-200';
    case 'waspada':
      return 'bg-amber-50/75 border-amber-200';
    case 'optimal':
      return 'bg-emerald-50/60 border-emerald-200';
  }
}

export function ComponentInspector({
  component,
  evaluation,
  onUpdateIndicator,
  onApplyComponentSolution,
}: ComponentInspectorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    component.indicators[0]?.id ?? null
  );
  const [matrixOpenId, setMatrixOpenId] = useState<string | null>(null);

  useEffect(() => {
    setExpandedId(component.indicators[0]?.id ?? null);
    setMatrixOpenId(null);
  }, [component.id]);

  const playbook = COMPONENT_CALIBRATION_PLAYBOOK[component.id];
  const hasBelowTarget = component.indicators.some((ind) => ind.value < ind.target);

  return (
    <aside className="bg-white border border-slate-200 rounded-xl flex flex-col">
      <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <span className="font-semibold text-toska-700">{component.id}</span>
            <span aria-hidden="true">·</span>
            <span>{component.partName}</span>
            <span aria-hidden="true">·</span>
            <span>Bobot {component.weight}%</span>
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-900 mt-1">
            {component.schoolUnit}
          </h3>
        </div>
        <StatusIndicator status={evaluation.status} className="mt-1" />
      </div>

      {/* Live Component Voltage & Score */}
      <div className="px-4 sm:px-5 py-4 bg-slate-50 border-b border-slate-200 grid grid-cols-3 gap-3 sm:gap-4">
        <div>
          <div className="text-xs text-slate-500">Skor Komponen</div>
          <div className="font-mono text-lg sm:text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
            {evaluation.score}%
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Tegangan Analog</div>
          <div className="font-mono text-lg sm:text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
            {evaluation.voltageEquivalent}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Indikator LED</div>
          <div className="font-mono text-xs sm:text-sm font-medium text-slate-700 mt-1.5">
            {component.ledLabel}
          </div>
        </div>
      </div>

      {/* Interactive Sliders + Live Zone Diagnostics (Kritis / Waspada / Optimal) */}
      <div className="p-5 space-y-5 border-b border-slate-200">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Kalibrasi Indikator Unit
          </h4>
          <span className="text-xs text-slate-500">
            Geser ke Kritis, Waspada, atau Optimal
          </span>
        </div>

        <div className="divide-y divide-slate-200">
          {component.indicators.map((ind) => {
            const indStatus = getHealthStatus(ind.value);
            const isBelowTarget = ind.value < ind.target;
            const isExpanded = expandedId === ind.id;
            const stateGuidance = INDICATOR_STATE_GUIDANCE[ind.id]?.[indStatus];
            const sol = INDICATOR_SOLUTIONS[ind.id];

            return (
              <div key={ind.id} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor={`slider-${ind.id}`}
                    className="text-sm font-medium text-slate-800"
                  >
                    <span className="font-mono text-xs text-toska-700 font-semibold mr-1.5">
                      {ind.code}
                    </span>
                    {ind.name}
                  </label>
                  <span
                    className={`font-mono text-sm font-semibold tabular-nums shrink-0 ${
                      indStatus === 'kritis'
                        ? 'text-red-700'
                        : indStatus === 'waspada' || isBelowTarget
                        ? 'text-amber-700'
                        : 'text-emerald-700'
                    }`}
                  >
                    {ind.value}
                    {ind.unit === '%' ? '%' : ' pt'}
                  </span>
                </div>

                <input
                  id={`slider-${ind.id}`}
                  type="range"
                  min={0}
                  max={100}
                  value={ind.value}
                  onChange={(e) => onUpdateIndicator(ind.id, Number(e.target.value))}
                  className="w-full h-2.5 sm:h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-toska-600"
                />

                {/* Quick Zone Buttons + Target + Detail Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
                    <button
                      type="button"
                      onClick={() => onUpdateIndicator(ind.id, 45)}
                      className={`px-2.5 sm:px-2 py-1 sm:py-0.5 rounded text-xs font-medium transition-colors ${
                        indStatus === 'kritis'
                          ? 'bg-white text-red-700 shadow-xs'
                          : 'text-slate-600 hover:text-red-700'
                      }`}
                    >
                      Kritis
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateIndicator(ind.id, 70)}
                      className={`px-2.5 sm:px-2 py-1 sm:py-0.5 rounded text-xs font-medium transition-colors ${
                        indStatus === 'waspada'
                          ? 'bg-white text-amber-700 shadow-xs'
                          : 'text-slate-600 hover:text-amber-700'
                      }`}
                    >
                      Waspada
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateIndicator(ind.id, Math.max(88, ind.target))}
                      className={`px-2.5 sm:px-2 py-1 sm:py-0.5 rounded text-xs font-medium transition-colors ${
                        indStatus === 'optimal'
                          ? 'bg-white text-emerald-700 shadow-xs'
                          : 'text-slate-600 hover:text-emerald-700'
                      }`}
                    >
                      Optimal
                    </button>
                  </div>

                  <div className="flex items-center gap-3 text-slate-500">
                    <span className="font-mono">
                      Target: {ind.target}
                      {ind.unit === '%' ? '%' : ' pt'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : ind.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 font-medium text-toska-700 hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>{isExpanded ? 'Tutup detail' : 'Rumus & analisa'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Live State Output: Analisa, Kekurangan, Solusi, Tindak Lanjut & Tindakan Nyata */}
                {stateGuidance && (
                  <div
                    className={`p-3 border rounded-lg space-y-1.5 text-xs leading-relaxed ${getZoneSurfaceClass(
                      indStatus
                    )}`}
                  >
                    <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-900/10">
                      <StatusIndicator status={indStatus} />
                      <span className="font-mono text-slate-600">
                        {indStatus === 'kritis'
                          ? 'Zona < 60%'
                          : indStatus === 'waspada'
                          ? 'Zona 60–79%'
                          : 'Zona ≥ 80%'}
                      </span>
                    </div>

                    <div className="text-slate-800">
                      <span className="font-semibold">Analisa Kondisi: </span>
                      <span>{stateGuidance.analysis}</span>
                    </div>

                    <div className="text-slate-800">
                      <span className="font-semibold">
                        {indStatus === 'optimal' ? 'Catatan Kondisi: ' : 'Kekurangan: '}
                      </span>
                      <span>{stateGuidance.shortcoming}</span>
                    </div>

                    <div className="text-slate-800">
                      <span className="font-semibold">Solusi: </span>
                      <span>{stateGuidance.solution}</span>
                    </div>

                    <div className="text-slate-800">
                      <span className="font-semibold">Rencana Tindak Lanjut: </span>
                      <span>{stateGuidance.followUp}</span>
                    </div>

                    <div className="text-slate-700 pt-0.5">
                      <span className="font-semibold text-slate-900">
                        Tindakan nyata:{' '}
                      </span>
                      <span>{stateGuidance.actionExample}</span>
                    </div>
                  </div>
                )}

                {isExpanded && (
                  <div className="pt-1 space-y-2.5 text-xs text-slate-600 leading-relaxed">
                    <p>{ind.description}</p>

                    <div>
                      <span className="font-semibold text-slate-800">Rumus hitung: </span>
                      <span className="font-mono text-slate-700">{ind.formula}</span>
                    </div>

                    <div>
                      <span className="font-semibold text-slate-800">Bukti fisik: </span>
                      <span>{ind.evidence}</span>
                    </div>

                    <div>
                      <span className="font-semibold text-slate-800">Analogi PCB: </span>
                      <span>{ind.pcbMetricAnalogy}</span>
                    </div>

                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                      {ind.concreteExample}
                    </div>

                    {sol && (
                      <div className="text-slate-600">
                        <span className="font-semibold text-slate-800">
                          Pelaksana (PIC):{' '}
                        </span>
                        <span>{sol.picUnit}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{sol.systemicFix}</span>
                      </div>
                    )}

                    {/* 3-State Comparative Matrix Toggle */}
                    {INDICATOR_STATE_GUIDANCE[ind.id] && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setMatrixOpenId(matrixOpenId === ind.id ? null : ind.id)
                          }
                          className="text-xs font-semibold text-toska-700 hover:underline"
                        >
                          {matrixOpenId === ind.id
                            ? 'Sembunyikan perbandingan 3 kondisi'
                            : 'Bandingkan analisa Kritis, Waspada & Optimal'}
                        </button>

                        {matrixOpenId === ind.id && (
                          <div className="mt-2 space-y-2">
                            {(['kritis', 'waspada', 'optimal'] as const).map((zone) => {
                              const z = INDICATOR_STATE_GUIDANCE[ind.id][zone];
                              return (
                                <div
                                  key={zone}
                                  className={`p-2.5 border rounded-lg space-y-1 ${getZoneSurfaceClass(
                                    zone
                                  )}`}
                                >
                                  <div className="font-semibold text-slate-900">
                                    {zone === 'kritis'
                                      ? 'Kondisi Kritis (< 60%)'
                                      : zone === 'waspada'
                                      ? 'Kondisi Waspada (60–79%)'
                                      : 'Kondisi Optimal (≥ 80%)'}
                                  </div>
                                  <div className="text-slate-700">
                                    <span className="font-semibold text-slate-900">
                                      Analisa:{' '}
                                    </span>
                                    {z.analysis}
                                  </div>
                                  <div className="text-slate-700">
                                    <span className="font-semibold text-slate-900">
                                      Solusi:{' '}
                                    </span>
                                    {z.solution}
                                  </div>
                                  <div className="text-slate-700">
                                    <span className="font-semibold text-slate-900">
                                      Tindak Lanjut:{' '}
                                    </span>
                                    {z.followUp}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Component Solution Playbook & Simulation Button */}
      <div className="p-5 bg-slate-50 border-b border-slate-200 space-y-3">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            {playbook.title}
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Langkah praktis menstabilkan komponen {component.id} agar jalur tetap optimal.
          </p>
        </div>

        <ol className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
          {playbook.steps.map((step, idx) => (
            <li key={idx} className="flex gap-2">
              <span className="font-mono font-semibold text-toska-700 shrink-0">
                0{idx + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="pt-1">
          <button
            type="button"
            disabled={!hasBelowTarget}
            onClick={() => onApplyComponentSolution(component.id)}
            className={`w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors ${
              hasBelowTarget
                ? 'bg-toska-700 hover:bg-toska-800 text-white'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {hasBelowTarget
                ? `Simulasikan Solusi ${component.id} (Capai Target)`
                : `Semua Indikator ${component.id} Sudah Mencapai Target`}
            </span>
          </button>
        </div>
      </div>

      {/* Analogy & Pinout Reference */}
      <div className="p-5 space-y-4">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Analogi Perangkat Keras
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed mt-1">
            {component.analogySummary}
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Gejala Jika Terganggu
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed mt-1">
            {component.failureSymptom}
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900 mb-2">
            Pemetaan Pin Komponen
          </h4>
          <dl className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
            {component.pinout.map((item) => (
              <div
                key={item.pin}
                className="px-3 py-2 flex items-center justify-between gap-3 text-xs"
              >
                <dt className="font-mono font-medium text-slate-700 shrink-0">
                  {item.pin}
                </dt>
                <dd className="text-slate-600 text-right">{item.functionLabel}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </aside>
  );
}
