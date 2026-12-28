import type { StepDefinition } from './types';

export const STEPS: StepDefinition[] = [
  {
    id: 1,
    shortTitle: 'Contexto y mesa',
    title: 'Paso 1 · Contexto y chequeo de mesa',
    subtitle: 'Alineamos el objetivo de la sesión, verificamos el equipo de trabajo y confirmamos qué artefacto se llevan hoy.',
    durationHint: '8 min',
    checklist: [
      { id: 's1-antigravity', label: 'Al menos un computador de la mesa tiene Antigravity abierto y respondiendo.' },
      { id: 's1-carpeta', label: 'Definimos en qué carpeta local vamos a trabajar.' },
      { id: 's1-equipo', label: 'El equipo está alineado en roles: quién opera el teclado y quiénes auditan las respuestas.' },
    ],
  },
  {
    id: 2,
    shortTitle: 'Elegir el caso',
    title: 'Paso 2 · Elegir el caso de trabajo',
    subtitle: 'Seleccionen un caso sintético del menú o acoten una tarea real repetitiva usando datos 100% ficticios.',
    durationHint: '10 min',
    checklist: [
      { id: 's2-caso', label: 'Elegimos un caso concreto del menú o completamos el alcance de nuestro caso propio.' },
      { id: 's2-sintetico', label: 'Confirmamos que el insumo es 100% sintético (sin datos reales, clientes ni credenciales).' },
      { id: 's2-repetible', label: 'La tarea elegida se repite en el equipo y se puede probar en menos de 10 minutos.' },
    ],
  },
  {
    id: 3,
    shortTitle: 'Espacio de trabajo',
    mobileTitle: 'Tu carpeta',
    title: 'Paso 3 · Prepara tu espacio de trabajo',
    subtitle: 'Armen la estructura local .agents/ y la carpeta data/ copiando un solo prompt creador en Antigravity o copiando los archivos uno a uno.',
    durationHint: '10 min',
    checklist: [
      { id: 's3-carpeta-abierta', label: 'Abrimos nuestra carpeta de trabajo en Antigravity (File → Open Folder).' },
      { id: 's3-estructura', label: 'Creamos las plantillas .agents/rules/dod-plantilla.md y .agents/skills/mi-artefacto/SKILL.md.' },
      { id: 's3-humo', label: 'Hicimos la prueba de humo: preguntamos al agente qué archivos ve y los listó correctamente.' },
    ],
  },
  {
    id: 4,
    shortTitle: 'Diseñar artefacto',
    title: 'Paso 4 · Diseñar el artefacto (Rule, Skill o ambos)',
    subtitle: 'Corran el baseline con un prompt suelto, detecten sus fallas y usen al entrevistador para construir su Rule o Skill.',
    durationHint: '20 min',
    checklist: [
      { id: 's4-baseline', label: 'Ejecutamos el Prompt 1 (Baseline) y guardamos la primera respuesta cruda en bitacora-mesa.md.' },
      { id: 's4-tipo', label: 'Decidimos si nuestra tarea requiere Rule (DoD), Skill o la combinación de ambas.' },
      { id: 's4-creado', label: 'Corrimos el Prompt 2 (Entrevistador) y generamos los archivos reales dentro de .agents/.' },
    ],
  },
  {
    id: 5,
    shortTitle: 'Leer y corregir',
    title: 'Paso 5 · Generar, leer y corregir (ciclo obligatorio)',
    subtitle: 'Regla de oro de la sesión: nunca dar por buena la primera respuesta de la IA. Auditen, corrijan y registren un hallazgo.',
    durationHint: '25 min',
    checklist: [
      { id: 's5-auditoria', label: 'Abrimos un chat nuevo y ejecutamos el Prompt 3 (Prueba + auditoría contra el DoD).' },
      { id: 's5-inspeccion', label: 'Revisamos manualmente al menos 3 puntos de la lista de errores típicos de IA.' },
      { id: 's5-correccion', label: 'Ejecutamos el Prompt 4 (Corrección) y anotamos al menos 1 hallazgo real en la bitácora de abajo.' },
    ],
  },
  {
    id: 6,
    shortTitle: 'Criterio y cierre',
    title: 'Paso 6 · Antigravity vs. Claude Code y cierre',
    subtitle: 'Comparen criterios de elección de herramientas, preparen su presentación de 2 minutos y copien el resumen final de su mesa.',
    durationHint: '15 min',
    checklist: [
      { id: 's6-criterio', label: 'Revisamos la tabla comparativa entre Antigravity y Claude Code (App y CLI con VS Code).' },
      { id: 's6-guion', label: 'Definimos quién presenta los 5 puntos de la mesa en 2 minutos (problema, artefacto, antes/después).' },
      { id: 's6-resumen', label: 'Copiamos el resumen final de la mesa para compartirlo o dejarlo en nuestra bitácora.' },
    ],
  },
];

export const DECISION_ROWS = [
  {
    pieza: 'Prompt suelto',
    queEs: 'Instrucción escrita para una sola vez en el chat.',
    cuandoConviene: 'Tarea puntual que no se repite y no tiene riesgos de formato ni gobernanza.',
    dondeVive: 'En el chat',
    accent: 'slate' as const,
  },
  {
    pieza: 'Rule / DoD',
    queEs: 'Criterios verificables y límites permanentes que el agente respeta siempre.',
    cuandoConviene: 'Cuando el problema es de calidad o límites: formato, fuentes permitidas, capas de datos o PII prohibida.',
    dondeVive: '.agents/rules/dod.md',
    accent: 'indigo' as const,
  },
  {
    pieza: 'Skill',
    queEs: 'Procedimiento repetible con entradas, pasos ordenados, formato de salida y checklist.',
    cuandoConviene: 'Cuando el problema es de procedimiento: siempre se ejecutan los mismos pasos con insumos parecidos.',
    dondeVive: '.agents/skills/<tarea>/SKILL.md',
    accent: 'sky' as const,
  },
  {
    pieza: 'Agente propio (acotado)',
    queEs: 'Rule + Skill + contexto de la carpeta trabajando juntos sobre un flujo del equipo.',
    cuandoConviene: 'Cuando faltan criterios permanentes y además un procedimiento repetible para un rol o tarea clave.',
    dondeVive: 'Carpeta con .agents/',
    accent: 'emerald' as const,
  },
];

export const AI_ERROR_CHECKLIST = [
  {
    id: 'err-invento',
    title: 'Datos, cifras o plazos inventados',
    detail: '¿Agregó montos, fechas, columnas o supuestos que no estaban en el insumo sintético?',
  },
  {
    id: 'err-capas',
    title: 'Fuente o capa de datos incorrecta',
    detail: '¿Sugirió consultar _raw o _stg directo en lugar de _acc / _dtl o _evs según el tipo de producto?',
  },
  {
    id: 'err-pii',
    title: 'Exposición de datos personales o secretos',
    detail: '¿Incluyó RUTs, nombres, correos, llaves en URL o campos sensibles sin enmascarar?',
  },
  {
    id: 'err-formato',
    title: 'Estructura incompleta o ambigüedad silenciosa',
    detail: '¿Saltó secciones obligatorias del formato o resolvió ambigüedades sin preguntar ni declarar supuestos?',
  },
  {
    id: 'err-autoeval',
    title: 'Auditoría complaciente ("todo cumple")',
    detail: '¿Marcó criterios del DoD como "Sí" sin mostrar evidencia real y verificable en la salida?',
  },
];

export const TOOL_COMPARISON_ROWS = [
  {
    criterio: 'Interfaz',
    antigravity: 'Gráfica: chat, panel de archivos, planes y cambios visibles lado a lado.',
    claudeApp: 'Gráfica: conversación con el agente y vista de cambios propuestos.',
    claudeCli: 'Terminal integrada en VS Code, junto a los archivos del proyecto.',
  },
  {
    criterio: 'Dónde brilla',
    antigravity: 'Explorar, diseñar y construir artefactos viendo cada archivo; ideal para perfiles mixtos.',
    claudeApp: 'Tareas de desarrollo conversadas paso a paso con revisión visual de cambios.',
    claudeCli: 'Tareas repetibles en código, automatización y flujo rápido desde teclado.',
  },
  {
    criterio: 'Contexto',
    antigravity: 'Carpeta abierta, reglas en .agents/rules/ y Skills en .agents/skills/.',
    claudeApp: 'Proyecto abierto y sus archivos de instrucciones y configuración del agente.',
    claudeCli: 'Proyecto abierto, instrucciones locales y fácil encadenamiento con scripts.',
  },
  {
    criterio: 'Curva de entrada',
    antigravity: 'Baja: se abre una carpeta y se conversa.',
    claudeApp: 'Baja a media.',
    claudeCli: 'Media: requiere soltura en terminal.',
  },
  {
    criterio: 'Revisión de salida',
    antigravity: 'Visual: archivos creados y diferencias antes de aceptar.',
    claudeApp: 'Visual: revisión de cambios propuestos paso a paso.',
    claudeCli: 'En terminal y en el editor: diffs y archivos modificados.',
  },
  {
    criterio: 'Gobernanza',
    antigravity: 'Rules y Skills versionables dentro de la carpeta del equipo.',
    claudeApp: 'Instrucciones y configuración compartibles por el equipo.',
    claudeCli: 'Las mismas instrucciones del proyecto, aptas para flujos automatizados.',
  },
  {
    criterio: 'Cuándo elegirlo',
    antigravity: 'Equipos con perfiles mixtos, diseño de artefactos o cuando importa ver todo el proceso.',
    claudeApp: 'Equipos que ya trabajan con Claude y prefieren experiencia gráfica.',
    claudeCli: 'Trabajo intensivo en código, terminal o automatización recurrente.',
  },
];

export const CLASSROOM_BLOCKERS = [
  {
    id: 'no-reconoce-carpeta',
    title: 'Antigravity no reconoce mi carpeta',
    answer:
      'Verifica que abriste la carpeta raíz correcta con File → Open Folder (y no un archivo suelto). Luego pregunta en el chat: "¿Qué archivos ves en esta carpeta?". Si sigue vacío, revisa que la carpeta .agents tenga el punto inicial y que las rutas sean .agents/rules/ y .agents/skills/<tarea>/.',
  },
  {
    id: 'donde-guardo',
    title: '¿Dónde guardo mis Rules y Skills?',
    answer:
      'La Rule con tu DoD va en .agents/rules/dod.md y parte con el frontmatter trigger: always_on. La Skill va en .agents/skills/<nombre-de-tu-tarea>/SKILL.md, con frontmatter name y description. Usa las plantillas del Paso 3 como base.',
  },
  {
    id: 'skill-vs-rule',
    title: '¿Cómo sé si mi caso es Rule o Skill?',
    answer:
      'Regla rápida: cuando lo que falla son los criterios o límites permanentes (capas de datos, formato obligatorio, cero PII), crea una Rule (DoD). Cuando lo que falta es un procedimiento repetible con pasos claros, crea una Skill. Si faltan ambos, combina 1 Rule corta + 1 Skill acotada.',
  },
  {
    id: 'respuesta-generica',
    title: 'La IA me respondió demasiado genérico',
    answer:
      'Pégale el caso sintético completo y pídele que cite la evidencia de cada punto en el insumo. Luego corre el Prompt 3 del Paso 5 para que audite su salida criterio por criterio contra tu DoD, y convierte lo genérico en criterios verificables.',
  },
];
