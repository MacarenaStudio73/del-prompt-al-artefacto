import { Command } from 'lucide-react';

export const ANTIGRAVITY_COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/grill-me', desc: 'Te entrevista una pregunta a la vez (con recomendación) para destapar supuestos antes de construir.' },
  { cmd: '/plan', desc: 'Explora tu carpeta y arma un plan revisable antes de editar archivos (combinable: /plan /grill-me).' },
  { cmd: '/diff', desc: 'Revisa en detalle los cambios propuestos antes de aceptarlos.' },
  { cmd: '/learn', desc: 'Convierte una corrección o aprendizaje de la sesión en una Rule o Skill reutilizable.' },
  { cmd: '/btw', desc: 'Hace una pregunta rápida al margen sin interrumpir ni ensuciar la tarea actual.' },
  { cmd: '/context · /compact', desc: 'Revisa el uso de contexto y compacta la conversación cuando se alarga.' },
  { cmd: '/antigravity-guide', desc: 'Consulta la documentación oficial de Antigravity directo en el chat.' },
  { cmd: '@ menciones', desc: 'Adjunta archivos, carpetas o reglas directamente al prompt.' },
];

export function CommandReferenceCard({ compact = false }: { compact?: boolean }) {
  return (
    <section className="rounded-2xl border border-[rgba(142,223,235,0.12)] bg-[#181529] overflow-hidden">
      <div className="px-5 py-3.5 border-b border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/60 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Command className="w-4 h-4 text-[#25CDE0]" />
          <h3 className="text-sm font-semibold text-[#EDE9E8]">Comandos clave de Antigravity</h3>
        </div>
        {!compact && (
          <span className="text-xs text-[#B5B0C4]">Escríbelos en el chat del agente</span>
        )}
      </div>
      <ul className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-px bg-[rgba(142,223,235,0.08)]`}>
        {ANTIGRAVITY_COMMANDS.map((item) => (
          <li key={item.cmd} className="bg-[#181529] px-4 py-3 flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
            <code className="font-mono text-xs text-[#8EDFEB] shrink-0 sm:min-w-[150px] pt-0.5">{item.cmd}</code>
            <span className="text-xs text-[#CFCADA] leading-relaxed">{item.desc}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
