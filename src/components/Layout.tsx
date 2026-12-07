import React from 'react';
import { Crop } from 'lucide-react';
import { StudyMode } from '../types';

interface LayoutProps {
  currentMode: StudyMode;
  onSelectMode: (mode: StudyMode) => void;
  onSelectHome: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onOpenPrivacy: () => void;
  onOpenContact: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentMode,
  onSelectMode,
  onSelectHome,
  onOpenPrivacy,
  onOpenContact,
  children,
}) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, mode: StudyMode) => {
    e.preventDefault();
    onSelectMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#030712] text-[#f1f5f9]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#030712]/95 backdrop-blur-sm border-b border-[#1e293b]">
        <div className="container-layout flex items-center justify-between gap-4 py-3">
          <a
            href="/"
            onClick={onSelectHome}
            className="font-bold text-lg tracking-tight text-[#f1f5f9] no-underline whitespace-nowrap shrink-0"
          >
            FlashMind
          </a>

          <nav
            aria-label="Main Navigation"
            className="flex items-center gap-4 sm:gap-6 text-sm overflow-x-auto"
          >
            <a
              href="/jkssb-faa-mock-test"
              onClick={(e) => handleNavClick(e, 'mock')}
              className={`whitespace-nowrap shrink-0 no-underline transition-colors ${
                currentMode === 'mock'
                  ? 'text-[#f1f5f9] font-semibold'
                  : 'text-[#94a3b8] hover:text-[#f1f5f9]'
              }`}
            >
              FAA Mock Test
            </a>
            <a
              href="/current-affairs"
              onClick={(e) => handleNavClick(e, 'current_affairs')}
              className={`whitespace-nowrap shrink-0 no-underline transition-colors ${
                currentMode === 'current_affairs'
                  ? 'text-[#f1f5f9] font-semibold'
                  : 'text-[#94a3b8] hover:text-[#f1f5f9]'
              }`}
            >
              Current Affairs
            </a>
            <a
              href="/flashcards"
              onClick={(e) => handleNavClick(e, 'flip')}
              className={`whitespace-nowrap shrink-0 no-underline transition-colors ${
                currentMode === 'flip'
                  ? 'text-[#f1f5f9] font-semibold'
                  : 'text-[#94a3b8] hover:text-[#f1f5f9]'
              }`}
            >
              Flashcards
            </a>
            <a
              href="/jkssb-negative-marking-calculator"
              onClick={(e) => handleNavClick(e, 'calculator')}
              className={`whitespace-nowrap shrink-0 no-underline transition-colors ${
                currentMode === 'calculator'
                  ? 'text-[#f1f5f9] font-semibold'
                  : 'text-[#94a3b8] hover:text-[#f1f5f9]'
              }`}
            >
              Cutoff Calculator
            </a>
            <a
              href="/jkssb-typing-test"
              onClick={(e) => handleNavClick(e, 'typing')}
              className={`whitespace-nowrap shrink-0 no-underline transition-colors ${
                currentMode === 'typing'
                  ? 'text-[#f1f5f9] font-semibold'
                  : 'text-[#94a3b8] hover:text-[#f1f5f9]'
              }`}
            >
              Typing Test
            </a>
            <a
              href="/jkssb-photo-signature-resizer"
              onClick={(e) => handleNavClick(e, 'photo_resizer')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 no-underline px-2.5 py-1.5 rounded-lg border transition-colors ${
                currentMode === 'photo_resizer'
                  ? 'bg-[#6366f1] text-white border-[#6366f1] font-semibold'
                  : 'bg-[#0f172a] text-[#f1f5f9] border-[#1e293b] hover:border-[#334155] font-medium'
              }`}
            >
              <Crop className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Photo &amp; Signature Resizer</span>
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full py-6 md:py-10">{children}</main>

      {/* Clean Footer */}
      <footer className="border-t border-[#1e293b] py-8 text-center text-sm text-[#94a3b8]">
        <div className="container-reading space-y-2">
          <p className="m-0">© 2026 FlashMind. Free JKSSB prep. Not affiliated with JKSSB.</p>
          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-4 mt-2 text-xs">
            <a href="/jkssb-faa-mock-test" onClick={(e) => handleNavClick(e, 'mock')} className="ui-link">
              FAA Mock Test
            </a>
            <a href="/current-affairs" onClick={(e) => handleNavClick(e, 'current_affairs')} className="ui-link">
              Current Affairs
            </a>
            <a href="/flashcards" onClick={(e) => handleNavClick(e, 'flip')} className="ui-link">
              Flashcards
            </a>
            <a
              href="/jkssb-photo-signature-resizer"
              onClick={(e) => handleNavClick(e, 'photo_resizer')}
              className="ui-link"
            >
              Photo &amp; Signature Resizer
            </a>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="ui-link bg-transparent border-0 p-0 cursor-pointer text-xs"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="ui-link bg-transparent border-0 p-0 cursor-pointer text-xs"
            >
              Contact
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
};
