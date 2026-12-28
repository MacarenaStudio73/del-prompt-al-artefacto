import { useEffect, useState } from 'react';
import {
  Clock,
  Pause,
  Play,
  RotateCcw,
  TerminalSquare,
  HelpCircle,
} from 'lucide-react';
import type { AppMode } from '../data/types';

interface HeaderBarProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  completedStepsCount: number;
  totalSteps: number;
  onResetWorkshop: () => void;
  onOpenTutor: () => void;
}

const TIMER_PRESETS = [
  { label: '10m', seconds: 600 },
  { label: '20m', seconds: 1200 },
  { label: '40m', seconds: 2400 },
  { label: '5m', seconds: 300 },
];

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function HeaderBar({
  mode,
  onModeChange,
  completedStepsCount,
  totalSteps,
  onResetWorkshop,
  onOpenTutor,
}: HeaderBarProps) {
  const [selectedPreset, setSelectedPreset] = useState<number>(600);
  const [secondsLeft, setSecondsLeft] = useState<number>(600);
  const [running, setRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running]);

  const handleSelectPreset = (sec: number) => {
    setSelectedPreset(sec);
    setSecondsLeft(sec);
    setRunning(false);
  };

  const handleResetTimer = () => {
    setRunning(false);
    setSecondsLeft(selectedPreset);
  };

  const isLowTime = secondsLeft > 0 && secondsLeft < 120;
  const isFinished = secondsLeft === 0;

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0B0F17]/92 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand + Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center shrink-0">
              <TerminalSquare className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-[15px] font-semibold text-slate-100 tracking-tight truncate">
                Del prompt al artefacto
              </h1>
              <p className="text-[11px] text-slate-400 truncate">
                Sesión 04 · Taller Práctico · Unlearni
              </p>
            </div>
          </div>

          {/* Mobile quick Tutor button */}
          <button
            type="button"
            onClick={onOpenTutor}
            className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 bg-[#161E2E] text-xs font-medium text-slate-200 hover:bg-[#1E293B] cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-sky-400" />
            <span>Ayuda</span>
          </button>
        </div>

        {/* Center: Mode Toggle Pill */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div
            role="tablist"
            aria-label="Modo de trabajo"
            className="inline-flex p-1 rounded-xl bg-[#111827] border border-white/[0.08] w-full sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'demo'}
              onClick={() => onModeChange('demo')}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                mode === 'demo'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Modo Demo (Comercial Sur)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'taller'}
              onClick={() => onModeChange('taller')}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                mode === 'taller'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Modo Taller (Tu mesa)
            </button>
          </div>
        </div>

        {/* Right: Classroom Timer + Progress Pill */}
        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5">
          {/* Classroom Timer */}
          <div
            className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border bg-[#111827] transition-colors ${
              isFinished
                ? 'border-rose-500/40'
                : isLowTime
                  ? 'border-amber-400/45'
                  : 'border-white/[0.08]'
            }`}
          >
            <Clock
              className={`w-3.5 h-3.5 shrink-0 ${
                isFinished
                  ? 'text-rose-400'
                  : isLowTime
                    ? 'text-amber-400'
                    : 'text-slate-400'
              }`}
            />
            <span
              className={`font-mono text-sm font-semibold tabular-nums tracking-tight min-w-[46px] ${
                isFinished
                  ? 'text-rose-300'
                  : isLowTime
                    ? 'text-amber-300'
                    : 'text-slate-100'
              }`}
            >
              {formatTime(secondsLeft)}
            </span>

            <div className="flex items-center gap-0.5 sm:gap-1 border-l border-white/[0.08] pl-1.5 sm:pl-2">
              {TIMER_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleSelectPreset(preset.seconds)}
                  className={`px-1.5 py-0.5 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                    selectedPreset === preset.seconds
                      ? 'bg-white/10 text-slate-100'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 border-l border-white/[0.08] pl-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                aria-label={running ? 'Pausar temporizador' : 'Iniciar temporizador'}
                className="p-1 rounded-md bg-white/[0.06] hover:bg-white/10 text-slate-200 cursor-pointer transition-colors"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={handleResetTimer}
                aria-label="Reiniciar temporizador"
                className="p-1 rounded-md hover:bg-white/10 text-slate-400 hover:text-slate-200 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Progress pill */}
          {mode === 'taller' ? (
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#111827] border border-white/[0.08] text-xs font-medium text-slate-200">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="tabular-nums">
                  {completedStepsCount} / {totalSteps} pasos
                </span>
              </span>
              <button
                type="button"
                onClick={onResetWorkshop}
                title="Reiniciar taller"
                className="px-2.5 py-1.5 rounded-xl border border-white/[0.08] bg-transparent hover:bg-white/[0.05] text-[11px] font-medium text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                Reiniciar taller
              </button>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/25 text-xs font-medium text-sky-300">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              Navegación libre
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
