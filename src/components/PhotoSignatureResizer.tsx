import React from 'react';
import {
  Crop,
  ExternalLink,
  Image as ImageIcon,
  PenTool,
  Info,
  ArrowLeft,
} from 'lucide-react';

interface PhotoSignatureResizerProps {
  onBackToQuiz?: () => void;
}

const RESIZER_TOOL_URL = 'https://www.legalbates.com/image-resizer';

export const PhotoSignatureResizer: React.FC<PhotoSignatureResizerProps> = ({
  onBackToQuiz,
}) => {
  return (
    <div className="w-full max-w-full space-y-6 overflow-x-hidden">
      {/* JKSSB Quick Reference Banner */}
      <section
        aria-labelledby="jkssb-guidelines-heading"
        className="ui-card p-0 overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#1e293b]">
          <div className="flex items-center gap-2 min-w-0">
            <Crop className="w-4 h-4 text-[#6366f1] shrink-0" aria-hidden="true" />
            <h2
              id="jkssb-guidelines-heading"
              className="text-sm sm:text-base font-semibold text-[#f1f5f9] m-0"
            >
              JKSSB Photo &amp; Signature Quick Reference
            </h2>
          </div>

          {onBackToQuiz && (
            <button
              type="button"
              onClick={onBackToQuiz}
              className="btn-ghost py-1.5 px-3 text-xs whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Back to Practice</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#1e293b]">
          {/* Photograph Guidelines */}
          <div className="p-4 space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#f1f5f9]">
              <ImageIcon className="w-4 h-4 text-[#6366f1] shrink-0" aria-hidden="true" />
              <span>Photograph</span>
            </div>
            <p className="text-xs sm:text-sm text-[#94a3b8] leading-relaxed m-0 break-words font-mono tabular-nums">
              <span className="text-[#f1f5f9] font-medium">JPG/JPEG</span>
              <span className="mx-1.5 text-[#334155]">|</span>
              <span className="text-[#f1f5f9] font-medium">20 KB – 50 KB</span>
              <span className="mx-1.5 text-[#334155]">|</span>
              <span>3.5 cm (W) × 4.5 cm (H)</span>
              <span className="mx-1.5 text-[#334155]">|</span>
              <span>White background</span>
            </p>
          </div>

          {/* Signature Guidelines */}
          <div className="p-4 space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#f1f5f9]">
              <PenTool className="w-4 h-4 text-[#6366f1] shrink-0" aria-hidden="true" />
              <span>Signature</span>
            </div>
            <p className="text-xs sm:text-sm text-[#94a3b8] leading-relaxed m-0 break-words font-mono tabular-nums">
              <span className="text-[#f1f5f9] font-medium">JPG/JPEG</span>
              <span className="mx-1.5 text-[#334155]">|</span>
              <span className="text-[#f1f5f9] font-medium">10 KB – 20 KB</span>
              <span className="mx-1.5 text-[#334155]">|</span>
              <span>3.5 cm (W) × 1.5 cm (H)</span>
              <span className="mx-1.5 text-[#334155]">|</span>
              <span>Black/blue ink on white paper</span>
            </p>
          </div>
        </div>
      </section>

      {/* Primary Action & Fallback Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <a
          href={RESIZER_TOOL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary w-full sm:w-auto whitespace-nowrap shrink-0"
        >
          <span>Open Image &amp; Signature Resizer</span>
          <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>

        <p className="flex items-start sm:items-center gap-2 text-xs text-[#94a3b8] m-0 leading-relaxed min-w-0">
          <Info className="w-4 h-4 text-[#94a3b8] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>
            If the tool doesn&apos;t load below, click &lsquo;Open Image &amp; Signature Resizer&rsquo; to use it in a new tab.
          </span>
        </p>
      </div>

      {/* Responsive Embedded Resizer Frame */}
      <div className="w-full overflow-hidden rounded-xl border border-[#1e293b] bg-[#0f172a]">
        <iframe
          src={RESIZER_TOOL_URL}
          title="JKSSB Photo & Signature Resizer Tool"
          className="w-full min-h-[700px] border-0 block bg-white"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};
