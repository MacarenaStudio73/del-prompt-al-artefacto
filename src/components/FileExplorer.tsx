import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, FileCode2, Folder, FolderOpen } from 'lucide-react';
import { KIT_FILES } from '../data/kitFiles';
import { toBaselineInput } from '../data/cases';
import type { AppMode } from '../data/types';
import { CopyButton } from './CopyButton';

const FOLDER_ORDER = [
  'raíz',
  '.agents/rules',
  '.agents/skills/mi-artefacto',
  'casos-menu',
  'ejemplo-resuelto',
  'ejemplo-resuelto/respaldo-resuelto',
];

interface FileExplorerProps {
  mode: AppMode;
}

export function FileExplorer({ mode }: FileExplorerProps) {
  const [selectedId, setSelectedId] = useState<string>('dod-plantilla');
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    'raíz': true,
    '.agents/rules': true,
    '.agents/skills/mi-artefacto': true,
    'casos-menu': true,
    'ejemplo-resuelto': false,
    'ejemplo-resuelto/respaldo-resuelto': false,
  });

  const grouped = useMemo(() => {
    const map = new Map<string, typeof KIT_FILES>();
    for (const folder of FOLDER_ORDER) {
      map.set(folder, []);
    }
    for (const file of KIT_FILES) {
      const list = map.get(file.folder) ?? [];
      list.push(file);
      map.set(file.folder, list);
    }
    return map;
  }, []);

  const rawSelectedFile = KIT_FILES.find((f) => f.id === selectedId) ?? KIT_FILES[0];
  // En el taller, los casos del menú se muestran sin las secciones que adelantan el diagnóstico.
  // En el ejemplo resuelto se muestran completos.
  const selectedFile =
    mode === 'taller' && rawSelectedFile.folder === 'casos-menu'
      ? { ...rawSelectedFile, content: toBaselineInput(rawSelectedFile.content) }
      : rawSelectedFile;
  const lineCount = selectedFile.content.split('\n').length;

  const toggleFolder = (folder: string) => {
    setOpenFolders((prev) => ({ ...prev, [folder]: !prev[folder] }));
  };

  return (
    <div className="rounded-2xl border border-[rgba(142,223,235,0.12)] bg-[#181529] overflow-hidden">
      {/* Window top bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[rgba(142,223,235,0.12)] bg-[#1E1B33]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#6B6685]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#6B6685]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#6B6685]/80" />
          </div>
          <span className="font-mono text-xs text-[#CFCADA] truncate">
            sesion4-del-prompt-al-artefacto/
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#B5B0C4]">
          {KIT_FILES.length} archivos · 100% copiables
        </span>
      </div>

      {/* Explorer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
        {/* Left Tree */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[rgba(142,223,235,0.12)] bg-[#110F1D]/50 p-3 space-y-1 max-h-[320px] lg:max-h-[540px] overflow-y-auto">
          {FOLDER_ORDER.map((folder) => {
            const files = grouped.get(folder) ?? [];
            const isOpen = !!openFolders[folder];
            return (
              <div key={folder} className="select-none">
                <button
                  type="button"
                  onClick={() => toggleFolder(folder)}
                  className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-mono text-[#CFCADA] hover:bg-[#B794F4]/[0.05] cursor-pointer transition-colors"
                >
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-[#8E89A3] shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-[#8E89A3] shrink-0" />
                  )}
                  {isOpen ? (
                    <FolderOpen className="w-3.5 h-3.5 text-[#25CDE0] shrink-0" />
                  ) : (
                    <Folder className="w-3.5 h-3.5 text-[#B5B0C4] shrink-0" />
                  )}
                  <span className="truncate">{folder === 'raíz' ? '/' : folder}</span>
                </button>

                {isOpen && (
                  <div className="ml-4 mt-0.5 space-y-0.5 border-l border-[rgba(142,223,235,0.10)] pl-2">
                    {files.map((file) => {
                      const active = file.id === selectedFile.id;
                      return (
                        <button
                          key={file.id}
                          type="button"
                          onClick={() => setSelectedId(file.id)}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#B794F4]/20 text-[#CDB6F8] border border-[#B794F4]/35'
                              : 'text-[#B5B0C4] hover:text-[#E2DEE6] hover:bg-[#B794F4]/[0.04] border border-transparent'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <FileCode2 className="w-3.5 h-3.5 shrink-0 opacity-80" />
                            <span className="font-mono text-xs truncate">{file.name}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right File Viewer */}
        <div className="lg:col-span-8 flex flex-col min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/50">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-xs sm:text-sm font-medium text-[#EDE9E8] break-all">
                  {selectedFile.path}
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#25CDE0]/15 text-[#8EDFEB] border border-[#25CDE0]/25">
                  {selectedFile.badge}
                </span>
                <span className="text-[11px] font-mono text-[#8E89A3]">
                  {lineCount} líneas
                </span>
              </div>
              <p className="text-xs text-[#B5B0C4] mt-1">{selectedFile.summary}</p>
            </div>
            <CopyButton
              text={selectedFile.content}
              label="Copiar archivo"
              variant="primary"
            />
          </div>

          <div className="flex-1 overflow-auto p-4 bg-[#110F1D]/80 max-h-[460px]">
            <pre className="font-mono text-xs leading-relaxed text-[#CFCADA] whitespace-pre-wrap break-words">
              {selectedFile.content}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
