import { FolderPlus, Terminal } from 'lucide-react';
import { buildScaffoldPrompt } from '../../data/prompts';
import { CopyButton } from '../CopyButton';
import { FileExplorer } from '../FileExplorer';
import type { AppMode } from '../../data/types';

interface Step3WorkspaceProps {
  caseTitle: string;
  mode: AppMode;
}

export function Step3Workspace({ caseTitle, mode }: Step3WorkspaceProps) {
  const scaffoldPrompt = buildScaffoldPrompt(caseTitle);

  return (
    <div className="space-y-6">
      {/* Prominent 1-Click Folder Creator Prompt Card */}
      <div className="rounded-2xl border border-[#FF299C]/35 bg-[#181529] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#FF299C]/12 border border-[#FF299C]/35 text-[11px] font-mono text-[#FF7CC2]">
              <FolderPlus className="w-3.5 h-3.5" />
              CONFIGURACIÓN EN 1 CLIC
            </div>
            <h2 className="text-lg font-semibold text-[#EDE9E8]">
              Crea tu estructura .agents/ y la carpeta data/ pegando un solo prompt en Antigravity
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCADA] leading-relaxed">
              Crea una carpeta vacía local, ábrela en Antigravity con{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#B794F4]/[0.06] text-[#8EDFEB] text-xs">
                File → Open Folder
              </code>{' '}
              y pega este prompt para generar la estructura .agents/, la carpeta data/ para tus insumos sintéticos y las plantillas automáticamente.
            </p>
          </div>

          <CopyButton
            text={scaffoldPrompt}
            label="Copiar prompt creador de carpetas para Antigravity"
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
          />
        </div>

        <div className="mt-4 pt-4 border-t border-[rgba(142,223,235,0.12)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#B5B0C4]">
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            Prueba de humo sugerida:
          </span>
          <code className="font-mono text-xs text-[#E2DEE6] bg-[#110F1D] px-2.5 py-1 rounded-lg border border-[rgba(142,223,235,0.12)]">
            ¿Qué archivos ves en esta carpeta?
          </code>
        </div>
      </div>

      {/* Interactive Directory & File Explorer */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#EDE9E8]">
              Explorador de archivos del kit
            </h3>
            <p className="text-xs text-[#B5B0C4] mt-0.5">
              Haz clic en cualquier archivo del árbol para inspeccionar su contenido exacto y copiarlo con 1 clic.
            </p>
          </div>
        </div>
        <FileExplorer mode={mode} />
      </div>
    </div>
  );
}
