import { useEffect, useMemo, useState } from 'react';
import { AnalogyGuideView } from './components/AnalogyGuideView';
import { ComponentInspector } from './components/ComponentInspector';
import { EvaluationView } from './components/EvaluationView';
import { ActiveTab, Header } from './components/Header';
import { IndicatorsTableView } from './components/IndicatorsTableView';
import { PcbBoardStage } from './components/PcbBoardStage';
import { SaveEvaluationModal } from './components/SaveEvaluationModal';
import { StatusIndicator } from './components/StatusIndicator';
import {
  DEFAULT_SCHOOL_PROFILE,
  INITIAL_PCB_COMPONENTS,
  PCB_TRACES,
  SCENARIO_PRESETS,
} from './data/pcbSchoolData';
import {
  ComponentId,
  EvaluationSnapshot,
  PcbComponent,
  ScenarioPreset,
  SchoolProfile,
} from './types/schoolPcb';
import {
  evaluateGraduateProfileAlignment,
  evaluateSchoolCircuit,
} from './utils/evaluationEngine';

const STORAGE_KEYS = {
  PROFILE: 'sirkuit_sekolah_profile_v1',
  COMPONENTS: 'sirkuit_sekolah_components_v1',
  HISTORY: 'sirkuit_sekolah_history_v1',
};

function loadInitialComponents(): PcbComponent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMPONENTS);
    if (!raw) return INITIAL_PCB_COMPONENTS;
    const saved = JSON.parse(raw) as Record<string, { value: number; target: number }>;
    return INITIAL_PCB_COMPONENTS.map((comp) => ({
      ...comp,
      indicators: comp.indicators.map((ind) => {
        const override = saved[ind.id];
        if (!override) return ind;
        return {
          ...ind,
          value: typeof override.value === 'number' ? override.value : ind.value,
          target: typeof override.target === 'number' ? override.target : ind.target,
        };
      }),
    }));
  } catch {
    return INITIAL_PCB_COMPONENTS;
  }
}

function loadInitialProfile(): SchoolProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return DEFAULT_SCHOOL_PROFILE;
    const parsed = JSON.parse(raw) as Partial<SchoolProfile>;
    const normalizedName =
      parsed.schoolName === 'SMA Negeri Nusantara 01'
        ? DEFAULT_SCHOOL_PROFILE.schoolName
        : parsed.schoolName ?? DEFAULT_SCHOOL_PROFILE.schoolName;
    const normalizedLevel =
      parsed.level === 'SMA / MA'
        ? DEFAULT_SCHOOL_PROFILE.level
        : parsed.level ?? DEFAULT_SCHOOL_PROFILE.level;

    const isOldTemplateVision =
      typeof parsed.vision === 'string' &&
      parsed.vision.includes('sesuaikan dengan SK Visi lembaga');
    const isOldTemplateMissions =
      Array.isArray(parsed.missions) &&
      parsed.missions.length > 0 &&
      parsed.missions[0].startsWith('Hulu (Tata Kelola & Daya):');
    const isOldTemplatePillars =
      Array.isArray(parsed.graduateProfilePillars) &&
      parsed.graduateProfilePillars.length > 0 &&
      parsed.graduateProfilePillars[0]?.id === 'gp_adab_ibadah';

    return {
      ...DEFAULT_SCHOOL_PROFILE,
      ...parsed,
      schoolName: normalizedName,
      level: normalizedLevel,
      vision:
        !isOldTemplateVision &&
        typeof parsed.vision === 'string' &&
        parsed.vision.trim().length > 0
          ? parsed.vision
          : DEFAULT_SCHOOL_PROFILE.vision,
      missions:
        !isOldTemplateMissions &&
        Array.isArray(parsed.missions) &&
        parsed.missions.length > 0
          ? parsed.missions
          : DEFAULT_SCHOOL_PROFILE.missions,
      graduateProfilePillars:
        !isOldTemplatePillars &&
        Array.isArray(parsed.graduateProfilePillars) &&
        parsed.graduateProfilePillars.length > 0
          ? parsed.graduateProfilePillars
          : DEFAULT_SCHOOL_PROFILE.graduateProfilePillars,
    };
  } catch {
    return DEFAULT_SCHOOL_PROFILE;
  }
}

function loadInitialHistory(): EvaluationSnapshot[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('pcb');
  const [profile, setProfile] = useState<SchoolProfile>(loadInitialProfile);
  const [components, setComponents] = useState<PcbComponent[]>(loadInitialComponents);
  const [history, setHistory] = useState<EvaluationSnapshot[]>(loadInitialHistory);
  const [selectedId, setSelectedId] = useState<ComponentId>('U1');
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>('baseline');
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch {
      // Ignore quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      const compactMap: Record<string, { value: number; target: number }> = {};
      for (const comp of components) {
        for (const ind of comp.indicators) {
          compactMap[ind.id] = { value: ind.value, target: ind.target };
        }
      }
      localStorage.setItem(STORAGE_KEYS.COMPONENTS, JSON.stringify(compactMap));
    } catch {
      // Ignore quota errors
    }
  }, [components]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    } catch {
      // Ignore quota errors
    }
  }, [history]);

  const evaluation = useMemo(
    () => evaluateSchoolCircuit(components, PCB_TRACES),
    [components]
  );

  const pillarEvaluations = useMemo(
    () => evaluateGraduateProfileAlignment(profile, components),
    [profile, components]
  );
  const metPillarsCount = pillarEvaluations.filter((p) => p.isTargetMet).length;

  const selectedComponent = useMemo(
    () => components.find((c) => c.id === selectedId) ?? components[0],
    [components, selectedId]
  );

  const selectedEvaluation = useMemo(
    () =>
      evaluation.componentEvaluations.find((e) => e.id === selectedId) ??
      evaluation.componentEvaluations[0],
    [evaluation, selectedId]
  );

  const handleUpdateIndicator = (indicatorId: string, newValue: number) => {
    setActiveScenarioId(null);
    setComponents((prev) =>
      prev.map((comp) => ({
        ...comp,
        indicators: comp.indicators.map((ind) =>
          ind.id === indicatorId ? { ...ind, value: newValue } : ind
        ),
      }))
    );
  };

  const handleUpdateTarget = (indicatorId: string, newTarget: number) => {
    setComponents((prev) =>
      prev.map((comp) => ({
        ...comp,
        indicators: comp.indicators.map((ind) =>
          ind.id === indicatorId ? { ...ind, target: newTarget } : ind
        ),
      }))
    );
  };

  const handleApplyScenario = (scenario: ScenarioPreset) => {
    setActiveScenarioId(scenario.id);
    setComponents((prev) =>
      prev.map((comp) => ({
        ...comp,
        indicators: comp.indicators.map((ind) => ({
          ...ind,
          value: scenario.values[ind.id] ?? ind.value,
        })),
      }))
    );
  };

  const handleResetDefault = () => {
    setActiveScenarioId('baseline');
    setComponents(INITIAL_PCB_COMPONENTS);
  };

  const handleApplyComponentSolution = (componentId: ComponentId) => {
    setActiveScenarioId(null);
    setComponents((prev) =>
      prev.map((comp) => {
        if (comp.id !== componentId) return comp;
        return {
          ...comp,
          indicators: comp.indicators.map((ind) => ({
            ...ind,
            value: Math.max(ind.value, ind.target),
          })),
        };
      })
    );
    setSavedNotice(
      `Simulasi solusi untuk komponen ${componentId} diterapkan (seluruh indikator komponen mencapai target).`
    );
    setTimeout(() => setSavedNotice(null), 4000);
  };

  const handleApplyAllSolutions = () => {
    setActiveScenarioId(null);
    setComponents((prev) =>
      prev.map((comp) => ({
        ...comp,
        indicators: comp.indicators.map((ind) => ({
          ...ind,
          value: Math.max(ind.value, ind.target),
        })),
      }))
    );
    setSavedNotice(
      'Simulasi seluruh paket solusi diterapkan: seluruh komponen kini memenuhi target optimal.'
    );
    setTimeout(() => setSavedNotice(null), 4000);
  };

  const handleSaveSnapshot = ({
    periodLabel,
    evaluatorName,
    notes,
  }: {
    periodLabel: string;
    evaluatorName: string;
    notes: string;
  }) => {
    const componentScores = evaluation.componentEvaluations.reduce(
      (acc, item) => {
        acc[item.id] = item.score;
        return acc;
      },
      {} as Record<ComponentId, number>
    );

    const newSnapshot: EvaluationSnapshot = {
      id: `eval_${Date.now()}`,
      createdAt: new Date().toISOString(),
      periodLabel,
      evaluatorName,
      schoolName: profile.schoolName,
      academicYear: profile.academicYear,
      overallScore: evaluation.overallScore,
      grade: evaluation.grade,
      notes,
      componentScores,
    };

    setHistory((prev) => [newSnapshot, ...prev]);
    setSavedNotice(`Evaluasi "${periodLabel}" berhasil disimpan ke riwayat lokal.`);
    setTimeout(() => setSavedNotice(null), 4500);
  };

  const handleDeleteSnapshot = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleInspectOnBoard = (id: ComponentId) => {
    setSelectedId(id);
    setActiveTab('pcb');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenSaveModal={() => setIsSaveModalOpen(true)}
      />

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5 sm:space-y-6">
        {savedNotice && (
          <div
            role="status"
            className="no-print px-4 py-3 bg-toska-50 border border-toska-200 rounded-lg text-sm text-toska-900 flex items-center justify-between gap-4"
          >
            <span>{savedNotice}</span>
            <button
              type="button"
              onClick={() => setActiveTab('evaluation')}
              className="text-xs font-semibold text-toska-800 hover:underline whitespace-nowrap shrink-0"
            >
              Lihat Riwayat →
            </button>
          </div>
        )}

        {activeTab === 'pcb' && (
          <>
            {/* Compact Context & KPI Summary Bar */}
            <section className="bg-white border border-slate-200 border-l-4 border-l-toska-600 rounded-xl px-5 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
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
                  </div>
                  <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1 text-balance">
                    Pemantauan Sistem Manajemen Sekolah Berbasis Sirkuit PCB
                  </h1>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed max-w-2xl">
                    <span className="font-semibold text-toska-800">Visi:</span>{' '}
                    {profile.vision}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-4 sm:gap-7 shrink-0">
                <div>
                  <div className="text-xs text-slate-500">Kesehatan Sirkuit</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-mono text-xl sm:text-2xl font-semibold text-slate-900 tabular-nums">
                      {evaluation.overallScore}%
                    </span>
                    <StatusIndicator status={evaluation.overallStatus} />
                  </div>
                </div>

                <div className="h-9 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

                <div>
                  <div className="text-xs text-slate-500">Peringkat Mutu</div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                    {evaluation.grade}
                  </div>
                </div>

                <div className="h-9 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

                <div>
                  <div className="text-xs text-slate-500">Indikator Tercapai</div>
                  <div className="font-mono text-xl sm:text-2xl font-semibold text-slate-900 tabular-nums mt-0.5">
                    {evaluation.passedIndicatorsCount}/{evaluation.totalIndicatorsCount}
                  </div>
                </div>

                <div className="h-9 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

                <div>
                  <div className="text-xs text-slate-500">Profil Lulusan</div>
                  <div className="font-mono text-xl sm:text-2xl font-semibold text-toska-800 tabular-nums mt-0.5">
                    {metPillarsCount}/{pillarEvaluations.length}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('evaluation')}
                  className="col-span-2 sm:col-span-1 w-full sm:w-auto px-3.5 py-2 text-xs font-semibold text-toska-900 bg-toska-50 border border-toska-200 hover:bg-toska-100 rounded-lg transition-colors whitespace-nowrap shrink-0 text-center"
                >
                  Buka Evaluasi Lengkap
                </button>
              </div>
            </section>

            {/* Two-Zone Interactive Stage + Inspector */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <div className="xl:col-span-8 space-y-4">
                <PcbBoardStage
                  components={components}
                  componentEvaluations={evaluation.componentEvaluations}
                  traceHealthList={evaluation.traceHealthList}
                  selectedId={selectedId}
                  onSelectComponent={setSelectedId}
                  scenarios={SCENARIO_PRESETS}
                  activeScenarioId={activeScenarioId}
                  onApplyScenario={handleApplyScenario}
                  onResetDefault={handleResetDefault}
                />

                {/* Quick Component Switcher Strip (Tablet & PC; mobile uses interactive cards above) */}
                <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {evaluation.componentEvaluations.map((compEval) => {
                    const isSelected = compEval.id === selectedId;
                    return (
                      <button
                        key={compEval.id}
                        type="button"
                        onClick={() => setSelectedId(compEval.id)}
                        className={`text-left p-3 rounded-lg border transition-colors ${
                          isSelected
                            ? 'bg-toska-900 text-white border-toska-700 shadow-xs'
                            : 'bg-white text-slate-900 border-slate-200 hover:border-toska-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`font-mono text-xs font-semibold ${
                              isSelected ? 'text-toska-300' : 'text-toska-700'
                            }`}
                          >
                            {compEval.id}
                          </span>
                          <span className="font-mono text-xs font-semibold tabular-nums">
                            {compEval.score}%
                          </span>
                        </div>
                        <div
                          className={`text-xs font-medium mt-1 truncate ${
                            isSelected ? 'text-toska-50' : 'text-slate-700'
                          }`}
                        >
                          {compEval.schoolUnit}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="xl:col-span-4">
                <ComponentInspector
                  component={selectedComponent}
                  evaluation={selectedEvaluation}
                  onUpdateIndicator={handleUpdateIndicator}
                  onApplyComponentSolution={handleApplyComponentSolution}
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'indicators' && (
          <IndicatorsTableView
            profile={profile}
            onUpdateProfile={setProfile}
            components={components}
            onUpdateIndicator={handleUpdateIndicator}
            onUpdateTarget={handleUpdateTarget}
            onSelectComponentOnBoard={handleInspectOnBoard}
          />
        )}

        {activeTab === 'evaluation' && (
          <EvaluationView
            profile={profile}
            components={components}
            evaluation={evaluation}
            pillarEvaluations={pillarEvaluations}
            history={history}
            onDeleteSnapshot={handleDeleteSnapshot}
            onOpenSaveModal={() => setIsSaveModalOpen(true)}
            onInspectComponent={handleInspectOnBoard}
            onApplyComponentSolution={handleApplyComponentSolution}
            onApplyAllSolutions={handleApplyAllSolutions}
          />
        )}

        {activeTab === 'analogy' && (
          <AnalogyGuideView
            components={components}
            onInspectOnBoard={handleInspectOnBoard}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            © 2026 SirkuitSekolah · Hak Cipta Dilindungi · Dibuat oleh{' '}
            <strong className="font-medium text-slate-700">Candra Saputra</strong>.
          </span>
          <span>Data tersimpan otomatis di penyimpanan lokal perangkat Anda.</span>
        </div>
      </footer>

      <SaveEvaluationModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        profile={profile}
        evaluation={evaluation}
        onSave={handleSaveSnapshot}
      />
    </div>
  );
}
