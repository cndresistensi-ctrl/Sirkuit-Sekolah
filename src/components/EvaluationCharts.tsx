import { useState } from 'react';
import {
  ComponentEvaluation,
  ComponentId,
  EvaluationSnapshot,
  HealthStatus,
} from '../types/schoolPcb';
import { getHealthStatus } from '../utils/evaluationEngine';
import { StatusIndicator } from './StatusIndicator';

interface ComponentRadarChartProps {
  componentEvaluations: ComponentEvaluation[];
  onInspectComponent: (id: ComponentId) => void;
}

const SHORT_AXIS_LABELS: Record<ComponentId, string> = {
  U1: 'Tata Kelola',
  VR1: 'Keuangan & Asrama',
  M1: 'Kurikulum & Data',
  Q1: 'Guru & Musyrif',
  J1: 'Santri & Wali',
  IC2: 'Mutu & Tahfidz',
};

function getDotColor(status: HealthStatus): string {
  switch (status) {
    case 'optimal':
      return '#10B981';
    case 'waspada':
      return '#F59E0B';
    case 'kritis':
      return '#EF4444';
  }
}

function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleDeg: number
): { x: number; y: number } {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

export function ComponentRadarChart({
  componentEvaluations,
  onInspectComponent,
}: ComponentRadarChartProps) {
  const [hoveredId, setHoveredId] = useState<ComponentId | null>(null);

  const cx = 230;
  const cy = 175;
  const maxRadius = 112;
  const ringLevels = [20, 40, 60, 80, 100];
  const count = componentEvaluations.length;

  const getAxisAngle = (index: number) => -90 + (360 / count) * index;

  const buildPolygonPoints = (values: number[]) =>
    values
      .map((val, idx) => {
        const pt = polarToCartesian(cx, cy, (val / 100) * maxRadius, getAxisAngle(idx));
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');

  const actualPoints = buildPolygonPoints(componentEvaluations.map((c) => c.score));
  const targetPoints = buildPolygonPoints(componentEvaluations.map((c) => c.targetAverage));

  const activeItem =
    componentEvaluations.find((c) => c.id === hoveredId) ??
    [...componentEvaluations].sort((a, b) => a.score - b.score)[0];

  const balancedCount = componentEvaluations.filter(
    (c) => c.score >= c.targetAverage
  ).length;

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold text-slate-900">
            Grafik Radar Keseimbangan 6 Komponen
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Membandingkan capaian aktual (hijau toska) terhadap target unit (garis putus-putus).
          </p>
        </div>
        <span className="font-mono text-xs font-medium text-toska-800 bg-toska-50 border border-toska-200 px-2.5 py-1 rounded-md">
          {balancedCount}/{count} capai target
        </span>
      </div>

      <div className="w-full flex justify-center">
        <svg
          viewBox="0 0 460 350"
          className="w-full max-w-[460px] h-auto select-none"
          role="img"
          aria-label="Grafik radar perbandingan skor aktual dan target pada 6 komponen sirkuit sekolah"
        >
          {/* Concentric Hexagon Grid Rings (20, 40, 60, 80, 100) */}
          {ringLevels.map((level) => {
            const pts = componentEvaluations
              .map((_, idx) => {
                const pt = polarToCartesian(
                  cx,
                  cy,
                  (level / 100) * maxRadius,
                  getAxisAngle(idx)
                );
                return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
              })
              .join(' ');
            const isThreshold80 = level === 80;
            const isThreshold60 = level === 60;
            return (
              <g key={level}>
                <polygon
                  points={pts}
                  fill="none"
                  stroke={
                    isThreshold80 ? '#10B981' : isThreshold60 ? '#F59E0B' : '#E2E8F0'
                  }
                  strokeWidth={isThreshold80 || isThreshold60 ? 1.1 : 1}
                  strokeOpacity={isThreshold80 || isThreshold60 ? 0.55 : 1}
                  strokeDasharray={isThreshold80 || isThreshold60 ? '3 3' : undefined}
                />
                {level >= 60 && (
                  <text
                    x={cx + 4}
                    y={cy - (level / 100) * maxRadius - 3}
                    fill="#64748B"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {level}%
                  </text>
                )}
              </g>
            );
          })}

          {/* Axis Spokes */}
          {componentEvaluations.map((comp, idx) => {
            const end = polarToCartesian(cx, cy, maxRadius, getAxisAngle(idx));
            return (
              <line
                key={`spoke-${comp.id}`}
                x1={cx}
                y1={cy}
                x2={end.x}
                y2={end.y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
            );
          })}

          {/* Target Polygon (Dashed Reference) */}
          <polygon
            points={targetPoints}
            fill="none"
            stroke="#64748B"
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />

          {/* Actual Score Polygon (Hijau Toska) */}
          <polygon
            points={actualPoints}
            fill="#08997F"
            fillOpacity="0.22"
            stroke="#067360"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Axis Labels & Interactive Vertices */}
          {componentEvaluations.map((comp, idx) => {
            const angle = getAxisAngle(idx);
            const pt = polarToCartesian(cx, cy, (comp.score / 100) * maxRadius, angle);
            const labelRadius = maxRadius + 24;
            const labelPos = polarToCartesian(cx, cy, labelRadius, angle);
            const isHovered = activeItem?.id === comp.id;
            const dotColor = getDotColor(comp.status);

            const cos = Math.cos((angle * Math.PI) / 180);
            const anchor = Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end';
            const dyTitle = angle === -90 ? -6 : angle === 90 ? 12 : 2;

            return (
              <g
                key={comp.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredId(comp.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onInspectComponent(comp.id)}
              >
                {/* Invisible bigger hit target */}
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />

                {isHovered && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="8"
                    fill={dotColor}
                    fillOpacity="0.2"
                  />
                )}

                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 5.5 : 4.5}
                  fill={dotColor}
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />

                <text
                  x={labelPos.x}
                  y={labelPos.y + dyTitle}
                  textAnchor={anchor}
                  fill={isHovered ? '#067360' : '#0F172A'}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {comp.id} · {comp.score}%
                </text>
                <text
                  x={labelPos.x}
                  y={labelPos.y + dyTitle + 13}
                  textAnchor={anchor}
                  fill="#64748B"
                  fontSize="10"
                  fontFamily="DM Sans, sans-serif"
                >
                  {SHORT_AXIS_LABELS[comp.id]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected / Weakest Component Mini-Detail + Legend */}
      <div className="space-y-3 pt-1">
        {activeItem && (
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold text-toska-700">
                  {activeItem.id}
                </span>
                <span className="font-medium text-slate-900">{activeItem.schoolUnit}</span>
              </div>
              <div className="text-slate-600">
                Aktual{' '}
                <strong className="font-mono text-slate-900 tabular-nums">
                  {activeItem.score}%
                </strong>{' '}
                vs Target{' '}
                <strong className="font-mono text-slate-900 tabular-nums">
                  {activeItem.targetAverage}%
                </strong>{' '}
                (Terlemah: {activeItem.weakestIndicator.code})
              </div>
            </div>
            <StatusIndicator status={activeItem.status} />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-500">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-2 bg-toska-600/30 border border-toska-700 rounded-xs inline-block" />
              <span>Skor Aktual</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3.5 border-t-2 border-dashed border-slate-500 inline-block" />
              <span>Target Unit</span>
            </span>
          </div>
          <span>Arahkan atau klik titik untuk inspeksi komponen.</span>
        </div>
      </div>
    </section>
  );
}

interface EvaluationTrendChartProps {
  history: EvaluationSnapshot[];
  currentScore: number;
  currentGrade: string;
  onOpenSaveModal: () => void;
}

interface TrendPoint {
  id: string;
  label: string;
  dateLabel: string;
  score: number;
  grade: string;
  evaluator: string;
  isLive: boolean;
}

export function EvaluationTrendChart({
  history,
  currentScore,
  currentGrade,
  onOpenSaveModal,
}: EvaluationTrendChartProps) {
  const [includeLive, setIncludeLive] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (history.length === 0) {
    return (
      <div className="mx-6 mt-5 p-4 bg-slate-50 border border-dashed border-slate-300 rounded-lg flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="text-sm font-medium text-slate-900">
            Grafik Tren Mutu Antar Periode
          </div>
          <p className="text-xs text-slate-500">
            Simpan minimal satu catatan evaluasi untuk mulai memetakan kurva perkembangan skor sekolah dari waktu ke waktu.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenSaveModal}
          className="no-print px-3.5 py-2 text-xs font-medium text-white bg-toska-700 hover:bg-toska-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          Simpan Evaluasi Pertama
        </button>
      </div>
    );
  }

  const chronologicalSaved: TrendPoint[] = [...history].reverse().map((snap) => ({
    id: snap.id,
    label: snap.periodLabel,
    dateLabel: new Date(snap.createdAt).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: '2-digit',
    }),
    score: snap.overallScore,
    grade: snap.grade,
    evaluator: snap.evaluatorName,
    isLive: false,
  }));

  const points: TrendPoint[] = includeLive
    ? [
        ...chronologicalSaved,
        {
          id: 'live_current',
          label: 'Simulasi Saat Ini',
          dateLabel: 'Live',
          score: currentScore,
          grade: currentGrade,
          evaluator: 'Kondisi Aktif',
          isLive: true,
        },
      ]
    : chronologicalSaved;

  const width = 760;
  const height = 220;
  const padLeft = 44;
  const padRight = 32;
  const padTop = 24;
  const padBottom = 46;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (idx: number) =>
    points.length === 1
      ? padLeft + plotW / 2
      : padLeft + (idx / (points.length - 1)) * plotW;

  const getY = (score: number) => padTop + ((100 - score) / 100) * plotH;

  const savedCoords = chronologicalSaved.map((pt, idx) => ({
    ...pt,
    x: getX(idx),
    y: getY(pt.score),
  }));

  const allCoords = points.map((pt, idx) => ({
    ...pt,
    x: getX(idx),
    y: getY(pt.score),
  }));

  const savedLinePath = savedCoords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const savedAreaPath =
    savedCoords.length >= 2
      ? `${savedLinePath} L ${savedCoords[savedCoords.length - 1].x.toFixed(1)} ${(
          padTop + plotH
        ).toFixed(1)} L ${savedCoords[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
      : '';

  const liveBridgePath =
    includeLive && savedCoords.length >= 1
      ? `M ${savedCoords[savedCoords.length - 1].x.toFixed(1)} ${savedCoords[
          savedCoords.length - 1
        ].y.toFixed(1)} L ${allCoords[allCoords.length - 1].x.toFixed(1)} ${allCoords[
          allCoords.length - 1
        ].y.toFixed(1)}`
      : '';

  const activePoint =
    hoveredIdx !== null && allCoords[hoveredIdx]
      ? allCoords[hoveredIdx]
      : allCoords[allCoords.length - 1];

  const firstSaved = chronologicalSaved[0];
  const lastSaved = chronologicalSaved[chronologicalSaved.length - 1];
  const deltaSaved = lastSaved.score - firstSaved.score;

  return (
    <div className="px-6 pt-5 pb-4 border-b border-slate-200 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Kurva Perkembangan Skor Sirkuit Antar Periode
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            {chronologicalSaved.length >= 2
              ? `Perubahan riwayat tersimpan: ${
                  deltaSaved >= 0 ? `+${deltaSaved}` : deltaSaved
                } poin (${firstSaved.label} → ${lastSaved.label}).`
              : 'Menampilkan perbandingan catatan tersimpan terhadap kondisi simulasi aktif saat ini.'}
          </p>
        </div>

        <label className="no-print inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={includeLive}
            onChange={(e) => setIncludeLive(e.target.checked)}
            className="rounded border-slate-300 accent-toska-600"
          />
          <span>Bandingkan dengan simulasi saat ini</span>
        </label>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={`w-full h-auto select-none ${
            allCoords.length > 3 ? 'min-w-[520px]' : ''
          }`}
          role="img"
          aria-label="Grafik garis perkembangan indeks kesehatan sirkuit sekolah antar periode"
        >
          <defs>
            <linearGradient id="toskaAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#08997F" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#08997F" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Horizontal Y-Axis Grid & Zone References */}
          {[0, 20, 40, 60, 80, 100].map((val) => {
            const y = getY(val);
            const isOpt = val === 80;
            const isWarn = val === 60;
            return (
              <g key={val}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke={isOpt ? '#10B981' : isWarn ? '#F59E0B' : '#E2E8F0'}
                  strokeWidth={isOpt || isWarn ? 1.1 : 1}
                  strokeOpacity={isOpt || isWarn ? 0.5 : 1}
                  strokeDasharray={isOpt || isWarn ? '4 4' : undefined}
                />
                <text
                  x={padLeft - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill={isOpt ? '#047857' : isWarn ? '#B45309' : '#64748B'}
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Saved Trend Area & Line */}
          {savedAreaPath && <path d={savedAreaPath} fill="url(#toskaAreaGrad)" />}
          {savedCoords.length >= 2 && (
            <path
              d={savedLinePath}
              fill="none"
              stroke="#067360"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Dashed Segment to Live Simulation */}
          {liveBridgePath && (
            <path
              d={liveBridgePath}
              fill="none"
              stroke="#08997F"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
          )}

          {/* Data Nodes & X-Axis Labels */}
          {allCoords.map((pt, idx) => {
            const status = getHealthStatus(pt.score);
            const dotColor = getDotColor(status);
            const isHovered = activePoint.id === pt.id;
            const shortTitle =
              pt.label.length > 18 ? `${pt.label.slice(0, 17)}…` : pt.label;

            return (
              <g
                key={pt.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <line
                  x1={pt.x}
                  y1={pt.y}
                  x2={pt.x}
                  y2={padTop + plotH}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />

                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />

                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 6 : 5}
                  fill={pt.isLive ? '#FFFFFF' : dotColor}
                  stroke={pt.isLive ? '#067360' : '#FFFFFF'}
                  strokeWidth={pt.isLive ? 2.5 : 1.8}
                />

                <text
                  x={pt.x}
                  y={pt.y - 10}
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {pt.score}%
                </text>

                <text
                  x={pt.x}
                  y={padTop + plotH + 16}
                  textAnchor="middle"
                  fill={pt.isLive ? '#067360' : '#334155'}
                  fontSize="10.5"
                  fontWeight={pt.isLive ? '600' : '500'}
                  fontFamily="DM Sans, sans-serif"
                >
                  {shortTitle}
                </text>
                <text
                  x={pt.x}
                  y={padTop + plotH + 29}
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {pt.dateLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Point Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2">
        <div>
          <span className="font-semibold text-slate-900">{activePoint.label}</span>
          <span className="text-slate-400 mx-1.5">·</span>
          <span>{activePoint.dateLabel}</span>
          <span className="text-slate-400 mx-1.5">·</span>
          <span>{activePoint.evaluator}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            Skor {activePoint.score} / 100 (Mutu {activePoint.grade})
          </span>
          <StatusIndicator status={getHealthStatus(activePoint.score)} />
        </div>
      </div>
    </div>
  );
}
