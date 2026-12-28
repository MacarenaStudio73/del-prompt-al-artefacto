import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Sparkles, X } from 'lucide-react';
import { CLASSROOM_BLOCKERS, STEPS } from '../data/steps';
import { buildTutorPrompt } from '../data/prompts';
import type { AppMode } from '../data/types';
import { CopyButton } from './CopyButton';

interface TutorDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
  mode: AppMode;
  activeStep: number;
  caseTitle: string;
  taskLine: string;
}

export function TutorDrawer({
  open,
  onClose,
  onOpen,
  mode,
  activeStep,
  caseTitle,
  taskLine,
}: TutorDrawerProps) {
  const [openBlockerId, setOpenBlockerId] = useState<string>(CLASSROOM_BLOCKERS[0].id);

  const currentStep = STEPS.find((s) => s.id === activeStep) ?? STEPS[0];
  const tutorPrompt = buildTutorPrompt(mode, activeStep, caseTitle, taskLine);

  return (
    <>
      {/* Floating Action Button */}
      {!open && (
        <button
          type="button"
          onClick={onOpen}
          className="hidden lg:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-medium shadow-lg shadow-indigo-950/50 border border-indigo-400/30 transition-all cursor-pointer"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Ayuda rápida y Tutor</span>
        </button>
      )}

      {/* Slide-over Backdrop + Panel */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <aside
            role="dialog"
            aria-label="Ayuda rápida y Tutor 1-clic"
            className="relative z-10 w-full max-w-md bg-[#111827] border-l border-white/[0.08] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/[0.08] bg-[#161E2E]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-sky-400" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-slate-100">
                    Ayuda rápida y Tutor 1-clic
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    Sin API keys · Contexto listo para Antigravity
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar panel de ayuda"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Dynamic 1-click Tutor Prompt */}
              <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/[0.07] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-indigo-200">
                    Tutor contextualizado a tu mesa
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                    Paso 0{currentStep.id}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Inyecta automáticamente tu paso actual (<strong>{currentStep.shortTitle}</strong>) y tu caso activo (<strong>{caseTitle}</strong>) para que Antigravity te destrabe sin darte respuestas inventadas.
                </p>

                <CopyButton
                  text={tutorPrompt}
                  label="Copiar prompt Tutor para Antigravity"
                  variant="primary"
                  size="md"
                  className="w-full"
                />

                <div className="rounded-lg border border-white/[0.08] bg-[#0B0F17]/80 p-3 max-h-40 overflow-y-auto">
                  <pre className="font-mono text-[11px] leading-relaxed text-slate-400 whitespace-pre-wrap break-words">
                    {tutorPrompt}
                  </pre>
                </div>
              </div>

              {/* Common Classroom Blockers */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  Bloqueos frecuentes en sala
                </h3>
                <div className="space-y-2">
                  {CLASSROOM_BLOCKERS.map((item) => {
                    const expanded = openBlockerId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-white/[0.08] bg-[#161E2E]/60 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenBlockerId(expanded ? '' : item.id)
                          }
                          className="w-full flex items-center justify-between gap-2 px-3.5 py-3 text-left text-xs sm:text-sm font-medium text-slate-100 hover:bg-white/[0.03] cursor-pointer"
                        >
                          <span>{item.title}</span>
                          {expanded ? (
                            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                        </button>
                        {expanded && (
                          <div className="px-3.5 pb-3.5 text-xs text-slate-300 leading-relaxed border-t border-white/[0.06] pt-2.5">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
