import { Fragment, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Search } from 'lucide-react';
import { INDICATOR_SOLUTIONS } from '../data/indicatorSolutions';
import { INDICATOR_STATE_GUIDANCE } from '../data/indicatorStateGuidance';
import { DEFAULT_SCHOOL_PROFILE } from '../data/pcbSchoolData';
import {
  ComponentId,
  HealthStatus,
  PcbComponent,
  SchoolProfile,
} from '../types/schoolPcb';
import { getHealthStatus } from '../utils/evaluationEngine';
import { StatusIndicator } from './StatusIndicator';

interface IndicatorsTableViewProps {
  profile: SchoolProfile;
  onUpdateProfile: (profile: SchoolProfile) => void;
  components: PcbComponent[];
  onUpdateIndicator: (indicatorId: string, newValue: number) => void;
  onUpdateTarget: (indicatorId: string, newTarget: number) => void;
  onSelectComponentOnBoard: (id: ComponentId) => void;
}

export function IndicatorsTableView({
  profile,
  onUpdateProfile,
  components,
  onUpdateIndicator,
  onUpdateTarget,
  onSelectComponentOnBoard,
}: IndicatorsTableViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [componentFilter, setComponentFilter] = useState<'ALL' | ComponentId>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | HealthStatus>('ALL');
  const [expandedRowIds, setExpandedRowIds] = useState<Record<string, boolean>>({
    u1_rkjm: true,
  });
  const [matrixRowIds, setMatrixRowIds] = useState<Record<string, boolean>>({});
  const [isVisionEditorOpen, setIsVisionEditorOpen] = useState(true);

  const indicatorCodeMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const comp of components) {
      for (const ind of comp.indicators) {
        map.set(ind.id, ind.code);
      }
    }
    return map;
  }, [components]);

  const allRows = useMemo(() => {
    return components.flatMap((comp) =>
      comp.indicators.map((ind) => ({
        component: comp,
        indicator: ind,
        status: getHealthStatus(ind.value),
        gap: ind.value - ind.target,
      }))
    );
  }, [components]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allRows.filter((row) => {
      if (componentFilter !== 'ALL' && row.component.id !== componentFilter) {
        return false;
      }
      if (statusFilter !== 'ALL' && row.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        row.indicator.name.toLowerCase().includes(q) ||
        row.indicator.code.toLowerCase().includes(q) ||
        row.indicator.description.toLowerCase().includes(q) ||
        row.indicator.concreteExample.toLowerCase().includes(q) ||
        row.indicator.evidence.toLowerCase().includes(q) ||
        row.component.schoolUnit.toLowerCase().includes(q) ||
        row.component.id.toLowerCase().includes(q)
      );
    });
  }, [allRows, searchQuery, componentFilter, statusFilter]);

  const areAllExpanded =
    filteredRows.length > 0 &&
    filteredRows.every((row) => expandedRowIds[row.indicator.id]);

  const toggleRow = (id: string) => {
    setExpandedRowIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAllRows = () => {
    if (areAllExpanded) {
      setExpandedRowIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const row of filteredRows) {
        next[row.indicator.id] = true;
      }
      setExpandedRowIds(next);
    }
  };

  return (
    <div className="space-y-6">
      {/* School Identity Configuration */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Identitas Satuan Pendidikan
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Data ini otomatis tercantum pada laporan evaluasi dan ekspor CSV.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          <div>
            <label htmlFor="schoolName" className="block text-xs font-medium text-slate-600 mb-1">
              Nama Sekolah
            </label>
            <input
              id="schoolName"
              type="text"
              value={profile.schoolName}
              onChange={(e) => onUpdateProfile({ ...profile, schoolName: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-toska-600"
            />
          </div>

          <div>
            <label htmlFor="principalName" className="block text-xs font-medium text-slate-600 mb-1">
              Kepala Sekolah
            </label>
            <input
              id="principalName"
              type="text"
              value={profile.principalName}
              onChange={(e) => onUpdateProfile({ ...profile, principalName: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-toska-600"
            />
          </div>

          <div>
            <label htmlFor="academicYear" className="block text-xs font-medium text-slate-600 mb-1">
              Tahun Ajaran & Semester
            </label>
            <input
              id="academicYear"
              type="text"
              value={profile.academicYear}
              onChange={(e) => onUpdateProfile({ ...profile, academicYear: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-toska-600"
            />
          </div>

          <div>
            <label htmlFor="schoolLevel" className="block text-xs font-medium text-slate-600 mb-1">
              Jenjang
            </label>
            <select
              id="schoolLevel"
              value={profile.level}
              onChange={(e) =>
                onUpdateProfile({
                  ...profile,
                  level: e.target.value as SchoolProfile['level'],
                })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-toska-600"
            >
              <option value="SD / MI">SD / MI</option>
              <option value="SMP / MTs">SMP / MTs</option>
              <option value="SMA / MA">SMA / MA</option>
              <option value="SMK">SMK</option>
              <option value="Pondok Pesantren">Pondok Pesantren</option>
            </select>
          </div>
        </div>
      </section>

      {/* Editable Vision, Missions & Measurable Graduate Profile (Hulu ke Hilir) */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Visi, Misi & Target Profil Lulusan (Penyelarasan Hulu ke Hilir)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Sesuaikan dengan SK Visi, Misi, dan target lulusan resmi lembaga Anda. Sistem otomatis melacak ketercapaiannya dari Hulu → Proses → Hilir.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdateProfile({
                  ...profile,
                  vision: DEFAULT_SCHOOL_PROFILE.vision,
                  missions: DEFAULT_SCHOOL_PROFILE.missions,
                  graduateProfilePillars: DEFAULT_SCHOOL_PROFILE.graduateProfilePillars,
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Template Awal</span>
            </button>
            <button
              type="button"
              onClick={() => setIsVisionEditorOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-toska-800 bg-toska-50 border border-toska-200 hover:bg-toska-100 rounded-lg transition-colors"
            >
              <span>{isVisionEditorOpen ? 'Ringkas' : 'Atur Visi & Profil Lulusan'}</span>
              {isVisionEditorOpen ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isVisionEditorOpen && (
          <div className="space-y-4 pt-3 border-t border-slate-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="schoolVision"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Visi Lembaga
                </label>
                <textarea
                  id="schoolVision"
                  rows={3}
                  value={profile.vision}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, vision: e.target.value })
                  }
                  placeholder="Tuliskan rumusan visi resmi sekolah/pondok..."
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-toska-600"
                />
              </div>

              <div>
                <label
                  htmlFor="schoolMissions"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Misi Utama (1 poin per baris)
                </label>
                <textarea
                  id="schoolMissions"
                  rows={3}
                  value={profile.missions.join('\n')}
                  onChange={(e) =>
                    onUpdateProfile({
                      ...profile,
                      missions: e.target.value
                        .split('\n')
                        .map((line) => line.trim())
                        .filter((line) => line.length > 0),
                    })
                  }
                  placeholder="Tuliskan misi lembaga (satu misi tiap baris)..."
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-toska-600"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-800">
                4 Pilar Profil Lulusan Terukur & Rantai Indikator Penopangnya
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {profile.graduateProfilePillars.map((pillar, idx) => {
                  const updatePillar = (
                    patch: Partial<typeof pillar>
                  ) => {
                    onUpdateProfile({
                      ...profile,
                      graduateProfilePillars: profile.graduateProfilePillars.map(
                        (item, i) => (i === idx ? { ...item, ...patch } : item)
                      ),
                    });
                  };
                  const formatCodes = (ids: string[]) =>
                    ids.map((id) => indicatorCodeMap.get(id) ?? id).join(', ');

                  return (
                    <div
                      key={pillar.id}
                      className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <label className="block text-[11px] font-medium text-slate-500 mb-0.5">
                            Pilar {idx + 1}
                          </label>
                          <input
                            type="text"
                            value={pillar.title}
                            onChange={(e) => updatePillar({ title: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-toska-600"
                          />
                        </div>
                        <div className="w-20">
                          <label className="block text-[11px] font-medium text-slate-500 mb-0.5">
                            Target (%)
                          </label>
                          <input
                            type="number"
                            min={50}
                            max={100}
                            value={pillar.targetScore}
                            onChange={(e) =>
                              updatePillar({
                                targetScore: Math.max(
                                  50,
                                  Math.min(100, Number(e.target.value) || 80)
                                ),
                              })
                            }
                            className="w-full px-2 py-1.5 text-xs font-mono text-right bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-toska-600"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 mb-0.5">
                          Ukuran Keberhasilan Lulusan
                        </label>
                        <input
                          type="text"
                          value={pillar.measurableTarget}
                          onChange={(e) =>
                            updatePillar({ measurableTarget: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-toska-600"
                        />
                      </div>

                      <div className="text-[11px] text-slate-600 leading-relaxed pt-0.5">
                        <span className="font-semibold text-slate-800">Rantai Ukur: </span>
                        <span>Hulu ({formatCodes(pillar.huluIndicatorIds)})</span>
                        <span className="mx-1">→</span>
                        <span>Proses ({formatCodes(pillar.prosesIndicatorIds)})</span>
                        <span className="mx-1">→</span>
                        <span>Hilir ({formatCodes(pillar.hilirIndicatorIds)})</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Indicators Matrix Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Daftar Indikator Kinerja Sekolah ({allRows.length} Parameter)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Dilengkapi rumus perhitungan, bukti fisik, analogi PCB, rubrik mutu, dan contoh kasus sekolah.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari indikator, bukti, contoh..."
                aria-label="Cari indikator sekolah"
                className="pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-toska-600"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(['ALL', 'optimal', 'waspada', 'kritis'] as const).map((st) => {
                const label =
                  st === 'ALL'
                    ? 'Semua'
                    : st === 'optimal'
                    ? 'Optimal'
                    : st === 'waspada'
                    ? 'Waspada'
                    : 'Kritis';
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      statusFilter === st
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleAllRows}
              className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {areAllExpanded ? 'Ringkas Semua' : 'Buka Semua Contoh'}
            </button>
          </div>
        </div>

        {/* Component Filter Strip */}
        <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => setComponentFilter('ALL')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              componentFilter === 'ALL'
                ? 'bg-toska-700 text-white'
                : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            Semua Komponen ({allRows.length})
          </button>
          {components.map((comp) => (
            <button
              key={comp.id}
              type="button"
              onClick={() => setComponentFilter(comp.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                componentFilter === comp.id
                  ? 'bg-toska-700 text-white'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {comp.id} · {comp.schoolUnit.split('&')[0].trim()}
            </button>
          ))}
        </div>

        {filteredRows.length === 0 ? (
          <div className="py-12 px-6 text-center">
            <p className="text-sm font-medium text-slate-800">
              Tidak ada indikator yang cocok dengan filter saat ini.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Ubah kata kunci pencarian atau pilih filter komponen lain.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setComponentFilter('ALL');
                setStatusFilter('ALL');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Tampilkan Semua Indikator
            </button>
          </div>
        ) : (
          <>
            {/* Mobile / Gadget Indicator Cards */}
            <div className="lg:hidden divide-y divide-slate-200">
              {filteredRows.map(({ component, indicator, status, gap }) => {
                const isExpanded = Boolean(expandedRowIds[indicator.id]);
                const sol = INDICATOR_SOLUTIONS[indicator.id];
                const allGuidance = INDICATOR_STATE_GUIDANCE[indicator.id];
                const guidance = allGuidance?.[status];
                const showMatrix = Boolean(matrixRowIds[indicator.id]);
                const stateBoxClass =
                  status === 'kritis'
                    ? 'bg-red-50/75 border-red-200'
                    : status === 'waspada'
                    ? 'bg-amber-50/75 border-amber-200'
                    : 'bg-emerald-50/60 border-emerald-200';

                return (
                  <div key={`mob-${indicator.id}`} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectComponentOnBoard(component.id)}
                          className="font-mono text-xs font-semibold text-toska-700 hover:underline"
                        >
                          {indicator.code} · {component.id} ({component.schoolUnit})
                        </button>
                        <h3 className="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                          {indicator.name}
                        </h3>
                      </div>
                      <StatusIndicator status={status} className="shrink-0 mt-0.5" />
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {indicator.description}
                    </p>

                    <div className="space-y-2 pt-1">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={indicator.value}
                        aria-label={`Geser nilai ${indicator.name}`}
                        onChange={(e) =>
                          onUpdateIndicator(indicator.id, Number(e.target.value))
                        }
                        className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-toska-600"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md text-xs">
                          <button
                            type="button"
                            onClick={() => onUpdateIndicator(indicator.id, 45)}
                            className={`px-2 py-1 rounded font-medium ${
                              status === 'kritis'
                                ? 'bg-white text-red-700 shadow-xs'
                                : 'text-slate-600'
                            }`}
                          >
                            Kritis
                          </button>
                          <button
                            type="button"
                            onClick={() => onUpdateIndicator(indicator.id, 70)}
                            className={`px-2 py-1 rounded font-medium ${
                              status === 'waspada'
                                ? 'bg-white text-amber-700 shadow-xs'
                                : 'text-slate-600'
                            }`}
                          >
                            Waspada
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateIndicator(
                                indicator.id,
                                Math.max(88, indicator.target)
                              )
                            }
                            className={`px-2 py-1 rounded font-medium ${
                              status === 'optimal'
                                ? 'bg-white text-emerald-700 shadow-xs'
                                : 'text-slate-600'
                            }`}
                          >
                            Optimal
                          </button>
                        </div>

                        <div className="flex items-center gap-2 text-xs">
                          <label className="inline-flex items-center gap-1 text-slate-600">
                            <span>Aktual</span>
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={indicator.value}
                              onChange={(e) => {
                                const val = Math.max(
                                  0,
                                  Math.min(100, Number(e.target.value) || 0)
                                );
                                onUpdateIndicator(indicator.id, val);
                              }}
                              className="w-14 px-1.5 py-1 text-right font-mono font-semibold border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-toska-600"
                            />
                          </label>
                          <label className="inline-flex items-center gap-1 text-slate-600">
                            <span>Target</span>
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={indicator.target}
                              onChange={(e) => {
                                const val = Math.max(
                                  0,
                                  Math.min(100, Number(e.target.value) || 0)
                                );
                                onUpdateTarget(indicator.id, val);
                              }}
                              className="w-14 px-1.5 py-1 text-right font-mono border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-toska-600"
                            />
                          </label>
                          <span
                            className={`font-mono font-semibold tabular-nums ${
                              gap >= 0 ? 'text-emerald-700' : 'text-red-700'
                            }`}
                          >
                            {gap >= 0 ? `+${gap}` : gap}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleRow(indicator.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 text-xs font-medium text-toska-700 hover:underline"
                    >
                      <span>
                        {isExpanded
                          ? 'Sembunyikan detail & solusi'
                          : 'Lihat rumus, contoh & solusi'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="space-y-3 text-xs pt-1">
                        {guidance && (
                          <div
                            className={`p-3 border rounded-lg space-y-2 leading-relaxed ${stateBoxClass}`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-900/10">
                              <span className="font-semibold text-slate-900">
                                Analisa Kondisi Saat Ini
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setMatrixRowIds((prev) => ({
                                    ...prev,
                                    [indicator.id]: !prev[indicator.id],
                                  }))
                                }
                                className="font-semibold text-toska-800 hover:underline"
                              >
                                {showMatrix ? 'Tutup 3 Kondisi' : 'Bandingkan 3 Kondisi'}
                              </button>
                            </div>
                            <p className="text-slate-700">
                              <strong className="text-slate-900">Analisa:</strong>{' '}
                              {guidance.analysis}
                            </p>
                            <p className="text-slate-700">
                              <strong className="text-slate-900">
                                {status === 'optimal' ? 'Catatan: ' : 'Kekurangan: '}
                              </strong>
                              {guidance.shortcoming}
                            </p>
                            <p className="text-slate-700">
                              <strong className="text-slate-900">Solusi:</strong>{' '}
                              {guidance.solution}
                            </p>
                            <p className="text-slate-700">
                              <strong className="text-slate-900">Tindak Lanjut:</strong>{' '}
                              {guidance.followUp}
                            </p>
                            <p className="text-slate-700">
                              <strong className="text-slate-900">Tindakan Nyata:</strong>{' '}
                              {guidance.actionExample}
                            </p>
                          </div>
                        )}

                        {showMatrix && allGuidance && (
                          <div className="space-y-2">
                            {(['kritis', 'waspada', 'optimal'] as const).map((zone) => {
                              const z = allGuidance[zone];
                              const boxCls =
                                zone === 'kritis'
                                  ? 'bg-red-50/70 border-red-200'
                                  : zone === 'waspada'
                                  ? 'bg-amber-50/70 border-amber-200'
                                  : 'bg-emerald-50/60 border-emerald-200';
                              return (
                                <div
                                  key={zone}
                                  className={`p-2.5 border rounded-lg space-y-1 leading-relaxed ${boxCls}`}
                                >
                                  <div className="font-semibold text-slate-900">
                                    {zone === 'kritis'
                                      ? 'Kondisi Kritis (< 60%)'
                                      : zone === 'waspada'
                                      ? 'Kondisi Waspada (60–79%)'
                                      : 'Kondisi Optimal (≥ 80%)'}
                                  </div>
                                  <p className="text-slate-700">
                                    <strong>Analisa:</strong> {z.analysis}
                                  </p>
                                  <p className="text-slate-700">
                                    <strong>Solusi:</strong> {z.solution}
                                  </p>
                                  <p className="text-slate-700">
                                    <strong>Tindak Lanjut:</strong> {z.followUp}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                          <div>
                            <strong className="text-slate-800">Rumus: </strong>
                            <span className="font-mono text-slate-700">
                              {indicator.formula}
                            </span>
                          </div>
                          <div>
                            <strong className="text-slate-800">Bukti fisik: </strong>
                            <span className="text-slate-600">{indicator.evidence}</span>
                          </div>
                          <div>
                            <strong className="text-slate-800">Contoh angka: </strong>
                            <span className="text-slate-600">
                              {indicator.concreteExample}
                            </span>
                          </div>
                          {sol && (
                            <div>
                              <strong className="text-slate-800">Pelaksana: </strong>
                              <span className="text-slate-600">
                                {sol.picUnit} · {sol.systemicFix}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* PC / Desktop Matrix Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 bg-white">
                  <th className="py-3 px-5">Komponen PCB</th>
                  <th className="py-3 px-4">Indikator & Contoh</th>
                  <th className="py-3 px-4 w-40">Penyesuaian</th>
                  <th className="py-3 px-4 text-right">Aktual</th>
                  <th className="py-3 px-4 text-right">Target</th>
                  <th className="py-3 px-4 text-right">Selisih</th>
                  <th className="py-3 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredRows.map(({ component, indicator, status, gap }) => {
                  const isExpanded = Boolean(expandedRowIds[indicator.id]);
                  return (
                    <Fragment key={indicator.id}>
                      <tr className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-5 align-top">
                          <button
                            type="button"
                            onClick={() => onSelectComponentOnBoard(component.id)}
                            className="text-left group focus:outline-none"
                          >
                            <div className="font-mono text-xs font-semibold text-toska-700 group-hover:underline">
                              {component.id} · {component.partName.split('(')[0].trim()}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {component.schoolUnit}
                            </div>
                          </button>
                        </td>

                        <td className="py-3.5 px-4 align-top max-w-md">
                          <div className="font-medium text-slate-900">
                            <span className="font-mono text-xs text-slate-500 mr-1.5">
                              {indicator.code}
                            </span>
                            {indicator.name}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                            {indicator.description}
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleRow(indicator.id)}
                            aria-expanded={isExpanded}
                            className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-toska-700 hover:underline"
                          >
                            <span>
                              {isExpanded ? 'Sembunyikan detail & solusi' : 'Lihat rumus, contoh & solusi'}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </td>

                        <td className="py-3.5 px-4 align-middle space-y-1.5">
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={indicator.value}
                            aria-label={`Geser nilai ${indicator.name}`}
                            onChange={(e) =>
                              onUpdateIndicator(indicator.id, Number(e.target.value))
                            }
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-toska-600"
                          />
                          <div className="flex items-center justify-between gap-1 text-[11px]">
                            <button
                              type="button"
                              onClick={() => onUpdateIndicator(indicator.id, 45)}
                              className={`hover:underline ${
                                status === 'kritis'
                                  ? 'font-semibold text-red-700'
                                  : 'text-slate-500'
                              }`}
                            >
                              Kritis
                            </button>
                            <button
                              type="button"
                              onClick={() => onUpdateIndicator(indicator.id, 70)}
                              className={`hover:underline ${
                                status === 'waspada'
                                  ? 'font-semibold text-amber-700'
                                  : 'text-slate-500'
                              }`}
                            >
                              Waspada
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateIndicator(indicator.id, Math.max(88, indicator.target))
                              }
                              className={`hover:underline ${
                                status === 'optimal'
                                  ? 'font-semibold text-emerald-700'
                                  : 'text-slate-500'
                              }`}
                            >
                              Optimal
                            </button>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 align-middle text-right">
                          <div className="inline-flex items-center justify-end gap-1">
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={indicator.value}
                              aria-label={`Nilai aktual ${indicator.name}`}
                              onChange={(e) => {
                                const val = Math.max(
                                  0,
                                  Math.min(100, Number(e.target.value) || 0)
                                );
                                onUpdateIndicator(indicator.id, val);
                              }}
                              className="w-16 px-2 py-1 text-right font-mono text-sm font-medium border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-toska-600"
                            />
                            <span className="font-mono text-xs text-slate-500 w-5 text-left">
                              {indicator.unit === '%' ? '%' : 'pt'}
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 align-middle text-right">
                          <div className="inline-flex items-center justify-end gap-1">
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={indicator.target}
                              aria-label={`Target ${indicator.name}`}
                              onChange={(e) => {
                                const val = Math.max(
                                  0,
                                  Math.min(100, Number(e.target.value) || 0)
                                );
                                onUpdateTarget(indicator.id, val);
                              }}
                              className="w-16 px-2 py-1 text-right font-mono text-sm text-slate-600 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-toska-600"
                            />
                            <span className="font-mono text-xs text-slate-400 w-5 text-left">
                              {indicator.unit === '%' ? '%' : 'pt'}
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 align-middle text-right font-mono text-xs font-medium tabular-nums">
                          <span className={gap >= 0 ? 'text-emerald-700' : 'text-red-700'}>
                            {gap >= 0 ? `+${gap}` : gap}
                          </span>
                        </td>

                        <td className="py-3.5 px-5 align-middle">
                          <StatusIndicator status={status} />
                        </td>
                      </tr>

                      {isExpanded && (() => {
                        const sol = INDICATOR_SOLUTIONS[indicator.id];
                        const allGuidance = INDICATOR_STATE_GUIDANCE[indicator.id];
                        const guidance = allGuidance?.[status];
                        const showMatrix = Boolean(matrixRowIds[indicator.id]);
                        const stateBoxClass =
                          status === 'kritis'
                            ? 'bg-red-50/75 border-red-200'
                            : status === 'waspada'
                            ? 'bg-amber-50/75 border-amber-200'
                            : 'bg-emerald-50/60 border-emerald-200';

                        return (
                          <tr className="bg-slate-50/75">
                            <td colSpan={7} className="px-5 py-4">
                              <div className="space-y-3 text-xs">
                                {guidance && (
                                  <div
                                    className={`p-3.5 border rounded-lg space-y-3 leading-relaxed ${stateBoxClass}`}
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-900/10">
                                      <div className="flex items-center gap-2">
                                        <StatusIndicator status={status} />
                                        <span className="font-semibold text-slate-900">
                                          Analisa Kondisi Saat Ini
                                        </span>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setMatrixRowIds((prev) => ({
                                            ...prev,
                                            [indicator.id]: !prev[indicator.id],
                                          }))
                                        }
                                        className="font-semibold text-toska-800 hover:underline"
                                      >
                                        {showMatrix
                                          ? 'Tutup Matriks 3 Kondisi'
                                          : 'Bandingkan Analisa Kritis · Waspada · Optimal'}
                                      </button>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                      <div className="space-y-1.5">
                                        <div>
                                          <span className="font-semibold text-slate-900">
                                            Analisa & Dampak:{' '}
                                          </span>
                                          <span className="text-slate-700">{guidance.analysis}</span>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-slate-900">
                                            {status === 'optimal'
                                              ? 'Catatan Kondisi: '
                                              : 'Kekurangan Terdeteksi: '}
                                          </span>
                                          <span className="text-slate-700">
                                            {guidance.shortcoming}
                                          </span>
                                        </div>
                                      </div>

                                      <div className="space-y-1.5">
                                        <div>
                                          <span className="font-semibold text-slate-900">
                                            Solusi:{' '}
                                          </span>
                                          <span className="text-slate-700">{guidance.solution}</span>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-slate-900">
                                            Tindak Lanjut:{' '}
                                          </span>
                                          <span className="text-slate-700">{guidance.followUp}</span>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-slate-900">
                                            Tindakan Nyata:{' '}
                                          </span>
                                          <span className="text-slate-700">
                                            {guidance.actionExample}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {showMatrix && allGuidance && (
                                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                                    {(['kritis', 'waspada', 'optimal'] as const).map((zone) => {
                                      const z = allGuidance[zone];
                                      const boxCls =
                                        zone === 'kritis'
                                          ? 'bg-red-50/70 border-red-200'
                                          : zone === 'waspada'
                                          ? 'bg-amber-50/70 border-amber-200'
                                          : 'bg-emerald-50/60 border-emerald-200';
                                      return (
                                        <div
                                          key={zone}
                                          className={`p-3 border rounded-lg space-y-1.5 leading-relaxed ${boxCls}`}
                                        >
                                          <div className="font-semibold text-slate-900 border-b border-slate-900/10 pb-1">
                                            {zone === 'kritis'
                                              ? 'Kondisi Kritis (< 60%)'
                                              : zone === 'waspada'
                                              ? 'Kondisi Waspada (60–79%)'
                                              : 'Kondisi Optimal (≥ 80%)'}
                                          </div>
                                          <p className="text-slate-700">
                                            <span className="font-semibold text-slate-900">
                                              Analisa:{' '}
                                            </span>
                                            {z.analysis}
                                          </p>
                                          <p className="text-slate-700">
                                            <span className="font-semibold text-slate-900">
                                              Solusi:{' '}
                                            </span>
                                            {z.solution}
                                          </p>
                                          <p className="text-slate-700">
                                            <span className="font-semibold text-slate-900">
                                              Tindak Lanjut:{' '}
                                            </span>
                                            {z.followUp}
                                          </p>
                                          <p className="text-slate-700">
                                            <span className="font-semibold text-slate-900">
                                              Contoh:{' '}
                                            </span>
                                            {z.actionExample}
                                          </p>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                                  <div className="lg:col-span-5 space-y-2.5">
                                    <div>
                                      <div className="font-semibold text-slate-800">
                                        Rumus & Cara Menghitung
                                      </div>
                                      <div className="font-mono text-slate-700 mt-0.5">
                                        {indicator.formula}
                                      </div>
                                    </div>
                                    <div>
                                      <div className="font-semibold text-slate-800">
                                        Bukti Fisik / Sumber Data Sekolah
                                      </div>
                                      <div className="text-slate-600 mt-0.5 leading-relaxed">
                                        {indicator.evidence}
                                      </div>
                                    </div>
                                    <div>
                                      <div className="font-semibold text-slate-800">
                                        Analogi Teknis pada PCB
                                      </div>
                                      <div className="text-slate-600 mt-0.5 leading-relaxed">
                                        {indicator.pcbMetricAnalogy}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="lg:col-span-7 space-y-3">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                      <div className="p-3.5 bg-white border border-slate-200 rounded-lg">
                                        <div className="font-semibold text-slate-900 mb-1">
                                          Contoh Perhitungan Angka
                                        </div>
                                        <p className="text-slate-700 leading-relaxed">
                                          {indicator.concreteExample}
                                        </p>
                                      </div>

                                      {sol && (
                                        <div className="p-3.5 bg-white border border-slate-200 rounded-lg space-y-1.5">
                                          <div className="font-semibold text-slate-900">
                                            Rencana Perbaikan Lanjutan
                                          </div>
                                          <p className="text-slate-700 leading-relaxed">
                                            <span className="font-semibold">Sistemik: </span>
                                            {sol.systemicFix}
                                          </p>
                                          <p className="text-slate-600">
                                            <span className="font-semibold text-slate-800">Pelaksana: </span>
                                            {sol.picUnit}
                                          </p>
                                        </div>
                                      )}
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                      <div>
                                        <div className="font-semibold text-emerald-800">Optimal</div>
                                        <div className="text-slate-600 mt-0.5 leading-snug">
                                          {indicator.rubric.optimal}
                                        </div>
                                      </div>
                                      <div>
                                        <div className="font-semibold text-amber-800">Waspada</div>
                                        <div className="text-slate-600 mt-0.5 leading-snug">
                                          {indicator.rubric.waspada}
                                        </div>
                                      </div>
                                      <div>
                                        <div className="font-semibold text-red-800">Kritis</div>
                                        <div className="text-slate-600 mt-0.5 leading-snug">
                                          {indicator.rubric.kritis}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        );
                      })()}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
          </>
        )}
      </section>
    </div>
  );
}
