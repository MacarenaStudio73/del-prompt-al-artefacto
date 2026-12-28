import { Database, Layers, ShieldCheck } from 'lucide-react';
import { DECISION_ROWS } from '../../data/steps';
import { buildPrompt1Baseline, buildPrompt2Interviewer } from '../../data/prompts';
import type { ArtifactChoice } from '../../data/types';
import { CopyBlock } from '../CopyBlock';
import { CommandReferenceCard } from '../CommandReferenceCard';

interface Step4DesignArtifactProps {
  caseTitle: string;
  taskLine: string;
  inputBlock: string;
  typicalFailure: string;
  caseObjective: string;
  caseSourcePath: string;
  artifactChoice: ArtifactChoice;
  onSelectArtifactChoice: (choice: ArtifactChoice) => void;
}

export function Step4DesignArtifact({
  caseTitle,
  taskLine,
  inputBlock,
  typicalFailure,
  caseObjective,
  caseSourcePath,
  artifactChoice,
  onSelectArtifactChoice,
}: Step4DesignArtifactProps) {
  const prompt1 = buildPrompt1Baseline(taskLine, inputBlock);
  const prompt2 = buildPrompt2Interviewer(taskLine, typicalFailure, caseTitle, caseObjective, caseSourcePath);

  return (
    <div className="space-y-6">
      {/* Decision Mini-Guide */}
      <div className="rounded-2xl border border-[rgba(142,223,235,0.12)] bg-[#181529] overflow-hidden">
        <div className="px-5 py-4 border-b border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/60 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#B794F4]" />
            <h2 className="text-sm font-semibold text-[#EDE9E8]">
              Guía de decisión · ¿Rule (DoD), Skill o Agente propio?
            </h2>
          </div>
          <span className="text-xs text-[#B5B0C4]">
            Criterios → Rule · Procedimiento → Skill · Ambos → Agente acotado
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[rgba(142,223,235,0.12)] text-[11px] uppercase tracking-wider text-[#B5B0C4] bg-[#110F1D]/40">
                <th className="py-3 px-4 font-semibold">Pieza</th>
                <th className="py-3 px-4 font-semibold">Qué es</th>
                <th className="py-3 px-4 font-semibold">Cuándo conviene</th>
                <th className="py-3 px-4 font-semibold">Dónde vive</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(142,223,235,0.10)]">
              {DECISION_ROWS.map((row) => (
                <tr key={row.pieza} className="hover:bg-[#B794F4]/[0.02]">
                  <td className="py-3 px-4 font-semibold text-[#EDE9E8] whitespace-nowrap">
                    {row.pieza}
                  </td>
                  <td className="py-3 px-4 text-[#CFCADA] leading-relaxed">{row.queEs}</td>
                  <td className="py-3 px-4 text-[#CFCADA] leading-relaxed">
                    {row.cuandoConviene}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-[#8EDFEB] whitespace-nowrap">
                    {row.dondeVive}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table's chosen artifact selector */}
        <div className="px-5 py-4 border-t border-[rgba(142,223,235,0.12)] bg-[#110F1D]/40 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#CFCADA]">
            Decisión de tu mesa para este taller:
          </span>
          <div className="inline-flex flex-wrap gap-2">
            {(
              [
                { id: 'rule', label: 'Solo Rule (DoD)' },
                { id: 'skill', label: 'Solo Skill' },
                { id: 'ambos', label: 'Rule + Skill (Recomendado)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectArtifactChoice(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  artifactChoice === opt.id
                    ? 'bg-[#48259E]/40 border-[#B794F4]/60 text-[#CDB6F8]'
                    : 'bg-[#1E1B33] border-[rgba(142,223,235,0.12)] text-[#B5B0C4] hover:text-[#E2DEE6]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Data Layer Guardrail Reminder (clean obsidian/sky styling, zero loud yellow boxes) */}
      <div className="rounded-2xl border border-[#25CDE0]/25 bg-[#181529] p-5">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#25CDE0]/15 border border-[#25CDE0]/30 flex items-center justify-center shrink-0 mt-0.5">
            <Database className="w-4 h-4 text-[#25CDE0]" />
          </div>
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-[#EDE9E8]">
                Recordatorio de gobernanza · Estándar de capas de datos
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-[#25CDE0]/15 text-[#8EDFEB] border border-[#25CDE0]/25">
                <ShieldCheck className="w-3 h-3" />
                Regla DoD obligatoria
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="rounded-lg border border-[rgba(142,223,235,0.10)] bg-[#110F1D]/70 px-3 py-2.5">
                <span className="font-mono text-[#8EDFEB] font-semibold">DPO</span>
                <p className="text-[#CFCADA] mt-0.5">
                  Usa capas <code className="text-[#EDE9E8]">_evs</code> y{' '}
                  <code className="text-[#EDE9E8]">_acc</code>.
                </p>
              </div>
              <div className="rounded-lg border border-[rgba(142,223,235,0.10)] bg-[#110F1D]/70 px-3 py-2.5">
                <span className="font-mono text-[#B794F4] font-semibold">DPA / DPC</span>
                <p className="text-[#CFCADA] mt-0.5">
                  Solo <code className="text-[#EDE9E8]">_dtl</code> y{' '}
                  <code className="text-[#EDE9E8]">_acc</code> (consumo final vía{' '}
                  <code className="text-[#EDE9E8]">_acc</code>).
                </p>
              </div>
              <div className="rounded-lg border border-[rgba(142,223,235,0.10)] bg-[#110F1D]/70 px-3 py-2.5">
                <span className="font-mono text-rose-300 font-semibold">Prohibido</span>
                <p className="text-[#CFCADA] mt-0.5">
                  Nunca consumir <code className="text-[#EDE9E8]">_raw</code> ni{' '}
                  <code className="text-[#EDE9E8]">_stg</code> directo, ni exponer PII.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CommandReferenceCard />

      {/* Tailored Prompts from PROMPTS-MESAS.md */}
      <div className="space-y-4">
        <CopyBlock
          title={`Prompt 1 · Baseline (prompt suelto) · ${caseTitle}`}
          badge="Paso 4A"
          description="Ejecútalo primero para obtener la respuesta cruda de la IA y anotar al menos 3 fallas en bitacora-mesa.md."
          content={prompt1}
          buttonLabel="Copiar Prompt 1"
          maxHeightClass="max-h-64"
        />

        <CopyBlock
          title={`Prompt 2 · Entrevistador de artefacto · ${caseTitle}`}
          badge="/plan /grill-me"
          description="Parte con /plan /grill-me: Antigravity te entrevista una pregunta a la vez con una recomendación, propone un plan revisable y recién después crea tu Rule (.agents/rules/dod.md) y/o Skill (.agents/skills/.../SKILL.md). Usa @ menciones para adjuntar las plantillas."
          content={prompt2}
          buttonLabel="Copiar Prompt 2"
          primaryButton
          maxHeightClass="max-h-80"
        />
      </div>
    </div>
  );
}
