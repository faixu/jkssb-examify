import React, { useState, useEffect, useMemo } from 'react';
import { CategoryId, Flashcard, StudyMode, UserStats, ActiveMockConfig } from './types';
import { getAllCards, loadCardsForCategory, loadUserStats } from './utils/storage';
import { deduplicateFlashcards } from './data/initialDecks';
import {
  resolveRouteFromLocation,
  getCanonicalSEO,
} from './utils/seo';
import { getPageContentConfig } from './data/contentConfig';
import { Layout } from './components/Layout';
import { QuizCard } from './components/QuizCard';
import { ContentSection } from './components/ContentSection';
import { StudyFlipMode } from './components/StudyFlipMode';
import { MockTestMode } from './components/MockTestMode';
import { CurrentAffairsSection } from './components/CurrentAffairsSection';
import { NegativeMarkingCalculator } from './components/NegativeMarkingCalculator';
import { TypingSpeedTest } from './components/TypingSpeedTest';
import { PhotoSignatureResizer } from './components/PhotoSignatureResizer';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { ContactUsModal } from './components/ContactUsModal';

export default function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? resolveRouteFromLocation(window.location.pathname, window.location.search)
      : { mode: 'quiz' as StudyMode, category: 'all' as CategoryId | 'all' };

  const [cards, setCards] = useState<Flashcard[]>(() => getAllCards());
  const [userStats, setUserStats] = useState<UserStats>(() => loadUserStats());
  const [currentMode, setCurrentMode] = useState<StudyMode>(initialRoute.mode);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(initialRoute.category);
  const [programmaticSlug, setProgrammaticSlug] = useState<string | null>(
    initialRoute.programmaticSlug || null
  );
  const [activeSubTopic, setActiveSubTopic] = useState<string | undefined>(initialRoute.subTopic);
  const [activeMockConfig, setActiveMockConfig] = useState<ActiveMockConfig | null>(null);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Load full question bank so Hero, Subject dropdown, and Sub-Topic dropdown stay dynamically synced
  useEffect(() => {
    let cancelled = false;

    async function loadActiveQuestions() {
      const updated = await loadCardsForCategory(selectedCategory);
      if (!cancelled) setCards(updated);
      // Also ensure full bank is cached in background when landing on a specific category
      if (selectedCategory !== 'all') {
        const fullBank = await loadCardsForCategory('all');
        if (!cancelled) setCards(fullBank);
      }
    }

    loadActiveQuestions().catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [selectedCategory, currentMode]);

  // Dynamically calculated unique question count across the loaded bank
  const totalUniqueMcqs = useMemo(() => deduplicateFlashcards(cards).length, [cards]);

  // Listen for browser back/forward navigation (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = resolveRouteFromLocation(window.location.pathname, window.location.search);
      setCurrentMode(nextRoute.mode);
      setSelectedCategory(nextRoute.category);
      setProgrammaticSlug(nextRoute.programmaticSlug || null);
      setActiveSubTopic(nextRoute.subTopic);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Synchronize clean URL, <title>, <meta name="description">, <meta name="keywords">, OG tags, and <link rel="canonical">
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const seo = getCanonicalSEO(currentMode, selectedCategory, programmaticSlug);

    document.title = seo.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', seo.description);

    const keywordsEl = document.querySelector('meta[name="keywords"]');
    if (keywordsEl) keywordsEl.setAttribute('content', seo.keywords);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', seo.canonicalUrl);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', seo.canonicalUrl);
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', seo.ogImage);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', seo.title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', seo.description);
    const twImg = document.querySelector('meta[name="twitter:image"]');
    if (twImg) twImg.setAttribute('content', seo.ogImage);

    if (window.location.pathname !== seo.path) {
      window.history.pushState(
        { mode: currentMode, category: selectedCategory, programmaticSlug },
        '',
        seo.path
      );
    }
  }, [currentMode, selectedCategory, programmaticSlug]);

  const handleUpdateStats = (newStats: UserStats) => {
    setUserStats(newStats);
  };

  const handleTopicLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, catId: CategoryId | 'all') => {
    e.preventDefault();
    setProgrammaticSlug(null);
    setActiveSubTopic(undefined);
    setSelectedCategory(catId);
    setCurrentMode('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProgrammaticLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    const resolved = resolveRouteFromLocation(`/questions/${slug}`, '');
    setSelectedCategory(resolved.category);
    setProgrammaticSlug(resolved.programmaticSlug || null);
    setActiveSubTopic(resolved.subTopic);
    setCurrentMode('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMockLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setProgrammaticSlug(null);
    setActiveSubTopic(undefined);
    setActiveMockConfig(null);
    setCurrentMode('mock');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleModeLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, mode: StudyMode) => {
    e.preventDefault();
    setProgrammaticSlug(null);
    setActiveSubTopic(undefined);
    setCurrentMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenNotif13Mocks = () => {
    setProgrammaticSlug(null);
    setActiveSubTopic(undefined);
    setActiveMockConfig({ type: 'notif13' });
    setCurrentMode('mock');
  };

  const currentSEO = getCanonicalSEO(currentMode, selectedCategory, programmaticSlug);
  const contentConfig = getPageContentConfig(currentSEO.path);

  return (
    <Layout
      currentMode={currentMode}
      onSelectMode={(mode) => {
        setProgrammaticSlug(null);
        setActiveSubTopic(undefined);
        if (mode !== 'mock') setActiveMockConfig(null);
        setCurrentMode(mode);
      }}
      onSelectNotif13Mocks={handleOpenNotif13Mocks}
      onSelectHome={(e) => handleTopicLinkClick(e, 'all')}
      onOpenPrivacy={() => setIsPrivacyModalOpen(true)}
      onOpenContact={() => setIsContactModalOpen(true)}
    >
      {/* Compact Editorial Hero — keeps Subject/Sub-Topic filters & Question 1 above the fold */}
      <section className="container-layout mb-5 pb-4 border-b border-[#E2E8F0]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-tight tracking-tight m-0">
              {currentSEO.h1}
            </h1>
            <p className="text-sm text-[#475569] leading-relaxed m-0">
              {currentSEO.path === '/' && totalUniqueMcqs > 500
                ? `Practice ${totalUniqueMcqs.toLocaleString()} verified JKSSB MCQs, 120-question CBT mocks with −0.25 negative marking, and J&K Current Affairs — 100% free.`
                : currentSEO.description}
            </p>
          </div>

          {currentMode !== 'photo_resizer' && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="/jkssb-faa-mock-test"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentMode === 'mock') {
                    document.getElementById('quiz-container')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    setProgrammaticSlug(null);
                    setActiveSubTopic(undefined);
                    setActiveMockConfig(null);
                    setCurrentMode('mock');
                  }
                }}
                className="btn-primary whitespace-nowrap"
              >
                Start Free Mock Test
              </a>
              <a
                href="/jkssb-faa-mock-test"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenNotif13Mocks();
                }}
                className="btn-ghost whitespace-nowrap"
              >
                Notif. 13/2025 &amp; 2026 Mocks
              </a>
              <a
                href="#syllabus-section"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('syllabus-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-ghost whitespace-nowrap"
              >
                View Syllabus
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Primary Interactive Workspace (Quiz / Mock / Current Affairs / Tools) */}
      <section
        id="quiz-container"
        aria-labelledby="quiz-heading"
        className="container-layout mb-12"
      >
        <h2 id="quiz-heading" className="sr-only">
          Interactive Practice Questions
        </h2>

        {currentMode === 'quiz' && (
          <QuizCard
            cards={cards}
            userStats={userStats}
            onUpdateStats={handleUpdateStats}
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              setProgrammaticSlug(null);
              setActiveSubTopic(undefined);
              setSelectedCategory(cat);
            }}
            initialSubTopic={activeSubTopic}
            pdfDownloadUrl={contentConfig.leadMagnet.pdfUrl}
          />
        )}

        {currentMode === 'mock' && (
          <MockTestMode
            cards={cards}
            userStats={userStats}
            onUpdateStats={handleUpdateStats}
            activeMockConfig={activeMockConfig}
            onClearActiveMockConfig={() => setActiveMockConfig(null)}
          />
        )}

        {currentMode === 'current_affairs' && <CurrentAffairsSection />}

        {currentMode === 'flip' && (
          <StudyFlipMode
            cards={cards}
            userStats={userStats}
            onUpdateStats={handleUpdateStats}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}

        {currentMode === 'calculator' && (
          <NegativeMarkingCalculator
            isDarkMode={false}
            onNavigateToMock={() => {
              setActiveMockConfig(null);
              setCurrentMode('mock');
            }}
            onNavigateToQuiz={() => setCurrentMode('quiz')}
          />
        )}

        {currentMode === 'typing' && <TypingSpeedTest isDarkMode={false} />}

        {currentMode === 'photo_resizer' && (
          <PhotoSignatureResizer
            onBackToQuiz={() => {
              setProgrammaticSlug(null);
              setActiveSubTopic(undefined);
              setCurrentMode('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </section>

      {/* Crawlable Editorial SEO Section (Exam Pattern, Subjects, 6 Collapsible FAQs) */}
      <ContentSection
        currentMode={currentMode}
        selectedCategory={selectedCategory}
        currentSEO={currentSEO}
        totalUniqueMcqs={totalUniqueMcqs}
        onTopicLinkClick={handleTopicLinkClick}
        onMockLinkClick={handleMockLinkClick}
        onModeLinkClick={handleModeLinkClick}
        onProgrammaticLinkClick={handleProgrammaticLinkClick}
      />

      {/* Privacy & Contact Modals */}
      <PrivacyPolicyModal isOpen={isPrivacyModalOpen} onClose={() => setIsPrivacyModalOpen(false)} />
      <ContactUsModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </Layout>
  );
}
