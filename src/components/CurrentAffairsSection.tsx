import React, { useState, useMemo, useEffect } from 'react';
import {
  CACategoryId,
  CurrentAffairsMCQ,
  CA_CATEGORIES,
  CA_TOPICS_BY_CATEGORY,
} from '../types/currentAffairs';
import { SAMPLE_CURRENT_AFFAIRS_MCQS } from '../data/currentAffairsData';
import { fisherYatesShuffle } from '../data/initialDecks';
import {
  Globe,
  MapPin,
  Flag,
  ChevronDown,
  Filter,
  Search,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Bookmark,
  Calendar,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  Layers,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import { PushToTelegramButton } from './PushToTelegramButton';
import { BulkTelegramBroadcaster } from './BulkTelegramBroadcaster';

export const CurrentAffairsSection: React.FC = () => {
  // 1. Tier 1 State (Main Category)
  const [selectedCategory, setSelectedCategory] = useState<CACategoryId>('jammu_kashmir');

  // 2. Tier 2 State (Subcategory / Topic) - Defaults to 'all'
  const [selectedTopic, setSelectedTopic] = useState<string>('all');

  // Search keyword state
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected Exam Tag filter ('all' or specific tag like 'JKSSB', 'UPSC', 'SSC')
  const [selectedExamTag, setSelectedExamTag] = useState<string>('all');

  // Selected Edition filter ('all' | 'jan_to_sept_2026' | 'high_yield')
  const [selectedEdition, setSelectedEdition] = useState<'all' | 'jan_to_sept_2026' | 'high_yield'>('all');

  // Loading state simulation when switching tier 1 or tier 2
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // User interactive answers state: Record<mcqId, selectedOptionIndex>
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});

  // Revealed answers state: Record<mcqId, boolean>
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  // Expanded explanations state: Record<mcqId, boolean>
  const [expandedExplanations, setExpandedExplanations] = useState<Record<string, boolean>>({});

  // Bookmarked questions
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  // Show only bookmarked
  const [showOnlyBookmarked, setShowOnlyBookmarked] = useState<boolean>(false);

  // Shuffled question pool initialized on mount/refresh via unbiased Fisher-Yates shuffle
  const [shuffledPool, setShuffledPool] = useState<CurrentAffairsMCQ[]>(() =>
    fisherYatesShuffle(SAMPLE_CURRENT_AFFAIRS_MCQS)
  );

  // Available topics for currently selected Tier 1 category
  const availableTopics = useMemo(() => {
    return CA_TOPICS_BY_CATEGORY[selectedCategory] || [];
  }, [selectedCategory]);

  // Handle Tier 1 Dropdown change: MUST reset Tier 2 dropdown to 'all'
  const handleCategoryChange = (newCategory: CACategoryId) => {
    if (newCategory === selectedCategory) return;
    setIsLoading(true);
    setSelectedCategory(newCategory);
    setSelectedTopic('all'); // Crucial reset requirement
    setTimeout(() => {
      setIsLoading(false);
    }, 250);
  };

  // Handle Tier 2 Dropdown change
  const handleTopicChange = (newTopic: string) => {
    setIsLoading(true);
    setSelectedTopic(newTopic);
    setTimeout(() => {
      setIsLoading(false);
    }, 180);
  };

  // Reset all filters and re-shuffle pool
  const handleResetFilters = () => {
    setIsLoading(true);
    setShuffledPool(fisherYatesShuffle(SAMPLE_CURRENT_AFFAIRS_MCQS));
    setUserAnswers({});
    setRevealedAnswers({});
    setExpandedExplanations({});
    setSelectedCategory('jammu_kashmir');
    setSelectedTopic('all');
    setSelectedEdition('all');
    setSearchQuery('');
    setSelectedExamTag('all');
    setShowOnlyBookmarked(false);
    setTimeout(() => {
      setIsLoading(false);
    }, 200);
  };

  // Filtered MCQs
  const filteredMCQs = useMemo(() => {
    return shuffledPool.filter((mcq) => {
      // 1. Category filter
      if (mcq.category !== selectedCategory) return false;

      // 2. Topic filter
      if (selectedTopic !== 'all' && mcq.topic !== selectedTopic) return false;

      // 3. Edition filter
      if (selectedEdition === 'jan_to_sept_2026' && !mcq.id.startsWith('ca-2026-pdf-')) {
        return false;
      }
      if (selectedEdition === 'high_yield' && !mcq.id.startsWith('ca-jk-') && !mcq.id.startsWith('ca-nat-') && !mcq.id.startsWith('ca-intl-')) {
        return false;
      }

      // 4. Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesQuestion = mcq.question.toLowerCase().includes(query);
        const matchesExplanation = mcq.explanation.toLowerCase().includes(query);
        const matchesTopic = mcq.topic.toLowerCase().includes(query);
        const matchesOptions = mcq.options.some((opt) => opt.toLowerCase().includes(query));
        if (!matchesQuestion && !matchesExplanation && !matchesTopic && !matchesOptions) {
          return false;
        }
      }

      // 5. Exam tag filter
      if (selectedExamTag !== 'all' && !mcq.examTags.includes(selectedExamTag)) {
        return false;
      }

      // 6. Bookmarked filter
      if (showOnlyBookmarked && !bookmarkedIds.has(mcq.id)) {
        return false;
      }

      return true;
    });
  }, [shuffledPool, selectedCategory, selectedTopic, selectedEdition, searchQuery, selectedExamTag, showOnlyBookmarked, bookmarkedIds]);

  // Handle Option Click
  const handleSelectOption = (mcqId: string, optionIndex: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [mcqId]: optionIndex,
    }));
    // Auto-reveal explanation upon choosing
    setRevealedAnswers((prev) => ({
      ...prev,
      [mcqId]: true,
    }));
    setExpandedExplanations((prev) => ({
      ...prev,
      [mcqId]: true,
    }));
  };

  // Toggle Reveal Answer
  const toggleRevealAnswer = (mcqId: string) => {
    setRevealedAnswers((prev) => {
      const next = !prev[mcqId];
      if (next) {
        setExpandedExplanations((ePrev) => ({ ...ePrev, [mcqId]: true }));
      }
      return { ...prev, [mcqId]: next };
    });
  };

  // Toggle Explanation Accordion
  const toggleExplanation = (mcqId: string) => {
    setExpandedExplanations((prev) => ({
      ...prev,
      [mcqId]: !prev[mcqId],
    }));
  };

  // Toggle Bookmark
  const toggleBookmark = (mcqId: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(mcqId)) {
        next.delete(mcqId);
      } else {
        next.add(mcqId);
      }
      return next;
    });
  };

  const currentCategoryMeta = useMemo(() => {
    return CA_CATEGORIES.find((c) => c.id === selectedCategory) || CA_CATEGORIES[0];
  }, [selectedCategory]);

  // Overall category icon
  const renderCategoryIcon = (id: CACategoryId, className: string = 'w-4 h-4') => {
    switch (id) {
      case 'jammu_kashmir':
        return <MapPin className={className} />;
      case 'national':
        return <Flag className={className} />;
      case 'international':
        return <Globe className={className} />;
    }
  };

  return (
    <div className="container-layout py-6 space-y-6">
      {/* Header Banner */}
      <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>JK Current Affairs &amp; JKSSB Current Affairs 2026</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
              JK Current Affairs &amp; JKSSB Current Affairs 2026 MCQ Bank
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] max-w-2xl leading-relaxed">
              Daily &amp; monthly <strong className="text-[#0F172A]">Jammu and Kashmir Current Affairs</strong>,{' '}
              <strong className="text-[#0F172A]">JKSSB Current Affairs</strong>, National flagship policies, ISRO/DRDO science &amp; technology, and World events curated for JKSSB FAA, Patwari, JKPSI Sub-Inspector, Junior Assistant, JKPSC, and UPSC exams.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex items-center gap-3 bg-[#FFFFFF] p-3 rounded-lg border border-[#E2E8F0] shrink-0 self-start md:self-auto">
            <div className="text-center px-3 border-r border-[#E2E8F0]">
              <div className="text-[11px] text-[#475569] font-medium">Available</div>
              <div className="text-base sm:text-lg font-bold text-[#1D4ED8] tabular-nums">
                {filteredMCQs.length} MCQs
              </div>
            </div>
            <div className="text-center px-3">
              <div className="text-[11px] text-[#475569] font-medium">Attempted</div>
              <div className="text-base sm:text-lg font-bold text-[#15803D] tabular-nums">
                {Object.keys(userAnswers).filter((id) => filteredMCQs.some((m) => m.id === id)).length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Tier Dynamic Filtering Control Card */}
      <div className="bg-[#FFFFFF] rounded-xl border border-[#E2E8F0] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-[#0F172A] font-semibold text-sm sm:text-base">
            <SlidersHorizontal className="w-4 h-4 text-[#1D4ED8]" />
            <span>Multi-Tier Category &amp; Topic Filter</span>
          </div>

          {(selectedTopic !== 'all' || selectedEdition !== 'all' || searchQuery || selectedExamTag !== 'all' || showOnlyBookmarked) && (
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#1D4ED8] transition cursor-pointer font-medium"
              title="Reset all filters to default"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Question Edition Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-[#475569] font-medium shrink-0">Collection:</span>
          <button
            onClick={() => setSelectedEdition('all')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer border ${
              selectedEdition === 'all'
                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
            }`}
          >
            All Questions (Master Bank)
          </button>
          <button
            onClick={() => setSelectedEdition('jan_to_sept_2026')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer border flex items-center gap-1.5 ${
              selectedEdition === 'jan_to_sept_2026'
                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Jan – Sept 2026 Special (167 MCQs)</span>
          </button>
          <button
            onClick={() => setSelectedEdition('high_yield')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer border ${
              selectedEdition === 'high_yield'
                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
            }`}
          >
            High-Yield Focus
          </button>
        </div>

        {/* 2-Tier Dropdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Dropdown 1: Main Category (Tier 1) */}
          <div className="space-y-1.5">
            <label className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
              <span className="flex items-center gap-1.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#1D4ED8] text-white text-[10px] tabular-nums">1</span>
                Primary Category (Tier 1)
              </span>
              <span className="text-[11px] text-[#475569]">3 Major Spheres</span>
            </label>

            <div className="relative">
              <select
                aria-label="Select Primary Current Affairs Category"
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value as CACategoryId)}
                className="w-full appearance-none rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#CBD5E1] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 text-[#0F172A] px-3.5 py-2.5 pr-10 text-xs sm:text-sm font-medium transition cursor-pointer"
              >
                {CA_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-[#475569]">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
            <p className="text-[11px] text-[#475569] flex items-center gap-1">
              {renderCategoryIcon(selectedCategory, 'w-3 h-3 text-[#1D4ED8] shrink-0')}
              <span className="truncate">{currentCategoryMeta.description}</span>
            </p>
          </div>

          {/* Dropdown 2: Dynamic Subcategory / Topic Menu (Tier 2) */}
          <div className="space-y-1.5">
            <label className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
              <span className="flex items-center gap-1.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#0F172A] text-white text-[10px] tabular-nums">2</span>
                Subcategory / Specific Topic (Tier 2)
              </span>
              <span className="text-[11px] text-[#475569] font-mono">Dynamic Menu</span>
            </label>

            <div className="relative">
              <select
                aria-label="Select Current Affairs Topic or Subcategory"
                value={selectedTopic}
                onChange={(e) => handleTopicChange(e.target.value)}
                className="w-full appearance-none rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#CBD5E1] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 text-[#0F172A] px-3.5 py-2.5 pr-10 text-xs sm:text-sm font-medium transition cursor-pointer"
              >
                <option value="all">
                  All Topics / Subcategories ({availableTopics.length} available)
                </option>
                {availableTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-[#475569]">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
            <p className="text-[11px] text-[#475569]">
              {selectedTopic === 'all'
                ? `Browsing all ${availableTopics.length} subcategories in ${currentCategoryMeta.shortName}`
                : `Focused on: ${selectedTopic}`}
            </p>
          </div>
        </div>

        {/* Secondary Filter Row: Search & Exam Tag filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          {/* Keyword Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by scheme, bridge, summit, or key terms..."
              className="w-full bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg pl-10 pr-4 py-2 text-xs sm:text-sm text-[#0F172A] placeholder-[#64748B] focus:outline-none focus:border-[#1D4ED8] transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#475569] hover:text-[#0F172A] text-xs cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Exam Tag Quick Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 shrink-0">
            {['all', 'JKSSB', 'UPSC', 'SSC CGL', 'JKPSC'].map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedExamTag(tag)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                  selectedExamTag === tag
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
                }`}
              >
                {tag === 'all' ? 'All Exams' : tag}
              </button>
            ))}

            {/* Bookmarks Toggle */}
            <button
              onClick={() => setShowOnlyBookmarked((prev) => !prev)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 whitespace-nowrap transition cursor-pointer border ${
                showOnlyBookmarked
                  ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
              }`}
              title="Show only bookmarked questions"
            >
              <Bookmark className={`w-3.5 h-3.5 ${showOnlyBookmarked ? 'fill-[#D97706] text-[#D97706]' : ''}`} />
              <span className="tabular-nums">Saved ({bookmarkedIds.size})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Active Results Status Bar */}
      <div className="flex items-center justify-between text-xs text-[#475569] px-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-[#0F172A] tabular-nums">
            {filteredMCQs.length} Question{filteredMCQs.length === 1 ? '' : 's'} Found
          </span>
          <span>·</span>
          <span>{currentCategoryMeta.name}</span>
          {selectedTopic !== 'all' && (
            <>
              <span>/</span>
              <span className="text-[#1D4ED8] font-medium truncate max-w-xs">{selectedTopic}</span>
            </>
          )}
        </div>

        {filteredMCQs.length > 0 && (
          <div className="hidden sm:flex items-center gap-1.5 text-[#475569]">
            <span>Instant Recall Mode</span>
          </div>
        )}
      </div>

      {/* Bulk Push 20+ Current Affairs Questions at Once to @flshmnd */}
      {filteredMCQs.length > 0 && (
        <BulkTelegramBroadcaster
          defaultCount={20}
          batchTitle={`JK & JKSSB Current Affairs 2026 (${currentCategoryMeta.shortName})`}
          mcqs={filteredMCQs.slice(0, 50).map((mcq) => ({
            question: mcq.question,
            options: mcq.options,
            correctIndex: mcq.correctOptionIndex,
            explanation: mcq.explanation,
          }))}
        />
      )}

      {/* Loading Skeleton Transition */}
      {isLoading ? (
        <div className="space-y-4 min-h-[420px]">
          {[1, 2, 3].map((n) => (
            <div key={n} className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-3">
              <div className="h-4 bg-[#E2E8F0] rounded w-1/4" />
              <div className="h-6 bg-[#E2E8F0] rounded w-3/4" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-12 bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : filteredMCQs.length === 0 ? (
        /* Empty State */
        <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-8 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center text-[#475569]">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[#0F172A]">No MCQs Match Your Current Filters</h3>
            <p className="text-xs text-[#475569] max-w-md mx-auto">
              We couldn&apos;t find any questions under &quot;{selectedTopic}&quot; matching your search criteria.
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="btn-primary text-xs"
          >
            Reset Filters &amp; View All
          </button>
        </div>
      ) : (
        /* MCQ List Container */
        <div className="space-y-5">
          {filteredMCQs.map((mcq, idx) => {
            const hasAnswered = userAnswers[mcq.id] !== undefined;
            const userAnswerIndex = userAnswers[mcq.id];
            const isRevealed = revealedAnswers[mcq.id];
            const isExplanationExpanded = expandedExplanations[mcq.id];
            const isCorrect = userAnswerIndex === mcq.correctOptionIndex;
            const isBookmarked = bookmarkedIds.has(mcq.id);

            return (
              <div
                key={mcq.id}
                className={`rounded-xl border transition bg-[#FFFFFF] overflow-hidden ${
                  hasAnswered
                    ? isCorrect
                      ? 'border-[#15803D]'
                      : 'border-[#B91C1C]'
                    : 'border-[#E2E8F0]'
                }`}
              >
                {/* Question Header: Meta & Bookmark */}
                <div className="px-4 sm:px-5 py-3 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 bg-[#F8FAFC]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-[#EFF6FF] text-[#1D4ED8] font-mono text-xs font-semibold border border-[#BFDBFE] tabular-nums">
                      Q{idx + 1}
                    </span>

                    <span className="text-xs font-medium text-[#475569]">
                      {mcq.topic}
                    </span>

                    {mcq.examTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-[#FFFFFF] text-[#475569] border border-[#E2E8F0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] text-[#475569] flex items-center gap-1 font-mono tabular-nums">
                      <Calendar className="w-3 h-3" />
                      {new Date(mcq.date).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>

                    <PushToTelegramButton
                      compact
                      mcq={{
                        question: mcq.question,
                        options: mcq.options,
                        correctIndex: mcq.correctOptionIndex,
                        explanation: mcq.explanation,
                      }}
                    />

                    <button
                      onClick={() => toggleBookmark(mcq.id)}
                      className={`p-1.5 rounded-lg border transition cursor-pointer ${
                        isBookmarked
                          ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                          : 'bg-[#FFFFFF] text-[#475569] hover:text-[#0F172A] border-[#E2E8F0] hover:border-[#CBD5E1]'
                      }`}
                      title={isBookmarked ? 'Remove bookmark' : 'Bookmark this question'}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#D97706]' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Question Body */}
                <div className="p-4 sm:p-5 space-y-4">
                  <h3 className="text-sm sm:text-base font-semibold text-[#0F172A] leading-relaxed">
                    {mcq.question}
                  </h3>

                  {/* 4 Interactive Options (A, B, C, D) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {mcq.options.map((option, optIdx) => {
                      const letter = String.fromCharCode(65 + optIdx);
                      const isSelected = userAnswerIndex === optIdx;
                      const isThisCorrect = optIdx === mcq.correctOptionIndex;

                      let optionClasses =
                        'relative flex items-center gap-3 p-3 sm:p-3.5 rounded-lg border text-left text-xs sm:text-sm font-medium transition cursor-pointer select-none ';

                      if (isRevealed || hasAnswered) {
                        if (isThisCorrect) {
                          optionClasses += 'bg-[#F0FDF4] border-[#15803D] text-[#14532D]';
                        } else if (isSelected) {
                          optionClasses += 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]';
                        } else {
                          optionClasses += 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]';
                        }
                      } else {
                        optionClasses +=
                          'bg-[#FFFFFF] hover:bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CBD5E1] text-[#0F172A]';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(mcq.id, optIdx)}
                          className={optionClasses}
                        >
                          <span
                            className={`flex items-center justify-center w-6 h-6 rounded text-xs font-bold font-mono shrink-0 ${
                              isRevealed || hasAnswered
                                ? isThisCorrect
                                  ? 'bg-[#15803D] text-white'
                                  : isSelected
                                  ? 'bg-[#B91C1C] text-white'
                                  : 'bg-[#E2E8F0] text-[#64748B]'
                                : 'bg-[#F1F5F9] text-[#475569]'
                            }`}
                          >
                            {letter}
                          </span>

                          <span className="flex-1 leading-relaxed">{option}</span>

                          {(isRevealed || hasAnswered) && (
                            <span className="shrink-0 flex items-center gap-1 text-[11px] font-semibold">
                              {isThisCorrect ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                                  <span className="text-[#15803D] hidden sm:inline">Correct</span>
                                </>
                              ) : isSelected ? (
                                <>
                                  <XCircle className="w-4 h-4 text-[#B91C1C]" />
                                  <span className="text-[#B91C1C] hidden sm:inline">Incorrect</span>
                                </>
                              ) : null}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Action Bar (Reveal Answer & Toggle Explanation) */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0] text-xs">
                    <button
                      type="button"
                      onClick={() => toggleRevealAnswer(mcq.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] transition cursor-pointer font-semibold"
                    >
                      {isRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-[#1D4ED8]" />
                          <span>Hide Answer</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-[#1D4ED8]" />
                          <span>Reveal Answer</span>
                        </>
                      )}
                    </button>

                    {isRevealed && (
                      <button
                        type="button"
                        onClick={() => toggleExplanation(mcq.id)}
                        className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline font-semibold transition cursor-pointer"
                      >
                        <span>{isExplanationExpanded ? 'Collapse Analysis' : 'Read Detailed Notes'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isExplanationExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Collapsible Detailed Explanation Accordion */}
                  {isRevealed && isExplanationExpanded && (
                    <div className="mt-2 p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                      <div className="flex items-center gap-2 text-[#1D4ED8] font-semibold text-xs uppercase tracking-wider">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Exam Explanation &amp; Key Takeaway</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#0F172A] leading-relaxed">
                        {mcq.explanation}
                      </p>
                      <div className="flex items-center justify-between pt-1 text-[11px] text-[#475569] font-mono">
                        <span>Correct Choice: Option {String.fromCharCode(65 + mcq.correctOptionIndex)}</span>
                        <span>Official Syllabus Aligned</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Authoritative SEO Content Hub: JK Current Affairs & JKSSB Current Affairs 2026 Digest & FAQs */}
      <section
        aria-label="JK Current Affairs and JKSSB Current Affairs 2026 Study Guide"
        className="mt-8 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 sm:p-7 space-y-6"
      >
        <div className="space-y-2 border-b border-[#E2E8F0] pb-4">
          <h2 className="text-base sm:text-xl font-bold text-[#0F172A]">
            JK Current Affairs 2026 &amp; JKSSB Current Affairs: Complete Jammu &amp; Kashmir Exam Guide
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            Whether you are preparing for <strong className="text-[#0F172A]">JKSSB Finance Account Assistant (FAA)</strong>, <strong className="text-[#0F172A]">Patwari</strong>, <strong className="text-[#0F172A]">JKPSI Sub-Inspector (Home Department)</strong>, <strong className="text-[#0F172A]">Junior Assistant</strong>, <strong className="text-[#0F172A]">Naib Tehsildar</strong>, or <strong className="text-[#0F172A]">JKPSC KAS</strong>, mastering <strong className="text-[#0F172A]">JK Current Affairs</strong> and <strong className="text-[#0F172A]">National &amp; International Current Affairs</strong> accounts for 20% to 30% of the General Knowledge section.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
            <h3 className="text-xs sm:text-sm font-bold text-[#0F172A]">
              1. J&amp;K GI Tags &amp; Heritage (JK Current Affairs)
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              Covers all Geographical Indication (GI) tags of Jammu and Kashmir UT including <strong className="text-[#0F172A]">Basohli Painting</strong> (Kathua), <strong className="text-[#0F172A]">Basohli Pashmina</strong>, <strong className="text-[#0F172A]">Bhaderwah Rajmash</strong> (Doda), <strong className="text-[#0F172A]">Ramban Sulai Honey</strong>, <strong className="text-[#0F172A]">Ramban Anardana</strong>, <strong className="text-[#0F172A]">Mushqbudji Rice</strong> (Anantnag), <strong className="text-[#0F172A]">Udhampur Kaladi</strong>, and <strong className="text-[#0F172A]">Kashmir Saffron</strong>.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
            <h3 className="text-xs sm:text-sm font-bold text-[#0F172A]">
              2. J&amp;K Bridges, Tunnels &amp; Hydropower (JKSSB Current Affairs)
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              Detailed MCQs on the <strong className="text-[#0F172A]">World’s Highest Chenab Railway Arch Bridge (359m)</strong>, <strong className="text-[#0F172A]">Anji Khad Cable-Stayed Rail Bridge</strong>, <strong className="text-[#0F172A]">Z-Morh (Sonamarg) Tunnel</strong>, <strong className="text-[#0F172A]">Zojila Tunnel</strong>, USBRL project, and Chenab basin hydroelectric projects (<strong className="text-[#0F172A]">Ratle 850 MW</strong>, <strong className="text-[#0F172A]">Pakal Dul 1000 MW</strong>, <strong className="text-[#0F172A]">Kiru 624 MW</strong>, <strong className="text-[#0F172A]">Kwar 540 MW</strong>).
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
            <h3 className="text-xs sm:text-sm font-bold text-[#0F172A]">
              3. J&amp;K UT Schemes, Budget &amp; National Current Affairs
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              Covers <strong className="text-[#0F172A]">Holistic Agriculture Development Programme (HADP)</strong>, <strong className="text-[#0F172A]">Mission Youth J&amp;K</strong> (Mumkin, Tejaswini, Parvaaz), <strong className="text-[#0F172A]">J&amp;K UT Budget 2026</strong>, 5 Ramsar Wetlands of J&amp;K, alongside Union Budget, RBI policy rates, ISRO space missions, Padma Awards, and global summits.
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-[#E2E8F0]">
          <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
            Frequently Asked Questions — JK Current Affairs &amp; JKSSB Current Affairs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <details className="faq-item" open>
              <summary>How many months of JK Current Affairs are required for JKSSB exams in 2026?</summary>
              <p className="mt-2 text-[#475569] leading-relaxed">
                Aspirants should revise the last 8 to 12 months of Jammu and Kashmir Current Affairs and National Current Affairs, with special focus on our January–September 2026 Special Edition (167+ curated MCQs) and J&amp;K UT high-yield schemes.
              </p>
            </details>
            <details className="faq-item" open>
              <summary>Are these JKSSB Current Affairs MCQs updated with official exam explanations?</summary>
              <p className="mt-2 text-[#475569] leading-relaxed">
                Yes, every JK Current Affairs and JKSSB Current Affairs question includes 4 CBT options, instant answer verification, and a detailed exam takeaway covering district locations, project capacities, and constitutional/statutory facts.
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
};
