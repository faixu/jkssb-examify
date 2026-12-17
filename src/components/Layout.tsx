import React from 'react';
import { Crop } from 'lucide-react';
import { StudyMode } from '../types';

interface LayoutProps {
  currentMode: StudyMode;
  isFocusMode?: boolean;
  onToggleFocusMode?: () => void;
  onSelectMode: (mode: StudyMode) => void;
  onSelectNotif13Mocks?: () => void;
  onSelectHome: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onOpenPrivacy: () => void;
  onOpenContact: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentMode,
  isFocusMode = false,
  onToggleFocusMode,
  onSelectMode,
  onSelectNotif13Mocks,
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

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (currentMode !== 'quiz') {
      onSelectMode('quiz');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const utilityNavItems: Array<{ label: string; href: string; mode: StudyMode }> = [
    { label: 'Practice Desk', href: '/', mode: 'quiz' },
    { label: 'Mock Tests', href: '/jkssb-faa-mock-test', mode: 'mock' },
    { label: 'Current Affairs', href: '/current-affairs', mode: 'current_affairs' },
    { label: 'Flashcards', href: '/flashcards', mode: 'flip' },
    { label: 'Cutoff Calculator', href: '/jkssb-negative-marking-calculator', mode: 'calculator' },
    { label: 'Typing Test', href: '/jkssb-typing-test', mode: 'typing' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0F172A]">
      {/* Sticky Minimalist Nordic Editorial Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="container-layout flex items-center justify-between gap-4 py-3">
          {/* Left: Minimalist FM Monochrome Mark + Flashmind Pro Wordmark */}
          <a
            href="/"
            onClick={onSelectHome}
            className="inline-flex items-center gap-2.5 text-[#0F172A] no-underline whitespace-nowrap shrink-0"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-[#0F172A] text-white font-mono text-xs font-bold tracking-tight">
              FM
            </span>
            <span className="font-bold text-base tracking-tight text-[#0F172A]">
              Flashmind Pro
            </span>
          </a>

          {/* Center: Clean Editorial Section Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center justify-center gap-6 text-xs font-medium"
          >
            <a
              href="#syllabus-directory"
              onClick={(e) => handleScrollToSection(e, 'syllabus-directory')}
              className="text-[#334155] hover:text-[#0F172A] no-underline whitespace-nowrap transition-colors"
            >
              Syllabus
            </a>
            <a
              href="/jkssb-faa-mock-test"
              onClick={(e) => handleNavClick(e, 'mock')}
              className={`no-underline whitespace-nowrap transition-colors ${
                currentMode === 'mock'
                  ? 'text-[#0F172A] font-semibold'
                  : 'text-[#334155] hover:text-[#0F172A]'
              }`}
            >
              Mock Simulator
            </a>
            <a
              href="#telegram-drop"
              onClick={(e) => handleScrollToSection(e, 'telegram-drop')}
              className="text-[#334155] hover:text-[#0F172A] no-underline whitespace-nowrap transition-colors"
            >
              Telegram Bot
            </a>
            <a
              href="#study-sheets"
              onClick={(e) => handleScrollToSection(e, 'study-sheets')}
              className="text-[#334155] hover:text-[#0F172A] no-underline whitespace-nowrap transition-colors"
            >
              Study Sheets
            </a>
          </nav>

          {/* Right: Subtle @FlashMindQuizBot & GitHub + Solid Slate CTA */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="https://t.me/FlashMindQuizBot"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline font-mono text-xs text-[#64748B] hover:text-[#0F172A] no-underline transition-colors"
            >
              @FlashMindQuizBot
            </a>
            <a
              href="https://github.com/faixu/flashmind-quiz-bot"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline text-xs font-medium text-[#64748B] hover:text-[#0F172A] no-underline transition-colors"
            >
              GitHub
            </a>
            <a
              href="/jkssb-faa-mock-test"
              onClick={(e) => handleNavClick(e, 'mock')}
              className="px-3.5 py-2 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold no-underline whitespace-nowrap transition-colors"
            >
              Start Free Mock
            </a>
          </div>
        </div>

        {/* Clean Single-Line Tools & Utilities Sub-Bar (keeps Photo Resizer & all exam utilities 1-click accessible) */}
        <nav
          aria-label="Exam Utilities Navigation"
          className="border-t border-[#E2E8F0] bg-[#F9FAFB]"
        >
          <div className="container-layout flex items-center justify-between gap-4 py-1.5 overflow-x-auto">
            <div className="flex items-center gap-5 text-xs">
              {utilityNavItems.map((item) => {
                const isActive = currentMode === item.mode;
                return (
                  <a
                    key={item.mode}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.mode)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`whitespace-nowrap shrink-0 no-underline py-0.5 transition-colors ${
                      isActive
                        ? 'text-[#0F172A] font-semibold'
                        : 'text-[#64748B] hover:text-[#0F172A] font-medium'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/jkssb-faa-mock-test"
                onClick={(e) => {
                  e.preventDefault();
                  if (onSelectNotif13Mocks) {
                    onSelectNotif13Mocks();
                  } else {
                    onSelectMode('mock');
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="whitespace-nowrap shrink-0 no-underline py-0.5 text-[#64748B] hover:text-[#0F172A] font-medium transition-colors"
              >
                Notif. 13/2025 &amp; Stock Assistant
              </a>
            </div>

            <a
              href="/jkssb-photo-signature-resizer"
              onClick={(e) => handleNavClick(e, 'photo_resizer')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 no-underline px-2.5 py-1 rounded border text-[11px] font-semibold transition-colors ${
                currentMode === 'photo_resizer'
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-[#FFFFFF] text-[#0F172A] border-[#E2E8F0] hover:border-[#94A3B8]'
              }`}
            >
              <Crop className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Photo &amp; Signature Resizer</span>
            </a>
          </div>
        </nav>
      </header>

      {/* Exit Focus Mode Bar */}
      {isFocusMode && onToggleFocusMode && (
        <div className="bg-[#FFFFFF] border-b border-[#E2E8F0]">
          <div className="container-layout py-2 flex items-center justify-between text-xs text-[#334155]">
            <span>Distraction-free focus mode active</span>
            <button
              type="button"
              onClick={onToggleFocusMode}
              className="text-[#0F172A] font-semibold bg-transparent border-0 p-0 cursor-pointer hover:underline"
            >
              Show Study Guide &amp; Navigation
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full">{children}</main>

      {/* Clean Editorial 4-Column Footer */}
      {!isFocusMode && (
        <footer className="bg-[#FFFFFF] border-t border-[#E2E8F0] mt-14">
          <div className="container-layout py-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Column 1: Brand */}
              <div className="space-y-2.5">
                <a
                  href="/"
                  onClick={onSelectHome}
                  className="inline-flex items-center gap-2 font-bold text-sm tracking-tight text-[#0F172A] no-underline"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-[#0F172A] text-white font-mono text-[11px] font-bold">
                    FM
                  </span>
                  <span>Flashmind Pro</span>
                </a>
                <p className="font-mono text-[11px] text-[#64748B] m-0">flashmindpro.in</p>
                <p className="text-xs text-[#334155] leading-relaxed m-0">
                  Distraction-free JKSSB FAA, Accounts Assistant, VLW, JKPSI, AHTO &amp; Stock Assistant CBT practice with −0.25 analytics.
                </p>
              </div>

              {/* Column 2: Syllabus */}
              <div className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] m-0">
                  Syllabus
                </h2>
                <ul className="list-none p-0 m-0 space-y-2 text-xs">
                  <li>
                    <a
                      href="/jkssb-general-knowledge-quiz"
                      onClick={(e) => handleNavClick(e, 'quiz')}
                      className="text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      01–10 Syllabus Matrix
                    </a>
                  </li>
                  <li>
                    <a
                      href="/jkssb-faa-mock-test"
                      onClick={(e) => handleNavClick(e, 'mock')}
                      className="text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      120-Q CBT Mock Simulator
                    </a>
                  </li>
                  <li>
                    <a
                      href="/jkssb-faa-mock-test"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onSelectNotif13Mocks) {
                          onSelectNotif13Mocks();
                        } else {
                          onSelectMode('mock');
                        }
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      AHTO &amp; Stock Assistant Mocks
                    </a>
                  </li>
                  <li>
                    <a
                      href="/current-affairs"
                      onClick={(e) => handleNavClick(e, 'current_affairs')}
                      className="text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      J&amp;K Current Affairs 2026
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 3: Tools */}
              <div className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] m-0">
                  Tools
                </h2>
                <ul className="list-none p-0 m-0 space-y-2 text-xs">
                  <li>
                    <a
                      href="/jkssb-negative-marking-calculator"
                      onClick={(e) => handleNavClick(e, 'calculator')}
                      className="text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      Negative Marking Calculator (−0.25)
                    </a>
                  </li>
                  <li>
                    <a
                      href="/jkssb-photo-signature-resizer"
                      onClick={(e) => handleNavClick(e, 'photo_resizer')}
                      className="text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      Photo &amp; Signature Resizer
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.legalbates.com/image-resizer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      External Image &amp; Signature Tool ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="/jkssb-typing-test"
                      onClick={(e) => handleNavClick(e, 'typing')}
                      className="text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      35 WPM Typing Speed Test
                    </a>
                  </li>
                  <li>
                    <a
                      href="/flashcards"
                      onClick={(e) => handleNavClick(e, 'flip')}
                      className="text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      Active Recall Flashcards
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 4: Community */}
              <div className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] m-0">
                  Community
                </h2>
                <ul className="list-none p-0 m-0 space-y-2 text-xs">
                  <li>
                    <a
                      href="https://t.me/flshmnd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      @flshmnd Telegram Channel
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://t.me/FlashMindQuizBot"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      @FlashMindQuizBot
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/faixu/flashmind-quiz-bot"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#334155] hover:text-[#0F172A] no-underline transition-colors"
                    >
                      github.com/faixu/flashmind-quiz-bot
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="text-[#334155] hover:text-[#0F172A] bg-transparent border-0 p-0 cursor-pointer text-xs transition-colors"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="text-[#334155] hover:text-[#0F172A] bg-transparent border-0 p-0 cursor-pointer text-xs transition-colors"
                    >
                      Contact Support
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
              <p className="m-0">
                © 2026 Flashmind Pro (<span className="font-mono">flashmindpro.in</span>). Independent study portal.
              </p>
              <p className="m-0 font-mono text-[11px] text-[#64748B]">
                JKSSB CBT Standard · +1.00 / −0.25 Marking
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};
