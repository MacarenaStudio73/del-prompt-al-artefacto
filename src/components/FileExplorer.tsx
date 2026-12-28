import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, FileCode2, Folder, FolderOpen } from 'lucide-react';
import { KIT_FILES } from '../data/kitFiles';
import { CopyButton } from './CopyButton';

const FOLDER_ORDER = [
  'raíz',
  '.agents/rules',
  '.agents/skills/mi-artefacto',
  'casos-menu',
  'demo-docente',
  'demo-docente/respaldo-resuelto',
];

export function FileExplorer() {
  const [selectedId, setSelectedId] = useState<string>('dod-plantilla');
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    'raíz': true,
    '.agents/rules': true,
    '.agents/skills/mi-artefacto': true,
    'casos-menu': true,
    'demo-docente': false,
    'demo-docente/respaldo-resuelto': false,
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

  const selectedFile = KIT_FILES.find((f) => f.id === selectedId) ?? KIT_FILES[0];
  const lineCount = selectedFile.content.split('\n').length;

  const toggleFolder = (folder: string) => {
    setOpenFolders((prev) => ({ ...prev, [folder]: !prev[folder] }));
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#111827] overflow-hidden">
      {/* Window top bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/[0.08] bg-[#161E2E]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
          </div>
          <span className="font-mono text-xs text-slate-300 truncate">
            sesion4-del-prompt-al-artefacto/
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-400">
          {KIT_FILES.length} archivos · 100% copiables
        </span>
      </div>

      {/* Explorer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
        {/* Left Tree */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#0B0F17]/50 p-3 space-y-1 max-h-[320px] lg:max-h-[540px] overflow-y-auto">
          {FOLDER_ORDER.map((folder) => {
            const files = grouped.get(folder) ?? [];
            const isOpen = !!openFolders[folder];
            return (
              <div key={folder} className="select-none">
                <button
                  type="button"
                  onClick={() => toggleFolder(folder)}
                  className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-mono text-slate-300 hover:bg-white/[0.05] cursor-pointer transition-colors"
                >
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  )}
                  {isOpen ? (
                    <FolderOpen className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  ) : (
                    <Folder className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                  <span className="truncate">{folder === 'raíz' ? '/' : folder}</span>
                </button>

                {isOpen && (
                  <div className="ml-4 mt-0.5 space-y-0.5 border-l border-white/[0.06] pl-2">
                    {files.map((file) => {
                      const active = file.id === selectedFile.id;
                      return (
                        <button
                          key={file.id}
                          type="button"
                          onClick={() => setSelectedId(file.id)}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/35'
                              : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] border border-transparent'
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
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-white/[0.08] bg-[#161E2E]/50">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-xs sm:text-sm font-medium text-slate-100 break-all">
                  {selectedFile.path}
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-sky-500/15 text-sky-300 border border-sky-500/25">
                  {selectedFile.badge}
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  {lineCount} líneas
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{selectedFile.summary}</p>
            </div>
            <CopyButton
              text={selectedFile.content}
              label="Copiar archivo"
              variant="primary"
            />
          </div>

          <div className="flex-1 overflow-auto p-4 bg-[#0B0F17]/80 max-h-[460px]">
            <pre className="font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap break-words">
              {selectedFile.content}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
