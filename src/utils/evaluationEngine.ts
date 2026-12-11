import {
  COMPONENT_CALIBRATION_PLAYBOOK,
  INDICATOR_SOLUTIONS,
} from '../data/indicatorSolutions';
import { INDICATOR_STATE_GUIDANCE } from '../data/indicatorStateGuidance';
import {
  CircuitEvaluationResult,
  ComponentEvaluation,
  DiagnosticFinding,
  GraduatePillarEvaluation,
  HealthStatus,
  HuluHilirStage,
  PcbComponent,
  PcbTrace,
  SchoolIndicator,
  SchoolProfile,
  TraceHealth,
} from '../types/schoolPcb';

export function getHealthStatus(score: number): HealthStatus {
  if (score >= 80) return 'optimal';
  if (score >= 60) return 'waspada';
  return 'kritis';
}

export function getStatusLabel(status: HealthStatus): string {
  switch (status) {
    case 'optimal':
      return 'Optimal';
    case 'waspada':
      return 'Waspada';
    case 'kritis':
      return 'Kritis';
  }
}

export function scoreToVoltage(score: number): string {
  const volts = (score / 100) * 5.0;
  return `${volts.toFixed(2)} V`;
}

export function evaluateSchoolCircuit(
  components: PcbComponent[],
  traces: PcbTrace[]
): CircuitEvaluationResult {
  const componentMap = new Map<string, ComponentEvaluation>();

  const componentEvaluations: ComponentEvaluation[] = components.map((comp) => {
    const total = comp.indicators.reduce((acc, item) => acc + item.value, 0);
    const score = Math.round(total / comp.indicators.length);
    const targetAverage = Math.round(
      comp.indicators.reduce((acc, item) => acc + item.target, 0) / comp.indicators.length
    );
    const status = getHealthStatus(score);
    const weakestIndicator = [...comp.indicators].sort(
      (a, b) => a.value - a.target - (b.value - b.target)
    )[0];

    const evalItem: ComponentEvaluation = {
      id: comp.id,
      schoolUnit: comp.schoolUnit,
      partName: comp.partName,
      score,
      targetAverage,
      status,
      voltageEquivalent: scoreToVoltage(score),
      weakestIndicator,
      weight: comp.weight,
    };

    componentMap.set(comp.id, evalItem);
    return evalItem;
  });

  const weightedSum = componentEvaluations.reduce(
    (acc, item) => acc + item.score * (item.weight / 100),
    0
  );
  const overallScore = Math.round(weightedSum);

  let grade: 'A' | 'B' | 'C' | 'D' = 'D';
  let gradeLabel = 'Perlu Kalibrasi Menyeluruh';
  if (overallScore >= 85) {
    grade = 'A';
    gradeLabel = 'Sangat Baik · Sirkuit Stabil';
  } else if (overallScore >= 75) {
    grade = 'B';
    gradeLabel = 'Baik · Perlu Penyetelan Ringan';
  } else if (overallScore >= 60) {
    grade = 'C';
    gradeLabel = 'Cukup · Ada Beban Berlebih';
  }

  const overallStatus = getHealthStatus(overallScore);

  const traceHealthList: TraceHealth[] = traces.map((trace) => {
    const fromScore = componentMap.get(trace.from)?.score ?? 0;
    const toScore = componentMap.get(trace.to)?.score ?? 0;
    const effectiveScore = Math.round(Math.min(fromScore, (fromScore + toScore) / 2));
    return {
      trace,
      effectiveScore,
      status: getHealthStatus(effectiveScore),
    };
  });

  const findings: DiagnosticFinding[] = componentEvaluations
    .filter((compEval) => compEval.score < 80 || compEval.weakestIndicator.value < compEval.weakestIndicator.target)
    .sort((a, b) => a.score - b.score)
    .map((compEval) => {
      const impactedTargets = traces
        .filter((tr) => tr.from === compEval.id)
        .map((tr) => {
          const targetComp = componentMap.get(tr.to);
          return targetComp ? `${tr.to} (${targetComp.schoolUnit})` : tr.to;
        });

      const weakest = compEval.weakestIndicator;
      const weakestStatus = getHealthStatus(weakest.value);
      const sol = INDICATOR_SOLUTIONS[weakest.id];
      const stateGuidance = INDICATOR_STATE_GUIDANCE[weakest.id]?.[weakestStatus];
      const playbook = COMPONENT_CALIBRATION_PLAYBOOK[compEval.id];

      return {
        componentId: compEval.id,
        schoolUnit: compEval.schoolUnit,
        partName: compEval.partName,
        status: compEval.status,
        score: compEval.score,
        impactedTargets,
        weakestIndicatorId: weakest.id,
        weakestIndicatorCode: weakest.code,
        weakestIndicatorName: weakest.name,
        weakestScore: weakest.value,
        weakestTarget: weakest.target,
        weakestStatus,
        analysis: stateGuidance?.analysis ?? '',
        shortcoming: stateGuidance?.shortcoming ?? '',
        followUp: stateGuidance?.followUp ?? '',
        actionExample: stateGuidance?.actionExample ?? '',
        priorityAction: stateGuidance?.solution ?? sol?.quickFix ?? weakest.actionAdvice,
        quickFix: sol?.quickFix ?? weakest.actionAdvice,
        systemicFix: sol?.systemicFix ?? weakest.actionAdvice,
        picUnit: sol?.picUnit ?? compEval.schoolUnit,
        circuitImpact: sol?.circuitImpact ?? 'Menjaga kestabilan aliran kerja antar-komponen PCB.',
        componentSteps: playbook?.steps ?? [],
      };
    });

  let passedIndicatorsCount = 0;
  let totalIndicatorsCount = 0;
  for (const comp of components) {
    for (const ind of comp.indicators) {
      totalIndicatorsCount += 1;
      if (ind.value >= ind.target) {
        passedIndicatorsCount += 1;
      }
    }
  }

  return {
    overallScore,
    grade,
    gradeLabel,
    overallStatus,
    componentEvaluations,
    traceHealthList,
    findings,
    passedIndicatorsCount,
    totalIndicatorsCount,
  };
}

function averageIndicatorScores(
  ids: string[],
  indicatorMap: Map<string, SchoolIndicator>
): number {
  const matched = ids
    .map((id) => indicatorMap.get(id))
    .filter((item): item is SchoolIndicator => Boolean(item));
  if (matched.length === 0) return 0;
  const sum = matched.reduce((acc, item) => acc + item.value, 0);
  return Math.round(sum / matched.length);
}

export function evaluateGraduateProfileAlignment(
  profile: SchoolProfile,
  components: PcbComponent[]
): GraduatePillarEvaluation[] {
  const indicatorMap = new Map<string, SchoolIndicator>();
  for (const comp of components) {
    for (const ind of comp.indicators) {
      indicatorMap.set(ind.id, ind);
    }
  }

  return profile.graduateProfilePillars.map((pillar) => {
    const huluScore = averageIndicatorScores(pillar.huluIndicatorIds, indicatorMap);
    const prosesScore = averageIndicatorScores(pillar.prosesIndicatorIds, indicatorMap);
    const hilirScore = averageIndicatorScores(pillar.hilirIndicatorIds, indicatorMap);

    const allIds = Array.from(
      new Set([
        ...pillar.huluIndicatorIds,
        ...pillar.prosesIndicatorIds,
        ...pillar.hilirIndicatorIds,
      ])
    );
    const linkedIndicators = allIds
      .map((id) => indicatorMap.get(id))
      .filter((item): item is SchoolIndicator => Boolean(item));

    const score =
      linkedIndicators.length > 0
        ? Math.round(
            linkedIndicators.reduce((acc, item) => acc + item.value, 0) /
              linkedIndicators.length
          )
        : Math.round((huluScore + prosesScore + hilirScore) / 3);

    const stages: { stage: HuluHilirStage; val: number }[] = [
      { stage: 'Hulu', val: huluScore },
      { stage: 'Proses', val: prosesScore },
      { stage: 'Hilir', val: hilirScore },
    ];
    const lowestStage = [...stages].sort((a, b) => a.val - b.val)[0];
    const isTargetMet = score >= pillar.targetScore;
    const bottleneckStage =
      !isTargetMet || lowestStage.val < 80 ? lowestStage.stage : null;

    const stageIdsMap: Record<HuluHilirStage, string[]> = {
      Hulu: pillar.huluIndicatorIds,
      Proses: pillar.prosesIndicatorIds,
      Hilir: pillar.hilirIndicatorIds,
    };

    const candidatePool = bottleneckStage
      ? stageIdsMap[bottleneckStage]
          .map((id) => indicatorMap.get(id))
          .filter((item): item is SchoolIndicator => Boolean(item))
      : linkedIndicators;

    const weakestIndicator =
      [...(candidatePool.length > 0 ? candidatePool : linkedIndicators)].sort(
        (a, b) => a.value - a.target - (b.value - b.target)
      )[0] ?? null;

    return {
      pillar,
      score,
      status: getHealthStatus(score),
      huluScore,
      prosesScore,
      hilirScore,
      bottleneckStage,
      weakestIndicator,
      isTargetMet,
    };
  });
}

export function exportIndicatorsToCsv(
  profile: SchoolProfile,
  components: PcbComponent[],
  evaluation: CircuitEvaluationResult
): string {
  const header = [
    'Sekolah',
    'Tahun Ajaran',
    'Kode PCB',
    'Komponen PCB',
    'Unit Sekolah',
    'Kode Indikator',
    'Indikator',
    'Rumus Hitung',
    'Bukti Fisik / Sumber Data',
    'Contoh Perhitungan',
    'Nilai Aktual',
    'Target',
    'Satuan',
    'Status Indikator',
    'Analisa Kondisi Saat Ini',
    'Kekurangan / Catatan Kondisi',
    'Solusi Sesuai Kondisi',
    'Tindak Lanjut & Verifikasi',
    'Contoh Tindakan Dilaksanakan',
    'Solusi Cepat (1-2 Pekan)',
    'Solusi Sistemik (1 Semester)',
    'Penanggung Jawab (PIC)',
  ];

  const rows = components.flatMap((comp) =>
    comp.indicators.map((ind) => {
      const indStatus = getHealthStatus(ind.value);
      const status = ind.value >= ind.target ? 'Memenuhi Target' : ind.value >= 60 ? 'Perlu Peningkatan' : 'Kritis';
      const sol = INDICATOR_SOLUTIONS[ind.id];
      const guidance = INDICATOR_STATE_GUIDANCE[ind.id]?.[indStatus];
      return [
        profile.schoolName,
        profile.academicYear,
        comp.id,
        comp.partName,
        comp.schoolUnit,
        ind.code,
        ind.name,
        ind.formula,
        ind.evidence,
        ind.concreteExample,
        String(ind.value),
        String(ind.target),
        ind.unit,
        status,
        guidance?.analysis ?? '',
        guidance?.shortcoming ?? '',
        guidance?.solution ?? sol?.quickFix ?? ind.actionAdvice,
        guidance?.followUp ?? '',
        guidance?.actionExample ?? '',
        sol?.quickFix ?? ind.actionAdvice,
        sol?.systemicFix ?? '',
        sol?.picUnit ?? comp.schoolUnit,
      ];
    })
  );

  const pillarEvaluations = evaluateGraduateProfileAlignment(profile, components);
  for (const pe of pillarEvaluations) {
    rows.push([
      profile.schoolName,
      profile.academicYear,
      'PROFIL',
      'Profil Lulusan (Hulu–Hilir)',
      pe.pillar.title,
      pe.pillar.id.toUpperCase(),
      pe.pillar.measurableTarget,
      `Hulu (${pe.huluScore}%) → Proses (${pe.prosesScore}%) → Hilir (${pe.hilirScore}%)`,
      pe.weakestIndicator
        ? `Titik lemah: ${pe.weakestIndicator.code} (${pe.weakestIndicator.value}%)`
        : '',
      '',
      String(pe.score),
      String(pe.pillar.targetScore),
      '%',
      pe.isTargetMet ? 'Tercapai' : `Terhambat di ${pe.bottleneckStage ?? 'Proses'}`,
      `Visi: ${profile.vision}`,
      '',
      '',
      '',
      '',
      '',
      '',
      '',
    ]);
  }

  rows.push([
    profile.schoolName,
    profile.academicYear,
    'TOTAL',
    'Indeks Sirkuit Sekolah',
    'Keseluruhan',
    'TOTAL',
    'Skor Gabungan Tertimbang',
    'Rata-rata tertimbang 6 komponen PCB',
    `Misi: ${profile.missions.join(' | ')}`,
    '',
    String(evaluation.overallScore),
    '85',
    'poin',
    `Peringkat ${evaluation.grade} (${evaluation.gradeLabel})`,
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
  ]);

  const escapeCsv = (cell: string) => `"${cell.replace(/"/g, '""')}"`;
  return [header, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n');
}
