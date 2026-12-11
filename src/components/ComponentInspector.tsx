import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { ComponentEvaluation, PcbComponent } from '../types/schoolPcb';
import { StatusIndicator } from './StatusIndicator';

interface ComponentInspectorProps {
  component: PcbComponent;
  evaluation: ComponentEvaluation;
  onUpdateIndicator: (indicatorId: string, newValue: number) => void;
}

export function ComponentInspector({
  component,
  evaluation,
  onUpdateIndicator,
}: ComponentInspectorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    component.indicators[0]?.id ?? null
  );

  useEffect(() => {
    setExpandedId(component.indicators[0]?.id ?? null);
  }, [component.id]);

  return (
    <aside className="bg-white border border-slate-200 rounded-xl flex flex-col">
      <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <span>{component.id}</span>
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
      <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 grid grid-cols-3 gap-4">
        <div>
          <div className="text-xs text-slate-500">Skor Komponen</div>
          <div className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
            {evaluation.score}%
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Tegangan Analog</div>
          <div className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
            {evaluation.voltageEquivalent}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Indikator LED</div>
          <div className="font-mono text-sm font-medium text-slate-700 mt-1.5">
            {component.ledLabel}
          </div>
        </div>
      </div>

      {/* Interactive Sliders + Detailed Specs & Examples */}
      <div className="p-5 space-y-5 border-b border-slate-200">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Kalibrasi Indikator Unit
          </h4>
          <span className="text-xs text-slate-500">Klik detail untuk rumus & contoh</span>
        </div>

        <div className="divide-y divide-slate-100">
          {component.indicators.map((ind) => {
            const isBelowTarget = ind.value < ind.target;
            const isExpanded = expandedId === ind.id;

            return (
              <div key={ind.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor={`slider-${ind.id}`}
                    className="text-sm font-medium text-slate-800"
                  >
                    <span className="font-mono text-xs text-emerald-800 mr-1.5">
                      {ind.code}
                    </span>
                    {ind.name}
                  </label>
                  <span
                    className={`font-mono text-sm font-semibold tabular-nums shrink-0 ${
                      ind.value < 60
                        ? 'text-red-700'
                        : isBelowTarget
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
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-700"
                />

                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono">
                    Target: {ind.target}
                    {ind.unit === '%' ? '%' : ' pt'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : ind.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 font-medium text-emerald-800 hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>{isExpanded ? 'Tutup detail & contoh' : 'Lihat rumus & contoh'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <div className="pt-2 space-y-2.5 text-xs text-slate-600 leading-relaxed">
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

                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                      {ind.concreteExample}
                    </div>

                    <div className="space-y-1 pt-0.5">
                      <div className="font-semibold text-slate-800">Kriteria Penilaian:</div>
                      <div className="text-emerald-800">
                        Optimal: {ind.rubric.optimal}
                      </div>
                      <div className="text-amber-800">
                        Waspada: {ind.rubric.waspada}
                      </div>
                      <div className="text-red-800">
                        Kritis: {ind.rubric.kritis}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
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
