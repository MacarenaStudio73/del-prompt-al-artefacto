import { CheckCircle2, Circle, HelpCircle, Lock } from 'lucide-react';
import { STEPS } from '../data/steps';
import type { AppMode } from '../data/types';

interface SidebarStepperProps {
  mode: AppMode;
  activeStep: number;
  highestUnlockedStep: number;
  completedStepIds: Set<number>;
  onSelectStep: (stepId: number) => void;
  onOpenFaq: () => void;
}

export function SidebarStepper({
  mode,
  activeStep,
  highestUnlockedStep,
  completedStepIds,
  onSelectStep,
  onOpenFaq,
}: SidebarStepperProps) {
  return (
    <>
      {/* Mobile Compact Step Bar */}
      <nav
        aria-label="Pasos del taller"
        className="lg:hidden border-b border-[rgba(142,223,235,0.12)] bg-[#181529]/70 px-4 py-3"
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
                    ? 'bg-[#FF299C]/15 border-[#FF299C] text-[#FF7CC2] shadow-[0_0_14px_rgba(255,41,156,0.22)]'
                    : isCompleted
                      ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                      : isLocked
                        ? 'bg-[#110F1D]/50 border-[rgba(142,223,235,0.08)] text-[#6B6685] cursor-not-allowed'
                        : 'bg-[#1E1B33]/60 border-[rgba(142,223,235,0.12)] text-[#CFCADA] cursor-pointer'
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
      <aside className="hidden lg:flex lg:flex-col lg:w-72 shrink-0 border-r border-[rgba(142,223,235,0.12)] bg-[#110F1D] px-4 py-6">
        <div className="px-2 mb-4 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B5B0C4]">
            Recorrido lineal · 6 pasos
          </span>
          <span className="text-[11px] font-mono text-[#8E89A3]">
            {mode === 'demo' ? 'EJEMPLO' : 'TALLER'}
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
                      ? 'bg-[#1E1B33] border-[#FF299C]/70 text-[#EDE9E8] shadow-[0_0_18px_rgba(255,41,156,0.16)]'
                      : isLocked
                        ? 'bg-transparent border-transparent text-[#6B6685] cursor-not-allowed'
                        : 'bg-transparent border-transparent text-[#CFCADA] hover:bg-[#181529] hover:border-[rgba(142,223,235,0.10)] cursor-pointer'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isCompleted && mode === 'taller' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : isLocked ? (
                      <Lock className="w-4 h-4 text-[#6B6685]" />
                    ) : isActive ? (
                      <div className="w-4 h-4 rounded-full border-2 border-[#FF299C] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF299C]" />
                      </div>
                    ) : (
                      <Circle className="w-4 h-4 text-[#8E89A3]" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-mono ${
                          isActive ? 'text-[#FF299C]' : isLocked ? 'text-[#6B6685]' : 'text-[#B5B0C4]'
                        }`}
                      >
                        PASO 0{step.id}
                      </span>
                      <span className="text-[10px] font-mono text-[#8E89A3]">
                        {step.durationHint}
                      </span>
                    </div>
                    <p
                      className={`text-sm font-medium mt-0.5 leading-snug ${
                        isActive ? 'text-[#EDE9E8]' : isLocked ? 'text-[#6B6685]' : 'text-[#E2DEE6]'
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

        <div className="mt-6 pt-5 border-t border-[rgba(142,223,235,0.12)]">
          <button
            type="button"
            onClick={onOpenFaq}
            className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl border border-[rgba(142,223,235,0.12)] bg-[#181529] hover:bg-[#1E1B33] text-left transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <HelpCircle className="w-4 h-4 text-[#25CDE0] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#EDE9E8]">Preguntas frecuentes</p>
                <p className="text-[11px] text-[#B5B0C4] truncate">FAQ y comandos de Antigravity</p>
              </div>
            </div>
            <span className="text-xs text-[#8E89A3] group-hover:text-[#25CDE0] transition-colors">→</span>
          </button>
        </div>
      </aside>
    </>
  );
}
