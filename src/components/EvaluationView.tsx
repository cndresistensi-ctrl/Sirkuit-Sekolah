import { Download, Printer, Trash2, Wrench } from 'lucide-react';
import {
  CircuitEvaluationResult,
  ComponentId,
  EvaluationSnapshot,
  GraduatePillarEvaluation,
  PcbComponent,
  SchoolProfile,
} from '../types/schoolPcb';
import { exportIndicatorsToCsv, getHealthStatus } from '../utils/evaluationEngine';
import { ComponentRadarChart, EvaluationTrendChart } from './EvaluationCharts';
import { StatusIndicator } from './StatusIndicator';

interface EvaluationViewProps {
  profile: SchoolProfile;
  components: PcbComponent[];
  evaluation: CircuitEvaluationResult;
  pillarEvaluations: GraduatePillarEvaluation[];
  history: EvaluationSnapshot[];
  onDeleteSnapshot: (id: string) => void;
  onOpenSaveModal: () => void;
  onInspectComponent: (id: ComponentId) => void;
  onApplyComponentSolution: (id: ComponentId) => void;
  onApplyAllSolutions: () => void;
}

export function EvaluationView({
  profile,
  components,
  evaluation,
  pillarEvaluations,
  history,
  onDeleteSnapshot,
  onOpenSaveModal,
  onInspectComponent,
  onApplyComponentSolution,
  onApplyAllSolutions,
}: EvaluationViewProps) {
  const handleDownloadCsv = () => {
    const csv = exportIndicatorsToCsv(profile, components, evaluation);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `evaluasi-sirkuit-${profile.schoolName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  let optimalCount = 0;
  let waspadaCount = 0;
  let kritisCount = 0;
  for (const comp of components) {
    for (const ind of comp.indicators) {
      const st = getHealthStatus(ind.value);
      if (st === 'optimal') optimalCount += 1;
      else if (st === 'waspada') waspadaCount += 1;
      else kritisCount += 1;
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Evaluation Header & Export Controls */}
      <section className="bg-white border border-slate-200 border-l-4 border-l-toska-600 rounded-xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="flex items-center gap-4">
            <img
              src="./assets/aistudio/Lambang_Azhar_BW__2___1__1d444847.png"
              alt="Logo PPM Al Azhar Muncar"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="w-12 h-12 object-contain shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>{profile.schoolName}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.level}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.academicYear}</span>
                <span aria-hidden="true">·</span>
                <span>Kepala Sekolah: {profile.principalName}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1.5">
                Laporan Evaluasi Mutu Sirkuit Sekolah
              </h2>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Unduh CSV</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cetak Laporan</span>
            </button>
            <button
              type="button"
              onClick={onOpenSaveModal}
              className="w-full sm:w-auto px-4 py-2 text-xs font-medium text-white bg-toska-700 hover:bg-toska-800 rounded-lg transition-colors whitespace-nowrap shrink-0 text-center"
            >
              Simpan ke Riwayat
            </button>
          </div>
        </div>

        {/* 4 Summary Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-5">
          <div>
            <div className="text-xs text-slate-500">Indeks Kesehatan Sirkuit</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-semibold text-slate-900 tabular-nums">
                {evaluation.overallScore}
              </span>
              <span className="font-mono text-sm text-slate-500">/ 100</span>
            </div>
            <div className="mt-1.5">
              <StatusIndicator status={evaluation.overallStatus} />
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500">Peringkat Mutu Terpadu</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-3xl font-bold text-slate-900">
                {evaluation.grade}
              </span>
            </div>
            <div className="text-xs text-slate-600 mt-1.5">{evaluation.gradeLabel}</div>
          </div>

          <div>
            <div className="text-xs text-slate-500">Indikator Memenuhi Target</div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-mono text-3xl font-semibold text-slate-900 tabular-nums">
                {evaluation.passedIndicatorsCount}
              </span>
              <span className="font-mono text-sm text-slate-500">
                / {evaluation.totalIndicatorsCount}
              </span>
            </div>
            <div className="text-xs text-slate-600 mt-1.5">
              Parameter mencapai ambang target
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500">Komponen Perlu Kalibrasi</div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-mono text-3xl font-semibold text-slate-900 tabular-nums">
                {evaluation.findings.length}
              </span>
              <span className="font-mono text-sm text-slate-500">unit</span>
            </div>
            <div className="text-xs text-slate-600 mt-1.5">
              {evaluation.findings.length === 0
                ? 'Seluruh jalur sinyal dalam kondisi optimal'
                : 'Memiliki indikator di bawah target'}
            </div>
          </div>
        </div>
      </section>

      {/* Visi, Misi & Profil Lulusan (Penelusuran Masalah Hulu ke Hilir) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              Peta Keselarasan Visi, Misi & Profil Lulusan (Hulu ke Hilir)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Melacak bagaimana kebijakan & daya (Hulu) serta pelaksanaan kelas/asrama (Proses) menentukan ketercapaian Profil Lulusan (Hilir).
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-toska-800 bg-toska-50 border border-toska-200 px-2.5 py-1 rounded-md">
            {pillarEvaluations.filter((p) => p.isTargetMet).length}/
            {pillarEvaluations.length} pilar memenuhi target
          </span>
        </div>

        {/* Visi & Misi Ringkas Lembaga */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs leading-relaxed">
          <div className="lg:col-span-5 space-y-1">
            <div className="font-semibold text-toska-800 uppercase tracking-wide text-[11px]">
              Visi Satuan Pendidikan
            </div>
            <p className="text-sm font-medium text-slate-900 leading-snug">
              {profile.vision}
            </p>
          </div>
          <div className="lg:col-span-7 space-y-1 lg:border-l lg:border-slate-200 lg:pl-4">
            <div className="font-semibold text-toska-800 uppercase tracking-wide text-[11px]">
              Misi Lembaga (5 Pilar Penggerak)
            </div>
            <ol className="space-y-1 text-slate-700">
              {profile.missions.map((misi, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-mono font-semibold text-toska-700 shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{misi}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* 4 Pilar Profil Lulusan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {pillarEvaluations.map((pe) => {
            const stageTone = (val: number, isBottleneck: boolean) => {
              if (val < 60) return 'bg-red-50 border-red-200 text-red-900';
              if (val < 80 || isBottleneck)
                return 'bg-amber-50 border-amber-200 text-amber-900';
              return 'bg-emerald-50/70 border-emerald-200 text-emerald-900';
            };

            return (
              <div
                key={pe.pillar.id}
                className="p-4 border border-slate-200 rounded-xl space-y-3 bg-white"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-slate-900">
                      {pe.pillar.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      Target: {pe.pillar.measurableTarget}
                    </p>
                  </div>
                  <div className="text-right shrink-0 space-y-1">
                    <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {pe.score}%{' '}
                      <span className="text-xs font-normal text-slate-500">
                        / {pe.pillar.targetScore}%
                      </span>
                    </div>
                    <StatusIndicator status={pe.status} />
                  </div>
                </div>

                {/* Alur Hulu -> Proses -> Hilir */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div
                    className={`p-2.5 border rounded-lg ${stageTone(
                      pe.huluScore,
                      pe.bottleneckStage === 'Hulu'
                    )}`}
                  >
                    <div className="text-[11px] opacity-80">1. Hulu (Kebijakan/Daya)</div>
                    <div className="font-mono text-sm font-semibold tabular-nums mt-0.5">
                      {pe.huluScore}%
                    </div>
                  </div>
                  <div
                    className={`p-2.5 border rounded-lg ${stageTone(
                      pe.prosesScore,
                      pe.bottleneckStage === 'Proses'
                    )}`}
                  >
                    <div className="text-[11px] opacity-80">2. Proses (Ajar/Asuh)</div>
                    <div className="font-mono text-sm font-semibold tabular-nums mt-0.5">
                      {pe.prosesScore}%
                    </div>
                  </div>
                  <div
                    className={`p-2.5 border rounded-lg ${stageTone(
                      pe.hilirScore,
                      pe.bottleneckStage === 'Hilir'
                    )}`}
                  >
                    <div className="text-[11px] opacity-80">3. Hilir (Output)</div>
                    <div className="font-mono text-sm font-semibold tabular-nums mt-0.5">
                      {pe.hilirScore}%
                    </div>
                  </div>
                </div>

                {/* Penelusuran Akar Masalah */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100 text-xs">
                  <div className="text-slate-700">
                    {pe.bottleneckStage && pe.weakestIndicator ? (
                      <>
                        <span className="font-semibold text-slate-900">
                          Titik lemah ({pe.bottleneckStage}):{' '}
                        </span>
                        <span className="font-mono text-toska-700">
                          {pe.weakestIndicator.code}
                        </span>{' '}
                        · {pe.weakestIndicator.name} (
                        <span className="font-mono tabular-nums">
                          {pe.weakestIndicator.value}%
                        </span>
                        )
                      </>
                    ) : (
                      <span className="text-emerald-800 font-medium">
                        Alur Hulu → Proses → Hilir berjalan seimbang mencapai target.
                      </span>
                    )}
                  </div>

                  {pe.weakestIndicator && (
                    <button
                      type="button"
                      onClick={() =>
                        onInspectComponent(pe.weakestIndicator!.componentId)
                      }
                      className="no-print font-semibold text-toska-700 hover:underline whitespace-nowrap shrink-0"
                    >
                      Lacak di {pe.weakestIndicator.componentId} →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Overall Kritis / Waspada / Optimal Circuit Analysis & Follow-Up Plan */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              Analisa Kondisi Sirkuit (Kritis · Waspada · Optimal) & Tindak Lanjut Sistem
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Sebaran status {evaluation.totalIndicatorsCount} parameter dan prioritas pengendalian mutu lembaga.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div
            className={`p-4 border rounded-lg space-y-1.5 ${
              kritisCount > 0
                ? 'bg-red-50/80 border-red-200'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <StatusIndicator status="kritis" />
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {kritisCount} parameter
              </span>
            </div>
            <p className="text-slate-700 pt-1">
              <strong className="text-slate-900">Analisa:</strong>{' '}
              {kritisCount > 0
                ? 'Terdapat hambatan kritis (< 60%) yang langsung memutus kelancaran operasional dan berisiko menurunkan mutu akreditasi.'
                : 'Tidak ada parameter di zona kritis; tidak ada jalur kerja yang mengalami kemacetan berat.'}
            </p>
            <p className="text-slate-700">
              <strong className="text-slate-900">Solusi & Tindak Lanjut:</strong>{' '}
              {kritisCount > 0
                ? 'Prioritaskan penanganan darurat 7–14 hari pada unit terdampak dan pantau progresnya dalam rapat mingguan pimpinan.'
                : 'Pertahankan deteksi dini melalui buku log kendala harian agar tidak muncul penurunan mendadak.'}
            </p>
          </div>

          <div
            className={`p-4 border rounded-lg space-y-1.5 ${
              waspadaCount > 0
                ? 'bg-amber-50/80 border-amber-200'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <StatusIndicator status="waspada" />
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {waspadaCount} parameter
              </span>
            </div>
            <p className="text-slate-700 pt-1">
              <strong className="text-slate-900">Analisa:</strong>{' '}
              {waspadaCount > 0
                ? 'Unit masih beroperasi namun mulai muncul kejenuhan atau keterlambatan ringan (60–79%) yang berpotensi membesar bila diabaikan.'
                : 'Tidak ada parameter di zona waspada saat ini.'}
            </p>
            <p className="text-slate-700">
              <strong className="text-slate-900">Solusi & Tindak Lanjut:</strong>{' '}
              {waspadaCount > 0
                ? 'Jadwalkan penyetelan bertahap 2–4 pekan oleh penanggung jawab unit dan evaluasi ulang pada rapat tengah bulan.'
                : 'Lanjutkan pengawasan dua mingguan guna menjaga kestabilan beban kerja tiap unit.'}
            </p>
          </div>

          <div className="p-4 bg-emerald-50/65 border border-emerald-200 rounded-lg space-y-1.5">
            <div className="flex items-center justify-between">
              <StatusIndicator status="optimal" />
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {optimalCount} parameter
              </span>
            </div>
            <p className="text-slate-700 pt-1">
              <strong className="text-slate-900">Analisa:</strong>{' '}
              Parameter di zona ≥ 80% menunjukkan prosedur kerja, dukungan sarpras, dan pembelajaran berjalan stabil sesuai standar mutu.
            </p>
            <p className="text-slate-700">
              <strong className="text-slate-900">Solusi & Tindak Lanjut:</strong>{' '}
              Dokumentasikan bukti fisik 8 SNP secara tertib, berikan apresiasi tim, dan jadikan capaian terbaik sebagai standar RKAS tahun depan.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Radar Balance + Component Score Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 flex flex-col">
          <ComponentRadarChart
            componentEvaluations={evaluation.componentEvaluations}
            onInspectComponent={onInspectComponent}
          />
        </div>

        {/* Component Score Breakdown */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              Evaluasi per Komponen PCB
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Perbandingan skor komponen terhadap bobot kontribusi mutu sekolah.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {evaluation.componentEvaluations.map((item) => {
              const barColor =
                item.status === 'optimal'
                  ? 'bg-emerald-600'
                  : item.status === 'waspada'
                  ? 'bg-amber-500'
                  : 'bg-red-600';

              return (
                <div key={item.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectComponent(item.id)}
                      className="text-left hover:underline focus:outline-none"
                    >
                      <span className="font-mono text-xs font-semibold text-toska-700 mr-2">
                        {item.id}
                      </span>
                      <span className="text-sm font-medium text-slate-900">
                        {item.schoolUnit}
                      </span>
                    </button>

                    <div className="flex items-center gap-3 shrink-0">
                      <StatusIndicator status={item.status} />
                      <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums w-11 text-right">
                        {item.score}%
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-200 ${barColor}`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {item.partName} · Bobot {item.weight}%
                    </span>
                    <span className="font-mono">
                      {item.voltageEquivalent} · Target {item.targetAverage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Automated Root-Cause & Actionable Solution Plans */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900">
                Diagnosa Sirkuit & Solusi Tindak Lanjut
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Paket solusi cepat, perbaikan sistemik, dan penanggung jawab per komponen.
              </p>
            </div>
            {evaluation.findings.length > 0 && (
              <button
                type="button"
                onClick={onApplyAllSolutions}
                className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-toska-900 bg-toska-50 border border-toska-200 hover:bg-toska-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Simulasikan Semua Solusi</span>
              </button>
            )}
          </div>

          {evaluation.findings.length === 0 ? (
            <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-lg space-y-2">
              <div className="font-medium text-sm text-emerald-900">
                Semua komponen bekerja di atas target standar.
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                Tidak ada hambatan jalur (bottleneck) yang terdeteksi. Pertahankan siklus
                supervisi berkala pada komponen IC2, inspeksi sarpras bulanan pada VR1, serta
                komunitas belajar guru di Q1 untuk menjaga kestabilan papan kendali sekolah.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {evaluation.findings.map((finding) => (
                <div
                  key={finding.componentId}
                  className="p-4 border border-slate-200 rounded-xl space-y-2.5 bg-white"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-slate-900">
                      <span className="font-mono text-toska-700 mr-1.5">
                        {finding.componentId}
                      </span>
                      {finding.schoolUnit}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <StatusIndicator status={finding.status} />
                      <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                        {finding.score}%
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600">
                    <span className="font-medium text-slate-800">Indikator terlemah: </span>
                    <span className="font-mono text-slate-700">
                      {finding.weakestIndicatorCode}
                    </span>{' '}
                    · {finding.weakestIndicatorName} (
                    <span className="font-mono tabular-nums">
                      {finding.weakestScore}% / target {finding.weakestTarget}%
                    </span>
                    )
                  </div>

                  {finding.impactedTargets.length > 0 && (
                    <div className="text-xs text-slate-500">
                      Berdampak pada jalur ke: {finding.impactedTargets.join(' · ')}
                    </div>
                  )}

                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    {finding.analysis && (
                      <div>
                        <span className="font-semibold text-slate-900">Analisa kondisi: </span>
                        <span>{finding.analysis}</span>
                      </div>
                    )}
                    {finding.shortcoming && (
                      <div>
                        <span className="font-semibold text-slate-900">Kekurangan terdeteksi: </span>
                        <span>{finding.shortcoming}</span>
                      </div>
                    )}
                    <div>
                      <span className="font-semibold text-slate-900">Solusi cepat (1–2 pekan): </span>
                      <span>{finding.priorityAction}</span>
                    </div>
                    {finding.followUp && (
                      <div>
                        <span className="font-semibold text-slate-900">Tindak lanjut terjadwal: </span>
                        <span>{finding.followUp}</span>
                      </div>
                    )}
                    {finding.actionExample && (
                      <div>
                        <span className="font-semibold text-slate-900">Tindakan nyata: </span>
                        <span>{finding.actionExample}</span>
                      </div>
                    )}
                    <div>
                      <span className="font-semibold text-slate-900">Solusi sistemik (1 semester): </span>
                      <span>{finding.systemicFix}</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-slate-600">
                      <span>
                        <strong className="text-slate-800">Penanggung jawab:</strong>{' '}
                        {finding.picUnit}
                      </span>
                    </div>
                    <div className="text-toska-900">
                      <span className="font-semibold">Dampak pemulihan: </span>
                      <span>{finding.circuitImpact}</span>
                    </div>
                  </div>

                  <div className="no-print flex flex-wrap items-center gap-4 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onApplyComponentSolution(finding.componentId)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-toska-700 hover:underline"
                    >
                      <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Terapkan solusi {finding.componentId} ke simulasi</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectComponent(finding.componentId)}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 hover:underline"
                    >
                      Sesuaikan manual di Papan PCB →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
      </section>

      {/* Saved Evaluation Snapshots History & Trend Chart */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              Riwayat & Grafik Tren Evaluasi Tersimpan
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Arsip lokal di perangkat Anda untuk memantau perkembangan mutu antar periode.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500">
            {history.length} catatan
          </span>
        </div>

        <EvaluationTrendChart
          history={history}
          currentScore={evaluation.overallScore}
          currentGrade={evaluation.grade}
          onOpenSaveModal={onOpenSaveModal}
        />

        {history.length === 0 ? (
          <div className="py-10 px-6 text-center">
            <p className="text-sm text-slate-700 font-medium">
              Belum ada arsip evaluasi yang disimpan.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Klik tombol &ldquo;Simpan Evaluasi&rdquo; di kanan atas untuk mencatat kondisi sekolah saat ini.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile / Gadget History Cards */}
            <div className="md:hidden divide-y divide-slate-200">
              {history.map((snap) => (
                <div key={`mob-${snap.id}`} className="p-4 space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {snap.periodLabel}
                      </div>
                      <div className="font-mono text-slate-500 mt-0.5">
                        {new Date(snap.createdAt).toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}{' '}
                        · {snap.evaluatorName}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {snap.overallScore} / 100
                      </div>
                      <div className="font-display font-semibold text-toska-800">
                        Mutu {snap.grade}
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {snap.notes || 'Tidak ada catatan tambahan.'}
                  </p>
                  <div className="no-print flex items-center justify-between pt-1">
                    <span className="text-slate-400">{snap.schoolName}</span>
                    <button
                      type="button"
                      onClick={() => onDeleteSnapshot(snap.id)}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-red-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* PC / Desktop History Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 bg-slate-50">
                    <th className="py-3 px-6">Periode & Tanggal</th>
                    <th className="py-3 px-4">Sekolah & Evaluator</th>
                    <th className="py-3 px-4 text-right">Skor</th>
                    <th className="py-3 px-4">Peringkat</th>
                    <th className="py-3 px-4">Catatan Evaluasi</th>
                    <th className="no-print py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {history.map((snap) => (
                    <tr key={snap.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-6 align-top">
                        <div className="font-medium text-slate-900">{snap.periodLabel}</div>
                        <div className="font-mono text-xs text-slate-500 mt-0.5">
                          {new Date(snap.createdAt).toLocaleDateString('id-ID', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </div>
                      </td>
                      <td className="py-3 px-4 align-top">
                        <div className="text-slate-900">{snap.schoolName}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Oleh: {snap.evaluatorName} · {snap.academicYear}
                        </div>
                      </td>
                      <td className="py-3 px-4 align-top text-right font-mono font-semibold text-slate-900 tabular-nums">
                        {snap.overallScore} / 100
                      </td>
                      <td className="py-3 px-4 align-top font-display font-semibold text-slate-900">
                        Mutu {snap.grade}
                      </td>
                      <td className="py-3 px-4 align-top text-xs text-slate-600 max-w-xs">
                        {snap.notes || 'Tidak ada catatan tambahan.'}
                      </td>
                      <td className="no-print py-3 px-6 align-top text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteSnapshot(snap.id)}
                          aria-label={`Hapus catatan ${snap.periodLabel}`}
                          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Hapus</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      <div className="text-center text-xs text-slate-500 pt-1">
        © 2026 SirkuitSekolah · Hak Cipta Dilindungi · Dibuat oleh Candra Saputra
      </div>
    </div>
  );
}
