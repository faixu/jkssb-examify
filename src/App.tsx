import React, { useState, useEffect } from 'react';
import { CategoryId, Flashcard, StudyMode, UserStats, ActiveMockConfig } from './types';
import { getAllCards, loadCardsForCategory, loadUserStats } from './utils/storage';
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
import { Crop } from 'lucide-react';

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

  // Load and randomize active category's question pool on load or category change
  useEffect(() => {
    let cancelled = false;

    async function loadActiveQuestions() {
      const updated = await loadCardsForCategory(selectedCategory);
      if (!cancelled) setCards(updated);
    }

    loadActiveQuestions().catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [selectedCategory, currentMode]);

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
      onSelectHome={(e) => handleTopicLinkClick(e, 'all')}
      onOpenPrivacy={() => setIsPrivacyModalOpen(true)}
      onOpenContact={() => setIsContactModalOpen(true)}
    >
      {/* Hero (Clean, No Fluff — Max width 720px reading container) */}
      <div className="container-reading mb-8">
        <header className="space-y-3">
          <h1 className="text-2xl font-bold text-[#f1f5f9] leading-tight m-0">
            {currentSEO.h1}
          </h1>
          <p className="text-sm text-[#94a3b8] leading-relaxed m-0">
            {currentSEO.description}
          </p>
          {currentMode !== 'photo_resizer' && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#quiz-container"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('quiz-container')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
              >
                Start Free Test
              </a>
              <a
                href="#syllabus-section"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('syllabus-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-ghost"
              >
                View Syllabus
              </a>
              <a
                href="/jkssb-photo-signature-resizer"
                onClick={(e) => handleModeLinkClick(e, 'photo_resizer')}
                className="btn-ghost"
              >
                <Crop className="w-4 h-4 text-[#6366f1] shrink-0" aria-hidden="true" />
                <span>Photo &amp; Signature Resizer</span>
              </a>
            </div>
          )}
        </header>
      </div>

      {/* Quiz Module (Interactive, SSR'd — Two-column desktop layout container) */}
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
            isDarkMode={true}
            onNavigateToMock={() => {
              setActiveMockConfig(null);
              setCurrentMode('mock');
            }}
            onNavigateToQuiz={() => setCurrentMode('quiz')}
          />
        )}

        {currentMode === 'typing' && <TypingSpeedTest isDarkMode={true} />}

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

      {/* Content Sections (Clean Prose + Lead Magnet Aside inside 720px reading container) */}
      <ContentSection
        currentMode={currentMode}
        selectedCategory={selectedCategory}
        currentSEO={currentSEO}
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
