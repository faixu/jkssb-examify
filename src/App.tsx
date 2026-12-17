import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Maximize2, Minimize2 } from 'lucide-react';
import { CategoryId, Flashcard, StudyMode, UserStats, ActiveMockConfig } from './types';
import { getAllCards, loadCardsForCategory, loadUserStats } from './utils/storage';
import { deduplicateFlashcards } from './data/initialDecks';
import {
  resolveRouteFromLocation,
  getCanonicalSEO,
} from './utils/seo';
import { getPageContentConfig } from './data/contentConfig';
import { Layout } from './components/Layout';
import { HeroNordic } from './components/HeroNordic';
import { SyllabusGridSection } from './components/SyllabusGridSection';
import { TelegramDropBand } from './components/TelegramDropBand';
import { PracticeModal } from './components/PracticeModal';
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
  const [landingPath, setLandingPath] = useState<string | null>(
    initialRoute.landingPath || null
  );
  const [activeSubTopic, setActiveSubTopic] = useState<string | undefined>(initialRoute.subTopic);
  const [activeMockConfig, setActiveMockConfig] = useState<ActiveMockConfig | null>(() => {
    if (
      initialRoute.landingPath === '/jkssb-ahto-mock-test' ||
      initialRoute.landingPath === '/jkssb-stock-assistant-mock-test' ||
      initialRoute.landingPath === '/jkssb-notification-13-2025-mock-test'
    ) {
      return { type: 'notif13' };
    }
    return null;
  });
  const [isFocusMode, setIsFocusMode] = useState<boolean>(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const [practiceModalState, setPracticeModalState] = useState<{
    isOpen: boolean;
    subjectLabel: string;
    subSectionLabel: string;
    sourcePool: Flashcard[];
  }>({
    isOpen: false,
    subjectLabel: '',
    subSectionLabel: '',
    sourcePool: [],
  });

  // Load full question bank so Hero, Syllabus Matrix, and QuizCard stay dynamically synced
  useEffect(() => {
    let cancelled = false;

    async function loadActiveQuestions() {
      const updated = await loadCardsForCategory(selectedCategory);
      if (!cancelled) setCards(updated);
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

  const allUniqueCards = useMemo(() => deduplicateFlashcards(cards), [cards]);
  const totalUniqueMcqs = allUniqueCards.length;

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = resolveRouteFromLocation(window.location.pathname, window.location.search);
      setCurrentMode(nextRoute.mode);
      setSelectedCategory(nextRoute.category);
      setProgrammaticSlug(nextRoute.programmaticSlug || null);
      setLandingPath(nextRoute.landingPath || null);
      setActiveSubTopic(nextRoute.subTopic);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const seo = getCanonicalSEO(currentMode, selectedCategory, programmaticSlug, landingPath);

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

    const hreflangEl = document.querySelector('link[rel="alternate"][hreflang="en-IN"]');
    if (hreflangEl) hreflangEl.setAttribute('href', seo.canonicalUrl);

    if (window.location.pathname !== seo.path) {
      window.history.pushState(
        { mode: currentMode, category: selectedCategory, programmaticSlug, landingPath },
        '',
        seo.path
      );
    }
  }, [currentMode, selectedCategory, programmaticSlug, landingPath]);

  const handleUpdateStats = (newStats: UserStats) => {
    setUserStats(newStats);
  };

  const handleTopicLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, catId: CategoryId | 'all') => {
    e.preventDefault();
    setProgrammaticSlug(null);
    setLandingPath(null);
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
    setLandingPath(null);
    setActiveSubTopic(resolved.subTopic);
    setCurrentMode('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLandingPathClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    const resolved = resolveRouteFromLocation(path, '');
    setSelectedCategory(resolved.category);
    setProgrammaticSlug(null);
    setLandingPath(resolved.landingPath || path);
    setActiveSubTopic(resolved.subTopic);
    if (resolved.mode === 'mock') {
      setActiveMockConfig({ type: 'notif13' });
    } else {
      setActiveMockConfig(null);
    }
    setCurrentMode(resolved.mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMockLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setProgrammaticSlug(null);
    setLandingPath(null);
    setActiveSubTopic(undefined);
    setActiveMockConfig(null);
    setCurrentMode('mock');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleModeLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, mode: StudyMode) => {
    e.preventDefault();
    setProgrammaticSlug(null);
    setLandingPath(null);
    setActiveSubTopic(undefined);
    setCurrentMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenNotif13Mocks = () => {
    setProgrammaticSlug(null);
    setLandingPath(null);
    setActiveSubTopic(undefined);
    setActiveMockConfig({ type: 'notif13' });
    setCurrentMode('mock');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFullMock = () => {
    setProgrammaticSlug(null);
    setLandingPath(null);
    setActiveSubTopic(undefined);
    setActiveMockConfig(null);
    setCurrentMode('mock');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPracticeModal = (
    subjectLabel: string,
    subSectionLabel: string,
    sourcePool: Flashcard[]
  ) => {
    setPracticeModalState({
      isOpen: true,
      subjectLabel,
      subSectionLabel,
      sourcePool: sourcePool.length > 0 ? sourcePool : allUniqueCards,
    });
  };

  const currentSEO = getCanonicalSEO(currentMode, selectedCategory, programmaticSlug, landingPath);
  const contentConfig = getPageContentConfig(currentSEO.path);
  const isHomeRoute = currentMode === 'quiz' && selectedCategory === 'all' && !programmaticSlug && !landingPath;

  return (
    <Layout
      currentMode={currentMode}
      isFocusMode={isFocusMode}
      onToggleFocusMode={() => setIsFocusMode((prev) => !prev)}
      onSelectMode={(mode) => {
        setProgrammaticSlug(null);
        setLandingPath(null);
        setActiveSubTopic(undefined);
        if (mode !== 'mock') setActiveMockConfig(null);
        setCurrentMode(mode);
      }}
      onSelectNotif13Mocks={handleOpenNotif13Mocks}
      onSelectHome={(e) => handleTopicLinkClick(e, 'all')}
      onOpenPrivacy={() => setIsPrivacyModalOpen(true)}
      onOpenContact={() => setIsContactModalOpen(true)}
    >
      {/* Nordic Editorial Homepage Hero & 10-Subject Directory on '/' */}
      {isHomeRoute && !isFocusMode && (
        <>
          <HeroNordic
            totalUniqueMcqs={totalUniqueMcqs}
            previewPool={allUniqueCards}
            onStartFullMock={handleOpenFullMock}
            onExploreSubjects={() => {
              document.getElementById('syllabus-directory')?.scrollIntoView({ behavior: 'smooth' });
            }}
            onOpenPracticeModal={handleOpenPracticeModal}
          />
          <SyllabusGridSection
            allCards={allUniqueCards}
            onPracticeSubSection={handleOpenPracticeModal}
          />
        </>
      )}

      {/* Compact Page Header for specific topic routes / secondary modes */}
      {!isHomeRoute && !isFocusMode && (
        <section className="container-layout pt-6 mb-5 pb-4 border-b border-[#E2E8F0]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <a
                href="/"
                onClick={(e) => handleTopicLinkClick(e, 'all')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:underline no-underline mb-0.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Flashmind Pro Home</span>
              </a>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-tight tracking-tight m-0">
                {currentSEO.h1}
              </h1>
              <p className="text-sm text-[#334155] leading-relaxed m-0">
                {currentSEO.description}
              </p>
            </div>

            {currentMode !== 'photo_resizer' && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsFocusMode((prev) => !prev)}
                  className="btn-ghost text-xs py-2 px-3"
                >
                  {isFocusMode ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Exit Focus</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Focus Mode</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Primary Interactive Workspace (Quiz / Mock / Current Affairs / Tools) */}
      <section
        id="quiz-container"
        aria-labelledby="quiz-heading"
        className={`container-layout ${isHomeRoute ? 'py-10' : 'pb-10'}`}
      >
        {isHomeRoute && !isFocusMode ? (
          <div className="mb-5 space-y-1">
            <p className="font-mono text-xs text-[#64748B] m-0">FULL INTERACTIVE PRACTICE DESK</p>
            <h2 id="quiz-heading" className="text-2xl font-bold text-[#0F172A] tracking-tight m-0">
              JKSSB Subject &amp; Sub-Topic Quiz Simulator
            </h2>
          </div>
        ) : (
          <h2 id="quiz-heading" className="sr-only">
            Interactive Practice Workspace
          </h2>
        )}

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
            isFocusMode={isFocusMode}
            onToggleFocusMode={() => setIsFocusMode((prev) => !prev)}
          />
        )}

        {currentMode === 'mock' && (
          <MockTestMode
            cards={cards}
            userStats={userStats}
            onUpdateStats={handleUpdateStats}
            activeMockConfig={activeMockConfig}
            onClearActiveMockConfig={() => setActiveMockConfig(null)}
            onBackToPractice={() => {
              setProgrammaticSlug(null);
              setActiveSubTopic(undefined);
              setActiveMockConfig(null);
              setCurrentMode('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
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
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToQuiz={() => {
              setCurrentMode('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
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

      {/* Nightly Telegram Quiz Drop Band (@FlashMindQuizBot -> @flshmnd) */}
      {isHomeRoute && !isFocusMode && <TelegramDropBand />}

      {/* Crawlable Editorial SEO Section (Exam Pattern, Subjects, FAQs, Solved Samples) */}
      {!isFocusMode && (
        <ContentSection
          currentMode={currentMode}
          selectedCategory={selectedCategory}
          currentSEO={currentSEO}
          totalUniqueMcqs={totalUniqueMcqs}
          onTopicLinkClick={handleTopicLinkClick}
          onMockLinkClick={handleMockLinkClick}
          onModeLinkClick={handleModeLinkClick}
          onProgrammaticLinkClick={handleProgrammaticLinkClick}
          onLandingPathClick={handleLandingPathClick}
        />
      )}

      {/* Interactive Shuffled Practice Modal */}
      <PracticeModal
        isOpen={practiceModalState.isOpen}
        subjectLabel={practiceModalState.subjectLabel}
        subSectionLabel={practiceModalState.subSectionLabel}
        sourcePool={practiceModalState.sourcePool}
        onClose={() => setPracticeModalState((prev) => ({ ...prev, isOpen: false }))}
        onOpenFullCbtMock={handleOpenFullMock}
      />

      {/* Privacy & Contact Modals */}
      <PrivacyPolicyModal isOpen={isPrivacyModalOpen} onClose={() => setIsPrivacyModalOpen(false)} />
      <ContactUsModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </Layout>
  );
}
