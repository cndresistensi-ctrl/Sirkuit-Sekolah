export type ComponentId = 'U1' | 'VR1' | 'M1' | 'Q1' | 'J1' | 'IC2';

export type HealthStatus = 'optimal' | 'waspada' | 'kritis';

export interface SchoolIndicator {
  id: string;
  code: string;
  componentId: ComponentId;
  name: string;
  description: string;
  formula: string;
  evidence: string;
  pcbMetricAnalogy: string;
  concreteExample: string;
  rubric: {
    optimal: string;
    waspada: string;
    kritis: string;
  };
  value: number;
  target: number;
  unit: '%' | 'poin';
  actionAdvice: string;
}

export interface PcbPin {
  pin: string;
  functionLabel: string;
}

export interface PcbComponent {
  id: ComponentId;
  partName: string;
  packageType: string;
  schoolUnit: string;
  ledLabel: string;
  electricalRole: string;
  analogySummary: string;
  failureSymptom: string;
  weight: number;
  pinout: PcbPin[];
  position: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  indicators: SchoolIndicator[];
}

export interface PcbTrace {
  id: string;
  from: ComponentId;
  to: ComponentId;
  label: string;
  signalType: 'Daya' | 'Data' | 'Kontrol' | 'Umpan Balik';
  path: string;
  labelPos: { x: number; y: number };
}

export interface ScenarioPreset {
  id: string;
  name: string;
  summary: string;
  values: Record<string, number>;
}

export interface GraduateProfilePillar {
  id: string;
  title: string;
  measurableTarget: string;
  targetScore: number;
  huluIndicatorIds: string[];
  prosesIndicatorIds: string[];
  hilirIndicatorIds: string[];
}

export interface SchoolProfile {
  schoolName: string;
  principalName: string;
  academicYear: string;
  level: 'SD / MI' | 'SMP / MTs' | 'SMA / MA' | 'SMK' | 'Pondok Pesantren';
  vision: string;
  missions: string[];
  graduateProfilePillars: GraduateProfilePillar[];
}

export interface ComponentEvaluation {
  id: ComponentId;
  schoolUnit: string;
  partName: string;
  score: number;
  targetAverage: number;
  status: HealthStatus;
  voltageEquivalent: string;
  weakestIndicator: SchoolIndicator;
  weight: number;
}

export interface TraceHealth {
  trace: PcbTrace;
  effectiveScore: number;
  status: HealthStatus;
}

export interface IndicatorSolution {
  quickFix: string;
  systemicFix: string;
  picUnit: string;
  circuitImpact: string;
}

export interface StateGuidance {
  analysis: string;
  shortcoming: string;
  solution: string;
  followUp: string;
  actionExample: string;
}

export interface ComponentPlaybook {
  title: string;
  steps: string[];
}

export interface DiagnosticFinding {
  componentId: ComponentId;
  schoolUnit: string;
  partName: string;
  status: HealthStatus;
  score: number;
  impactedTargets: string[];
  weakestIndicatorId: string;
  weakestIndicatorCode: string;
  weakestIndicatorName: string;
  weakestScore: number;
  weakestTarget: number;
  weakestStatus: HealthStatus;
  analysis: string;
  shortcoming: string;
  followUp: string;
  actionExample: string;
  priorityAction: string;
  quickFix: string;
  systemicFix: string;
  picUnit: string;
  circuitImpact: string;
  componentSteps: string[];
}

export type HuluHilirStage = 'Hulu' | 'Proses' | 'Hilir';

export interface GraduatePillarEvaluation {
  pillar: GraduateProfilePillar;
  score: number;
  status: HealthStatus;
  huluScore: number;
  prosesScore: number;
  hilirScore: number;
  bottleneckStage: HuluHilirStage | null;
  weakestIndicator: SchoolIndicator | null;
  isTargetMet: boolean;
}

export interface CircuitEvaluationResult {
  overallScore: number;
  grade: 'A' | 'B' | 'C' | 'D';
  gradeLabel: string;
  overallStatus: HealthStatus;
  componentEvaluations: ComponentEvaluation[];
  traceHealthList: TraceHealth[];
  findings: DiagnosticFinding[];
  passedIndicatorsCount: number;
  totalIndicatorsCount: number;
}

export interface EvaluationSnapshot {
  id: string;
  createdAt: string;
  periodLabel: string;
  evaluatorName: string;
  schoolName: string;
  academicYear: string;
  overallScore: number;
  grade: 'A' | 'B' | 'C' | 'D';
  notes: string;
  componentScores: Record<ComponentId, number>;
}

export interface AnalogyConcept {
  id: string;
  pcbTerm: string;
  schoolTerm: string;
  unitMeasure: string;
  explanation: string;
  checkMethod: string;
}
