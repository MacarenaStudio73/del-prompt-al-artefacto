import { CheckCircle2, FolderKanban, Layers, ShieldCheck, Users } from 'lucide-react';
import type { AppMode } from '../../data/types';

interface Step1ContextProps {
  mode: AppMode;
}

export function Step1Context({ mode }: Step1ContextProps) {
  return (
    <div className="space-y-6">
      {/* Hero Objective Card */}
      <div className="rounded-2xl border border-[rgba(142,223,235,0.12)] bg-[#181529] p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-[#B794F4]/15 text-[#B794F4] border border-[#B794F4]/25">
            OBJETIVO DE LA SESIÓN
          </span>
          <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono text-[#B5B0C4] bg-[#B794F4]/[0.04] border border-[rgba(142,223,235,0.10)]">
            {mode === 'demo' ? 'EJEMPLO RESUELTO · COMERCIAL SUR' : 'TALLER PRÁCTICO · 120 MIN'}
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-semibold text-[#EDE9E8] tracking-tight leading-snug">
          Pasar de un prompt suelto a un artefacto reutilizable, auditando siempre la primera respuesta
        </h2>
        <p className="text-sm text-[#CFCADA] mt-3 leading-relaxed max-w-3xl">
          Hoy tomamos una tarea repetitiva real de su equipo (con datos 100% sintéticos), la convertimos en una{' '}
          <strong className="text-[#EDE9E8]">Rule (DoD)</strong>, una{' '}
          <strong className="text-[#EDE9E8]">Skill</strong> o ambas dentro de una carpeta local, y practicamos el ciclo obligatorio:{' '}
          <span className="text-[#8EDFEB] font-medium">generar, leer críticamente y corregir</span>.
        </p>
      </div>

      {/* 3-Check Readiness Grid */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B5B0C4] mb-3">
          Chequeo de mesa antes de partir
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/70 p-4 space-y-2">
            <div className="flex items-center gap-2 text-[#B794F4]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <h4 className="text-sm font-semibold text-[#EDE9E8]">1. Antigravity abierto</h4>
            </div>
            <p className="text-xs text-[#B5B0C4] leading-relaxed">
              Basta con un computador por mesa con Antigravity (app o extensión en VS Code) respondiendo en el chat.
            </p>
          </div>

          <div className="rounded-xl border border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/70 p-4 space-y-2">
            <div className="flex items-center gap-2 text-[#8EDFEB]">
              <FolderKanban className="w-4 h-4 shrink-0" />
              <h4 className="text-sm font-semibold text-[#EDE9E8]">2. Carpeta local lista</h4>
            </div>
            <p className="text-xs text-[#B5B0C4] leading-relaxed">
              Crea una carpeta local vacía en tu computador; en el Paso 3 generamos la estructura .agents/ y los archivos en 1 clic.
            </p>
          </div>

          <div className="rounded-xl border border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/70 p-4 space-y-2">
            <div className="flex items-center gap-2 text-emerald-300">
              <Users className="w-4 h-4 shrink-0" />
              <h4 className="text-sm font-semibold text-[#EDE9E8]">3. Equipo alineado</h4>
            </div>
            <p className="text-xs text-[#B5B0C4] leading-relaxed">
              Una persona conduce el teclado y el resto aporta el criterio del dominio y audita cada salida de la IA.
            </p>
          </div>
        </div>
      </div>

      {/* What they leave with today */}
      <div className="rounded-2xl border border-[rgba(142,223,235,0.12)] bg-[#181529] p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-[#EDE9E8] mb-4">
          ¿Qué artefacto concreto se llevan hoy?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[rgba(142,223,235,0.10)] bg-[#110F1D]/70 p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-[#B794F4]" />
              <span className="font-mono text-xs text-[#B794F4]">.agents/rules/dod.md</span>
            </div>
            <p className="text-xs text-[#CFCADA] leading-relaxed">
              Una <strong className="text-[#EDE9E8]">Rule con su Definition of Done</strong>: criterios verificables y límites que el agente respeta siempre.
            </p>
          </div>

          <div className="rounded-xl border border-[rgba(142,223,235,0.10)] bg-[#110F1D]/70 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 text-[#25CDE0]" />
              <span className="font-mono text-xs text-[#8EDFEB]">.agents/skills/.../SKILL.md</span>
            </div>
            <p className="text-xs text-[#CFCADA] leading-relaxed">
              Una <strong className="text-[#EDE9E8]">Skill repetible</strong> con insumos obligatorios, pasos claros, formato de salida y checklist.
            </p>
          </div>

          <div className="rounded-xl border border-[rgba(142,223,235,0.10)] bg-[#110F1D]/70 p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="font-mono text-xs text-emerald-300">bitacora-mesa.md</span>
            </div>
            <p className="text-xs text-[#CFCADA] leading-relaxed">
              Evidencia real del <strong className="text-[#EDE9E8]">antes vs. después</strong>: qué falló en la primera respuesta y cómo mejoró tras auditar y corregir.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
