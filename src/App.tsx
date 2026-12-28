import { useEffect, useMemo, useState } from 'react';
import { HeaderBar } from './components/HeaderBar';
import { SidebarStepper } from './components/SidebarStepper';
import { StepChecklist } from './components/StepChecklist';
import { TutorDrawer } from './components/TutorDrawer';
import { Step1Context } from './components/steps/Step1Context';
import { Step2CaseSelect } from './components/steps/Step2CaseSelect';
import { Step3Workspace } from './components/steps/Step3Workspace';
import { Step4DesignArtifact } from './components/steps/Step4DesignArtifact';
import { Step5AuditCorrect } from './components/steps/Step5AuditCorrect';
import { Step6Comparison } from './components/steps/Step6Comparison';
import { resolveCaseContext } from './data/prompts';
import { STEPS } from './data/steps';
import type {
  AppMode,
  ArtifactChoice,
  AuditLogEntry,
  CaseId,
  CustomCaseInput,
  PersistedWorkshopState,
} from './data/types';

const STORAGE_KEY = 'unlearni-sesion4-del-prompt-al-artefacto-v1';

const DEFAULT_STATE: PersistedWorkshopState = {
  mode: 'demo',
  activeStep: 1,
  selectedCaseId: '01-data',
  customCase: {
    tarea: '',
    insumoSintetico: '',
    fallaTipica: '',
  },
  artifactChoice: 'ambos',
  checkedSteps: {},
  inspectionChecks: [],
  auditLog: {
    fallaDetectada: '',
    correccionAplicada: '',
    ajusteArtefacto: '',
  },
};

function loadInitialState(): PersistedWorkshopState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedWorkshopState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      customCase: { ...DEFAULT_STATE.customCase, ...(parsed.customCase ?? {}) },
      auditLog: { ...DEFAULT_STATE.auditLog, ...(parsed.auditLog ?? {}) },
      checkedSteps: parsed.checkedSteps ?? {},
      inspectionChecks: Array.isArray(parsed.inspectionChecks)
        ? parsed.inspectionChecks
        : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<PersistedWorkshopState>(loadInitialState);
  const [tutorOpen, setTutorOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const completedStepIds = useMemo(() => {
    const set = new Set<number>();
    for (const step of STEPS) {
      const checked = state.checkedSteps[step.id] ?? [];
      if (step.checklist.every((item) => checked.includes(item.id))) {
        set.add(step.id);
      }
    }
    return set;
  }, [state.checkedSteps]);

  const highestUnlockedStep = useMemo(() => {
    let highest = 1;
    for (const step of STEPS) {
      if (completedStepIds.has(step.id) && step.id < STEPS.length) {
        highest = step.id + 1;
      } else {
        break;
      }
    }
    return highest;
  }, [completedStepIds]);

  const currentStep = STEPS.find((s) => s.id === state.activeStep) ?? STEPS[0];
  const caseContext = useMemo(
    () => resolveCaseContext(state.mode, state.selectedCaseId, state.customCase),
    [state.mode, state.selectedCaseId, state.customCase]
  );

  const handleModeChange = (nextMode: AppMode) => {
    setState((prev) => ({
      ...prev,
      mode: nextMode,
      activeStep:
        nextMode === 'taller' && prev.activeStep > highestUnlockedStep
          ? highestUnlockedStep
          : prev.activeStep,
    }));
  };

  const handleSelectStep = (stepId: number) => {
    if (state.mode === 'taller' && stepId > highestUnlockedStep) return;
    setState((prev) => ({ ...prev, activeStep: stepId }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleChecklistItem = (itemId: string) => {
    setState((prev) => {
      const current = prev.checkedSteps[currentStep.id] ?? [];
      const nextList = current.includes(itemId)
        ? current.filter((id) => id !== itemId)
        : [...current, itemId];
      return {
        ...prev,
        checkedSteps: {
          ...prev.checkedSteps,
          [currentStep.id]: nextList,
        },
      };
    });
  };

  const handleResetWorkshop = () => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      mode: prev.mode,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCase = (id: Exclude<CaseId, 'demo-comercial-sur'>) => {
    setState((prev) => ({ ...prev, selectedCaseId: id }));
  };

  const handleChangeCustomCase = (customCase: CustomCaseInput) => {
    setState((prev) => ({ ...prev, customCase }));
  };

  const handleSelectArtifactChoice = (artifactChoice: ArtifactChoice) => {
    setState((prev) => ({ ...prev, artifactChoice }));
  };

  const handleToggleInspection = (id: string) => {
    setState((prev) => ({
      ...prev,
      inspectionChecks: prev.inspectionChecks.includes(id)
        ? prev.inspectionChecks.filter((x) => x !== id)
        : [...prev.inspectionChecks, id],
    }));
  };

  const handleChangeAuditLog = (auditLog: AuditLogEntry) => {
    setState((prev) => ({ ...prev, auditLog }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F17] text-slate-100">
      <HeaderBar
        mode={state.mode}
        onModeChange={handleModeChange}
        completedStepsCount={completedStepIds.size}
        totalSteps={STEPS.length}
        onResetWorkshop={handleResetWorkshop}
        onOpenTutor={() => setTutorOpen(true)}
      />

      <div className="flex-1 flex flex-col lg:flex-row max-w-[1440px] w-full mx-auto">
        <SidebarStepper
          mode={state.mode}
          activeStep={currentStep.id}
          highestUnlockedStep={highestUnlockedStep}
          completedStepIds={completedStepIds}
          onSelectStep={handleSelectStep}
          onOpenTutor={() => setTutorOpen(true)}
        />

        <main className="flex-1 min-w-0 px-4 sm:px-8 py-6 sm:py-8 pb-24">
          <div className="max-w-4xl mx-auto">
            {/* Step Header */}
            <div className="mb-6 pb-5 border-b border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-mono text-xs font-semibold text-indigo-400">
                  PASO 0{currentStep.id} / 0{STEPS.length}
                </span>
                <span className="text-slate-600">·</span>
                <span className="font-mono text-xs text-slate-400">
                  {currentStep.durationHint} estimados
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-xs text-sky-300 truncate max-w-full">
                  Caso activo: {caseContext.title}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                {currentStep.title}
              </h2>
              <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                {currentStep.subtitle}
              </p>
            </div>

            {/* Active Step Body */}
            {currentStep.id === 1 && <Step1Context mode={state.mode} />}
            {currentStep.id === 2 && (
              <Step2CaseSelect
                mode={state.mode}
                selectedCaseId={state.selectedCaseId}
                onSelectCase={handleSelectCase}
                customCase={state.customCase}
                onChangeCustomCase={handleChangeCustomCase}
              />
            )}
            {currentStep.id === 3 && (
              <Step3Workspace caseTitle={caseContext.title} />
            )}
            {currentStep.id === 4 && (
              <Step4DesignArtifact
                caseTitle={caseContext.title}
                taskLine={caseContext.taskLine}
                inputBlock={caseContext.inputBlock}
                typicalFailure={state.customCase.fallaTipica}
                artifactChoice={state.artifactChoice}
                onSelectArtifactChoice={handleSelectArtifactChoice}
              />
            )}
            {currentStep.id === 5 && (
              <Step5AuditCorrect
                caseTitle={caseContext.title}
                inputBlock={caseContext.inputBlock}
                inspectionChecks={state.inspectionChecks}
                onToggleInspection={handleToggleInspection}
                auditLog={state.auditLog}
                onChangeAuditLog={handleChangeAuditLog}
              />
            )}
            {currentStep.id === 6 && (
              <Step6Comparison
                mode={state.mode}
                caseTitle={caseContext.title}
                taskLine={caseContext.taskLine}
                artifactChoice={state.artifactChoice}
                auditLog={state.auditLog}
              />
            )}

            {/* Step Checklist & Navigation */}
            <StepChecklist
              mode={state.mode}
              step={currentStep}
              checkedIds={state.checkedSteps[currentStep.id] ?? []}
              onToggleItem={handleToggleChecklistItem}
              onPrev={() => handleSelectStep(Math.max(1, currentStep.id - 1))}
              onNext={() => handleSelectStep(Math.min(STEPS.length, currentStep.id + 1))}
              isFirst={currentStep.id === 1}
              isLast={currentStep.id === STEPS.length}
            />
          </div>
        </main>
      </div>

      <TutorDrawer
        open={tutorOpen}
        onClose={() => setTutorOpen(false)}
        onOpen={() => setTutorOpen(true)}
        mode={state.mode}
        activeStep={currentStep.id}
        caseTitle={caseContext.title}
        taskLine={caseContext.taskLine}
      />
    </div>
  );
}
