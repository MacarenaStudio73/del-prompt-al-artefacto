import { CheckSquare, ClipboardCheck, ShieldAlert, Square } from 'lucide-react';
import { AI_ERROR_CHECKLIST } from '../../data/steps';
import { buildPrompt3Audit, buildPrompt4Correction } from '../../data/prompts';
import type { AuditLogEntry } from '../../data/types';
import { CopyBlock } from '../CopyBlock';

interface Step5AuditCorrectProps {
  caseTitle: string;
  inputBlock: string;
  inspectionChecks: string[];
  onToggleInspection: (id: string) => void;
  auditLog: AuditLogEntry;
  onChangeAuditLog: (next: AuditLogEntry) => void;
}

export function Step5AuditCorrect({
  caseTitle,
  inputBlock,
  inspectionChecks,
  onToggleInspection,
  auditLog,
  onChangeAuditLog,
}: Step5AuditCorrectProps) {
  const prompt3 = buildPrompt3Audit(inputBlock);
  const prompt4 = buildPrompt4Correction();

  return (
    <div className="space-y-6">
      {/* Core Principle Banner */}
      <div className="rounded-2xl border border-indigo-500/30 bg-[#111827] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-4 h-4 text-indigo-300" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-white">
              Regla central: no dar por buena la primera respuesta de la IA
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
              Una respuesta bien redactada puede parecer correcta y aun así consultar{' '}
              <code className="font-mono text-sky-300">_raw</code>, exponer datos personales o inventar cifras. Abre una{' '}
              <strong className="text-slate-100">conversación nueva</strong> en Antigravity, audita tu artefacto contra el DoD y corrige lo encontrado.
            </p>
          </div>
        </div>
      </div>

      {/* 5-Point Inspection Checklist of Typical AI Errors */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">
              Inspección manual · 5 errores típicos de la IA
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Marquen los puntos que verificaron al leer la salida de su artefacto.
            </p>
          </div>
          <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-[#161E2E] border border-white/[0.08] text-slate-300">
            {inspectionChecks.length} / {AI_ERROR_CHECKLIST.length} revisados
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {AI_ERROR_CHECKLIST.map((item) => {
            const checked = inspectionChecks.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleInspection(item.id)}
                className={`w-full flex items-start gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  checked
                    ? 'bg-emerald-500/[0.07] border-emerald-500/30'
                    : 'bg-[#161E2E]/60 border-white/[0.06] hover:border-white/15'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-xs sm:text-sm font-medium text-slate-100">{item.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{item.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prompts 3 & 4 */}
      <div className="space-y-4">
        <CopyBlock
          title={`Prompt 3 · Prueba y auditoría contra el DoD · ${caseTitle}`}
          badge="Chat nuevo"
          description="Ejecuta el artefacto sobre el mismo caso sintético y obliga a la IA a entregar una tabla de auditoría criterio por criterio."
          content={prompt3}
          buttonLabel="Copiar prompt de auditoría"
          primaryButton
          maxHeightClass="max-h-64"
        />

        <CopyBlock
          title="Prompt 4 · Corrección y comparación antes/después"
          badge="Ciclo de mejora"
          description="Corrige todo lo marcado como No o Parcial, ajusta tu Rule/Skill y genera el resumen de 5 líneas para presentar."
          content={prompt4}
          buttonLabel="Copiar prompt de corrección"
          maxHeightClass="max-h-64"
        />
      </div>

      {/* Lightweight localStorage Log */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-slate-100">
              Bitácora rápida · 1 hallazgo que detectamos y corregimos
            </h3>
          </div>
          <span className="text-[11px] font-mono text-emerald-300">
            Se incluye en el resumen del Paso 6
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label
              htmlFor="log-falla"
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              ¿Qué falla concreta pillaron al leer la respuesta de la IA?
            </label>
            <input
              id="log-falla"
              type="text"
              value={auditLog.fallaDetectada}
              onChange={(e) =>
                onChangeAuditLog({ ...auditLog, fallaDetectada: e.target.value })
              }
              placeholder="Ej.: Sugirió consultar la tabla _raw y asumió un umbral de stock mínimo que no estaba en el insumo"
              className="w-full rounded-xl border border-white/10 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="log-correccion"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                ¿Cómo quedó corregido en la segunda corrida?
              </label>
              <input
                id="log-correccion"
                type="text"
                value={auditLog.correccionAplicada}
                onChange={(e) =>
                  onChangeAuditLog({ ...auditLog, correccionAplicada: e.target.value })
                }
                placeholder="Ej.: Usó solo _acc y dejó el umbral faltante en Preguntas abiertas"
                className="w-full rounded-xl border border-white/10 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="log-ajuste"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                ¿Qué regla o paso ajustaron en .agents/?
              </label>
              <input
                id="log-ajuste"
                type="text"
                value={auditLog.ajusteArtefacto}
                onChange={(e) =>
                  onChangeAuditLog({ ...auditLog, ajusteArtefacto: e.target.value })
                }
                placeholder="Ej.: Agregamos límite explícito contra _raw/_stg en dod.md"
                className="w-full rounded-xl border border-white/10 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
