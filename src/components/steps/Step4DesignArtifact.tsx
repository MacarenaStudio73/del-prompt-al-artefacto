import {
  CheckCircle2,
  CheckSquare,
  Database,
  Layers,
  Lock,
  PenLine,
  ShieldAlert,
  ShieldCheck,
  Square,
  Unlock,
} from 'lucide-react';
import { DEMO_CASE, WORKSHOP_CASES } from '../../data/cases';
import { DECISION_ROWS } from '../../data/steps';
import { buildPrompt1Baseline, buildPrompt2Interviewer } from '../../data/prompts';
import type { AppMode, ArtifactChoice, CaseId } from '../../data/types';
import { CopyBlock } from '../CopyBlock';
import { CommandReferenceCard } from '../CommandReferenceCard';

const MIN_HYPOTHESIS_LENGTH = 15;

const DEMO_HYPOTHESIS =
  'La primera respuesta siguió el pedido al pie de la letra: consultó la tabla _raw con rut_cliente y correo_cliente, y no definió período, grano ni qué significa "más vendidos" o "sin stock".';

interface Step4DesignArtifactProps {
  mode: AppMode;
  selectedCaseId: Exclude<CaseId, 'demo-comercial-sur'>;
  baselineHypothesis: string;
  onChangeBaselineHypothesis: (value: string) => void;
  baselineChecked: boolean;
  onToggleBaselineDone: () => void;
  diagnosisRevealed: boolean;
  onRevealDiagnosis: () => void;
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
  mode,
  selectedCaseId,
  baselineHypothesis,
  onChangeBaselineHypothesis,
  baselineChecked,
  onToggleBaselineDone,
  diagnosisRevealed,
  onRevealDiagnosis,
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

  const isDemo = mode === 'demo';
  const isCustomCase = selectedCaseId === 'caso-propio';
  const presetCase = WORKSHOP_CASES.find((c) => c.id === selectedCaseId);
  const officialTraps = isDemo ? DEMO_CASE.traps : (presetCase?.traps ?? []);
  const caseCode = isDemo ? 'EJEMPLO' : (presetCase?.code ?? '');

  const hypothesisLength = baselineHypothesis.trim().length;
  const hypothesisReady = hypothesisLength >= MIN_HYPOTHESIS_LENGTH;
  const canReveal = baselineChecked && hypothesisReady;
  // El diagnóstico solo se muestra si fue desbloqueado y las condiciones siguen cumpliéndose.
  const diagnosisUnlocked = isDemo || (!isCustomCase && diagnosisRevealed && canReveal);

  // Si la mesa escribió su hipótesis, se inyecta en el Prompt 2 en lugar del marcador.
  const prompt2Failures = baselineHypothesis.trim() || typicalFailure;
  const prompt2 = buildPrompt2Interviewer(
    taskLine,
    prompt2Failures,
    caseTitle,
    caseObjective,
    caseSourcePath
  );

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

        {/* Hipótesis tras el baseline */}
        <div className="rounded-2xl border border-[#FF299C]/30 bg-[#181529] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#EDE9E8]">Tu hipótesis tras el baseline</h3>
              <p className="text-xs text-[#B5B0C4] mt-0.5 leading-relaxed">
                Antes de ver el diagnóstico del caso, registren con sus propias palabras qué falló en la primera respuesta de Antigravity.
              </p>
            </div>
            <span className="text-[11px] font-mono text-emerald-300">Guardado automático local</span>
          </div>

          {!isDemo && (
            <button
              type="button"
              role="checkbox"
              aria-checked={baselineChecked}
              onClick={onToggleBaselineDone}
              className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                baselineChecked
                  ? 'bg-emerald-500/[0.07] border-emerald-500/30 text-[#EDE9E8]'
                  : 'bg-[#1E1B33]/60 border-[rgba(142,223,235,0.10)] hover:border-[#FF299C]/40 text-[#CFCADA]'
              }`}
            >
              {baselineChecked ? (
                <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <Square className="w-4 h-4 text-[#8E89A3] shrink-0 mt-0.5" />
              )}
              <span className="text-xs sm:text-sm leading-relaxed">
                <strong className="font-semibold">1.</strong> Ya ejecuté el Prompt 1 (Baseline) y guardé la primera respuesta.
              </span>
            </button>
          )}

          <div>
            <label htmlFor="baseline-hypothesis" className="block text-xs font-medium text-[#E2DEE6] mb-1.5">
              {isDemo ? 'Hipótesis de ejemplo' : '2.'} Tu hipótesis: ¿qué falló en la primera respuesta?
            </label>
            <textarea
              id="baseline-hypothesis"
              rows={4}
              value={isDemo ? DEMO_HYPOTHESIS : baselineHypothesis}
              readOnly={isDemo}
              onChange={(e) => onChangeBaselineHypothesis(e.target.value)}
              placeholder="Anota las 2 o 3 fallas que detectaste en la primera respuesta (ej. capa de datos, datos sensibles, vacíos sin preguntar)..."
              className="w-full rounded-xl border border-[rgba(183,148,244,0.18)] bg-[#110F1D] px-3.5 py-2.5 text-sm text-[#EDE9E8] placeholder:text-[#8E89A3] focus:outline-none focus:border-[#FF299C] leading-relaxed"
            />
            {!isDemo && (
              <p className="text-[11px] text-[#B5B0C4] mt-1.5">
                {hypothesisReady
                  ? 'Hipótesis registrada. Se copiará automáticamente dentro del Prompt 2.'
                  : `Escribe al menos ${MIN_HYPOTHESIS_LENGTH} caracteres (${hypothesisLength}/${MIN_HYPOTHESIS_LENGTH}). Lo que escribas se copiará automáticamente dentro del Prompt 2.`}
              </p>
            )}
          </div>
        </div>

        {/* Diagnóstico oficial del caso */}
        {isCustomCase && !isDemo ? (
          <div className="rounded-2xl border border-[rgba(142,223,235,0.12)] bg-[#181529] p-5">
            <div className="flex items-center gap-2 mb-1.5">
              <PenLine className="w-4 h-4 text-[#B794F4]" />
              <h3 className="text-sm font-semibold text-[#EDE9E8]">Diagnóstico de tu caso propio</h3>
            </div>
            <p className="text-xs text-[#CFCADA] leading-relaxed">
              Tu caso propio no tiene un diagnóstico precargado: el diagnóstico son las fallas que tu mesa observó en la primera respuesta, más el error típico que anotaron en el Paso 2. Compárenlos con la tabla de patrones frecuentes y llévenlos al Prompt 2.
            </p>
          </div>
        ) : (
          <div
            className={`rounded-2xl border p-5 sm:p-6 ${
              diagnosisUnlocked
                ? 'border-[#B794F4]/40 bg-[#181529]'
                : 'border-[rgba(142,223,235,0.12)] bg-[#181529]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                {diagnosisUnlocked ? (
                  <ShieldAlert className="w-4 h-4 text-[#B794F4]" />
                ) : (
                  <Lock className="w-4 h-4 text-[#8E89A3]" />
                )}
                <h3 className="text-sm font-semibold text-[#EDE9E8]">
                  {isDemo
                    ? 'Diagnóstico oficial del ejemplo · Comercial Sur'
                    : 'Diagnóstico oficial del caso (se desbloquea al formular tu hipótesis)'}
                </h3>
              </div>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono border ${
                  diagnosisUnlocked
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                    : 'bg-[#1E1B33] border-[rgba(142,223,235,0.12)] text-[#B5B0C4]'
                }`}
              >
                {diagnosisUnlocked ? 'Desbloqueado' : 'Bloqueado'}
              </span>
            </div>

            {diagnosisUnlocked ? (
              <div className="space-y-3">
                <p className="text-xs text-[#B5B0C4] leading-relaxed">
                  Comparen su hipótesis con las trampas oficiales de {isDemo ? 'este ejemplo' : caseCode}. Si alguna no estaba en su lista, súmenla antes de diseñar el artefacto.
                </p>
                <ul className="space-y-2 text-xs text-[#CFCADA]">
                  {officialTraps.map((trap) => (
                    <li key={trap} className="flex items-start gap-2">
                      <span className="text-[#FF299C] mt-0.5">•</span>
                      <span className="leading-relaxed">{trap}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl border border-[rgba(142,223,235,0.10)] bg-[#110F1D]/70 px-3.5 py-3">
                  <p className="text-[11px] uppercase tracking-wider text-[#8EDFEB] font-semibold mb-1">
                    {isDemo ? 'Hipótesis de ejemplo' : 'Tu hipótesis'}
                  </p>
                  <p className="text-xs text-[#CFCADA] whitespace-pre-wrap leading-relaxed">
                    {isDemo ? DEMO_HYPOTHESIS : baselineHypothesis.trim()}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-[#B5B0C4] leading-relaxed">
                  Para no adelantar la respuesta, el diagnóstico se revela solo después de correr el baseline y escribir su propia hipótesis.
                </p>
                <ol className="space-y-1.5 text-xs">
                  <li className={`flex items-center gap-2 ${baselineChecked ? 'text-emerald-300' : 'text-[#CFCADA]'}`}>
                    {baselineChecked ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5 text-[#8E89A3]" />}
                    Marca “Ya ejecuté el Prompt 1 (Baseline)”.
                  </li>
                  <li className={`flex items-center gap-2 ${hypothesisReady ? 'text-emerald-300' : 'text-[#CFCADA]'}`}>
                    {hypothesisReady ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5 text-[#8E89A3]" />}
                    Escribe tu hipótesis (mínimo {MIN_HYPOTHESIS_LENGTH} caracteres).
                  </li>
                </ol>
                <button
                  type="button"
                  onClick={onRevealDiagnosis}
                  disabled={!canReveal}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                    canReveal
                      ? 'bg-[#FF299C] border-[#FF299C] text-white hover:bg-[#FF4DAE] cursor-pointer shadow-[0_0_18px_rgba(255,41,156,0.35)]'
                      : 'bg-[#1E1B33] border-[rgba(142,223,235,0.12)] text-[#6B6685] cursor-not-allowed'
                  }`}
                >
                  {canReveal ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  Desbloquear diagnóstico del caso
                </button>
              </div>
            )}
          </div>
        )}

        <CopyBlock
          title={`Prompt 2 · Entrevistador de artefacto · ${caseTitle}`}
          badge="/plan /grill-me"
          description={baselineHypothesis.trim() && !isDemo ? 'Tu hipótesis del baseline ya viene incluida en este prompt. Parte con /plan /grill-me:' : 'Parte con /plan /grill-me: Antigravity te entrevista una pregunta a la vez con una recomendación, propone un plan revisable y recién después crea tu Rule (.agents/rules/dod.md) y/o Skill (.agents/skills/.../SKILL.md). Usa @ menciones para adjuntar las plantillas.'}
          content={prompt2}
          buttonLabel="Copiar Prompt 2"
          primaryButton
          maxHeightClass="max-h-80"
        />
      </div>
    </div>
  );
}
