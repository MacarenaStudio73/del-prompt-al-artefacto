import { useEffect, useMemo, useState } from 'react';
import { HeaderBar } from './components/HeaderBar';
import { SidebarStepper } from './components/SidebarStepper';
import { StepChecklist } from './components/StepChecklist';
import { FaqDrawer } from './components/FaqDrawer';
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
  mode: 'taller',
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
  baselineHypothesis: '',
  diagnosisRevealed: false,
  diagnosisCaseId: '',
};

function modeFromUrl(): AppMode | null {
  try {
    const value = new URLSearchParams(window.location.search).get('modo');
    if (value === 'ejemplo') return 'demo';
    if (value === 'taller') return 'taller';
  } catch {
    // Ignore URL parsing errors
  }
  return null;
}

function syncModeToUrl(mode: AppMode) {
  try {
    const url = new URL(window.location.href);
    if (mode === 'demo') {
      url.searchParams.set('modo', 'ejemplo');
    } else {
      url.searchParams.delete('modo');
    }
    window.history.replaceState(null, '', url.toString());
  } catch {
    // Ignore history errors
  }
}

function loadInitialState(): PersistedWorkshopState {
  // Sin parámetro en la URL, siempre se parte en "Tu mesa (Taller)".
  // Con ?modo=ejemplo se abre directamente el ejemplo resuelto.
  const urlMode: AppMode = modeFromUrl() ?? 'taller';
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE, mode: urlMode };
    const parsed = JSON.parse(raw) as Partial<PersistedWorkshopState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      mode: urlMode,
      customCase: { ...DEFAULT_STATE.customCase, ...(parsed.customCase ?? {}) },
      auditLog: { ...DEFAULT_STATE.auditLog, ...(parsed.auditLog ?? {}) },
      checkedSteps: parsed.checkedSteps ?? {},
      inspectionChecks: Array.isArray(parsed.inspectionChecks)
        ? parsed.inspectionChecks
        : [],
      baselineHypothesis:
        typeof parsed.baselineHypothesis === 'string' ? parsed.baselineHypothesis : '',
      diagnosisRevealed: parsed.diagnosisRevealed === true,
      diagnosisCaseId:
        typeof parsed.diagnosisCaseId === 'string' ? parsed.diagnosisCaseId : '',
    };
  } catch {
    return { ...DEFAULT_STATE, mode: urlMode };
  }
}

export default function App() {
  const [state, setState] = useState<PersistedWorkshopState>(loadInitialState);
  const [faqOpen, setFaqOpen] = useState(false);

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
    () =>
      resolveCaseContext(state.mode, state.selectedCaseId, state.customCase),
    [state.mode, state.selectedCaseId, state.customCase]
  );

  // La falla típica escrita en "Caso propio" solo aplica cuando ese caso está activo.
  const prompt2TypicalFailure =
    state.mode !== 'demo' && state.selectedCaseId === 'caso-propio'
      ? state.customCase.fallaTipica
      : '';

  const handleModeChange = (nextMode: AppMode) => {
    syncModeToUrl(nextMode);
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
    setState((prev) =>
      prev.selectedCaseId === id
        ? prev
        : {
            ...prev,
            selectedCaseId: id,
            // La hipótesis y el diagnóstico pertenecen al caso anterior.
            baselineHypothesis: '',
            diagnosisRevealed: false,
            diagnosisCaseId: '',
          }
    );
  };

  const handleChangeBaselineHypothesis = (baselineHypothesis: string) => {
    setState((prev) => ({ ...prev, baselineHypothesis }));
  };

  const handleToggleBaselineDone = () => {
    setState((prev) => {
      const current = prev.checkedSteps[4] ?? [];
      const nextList = current.includes('s4-baseline')
        ? current.filter((id) => id !== 's4-baseline')
        : [...current, 's4-baseline'];
      return { ...prev, checkedSteps: { ...prev.checkedSteps, 4: nextList } };
    });
  };

  const handleRevealDiagnosis = () => {
    setState((prev) => ({
      ...prev,
      diagnosisRevealed: true,
      diagnosisCaseId: prev.selectedCaseId,
    }));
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
    <div className="min-h-screen flex flex-col bg-[#110F1D] text-[#EDE9E8]">
      <HeaderBar
        mode={state.mode}
        onModeChange={handleModeChange}
        completedStepsCount={completedStepIds.size}
        totalSteps={STEPS.length}
        onResetWorkshop={handleResetWorkshop}
        onOpenFaq={() => setFaqOpen(true)}
      />

      <div className="flex-1 flex flex-col lg:flex-row max-w-[1440px] w-full mx-auto">
        <SidebarStepper
          mode={state.mode}
          activeStep={currentStep.id}
          highestUnlockedStep={highestUnlockedStep}
          completedStepIds={completedStepIds}
          onSelectStep={handleSelectStep}
          onOpenFaq={() => setFaqOpen(true)}
        />

        <main className="flex-1 min-w-0 px-4 sm:px-8 py-6 sm:py-8 pb-24">
          <div className="max-w-4xl mx-auto">
            {/* Step Header */}
            <div className="mb-6 pb-5 border-b border-[rgba(142,223,235,0.12)]">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-mono text-xs font-semibold text-[#FF299C]">
                  PASO 0{currentStep.id} / 0{STEPS.length}
                </span>
                <span className="text-[#6B6685]">·</span>
                <span className="font-mono text-xs text-[#B5B0C4]">
                  {currentStep.durationHint} estimados
                </span>
                <span className="text-[#6B6685]">·</span>
                <span className="text-xs text-[#8EDFEB] truncate max-w-full">
                  Caso activo: {caseContext.title}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#EDE9E8] tracking-tight">
                {currentStep.title}
              </h2>
              <p className="text-sm text-[#B5B0C4] mt-1.5 leading-relaxed">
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
              <Step3Workspace caseTitle={caseContext.title} mode={state.mode} />
            )}
            {currentStep.id === 4 && (
              <Step4DesignArtifact
                mode={state.mode}
                selectedCaseId={state.selectedCaseId}
                baselineHypothesis={state.baselineHypothesis}
                onChangeBaselineHypothesis={handleChangeBaselineHypothesis}
                baselineChecked={(state.checkedSteps[4] ?? []).includes('s4-baseline')}
                onToggleBaselineDone={handleToggleBaselineDone}
                diagnosisRevealed={
                  state.diagnosisRevealed && state.diagnosisCaseId === state.selectedCaseId
                }
                onRevealDiagnosis={handleRevealDiagnosis}
                caseTitle={caseContext.title}
                taskLine={caseContext.taskLine}
                inputBlock={caseContext.inputBlock}
                typicalFailure={prompt2TypicalFailure}
                caseObjective={caseContext.objective}
                caseSourcePath={caseContext.sourcePath}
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

      <footer className="border-t border-[rgba(142,223,235,0.12)] bg-[#110F1D]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#B5B0C4]">
          <span>Contenido del programa AI Engineering ·</span>
          <img src="./unlearni-wordmark-white.png" alt=".unlearni" className="h-4 w-auto opacity-80" />
        </div>
      </footer>

      <FaqDrawer
        open={faqOpen}
        onClose={() => setFaqOpen(false)}
        onOpen={() => setFaqOpen(true)}
      />
    </div>
  );
}
