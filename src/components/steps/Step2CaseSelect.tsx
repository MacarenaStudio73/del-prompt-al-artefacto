import { CheckCircle2, FileText, PenLine, ShieldAlert } from 'lucide-react';
import { DEMO_CASE, WORKSHOP_CASES } from '../../data/cases';
import type { AppMode, CaseId, CustomCaseInput } from '../../data/types';
import { CopyBlock } from '../CopyBlock';

interface Step2CaseSelectProps {
  mode: AppMode;
  selectedCaseId: Exclude<CaseId, 'demo-comercial-sur'>;
  onSelectCase: (id: Exclude<CaseId, 'demo-comercial-sur'>) => void;
  customCase: CustomCaseInput;
  onChangeCustomCase: (next: CustomCaseInput) => void;
}

export function Step2CaseSelect({
  mode,
  selectedCaseId,
  onSelectCase,
  customCase,
  onChangeCustomCase,
}: Step2CaseSelectProps) {
  if (mode === 'demo') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#B794F4]/30 bg-[#181529] p-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[#B794F4]/20 text-[#B794F4] border border-[#B794F4]/30">
              EJEMPLO RESUELTO · 100% SINTÉTICO
            </span>
            <span className="text-xs text-[#B5B0C4] font-mono">{DEMO_CASE.sourcePath}</span>
          </div>
          <h2 className="text-xl font-semibold text-[#EDE9E8]">{DEMO_CASE.title}</h2>
          <p className="text-sm text-[#CFCADA] mt-2 leading-relaxed">{DEMO_CASE.shortDesc}</p>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/60 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8EDFEB] mb-2">
                Qué incluye el insumo
              </h3>
              <ul className="space-y-1.5 text-xs text-[#CFCADA]">
                {DEMO_CASE.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="text-[#25CDE0] mt-0.5">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/60 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B794F4] mb-2">
                Trampas clave para mostrar en vivo
              </h3>
              <ul className="space-y-1.5 text-xs text-[#CFCADA]">
                {DEMO_CASE.traps.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="text-[#B794F4] mt-0.5">•</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <CopyBlock
          title="Insumo completo · Comercial Sur (ejemplo-resuelto/insumo-ejemplo.md)"
          badge="100% sintético"
          description="Puedes copiarlo y pegarlo en Antigravity para probar los prompts con este caso."
          content={DEMO_CASE.fullContent}
          buttonLabel="Copiar caso de ejemplo"
          primaryButton
          maxHeightClass="max-h-96"
        />
      </div>
    );
  }

  const activePreset = WORKSHOP_CASES.find((c) => c.id === selectedCaseId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-[#EDE9E8]">
            Elijan 1 de los 4 casos sintéticos o acoten un caso propio
          </h2>
          <p className="text-xs text-[#B5B0C4] mt-0.5">
            Si a los 5 minutos su mesa no tiene un caso propio acotado y libre de datos reales, tomen uno del menú.
          </p>
        </div>
      </div>

      {/* 4 Synthetic Cases + 5th Custom Option */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {WORKSHOP_CASES.map((item) => {
          const selected = selectedCaseId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCase(item.id)}
              className={`text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                selected
                  ? 'bg-[#1E1B33] border-[#B794F4]/60 shadow-sm'
                  : 'bg-[#181529] border-[rgba(142,223,235,0.12)] hover:border-[rgba(183,148,244,0.30)] hover:bg-[#1E1B33]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#25CDE0]/15 text-[#8EDFEB] border border-[#25CDE0]/25">
                  {item.code} · {item.area}
                </span>
                {selected && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
              </div>
              <h3 className="text-sm font-semibold text-[#EDE9E8]">{item.title}</h3>
              <p className="text-xs text-[#B5B0C4] mt-1.5 leading-relaxed">{item.shortDesc}</p>
              <div className="mt-3 pt-3 border-t border-[rgba(142,223,235,0.10)] flex items-center justify-between text-[11px] text-[#B5B0C4]">
                <span>Artefacto sugerido: <strong className="text-[#E2DEE6]">{item.recommendedArtifact}</strong></span>
              </div>
            </button>
          );
        })}

        {/* 5th Option: Custom Table Case */}
        <button
          type="button"
          onClick={() => onSelectCase('caso-propio')}
          className={`md:col-span-2 text-left rounded-2xl border p-5 transition-all cursor-pointer ${
            selectedCaseId === 'caso-propio'
              ? 'bg-[#1E1B33] border-[#B794F4]/60 shadow-sm'
              : 'bg-[#181529] border-[rgba(142,223,235,0.12)] hover:border-[rgba(183,148,244,0.30)] hover:bg-[#1E1B33]/50'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-0.5 rounded bg-[#B794F4]/15 text-[#B794F4] border border-[#B794F4]/25">
              <PenLine className="w-3 h-3" />
              OPCIÓN 05 · CASO PROPIO DE TU MESA
            </span>
            {selectedCaseId === 'caso-propio' && (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
          </div>
          <h3 className="text-sm font-semibold text-[#EDE9E8]">
            Traer una tarea repetitiva de tu equipo (con datos 100% sintéticos)
          </h3>
          <p className="text-xs text-[#B5B0C4] mt-1 leading-relaxed">
            Completa los 3 campos de alcance abajo. Tus respuestas se guardan automáticamente en este navegador y pre-llenan los prompts de los Pasos 4 y 5.
          </p>
        </button>
      </div>

      {/* Selected Case Detail or Custom Form */}
      {selectedCaseId === 'caso-propio' ? (
        <div className="rounded-2xl border border-[#B794F4]/30 bg-[#181529] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#EDE9E8]">
              Alcance guiado · Caso propio de tu mesa
            </h3>
            <span className="text-[11px] font-mono text-emerald-300">
              Guardado automático local
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="custom-tarea"
                className="block text-xs font-medium text-[#E2DEE6] mb-1.5"
              >
                1. ¿Qué tarea repetitiva quieren convertir en artefacto? (1 frase)
              </label>
              <input
                id="custom-tarea"
                type="text"
                value={customCase.tarea}
                onChange={(e) =>
                  onChangeCustomCase({ ...customCase, tarea: e.target.value })
                }
                placeholder="Ej.: Revisar solicitudes de cambio en producción y validar criterios de rollback"
                className="w-full rounded-xl border border-[rgba(183,148,244,0.18)] bg-[#110F1D] px-3.5 py-2.5 text-sm text-[#EDE9E8] placeholder:text-[#8E89A3] focus:outline-none focus:border-[#B794F4]"
              />
            </div>

            <div>
              <label
                htmlFor="custom-insumo"
                className="block text-xs font-medium text-[#E2DEE6] mb-1.5"
              >
                2. Insumo sintético de prueba (pega un ejemplo ficticio, sin nombres reales, RUTs ni secretos)
              </label>
              <textarea
                id="custom-insumo"
                rows={4}
                value={customCase.insumoSintetico}
                onChange={(e) =>
                  onChangeCustomCase({ ...customCase, insumoSintetico: e.target.value })
                }
                placeholder="Ej.: Ticket ficticio INC-904 · Servicio de despacho · Comercial Sur · Error 502 en endpoint /v1/envios..."
                className="w-full rounded-xl border border-[rgba(183,148,244,0.18)] bg-[#110F1D] px-3.5 py-2.5 text-sm text-[#EDE9E8] placeholder:text-[#8E89A3] focus:outline-none focus:border-[#B794F4] font-mono text-xs"
              />
            </div>

            <div>
              <label
                htmlFor="custom-falla"
                className="block text-xs font-medium text-[#E2DEE6] mb-1.5"
              >
                3. ¿Qué error típico suele cometer la IA (o una entrega apurada) en esta tarea?
              </label>
              <input
                id="custom-falla"
                type="text"
                value={customCase.fallaTipica}
                onChange={(e) =>
                  onChangeCustomCase({ ...customCase, fallaTipica: e.target.value })
                }
                placeholder="Ej.: Inventa plazos, omite responsables o mezcla tablas _raw con tablas de consumo"
                className="w-full rounded-xl border border-[rgba(183,148,244,0.18)] bg-[#110F1D] px-3.5 py-2.5 text-sm text-[#EDE9E8] placeholder:text-[#8E89A3] focus:outline-none focus:border-[#B794F4]"
              />
            </div>
          </div>
        </div>
      ) : (
        activePreset && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[rgba(142,223,235,0.12)] bg-[#181529] p-5">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="w-4 h-4 text-[#25CDE0]" />
                <h3 className="text-sm font-semibold text-[#EDE9E8]">
                  Trampas para la lectura crítica · {activePreset.code}
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-[#CFCADA]">
                {activePreset.traps.map((trap) => (
                  <li key={trap} className="flex items-start gap-2">
                    <FileText className="w-3.5 h-3.5 text-[#B794F4] shrink-0 mt-0.5" />
                    <span>{trap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <CopyBlock
              title={`Contenido completo · ${activePreset.sourcePath}`}
              badge="100% sintético"
              description="Este caso ya queda inyectado automáticamente en los prompts de los Pasos 4 y 5."
              content={activePreset.fullContent}
              buttonLabel="Copiar caso completo"
              maxHeightClass="max-h-80"
            />
          </div>
        )
      )}
    </div>
  );
}
