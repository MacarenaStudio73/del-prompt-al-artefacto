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
      ? 'bg-[#FF299C] hover:bg-[#E01E87] text-white border-[#FF299C] shadow-[0_0_20px_rgba(255,41,156,0.28)]'
      : variant === 'ghost'
        ? 'bg-transparent hover:bg-[#B794F4]/5 text-[#CFCADA] hover:text-[#EDE9E8] border-[rgba(183,148,244,0.18)]'
        : 'bg-[#1E1B33] hover:bg-[#272245] text-[#E2DEE6] border-[rgba(183,148,244,0.18)]';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center justify-center rounded-lg border font-semibold transition-colors duration-150 cursor-pointer shrink-0 ${sizeStyles} ${variantStyles} ${className}`}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
