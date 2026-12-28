import { Terminal } from 'lucide-react';
import { CopyButton } from './CopyButton';

interface CopyBlockProps {
  title: string;
  badge?: string;
  description?: string;
  content: string;
  buttonLabel?: string;
  primaryButton?: boolean;
  maxHeightClass?: string;
}

export function CopyBlock({
  title,
  badge,
  description,
  content,
  buttonLabel = 'Copiar prompt',
  primaryButton = false,
  maxHeightClass = 'max-h-72',
}: CopyBlockProps) {
  return (
    <div className="rounded-xl border border-[rgba(142,223,235,0.12)] bg-[#181529] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[rgba(142,223,235,0.12)] bg-[#1E1B33]/70">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Terminal className="w-3.5 h-3.5 text-[#25CDE0] shrink-0" />
            <h4 className="text-sm font-semibold text-[#EDE9E8] truncate">{title}</h4>
            {badge && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#B794F4]/15 text-[#B794F4] border border-[#B794F4]/25">
                {badge}
              </span>
            )}
          </div>
          {description && (
            <p className="text-xs text-[#B5B0C4] mt-0.5 leading-relaxed">{description}</p>
          )}
        </div>
        <CopyButton
          text={content}
          label={buttonLabel}
          variant={primaryButton ? 'primary' : 'secondary'}
        />
      </div>
      <div className={`overflow-y-auto overflow-x-auto p-4 bg-[#110F1D]/70 ${maxHeightClass}`}>
        <pre className="font-mono text-xs leading-relaxed text-[#CFCADA] whitespace-pre-wrap break-words">
          {content}
        </pre>
      </div>
    </div>
  );
}
