export type AppMode = 'demo' | 'taller';

export type CaseId =
  | 'demo-comercial-sur'
  | '01-data'
  | '02-proyectos'
  | '03-operaciones'
  | '04-backend'
  | 'caso-propio';

export type ArtifactChoice = 'rule' | 'skill' | 'ambos';

export interface CustomCaseInput {
  tarea: string;
  insumoSintetico: string;
  fallaTipica: string;
}

export interface AuditLogEntry {
  fallaDetectada: string;
  correccionAplicada: string;
  ajusteArtefacto: string;
}

export interface KitFileItem {
  id: string;
  path: string;
  name: string;
  folder: string;
  badge: string;
  summary: string;
  content: string;
}

export interface CaseItem {
  id: Exclude<CaseId, 'caso-propio'>;
  code: string;
  area: string;
  title: string;
  shortDesc: string;
  recommendedArtifact: string;
  sourcePath: string;
  highlights: string[];
  traps: string[];
  fullContent: string;
}

export interface StepDefinition {
  id: number;
  shortTitle: string;
  mobileTitle?: string;
  title: string;
  subtitle: string;
  durationHint: string;
  checklist: { id: string; label: string }[];
}

export interface PersistedWorkshopState {
  mode: AppMode;
  activeStep: number;
  selectedCaseId: Exclude<CaseId, 'demo-comercial-sur'>;
  customCase: CustomCaseInput;
  artifactChoice: ArtifactChoice;
  checkedSteps: Record<number, string[]>;
  inspectionChecks: string[];
  auditLog: AuditLogEntry;
  /** Hipótesis escrita por la mesa después de correr el Prompt 1 (Baseline). */
  baselineHypothesis: string;
  /** true cuando la mesa desbloqueó el diagnóstico oficial del caso en el Paso 4. */
  diagnosisRevealed: boolean;
  /** Caso para el que se desbloqueó el diagnóstico; si cambia el caso, vuelve a bloquearse. */
  diagnosisCaseId: string;
}
