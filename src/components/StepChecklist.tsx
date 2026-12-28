import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Square, CheckSquare } from 'lucide-react';
import type { AppMode, StepDefinition } from '../data/types';

interface StepChecklistProps {
  mode: AppMode;
  step: StepDefinition;
  checkedIds: string[];
  onToggleItem: (itemId: string) => void;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function StepChecklist({
  mode,
  step,
  checkedIds,
  onToggleItem,
  onPrev,
  onNext,
  isFirst,
  isLast,
}: StepChecklistProps) {
  const total = step.checklist.length;
  const doneCount = step.checklist.filter((item) => checkedIds.includes(item.id)).length;
  const allChecked = doneCount === total;
  const canProceed = mode === 'demo' || allChecked;

  return (
    <section className="mt-8 rounded-2xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6">
      {mode === 'taller' ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-100">
                Chequeo obligatorio del Paso 0{step.id}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Marca los {total} puntos completados en tu mesa para desbloquear el siguiente paso.
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border ${
                allChecked
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                  : 'bg-[#161E2E] border-white/[0.08] text-slate-300'
              }`}
            >
              {allChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
              {doneCount} / {total} listos
            </span>
          </div>

          <ul className="space-y-2.5">
            {step.checklist.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onToggleItem(item.id)}
                    className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      checked
                        ? 'bg-emerald-500/[0.07] border-emerald-500/30 text-slate-100'
                        : 'bg-[#161E2E]/60 border-white/[0.06] hover:border-white/15 text-slate-300'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    )}
                    <span className="text-xs sm:text-sm leading-relaxed">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">
              Modo Demo activo · Navegación libre para proyección
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Puedes saltar entre cualquiera de los 6 pasos sin bloqueo de checklist durante la demostración de Comercial Sur.
            </p>
          </div>
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={isFirst}
          onClick={onPrev}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${
            isFirst
              ? 'border-white/[0.05] text-slate-600 cursor-not-allowed'
              : 'border-white/10 bg-[#161E2E] hover:bg-[#1E293B] text-slate-200 cursor-pointer'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Paso anterior</span>
        </button>

        {!isLast ? (
          <button
            type="button"
            disabled={!canProceed}
            onClick={onNext}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${
              canProceed
                ? 'bg-indigo-600 hover:bg-indigo-500 border-indigo-500/60 text-white cursor-pointer shadow-sm'
                : 'bg-[#161E2E]/60 border-white/[0.06] text-slate-500 cursor-not-allowed'
            }`}
          >
            {!canProceed && <Lock className="w-3.5 h-3.5" />}
            <span>Siguiente paso</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs sm:text-sm font-medium text-emerald-300">
            <CheckCircle2 className="w-4 h-4" />
            <span>Fin del recorrido · Listos para presentar</span>
          </span>
        )}
      </div>
    </section>
  );
}
