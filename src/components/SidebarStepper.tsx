import { CheckCircle2, Circle, HelpCircle, Lock } from 'lucide-react';
import { STEPS } from '../data/steps';
import type { AppMode } from '../data/types';

interface SidebarStepperProps {
  mode: AppMode;
  activeStep: number;
  highestUnlockedStep: number;
  completedStepIds: Set<number>;
  onSelectStep: (stepId: number) => void;
  onOpenTutor: () => void;
}

export function SidebarStepper({
  mode,
  activeStep,
  highestUnlockedStep,
  completedStepIds,
  onSelectStep,
  onOpenTutor,
}: SidebarStepperProps) {
  return (
    <>
      {/* Mobile Compact Step Bar */}
      <nav
        aria-label="Pasos del taller"
        className="lg:hidden border-b border-white/[0.08] bg-[#111827]/70 px-4 py-3"
      >
        <div className="grid grid-cols-6 gap-1.5">
          {STEPS.map((step) => {
            const isActive = step.id === activeStep;
            const isCompleted = completedStepIds.has(step.id);
            const isLocked = mode === 'taller' && step.id > highestUnlockedStep;

            return (
              <button
                key={step.id}
                type="button"
                disabled={isLocked}
                onClick={() => onSelectStep(step.id)}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg border text-center transition-colors ${
                  isActive
                    ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-200'
                    : isCompleted
                      ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                      : isLocked
                        ? 'bg-[#0B0F17]/50 border-white/[0.05] text-slate-600 cursor-not-allowed'
                        : 'bg-[#161E2E]/60 border-white/[0.08] text-slate-300 cursor-pointer'
                }`}
              >
                <span className="font-mono text-xs font-semibold">{step.id}</span>
                <span className="text-[10px] leading-tight mt-0.5 truncate w-full">
                  {step.mobileTitle ?? step.shortTitle.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Left Sidebar Stepper */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 shrink-0 border-r border-white/[0.08] bg-[#0B0F17] px-4 py-6">
        <div className="px-2 mb-4 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Recorrido lineal · 6 pasos
          </span>
          <span className="text-[11px] font-mono text-slate-500">
            {mode === 'demo' ? 'DEMO' : 'TALLER'}
          </span>
        </div>

        <ol className="space-y-1.5 flex-1">
          {STEPS.map((step) => {
            const isActive = step.id === activeStep;
            const isCompleted = completedStepIds.has(step.id);
            const isLocked = mode === 'taller' && step.id > highestUnlockedStep;

            return (
              <li key={step.id}>
                <button
                  type="button"
                  disabled={isLocked}
                  onClick={() => onSelectStep(step.id)}
                  className={`w-full text-left flex items-start gap-3 px-3 py-3 rounded-xl border transition-all ${
                    isActive
                      ? 'bg-[#161E2E] border-indigo-500/45 text-slate-100 shadow-sm'
                      : isLocked
                        ? 'bg-transparent border-transparent text-slate-600 cursor-not-allowed'
                        : 'bg-transparent border-transparent text-slate-300 hover:bg-[#111827] hover:border-white/[0.06] cursor-pointer'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isCompleted && mode === 'taller' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : isLocked ? (
                      <Lock className="w-4 h-4 text-slate-600" />
                    ) : isActive ? (
                      <div className="w-4 h-4 rounded-full border-2 border-indigo-400 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      </div>
                    ) : (
                      <Circle className="w-4 h-4 text-slate-500" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-mono ${
                          isActive ? 'text-indigo-300' : isLocked ? 'text-slate-600' : 'text-slate-400'
                        }`}
                      >
                        PASO 0{step.id}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        {step.durationHint}
                      </span>
                    </div>
                    <p
                      className={`text-sm font-medium mt-0.5 leading-snug ${
                        isActive ? 'text-white' : isLocked ? 'text-slate-600' : 'text-slate-200'
                      }`}
                    >
                      {step.shortTitle}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 pt-5 border-t border-white/[0.08]">
          <button
            type="button"
            onClick={onOpenTutor}
            className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl border border-white/[0.08] bg-[#111827] hover:bg-[#161E2E] text-left transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <HelpCircle className="w-4 h-4 text-sky-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-100">Ayuda rápida y Tutor</p>
                <p className="text-[11px] text-slate-400 truncate">Destrabe 1-clic sin API keys</p>
              </div>
            </div>
            <span className="text-xs text-slate-500 group-hover:text-sky-400 transition-colors">→</span>
          </button>
        </div>
      </aside>
    </>
  );
}
