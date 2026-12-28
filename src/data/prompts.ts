import type { AppMode, ArtifactChoice, AuditLogEntry, CaseId, CustomCaseInput } from './types';
import { DEMO_CASE, WORKSHOP_CASES, toBaselineInput } from './cases';
import { KIT_FILES } from './kitFiles';

export function resolveCaseContext(
  mode: AppMode,
  selectedCaseId: Exclude<CaseId, 'demo-comercial-sur'>,
  customCase: CustomCaseInput
): {
  title: string;
  taskLine: string;
  inputBlock: string;
  objective: string;
  sourcePath: string;
} {
  if (mode === 'demo') {
    return {
      title: DEMO_CASE.title,
      taskLine: 'Generar el reporte operativo semanal de Comercial Sur (más vendidos y bajo stock mínimo)',
      inputBlock: DEMO_CASE.fullContent,
      objective: DEMO_CASE.shortDesc,
      sourcePath: DEMO_CASE.sourcePath,
    };
  }

  if (selectedCaseId === 'caso-propio') {
    const tarea =
      customCase.tarea.trim() ||
      '<describe en una frase la tarea repetitiva de tu mesa>';
    const insumo =
      customCase.insumoSintetico.trim() ||
      '<pega aquí tu insumo 100% sintético, sin datos reales ni personales>';
    const falla = customCase.fallaTipica.trim();
    return {
      title: 'Caso propio de la mesa',
      taskLine: tarea,
      objective: tarea,
      sourcePath: '',
      inputBlock: falla
        ? `Insumo sintético:
${insumo}

Falla típica que queremos evitar:
${falla}`
        : insumo,
    };
  }

  const found = WORKSHOP_CASES.find((c) => c.id === selectedCaseId) ?? WORKSHOP_CASES[0];
  return {
    title: `${found.code} · ${found.title}`,
    taskLine: found.title,
    // Sin las secciones que adelantan el diagnóstico: la primera corrida debe poder fallar.
    inputBlock: toBaselineInput(found.fullContent),
    objective: found.shortDesc,
    sourcePath: found.sourcePath,
  };
}

export function buildScaffoldPrompt(caseTitle: string): string {
  const dodTemplate = KIT_FILES.find((f) => f.id === 'dod-plantilla')?.content ?? '';
  const skillTemplate = KIT_FILES.find((f) => f.id === 'skill-plantilla')?.content ?? '';
  const dataPlaceholder = [
    '# Insumo sintético de la mesa',
    '',
    'Esta carpeta data/ es el lugar para los insumos sintéticos del taller.',
    '',
    '- Guarda aquí cualquier muestra sintética de prueba: CSV, JSON, Markdown o texto.',
    '- Usa solo datos ficticios: cero datos reales y cero datos personales (sin nombres reales, RUTs, correos ni secretos).',
    '- Referencia estos archivos en tu Skill o en el chat con @data/... (por ejemplo, @data/insumo-sintetico.md).',
    '',
    'Puedes reemplazar este contenido por el insumo sintético de tu mesa o agregar otros archivos dentro de data/.',
  ].join('\n');

  return `Necesito preparar mi espacio de trabajo local para el taller "Del prompt al artefacto" (Sesión 04).

Crea dentro de esta carpeta raíz la siguiente estructura de directorios y archivos exactos:
1. .agents/rules/dod-plantilla.md
2. .agents/skills/mi-artefacto/SKILL.md
3. data/insumo-sintetico.md (dentro de la carpeta dedicada data/, para los insumos sintéticos de la mesa)
4. bitacora-mesa.md (archivo vacío con el título "# Bitácora de mesa · ${caseTitle}" y las secciones: "## Antes · primera respuesta", "## Fallas detectadas", "## Después · primera corrida del artefacto" y "## Versión corregida y aprendizajes")

Usa exactamente este contenido para .agents/rules/dod-plantilla.md:
\`\`\`\`markdown
${dodTemplate}
\`\`\`\`

Usa exactamente este contenido para .agents/skills/mi-artefacto/SKILL.md:
\`\`\`\`markdown
${skillTemplate}
\`\`\`\`

Usa exactamente este contenido para data/insumo-sintetico.md:
\`\`\`\`markdown
${dataPlaceholder}
\`\`\`\`

Al terminar, muéstrame el árbol de archivos creados para confirmar que todo quedó listo.`;
}

export function buildPrompt1Baseline(taskLine: string, inputBlock: string): string {
  return `Olvida por un momento cualquier regla o archivo de esta carpeta y responde como lo harías con un pedido normal.

Tarea: ${taskLine}
Insumo:
${inputBlock}

Entrégame el resultado.`;
}

export function buildPrompt2Interviewer(
  taskLine: string,
  typicalFailure: string,
  caseTitle: string,
  caseObjective: string,
  caseSourcePath: string
): string {
  const fallaText =
    typicalFailure.trim() ||
    '<pega aquí las 3 o más fallas que encontraron en la primera respuesta del Prompt 1>';

  const sourceLine = caseSourcePath
    ? `Insumo sintético del caso: ${caseSourcePath} (si no está en esta carpeta, usa el insumo que pegamos en el Prompt 1).`
    : 'Insumo sintético del caso: el que pegamos en el Prompt 1 (caso propio de la mesa, sin datos reales).';

  return `/plan /grill-me

Quiero convertir una tarea repetitiva de mi equipo en un artefacto reutilizable dentro de esta carpeta.

Caso activo: ${caseTitle}. Objetivo: ${caseObjective}
${sourceLine}
Archivos de insumo sintético: viven en la carpeta data/ de esta carpeta de trabajo (por ejemplo, data/insumo-sintetico.md o cualquier archivo que la mesa haya dejado en data/). Si la Skill necesita leer un insumo, debe referenciarlo desde data/ (por ejemplo, @data/insumo-sintetico.md).

Mi tarea: ${taskLine}
Fallas que encontré en la primera respuesta de la IA:
${fallaText}

Entrevístame con /grill-me: hazme UNA pregunta a la vez, propón tu respuesta recomendada en cada una y espera mi respuesta antes de pasar a la siguiente. Cubre al menos estos puntos:
1. ¿Cuál es la tarea exacta y quién usa el resultado?
2. ¿Qué insumo recibe normalmente y qué datos nunca debe usar o mostrar?
3. ¿Qué pasos sigue hoy una persona experta para hacerla bien?
4. ¿Cómo se ve un resultado "terminado y correcto"? (formato, secciones, criterios obligatorios)
5. ¿Qué errores o límites no se pueden aceptar nunca?

Cuando terminemos la entrevista:
- Recomiéndame qué conviene construir y por qué:
  a) solo una Rule de DoD en .agents/rules/dod.md (cuando lo que falta son criterios y límites que aplican siempre),
  b) solo una Skill en .agents/skills/<nombre-corto-de-la-tarea>/SKILL.md (cuando lo que falta es un procedimiento repetible con pasos y formato de salida),
  c) ambas (cuando faltan criterios permanentes y además un procedimiento).
- Con /plan, muéstrame un plan revisable de los archivos que vas a crear o modificar antes de tocar nada.
- Espera mi confirmación.
- Luego crea los archivos en esas rutas. La Rule debe partir con el frontmatter:
  ---
  trigger: always_on
  ---
  La Skill debe partir con frontmatter YAML con name y description, y tener secciones de entradas, pasos, formato de salida y checklist de verificación.
- Usa como base las plantillas @.agents/rules/dod-plantilla.md y @.agents/skills/mi-artefacto/SKILL.md.
- No incluyas datos reales ni datos personales. Usa solo datos sintéticos.
- Al final, muéstrame la lista de archivos creados.`;
}

export function buildPrompt3Audit(inputBlock: string): string {
  return `Usa el artefacto de esta carpeta: aplica la Rule .agents/rules/dod.md y la Skill .agents/skills/<nombre-de-tu-tarea>/SKILL.md (usa las que existan).

Ejecuta la tarea con este insumo:
${inputBlock}

Luego, en la misma respuesta, agrega una sección llamada "Auditoría contra el DoD" con una tabla:
| # | Criterio del DoD | ¿Cumple? (Sí / No / Parcial) | Evidencia en la salida | Qué falta corregir |

Revisa cada criterio de .agents/rules/dod.md uno por uno. Sé estricto: no marques "Sí" cuando no haya evidencia visible en la salida.
No corrijas todavía; solo entrega el resultado y la auditoría.`;
}

export function buildPrompt4Correction(): string {
  return `Toma la auditoría contra el DoD de tu respuesta anterior.
Corrige el resultado para que cumpla TODOS los criterios marcados como "No" o "Parcial", sin inventar datos que no estén en el insumo. Cuando falte información, decláralo como supuesto o como pregunta abierta.

Cuando alguna falla venga de que el DoD o la Skill estaban ambiguos o incompletos, propón el ajuste exacto al archivo correspondiente y aplícalo.

Después vuelve a auditar la versión corregida con la misma tabla.

Finalmente, escribe un resumen de exactamente 5 líneas para presentar a la sala:
1. Problema elegido:
2. Artefacto construido (Rule, Skill o ambos) y su regla clave:
3. Qué falló en la primera respuesta del prompt suelto:
4. Qué cambió en la versión corregida:
5. Qué aprendimos al leer críticamente la respuesta de la IA:`;
}

export function buildTableSummary(
  mode: AppMode,
  caseTitle: string,
  taskLine: string,
  artifactChoice: ArtifactChoice,
  auditLog: AuditLogEntry
): string {
  const artifactLabel =
    artifactChoice === 'rule'
      ? 'Rule / DoD (.agents/rules/dod.md)'
      : artifactChoice === 'skill'
        ? 'Skill (.agents/skills/<tarea>/SKILL.md)'
        : 'Rule (DoD) + Skill (.agents/)';

  // En el ejemplo resuelto, si la mesa no escribió sus hallazgos, mostramos los del caso Comercial Sur.
  const isExample = mode === 'demo';
  const fallback = (solved: string) =>
    isExample ? solved : '(pendiente de completar en Paso 5)';

  const falla =
    auditLog.fallaDetectada.trim() ||
    fallback(
      'El prompt suelto siguió la solicitud al pie de la letra: consultó comercial_sur_ventas_raw e incluyó rut_cliente y correo_cliente, y no definió período, grano ni qué significa "más vendidos" o "sin stock".'
    );
  const correccion =
    auditLog.correccionAplicada.trim() ||
    fallback(
      'La segunda corrida usó solo comercial_sur_ventas_acc y comercial_sur_inventario_acc, rechazó _raw y los datos personales avisándolo en los supuestos, y declaró período y grano (tienda y producto).'
    );
  const ajuste =
    auditLog.ajusteArtefacto.trim() ||
    fallback(
      'La Rule .agents/rules/dod.md y la Skill reporte-operativo definen "más vendidos" por unidades_vendidas y "sin stock" como stock_unidades < stock_minimo, prohíben _raw/_stg y datos personales, y exigen documentar los supuestos.'
    );

  return `# Resumen de mesa · Sesión 04 · Del prompt al artefacto

- **Modalidad:** ${mode === 'demo' ? 'Ejemplo resuelto (Comercial Sur)' : 'Tu mesa (Taller)'}
- **Caso elegido:** ${caseTitle}
- **Tarea acotada:** ${taskLine}
- **Artefacto construido:** ${artifactLabel}

## Hallazgo de lectura crítica (Antes → Después)
- **Falla detectada en la primera respuesta:** ${falla}
- **Corrección aplicada en la segunda corrida:** ${correccion}
- **Ajuste incorporado en el artefacto (.agents/):** ${ajuste}

## Guion de presentación (2 minutos)
1. **Problema elegido:** ${taskLine}
2. **Artefacto y regla clave:** ${artifactLabel}
3. **Qué falló al principio:** ${falla}
4. **Qué mejoró al auditar y corregir:** ${correccion}
5. **Aprendizaje central:** no dar por buena la primera respuesta de la IA; convertir las fallas en criterios verificables.`;
}
