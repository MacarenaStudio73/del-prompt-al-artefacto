import { useEffect, useState } from 'react';
import {
  Clock,
  Pause,
  Play,
  RotateCcw,
  HelpCircle,
} from 'lucide-react';
import type { AppMode } from '../data/types';

interface HeaderBarProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  completedStepsCount: number;
  totalSteps: number;
  onResetWorkshop: () => void;
  onOpenFaq: () => void;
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
  onOpenFaq,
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
    <header className="sticky top-0 z-30 border-b border-[rgba(142,223,235,0.12)] bg-[#110F1D]/92 backdrop-blur-md">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#FF299C] via-[#7C3AED] to-[#00D1E3]" aria-hidden="true" />
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand + Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="./unlearni-wordmark-white.png"
              alt=".unlearni"
              className="h-6 sm:h-7 w-auto shrink-0"
            />
            <span className="hidden sm:block w-px h-7 bg-[rgba(142,223,235,0.18)] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h1 className="text-sm sm:text-[15px] font-semibold text-[#EDE9E8] tracking-tight truncate">
                Del prompt al artefacto
              </h1>
              <p className="text-[11px] text-[#B5B0C4] truncate">
                Sesión 04 · Taller Práctico
              </p>
            </div>
          </div>

          {/* Mobile quick FAQ button */}
          <button
            type="button"
            onClick={onOpenFaq}
            className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[rgba(183,148,244,0.18)] bg-[#1E1B33] text-xs font-medium text-[#E2DEE6] hover:bg-[#272245] cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#25CDE0]" />
            <span>FAQ</span>
          </button>
        </div>

        {/* Center: Mode Toggle Pill */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div
            role="tablist"
            aria-label="Modo de trabajo"
            className="inline-flex p-1 rounded-xl bg-[#181529] border border-[rgba(142,223,235,0.12)] w-full sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'taller'}
              onClick={() => onModeChange('taller')}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                mode === 'taller'
                  ? 'bg-[#FF299C] text-white font-semibold shadow-[0_0_16px_rgba(255,41,156,0.30)]'
                  : 'text-[#B5B0C4] hover:text-[#E2DEE6]'
              }`}
            >
              Tu mesa (Taller)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'demo'}
              onClick={() => onModeChange('demo')}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                mode === 'demo'
                  ? 'bg-[#FF299C] text-white font-semibold shadow-[0_0_16px_rgba(255,41,156,0.30)]'
                  : 'text-[#B5B0C4] hover:text-[#E2DEE6]'
              }`}
            >
              Ejemplo resuelto (Comercial Sur)
            </button>
          </div>
        </div>

        {/* Right: Classroom Timer + Progress Pill */}
        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5">
          {/* Classroom Timer */}
          <div
            className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border bg-[#181529] transition-colors ${
              isFinished
                ? 'border-rose-500/40'
                : isLowTime
                  ? 'border-[#F9BB28]/45'
                  : 'border-[rgba(142,223,235,0.12)]'
            }`}
          >
            <Clock
              className={`w-3.5 h-3.5 shrink-0 ${
                isFinished
                  ? 'text-rose-400'
                  : isLowTime
                    ? 'text-[#F9BB28]'
                    : 'text-[#B5B0C4]'
              }`}
            />
            <span
              className={`font-mono text-sm font-semibold tabular-nums tracking-tight min-w-[46px] ${
                isFinished
                  ? 'text-rose-300'
                  : isLowTime
                    ? 'text-[#F9BB28]'
                    : 'text-[#EDE9E8]'
              }`}
            >
              {formatTime(secondsLeft)}
            </span>

            <div className="flex items-center gap-0.5 sm:gap-1 border-l border-[rgba(142,223,235,0.12)] pl-1.5 sm:pl-2">
              {TIMER_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleSelectPreset(preset.seconds)}
                  className={`px-1.5 py-0.5 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                    selectedPreset === preset.seconds
                      ? 'bg-[#B794F4]/15 text-[#EDE9E8]'
                      : 'text-[#B5B0C4] hover:text-[#E2DEE6] hover:bg-[#B794F4]/5'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 border-l border-[rgba(142,223,235,0.12)] pl-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                aria-label={running ? 'Pausar temporizador' : 'Iniciar temporizador'}
                className="p-1 rounded-md bg-[#B794F4]/[0.06] hover:bg-[#B794F4]/10 text-[#E2DEE6] cursor-pointer transition-colors"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={handleResetTimer}
                aria-label="Reiniciar temporizador"
                className="p-1 rounded-md hover:bg-[#B794F4]/10 text-[#B5B0C4] hover:text-[#E2DEE6] cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Progress pill */}
          {mode === 'taller' ? (
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#181529] border border-[rgba(142,223,235,0.12)] text-xs font-medium text-[#E2DEE6]">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="tabular-nums">
                  {completedStepsCount} / {totalSteps} pasos
                </span>
              </span>
              <button
                type="button"
                onClick={onResetWorkshop}
                title="Reiniciar taller"
                className="px-2.5 py-1.5 rounded-xl border border-[rgba(142,223,235,0.12)] bg-transparent hover:bg-[#B794F4]/[0.05] text-[11px] font-medium text-[#B5B0C4] hover:text-[#E2DEE6] transition-colors cursor-pointer"
              >
                Reiniciar taller
              </button>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#2193E2]/12 border border-[#25CDE0]/25 text-xs font-medium text-[#8EDFEB]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25CDE0]" />
              Navegación libre
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
