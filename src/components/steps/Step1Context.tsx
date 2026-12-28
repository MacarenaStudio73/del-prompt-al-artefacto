import { CheckCircle2, FolderKanban, Layers, ShieldCheck, Users } from 'lucide-react';
import type { AppMode } from '../../data/types';

interface Step1ContextProps {
  mode: AppMode;
}

export function Step1Context({ mode }: Step1ContextProps) {
  return (
    <div className="space-y-6">
      {/* Hero Objective Card */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#111827] p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
            OBJETIVO DE LA SESIÓN
          </span>
          <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono text-slate-400 bg-white/[0.04] border border-white/[0.06]">
            {mode === 'demo' ? 'DEMO DOCENTE · 10–12 MIN' : 'TALLER PRÁCTICO · 120 MIN'}
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight leading-snug">
          Pasar de un prompt suelto a un artefacto reutilizable, auditando siempre la primera respuesta
        </h2>
        <p className="text-sm text-slate-300 mt-3 leading-relaxed max-w-3xl">
          Hoy tomamos una tarea repetitiva real de su equipo (con datos 100% sintéticos), la convertimos en una{' '}
          <strong className="text-slate-100">Rule (DoD)</strong>, una{' '}
          <strong className="text-slate-100">Skill</strong> o ambas dentro de una carpeta local, y practicamos el ciclo obligatorio:{' '}
          <span className="text-sky-300 font-medium">generar, leer críticamente y corregir</span>.
        </p>
      </div>

      {/* 3-Check Readiness Grid */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
          Chequeo de mesa antes de partir
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-white/[0.08] bg-[#161E2E]/70 p-4 space-y-2">
            <div className="flex items-center gap-2 text-indigo-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <h4 className="text-sm font-semibold text-slate-100">1. Antigravity abierto</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Basta con un computador por mesa con Antigravity (app o extensión en VS Code) respondiendo en el chat.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#161E2E]/70 p-4 space-y-2">
            <div className="flex items-center gap-2 text-sky-300">
              <FolderKanban className="w-4 h-4 shrink-0" />
              <h4 className="text-sm font-semibold text-slate-100">2. Carpeta local lista</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Crea una carpeta local vacía en tu computador; en el Paso 3 generamos la estructura .agents/ y los archivos en 1 clic.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#161E2E]/70 p-4 space-y-2">
            <div className="flex items-center gap-2 text-emerald-300">
              <Users className="w-4 h-4 shrink-0" />
              <h4 className="text-sm font-semibold text-slate-100">3. Equipo alineado</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Una persona conduce el teclado y el resto aporta el criterio del dominio y audita cada salida de la IA.
            </p>
          </div>
        </div>
      </div>

      {/* What they leave with today */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-slate-100 mb-4">
          ¿Qué artefacto concreto se llevan hoy?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-white/[0.06] bg-[#0B0F17]/70 p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span className="font-mono text-xs text-indigo-300">.agents/rules/dod.md</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Una <strong className="text-slate-100">Rule con su Definition of Done</strong>: criterios verificables y límites que el agente respeta siempre.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-[#0B0F17]/70 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 text-sky-400" />
              <span className="font-mono text-xs text-sky-300">.agents/skills/.../SKILL.md</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Una <strong className="text-slate-100">Skill repetible</strong> con insumos obligatorios, pasos claros, formato de salida y checklist.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-[#0B0F17]/70 p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="font-mono text-xs text-emerald-300">bitacora-mesa.md</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Evidencia real del <strong className="text-slate-100">antes vs. después</strong>: qué falló en la primera respuesta y cómo mejoró tras auditar y corregir.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
