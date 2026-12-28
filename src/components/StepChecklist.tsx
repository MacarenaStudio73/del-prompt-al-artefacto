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
    <section className="mt-8 rounded-2xl border border-[rgba(142,223,235,0.12)] bg-[#181529] p-5 sm:p-6">
      {mode === 'taller' ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#EDE9E8]">
                Chequeo obligatorio del Paso 0{step.id}
              </h3>
              <p className="text-xs text-[#B5B0C4] mt-0.5">
                Marca los {total} puntos completados en tu mesa para desbloquear el siguiente paso.
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border ${
                allChecked
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                  : 'bg-[#1E1B33] border-[rgba(142,223,235,0.12)] text-[#CFCADA]'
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
                        ? 'bg-emerald-500/[0.07] border-emerald-500/30 text-[#EDE9E8]'
                        : 'bg-[#1E1B33]/60 border-[rgba(142,223,235,0.10)] hover:border-[rgba(183,148,244,0.24)] text-[#CFCADA]'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-[#8E89A3] shrink-0 mt-0.5" />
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
            <h3 className="text-sm font-semibold text-[#EDE9E8]">
              Ejemplo resuelto activo · Exploración libre
            </h3>
            <p className="text-xs text-[#B5B0C4] mt-0.5">
              Recorre cualquiera de los 6 pasos sin restricciones para ver cómo se resuelve un caso completo, probar los prompts y usarlo como referencia para tu mesa.
            </p>
          </div>
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-[rgba(142,223,235,0.12)] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={isFirst}
          onClick={onPrev}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${
            isFirst
              ? 'border-[rgba(142,223,235,0.08)] text-[#6B6685] cursor-not-allowed'
              : 'border-[rgba(183,148,244,0.18)] bg-[#1E1B33] hover:bg-[#272245] text-[#E2DEE6] cursor-pointer'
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
                ? 'bg-[#FF299C] hover:bg-[#E01E87] border-[#FF299C] text-white font-semibold cursor-pointer shadow-[0_0_20px_rgba(255,41,156,0.28)]'
                : 'bg-[#1E1B33]/60 border-[rgba(142,223,235,0.10)] text-[#8E89A3] cursor-not-allowed'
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
