import React from 'react';
import { Crop } from 'lucide-react';
import { StudyMode } from '../types';

interface LayoutProps {
  currentMode: StudyMode;
  onSelectMode: (mode: StudyMode) => void;
  onSelectNotif13Mocks?: () => void;
  onSelectHome: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onOpenPrivacy: () => void;
  onOpenContact: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentMode,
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
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onSelectMode('quiz');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  };

  const navItems: Array<{ label: string; href: string; mode: StudyMode }> = [
    { label: 'Mock Tests', href: '/jkssb-faa-mock-test', mode: 'mock' },
    { label: 'Current Affairs', href: '/current-affairs', mode: 'current_affairs' },
    { label: 'Flashcards', href: '/flashcards', mode: 'flip' },
    { label: 'Cutoff Calculator', href: '/jkssb-negative-marking-calculator', mode: 'calculator' },
    { label: 'Typing Test', href: '/jkssb-typing-test', mode: 'typing' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0F172A]">
      {/* Sticky Minimalist 3-Zone Editorial Navbar */}
      <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="container-layout flex items-center justify-between gap-4 py-3">
          {/* Left: Brand Wordmark */}
          <a
            href="/"
            onClick={onSelectHome}
            className="font-extrabold text-lg tracking-tight text-[#0F172A] no-underline whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <span>FlashMind</span>
          </a>

          {/* Center: Clean Text Navigation Links (Desktop) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center justify-center gap-6 text-sm"
          >
            {navItems.map((item) => {
              const isActive = currentMode === item.mode;
              return (
                <a
                  key={item.mode}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.mode)}
                  className={`whitespace-nowrap shrink-0 no-underline py-1 transition-colors border-b-2 ${
                    isActive
                      ? 'text-[#1D4ED8] font-semibold border-[#1D4ED8]'
                      : 'text-[#475569] hover:text-[#0F172A] font-medium border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Crisp Outlined Photo & Signature Resizer Button */}
          <a
            href="/jkssb-photo-signature-resizer"
            onClick={(e) => handleNavClick(e, 'photo_resizer')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 no-underline px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
              currentMode === 'photo_resizer'
                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                : 'bg-[#FFFFFF] text-[#0F172A] border-[#CBD5E1] hover:bg-[#F8FAFC] hover:border-[#94A3B8]'
            }`}
          >
            <Crop className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Photo &amp; Signature Resizer</span>
          </a>
        </div>

        {/* Mobile / Tablet Single-Line Scrollable Navigation Strip */}
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#E2E8F0] bg-[#F8FAFC]"
        >
          <div className="container-layout flex items-center gap-5 py-2 text-xs overflow-x-auto">
            {navItems.map((item) => {
              const isActive = currentMode === item.mode;
              return (
                <a
                  key={item.mode}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.mode)}
                  className={`whitespace-nowrap shrink-0 no-underline py-0.5 transition-colors ${
                    isActive
                      ? 'text-[#1D4ED8] font-bold'
                      : 'text-[#475569] hover:text-[#0F172A] font-medium'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full py-5 md:py-6">{children}</main>

      {/* Clean Multi-Column Light Editorial Footer */}
      <footer className="bg-[#F8FAFC] border-t border-[#E2E8F0] mt-14">
        <div className="container-layout py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Column */}
            <div className="space-y-2.5">
              <a
                href="/"
                onClick={onSelectHome}
                className="font-extrabold text-base tracking-tight text-[#0F172A] no-underline inline-block"
              >
                FlashMind ExamPrep
              </a>
              <p className="text-xs text-[#475569] leading-relaxed m-0">
                Free JKSSB CBT mock tests, verified syllabus MCQs, J&amp;K Current Affairs, and student
                exam utilities. Independent study portal — not affiliated with JKSSB.
              </p>
            </div>

            {/* Exam Prep Links */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] m-0">
                Exam Preparation
              </h2>
              <ul className="list-none p-0 m-0 space-y-2 text-xs">
                <li>
                  <a
                    href="/jkssb-faa-mock-test"
                    onClick={(e) => handleNavClick(e, 'mock')}
                    className="text-[#475569] hover:text-[#1D4ED8] no-underline transition-colors"
                  >
                    Mock Tests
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
                    className="text-[#475569] hover:text-[#1D4ED8] no-underline transition-colors"
                  >
                    Notif. 13/2025 &amp; 2026 Mocks
                  </a>
                </li>
                <li>
                  <a
                    href="#syllabus-section"
                    onClick={(e) => handleScrollToSection(e, 'syllabus-section')}
                    className="text-[#475569] hover:text-[#1D4ED8] no-underline transition-colors"
                  >
                    Syllabus &amp; Exam Pattern
                  </a>
                </li>
                <li>
                  <a
                    href="/current-affairs"
                    onClick={(e) => handleNavClick(e, 'current_affairs')}
                    className="text-[#475569] hover:text-[#1D4ED8] no-underline transition-colors"
                  >
                    J&amp;K Current Affairs 2026
                  </a>
                </li>
                <li>
                  <a
                    href="/flashcards"
                    onClick={(e) => handleNavClick(e, 'flip')}
                    className="text-[#475569] hover:text-[#1D4ED8] no-underline transition-colors"
                  >
                    Spaced Repetition Flashcards
                  </a>
                </li>
              </ul>
            </div>

            {/* Student Tools Links */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] m-0">
                Student Utilities
              </h2>
              <ul className="list-none p-0 m-0 space-y-2 text-xs">
                <li>
                  <a
                    href="/jkssb-negative-marking-calculator"
                    onClick={(e) => handleNavClick(e, 'calculator')}
                    className="text-[#475569] hover:text-[#1D4ED8] no-underline transition-colors"
                  >
                    Cutoff Calculator (-0.25)
                  </a>
                </li>
                <li>
                  <a
                    href="/jkssb-photo-signature-resizer"
                    onClick={(e) => handleNavClick(e, 'photo_resizer')}
                    className="text-[#475569] hover:text-[#1D4ED8] no-underline transition-colors"
                  >
                    Photo &amp; Signature Resizer
                  </a>
                </li>
                <li>
                  <a
                    href="/jkssb-typing-test"
                    onClick={(e) => handleNavClick(e, 'typing')}
                    className="text-[#475569] hover:text-[#1D4ED8] no-underline transition-colors"
                  >
                    35 WPM Typing Test
                  </a>
                </li>
              </ul>
            </div>

            {/* Information & Legal */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] m-0">
                About &amp; Support
              </h2>
              <ul className="list-none p-0 m-0 space-y-2 text-xs">
                <li>
                  <a
                    href="#about-flashmind"
                    onClick={(e) => handleScrollToSection(e, 'about-flashmind')}
                    className="text-[#475569] hover:text-[#1D4ED8] no-underline transition-colors"
                  >
                    About FlashMind
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="text-[#475569] hover:text-[#1D4ED8] bg-transparent border-0 p-0 cursor-pointer text-xs transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="text-[#475569] hover:text-[#1D4ED8] bg-transparent border-0 p-0 cursor-pointer text-xs transition-colors"
                  >
                    Contact Support
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#475569]">
            <p className="m-0">© 2026 FlashMind ExamPrep. All rights reserved.</p>
            <p className="m-0 font-mono text-[11px] text-[#64748B]">
              JKSSB CBT Mock Simulator · Free Study Resource
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
