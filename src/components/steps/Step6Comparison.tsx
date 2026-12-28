import { Compass, Presentation, Share2 } from 'lucide-react';
import { TOOL_COMPARISON_ROWS } from '../../data/steps';
import { buildTableSummary } from '../../data/prompts';
import type { AppMode, ArtifactChoice, AuditLogEntry } from '../../data/types';
import { CopyBlock } from '../CopyBlock';

interface Step6ComparisonProps {
  mode: AppMode;
  caseTitle: string;
  taskLine: string;
  artifactChoice: ArtifactChoice;
  auditLog: AuditLogEntry;
}

const PRESENTATION_POINTS = [
  { num: '01', title: 'Problema elegido', desc: 'En 1 frase, qué tarea repetitiva del equipo abordaron.' },
  { num: '02', title: 'Artefacto construido', desc: 'Muestren .agents/rules/ y/o .agents/skills/ y su regla más importante.' },
  { num: '03', title: 'Qué falló al principio', desc: 'La falla concreta del prompt suelto que detectaron leyendo en equipo.' },
  { num: '04', title: 'Antes vs. después', desc: 'Qué cambió en la segunda corrida tras auditar contra el DoD.' },
  { num: '05', title: 'Cómo se comparte', desc: 'Muestren su carpeta completa con la Rule, la Skill y la bitácora.' },
];

export function Step6Comparison({
  mode,
  caseTitle,
  taskLine,
  artifactChoice,
  auditLog,
}: Step6ComparisonProps) {
  const summaryText = buildTableSummary(mode, caseTitle, taskLine, artifactChoice, auditLog);

  return (
    <div className="space-y-6">
      {/* Antigravity vs Claude Code Comparison Table */}
      <div className="rounded-2xl border border-[rgba(142,223,235,0.12)] bg-[#181529] overflow-hidden">
        <div className="px-5 py-4 border-b border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/60 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#25CDE0]" />
            <h2 className="text-sm sm:text-base font-semibold text-[#EDE9E8]">
              Criterio de herramientas · Antigravity vs. Claude Code
            </h2>
          </div>
          <span className="text-xs text-[#B5B0C4]">
            La elección depende de la tarea y el perfil del equipo
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-[rgba(142,223,235,0.12)] text-[11px] uppercase tracking-wider text-[#B5B0C4] bg-[#110F1D]/40">
                <th className="py-3 px-4 font-semibold w-36">Criterio</th>
                <th className="py-3 px-4 font-semibold text-[#B794F4]">
                  Antigravity (App / VS Code)
                </th>
                <th className="py-3 px-4 font-semibold text-[#8EDFEB]">
                  Claude Code · App
                </th>
                <th className="py-3 px-4 font-semibold text-emerald-300">
                  Claude Code · CLI con VS Code
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(142,223,235,0.10)]">
              {TOOL_COMPARISON_ROWS.map((row) => (
                <tr key={row.criterio} className="hover:bg-[#B794F4]/[0.02]">
                  <td className="py-3 px-4 font-semibold text-[#EDE9E8] align-top">
                    {row.criterio}
                  </td>
                  <td className="py-3 px-4 text-[#CFCADA] leading-relaxed align-top">
                    {row.antigravity}
                  </td>
                  <td className="py-3 px-4 text-[#CFCADA] leading-relaxed align-top">
                    {row.claudeApp}
                  </td>
                  <td className="py-3 px-4 text-[#CFCADA] leading-relaxed align-top">
                    {row.claudeCli}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3.5 border-t border-[rgba(142,223,235,0.12)] bg-[#110F1D]/40 text-xs text-[#B5B0C4]">
          Las tres opciones trabajan con instrucciones, reglas y contexto del proyecto. Lo portátil es el criterio y los archivos Markdown de tu carpeta.
        </div>
      </div>

      {/* 2-Minute Table Presentation Guide */}
      <div className="rounded-2xl border border-[rgba(142,223,235,0.12)] bg-[#181529] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Presentation className="w-4 h-4 text-[#B794F4]" />
            <h3 className="text-sm font-semibold text-[#EDE9E8]">
              Guía de presentación de mesa · 2 minutos
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#B5B0C4]">
            <Share2 className="w-3.5 h-3.5 text-emerald-400" />
            Directo al grano · Mostrar antes y después
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {PRESENTATION_POINTS.map((pt) => (
            <div
              key={pt.num}
              className="rounded-xl border border-[rgba(142,223,235,0.10)] bg-[#1E1B33]/60 p-3.5 space-y-1.5"
            >
              <span className="font-mono text-[11px] text-[#B794F4] font-semibold">
                {pt.num}
              </span>
              <h4 className="text-xs font-semibold text-[#EDE9E8]">{pt.title}</h4>
              <p className="text-[11px] text-[#B5B0C4] leading-relaxed">{pt.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Copy Table Summary */}
      <CopyBlock
        title="Resumen listo de tu mesa"
        badge="Markdown"
        description="Compila tu caso, artefacto elegido y el hallazgo registrado en el Paso 5 para compartirlo o leerlo en el cierre."
        content={summaryText}
        buttonLabel="Copiar resumen de mi mesa"
        primaryButton
        maxHeightClass="max-h-72"
      />
    </div>
  );
}
