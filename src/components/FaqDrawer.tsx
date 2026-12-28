import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, X } from 'lucide-react';
import { CLASSROOM_BLOCKERS } from '../data/steps';
import { CommandReferenceCard } from './CommandReferenceCard';

interface FaqDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export function FaqDrawer({ open, onClose, onOpen }: FaqDrawerProps) {
  const [openBlockerId, setOpenBlockerId] = useState<string>(CLASSROOM_BLOCKERS[0].id);

  return (
    <>
      {/* Floating Action Button */}
      {!open && (
        <button
          type="button"
          onClick={onOpen}
          className="hidden lg:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 px-4 py-2.5 rounded-full bg-[#00D1E3] hover:bg-[#25CDE0] text-[#110F1D] text-xs sm:text-sm font-semibold shadow-lg shadow-[#110F1D]/60 border border-[#00D1E3]/30 transition-all cursor-pointer"
        >
          <HelpCircle className="w-4 h-4" />
          <span>FAQ y comandos</span>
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
            aria-label="Preguntas frecuentes"
            className="relative z-10 w-full max-w-md bg-[#181529] border-l border-[rgba(142,223,235,0.12)] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[rgba(142,223,235,0.12)] bg-[#1E1B33]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#25CDE0]/15 border border-[#25CDE0]/30 flex items-center justify-center">
                  <HelpCircle className="w-4 h-4 text-[#25CDE0]" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#EDE9E8]">Preguntas frecuentes</h2>
                  <p className="text-[11px] text-[#B5B0C4]">Dudas típicas del taller y comandos de Antigravity</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar preguntas frecuentes"
                className="p-1.5 rounded-lg text-[#B5B0C4] hover:text-[#EDE9E8] hover:bg-[#B794F4]/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* FAQ accordion */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B5B0C4] mb-3">
                  Preguntas frecuentes (FAQ)
                </h3>
                <div className="space-y-2">
                  {CLASSROOM_BLOCKERS.map((item) => {
                    const expanded = openBlockerId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/60 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenBlockerId(expanded ? '' : item.id)}
                          className="w-full flex items-center justify-between gap-2 px-3.5 py-3 text-left text-xs sm:text-sm font-medium text-[#EDE9E8] hover:bg-[#B794F4]/[0.03] cursor-pointer"
                        >
                          <span>{item.title}</span>
                          {expanded ? (
                            <ChevronUp className="w-4 h-4 text-[#B5B0C4] shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#B5B0C4] shrink-0" />
                          )}
                        </button>
                        {expanded && (
                          <div className="px-3.5 pb-3.5 text-xs text-[#CFCADA] leading-relaxed border-t border-[rgba(142,223,235,0.10)] pt-2.5">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <CommandReferenceCard compact />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
