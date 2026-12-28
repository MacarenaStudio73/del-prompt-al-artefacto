import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  className?: string;
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  } catch {
    return false;
  }
}

export function CopyButton({
  text,
  label = 'Copiar',
  copiedLabel = 'Copiado ✓',
  variant = 'secondary',
  size = 'sm',
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const sizeStyles =
    size === 'md'
      ? 'px-3.5 py-2 text-xs sm:text-sm gap-2'
      : 'px-2.5 py-1.5 text-xs gap-1.5';

  const variantStyles = copied
    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
    : variant === 'primary'
      ? 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-500/60 shadow-sm'
      : variant === 'ghost'
        ? 'bg-transparent hover:bg-white/5 text-slate-300 hover:text-white border-white/10'
        : 'bg-[#161E2E] hover:bg-[#1E293B] text-slate-200 border-white/10';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center justify-center rounded-lg border font-medium transition-colors duration-150 cursor-pointer shrink-0 ${sizeStyles} ${variantStyles} ${className}`}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
