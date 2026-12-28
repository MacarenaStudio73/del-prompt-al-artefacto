import { Database, Layers, ShieldCheck } from 'lucide-react';
import { DECISION_ROWS } from '../../data/steps';
import { buildPrompt1Baseline, buildPrompt2Interviewer } from '../../data/prompts';
import type { ArtifactChoice } from '../../data/types';
import { CopyBlock } from '../CopyBlock';

interface Step4DesignArtifactProps {
  caseTitle: string;
  taskLine: string;
  inputBlock: string;
  typicalFailure: string;
  artifactChoice: ArtifactChoice;
  onSelectArtifactChoice: (choice: ArtifactChoice) => void;
}

export function Step4DesignArtifact({
  caseTitle,
  taskLine,
  inputBlock,
  typicalFailure,
  artifactChoice,
  onSelectArtifactChoice,
}: Step4DesignArtifactProps) {
  const prompt1 = buildPrompt1Baseline(taskLine, inputBlock);
  const prompt2 = buildPrompt2Interviewer(taskLine, typicalFailure);

  return (
    <div className="space-y-6">
      {/* Decision Mini-Guide */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#111827] overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.08] bg-[#161E2E]/60 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold text-slate-100">
              Guía de decisión · ¿Rule (DoD), Skill o Agente propio?
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Criterios → Rule · Procedimiento → Skill · Ambos → Agente acotado
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/[0.08] text-[11px] uppercase tracking-wider text-slate-400 bg-[#0B0F17]/40">
                <th className="py-3 px-4 font-semibold">Pieza</th>
                <th className="py-3 px-4 font-semibold">Qué es</th>
                <th className="py-3 px-4 font-semibold">Cuándo conviene</th>
                <th className="py-3 px-4 font-semibold">Dónde vive</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {DECISION_ROWS.map((row) => (
                <tr key={row.pieza} className="hover:bg-white/[0.02]">
                  <td className="py-3 px-4 font-semibold text-slate-100 whitespace-nowrap">
                    {row.pieza}
                  </td>
                  <td className="py-3 px-4 text-slate-300 leading-relaxed">{row.queEs}</td>
                  <td className="py-3 px-4 text-slate-300 leading-relaxed">
                    {row.cuandoConviene}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-sky-300 whitespace-nowrap">
                    {row.dondeVive}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table's chosen artifact selector */}
        <div className="px-5 py-4 border-t border-white/[0.08] bg-[#0B0F17]/40 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-300">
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
                    ? 'bg-indigo-600/25 border-indigo-500/60 text-indigo-200'
                    : 'bg-[#161E2E] border-white/[0.08] text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Data Layer Guardrail Reminder (clean obsidian/sky styling, zero loud yellow boxes) */}
      <div className="rounded-2xl border border-sky-500/25 bg-[#111827] p-5">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center shrink-0 mt-0.5">
            <Database className="w-4 h-4 text-sky-400" />
          </div>
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-slate-100">
                Recordatorio de gobernanza · Estándar de capas de datos
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-sky-500/15 text-sky-300 border border-sky-500/25">
                <ShieldCheck className="w-3 h-3" />
                Regla DoD obligatoria
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="rounded-lg border border-white/[0.06] bg-[#0B0F17]/70 px-3 py-2.5">
                <span className="font-mono text-sky-300 font-semibold">DPO</span>
                <p className="text-slate-300 mt-0.5">
                  Usa capas <code className="text-slate-100">_evs</code> y{' '}
                  <code className="text-slate-100">_acc</code>.
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#0B0F17]/70 px-3 py-2.5">
                <span className="font-mono text-indigo-300 font-semibold">DPA / DPC</span>
                <p className="text-slate-300 mt-0.5">
                  Solo <code className="text-slate-100">_dtl</code> y{' '}
                  <code className="text-slate-100">_acc</code> (consumo final vía{' '}
                  <code className="text-slate-100">_acc</code>).
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#0B0F17]/70 px-3 py-2.5">
                <span className="font-mono text-rose-300 font-semibold">Prohibido</span>
                <p className="text-slate-300 mt-0.5">
                  Nunca consumir <code className="text-slate-100">_raw</code> ni{' '}
                  <code className="text-slate-100">_stg</code> directo, ni exponer PII.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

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
          badge="Paso 4B"
          description="Antigravity te hará 5 preguntas una por una y creará tu Rule (.agents/rules/dod.md) y/o Skill (.agents/skills/.../SKILL.md)."
          content={prompt2}
          buttonLabel="Copiar Prompt 2"
          primaryButton
          maxHeightClass="max-h-80"
        />
      </div>
    </div>
  );
}
