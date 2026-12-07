import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Shuffle,
  RotateCcw,
  Trophy,
  Filter,
  CheckCircle2,
  Award,
  Zap,
  ChevronDown,
  Check,
  BookOpen,
  Layers,
} from 'lucide-react';
import { CategoryId, ConfidenceRating, Difficulty, Flashcard, UserStats } from '../types';
import {
  CATEGORIES,
  CATEGORY_QUESTION_COUNTS,
  deduplicateFlashcards,
  fisherYatesShuffle,
} from '../data/initialDecks';
import { FlipCard } from './FlipCard';
import {
  recordStudyActivity,
  updateCardSpacedRepetition,
  toggleBookmark,
  loadBookmarks,
} from '../utils/storage';
import {
  playCorrectSound,
  playWrongSound,
  fireConfetti,
  playStreakCelebration,
} from '../utils/audio';

interface StudyFlipModeProps {
  cards: Flashcard[];
  userStats: UserStats;
  onUpdateStats: (newStats: UserStats) => void;
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
}

export const StudyFlipMode: React.FC<StudyFlipModeProps> = ({
  cards,
  userStats,
  onUpdateStats,
  selectedCategory,
  onSelectCategory,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>(loadBookmarks());
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [sessionRatings, setSessionRatings] = useState<{ easy: number; good: number; hard: number; again: number }>({
    easy: 0,
    good: 0,
    hard: 0,
    again: 0,
  });

  const [isSubjectDropdownOpen, setIsSubjectDropdownOpen] = useState(false);
  const subjectDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (subjectDropdownRef.current && !subjectDropdownRef.current.contains(e.target as Node)) {
        setIsSubjectDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Filter cards
  const filteredCards = useMemo(() => {
    const matched = cards.filter((c) => {
      if (selectedCategory !== 'all' && c.categoryId !== selectedCategory) return false;
      if (difficultyFilter !== 'all' && c.difficulty !== difficultyFilter) return false;
      if (onlyBookmarks && !bookmarks.includes(c.id)) return false;
      return true;
    });
    return deduplicateFlashcards(matched);
  }, [cards, selectedCategory, difficultyFilter, onlyBookmarks, bookmarks]);

  // Deck of active cards randomized with unbiased Fisher-Yates shuffle on mount
  const [deck, setDeck] = useState<Flashcard[]>(() => fisherYatesShuffle(filteredCards));
  const filterKeyRef = useRef<string>(`${selectedCategory}:${difficultyFilter}:${onlyBookmarks}`);
  const hasShuffledFullPoolRef = useRef<boolean>(cards.length > 30);

  useEffect(() => {
    const nextKey = `${selectedCategory}:${difficultyFilter}:${onlyBookmarks}`;
    if (filterKeyRef.current !== nextKey) {
      filterKeyRef.current = nextKey;
      setDeck(fisherYatesShuffle(filteredCards));
      setCurrentIndex(0);
      setIsFlipped(false);
      setSessionCompleted(false);
      return;
    }

    if (!hasShuffledFullPoolRef.current && filteredCards.length > 25) {
      hasShuffledFullPoolRef.current = true;
      if (currentIndex === 0 && !isFlipped) {
        setDeck(fisherYatesShuffle(filteredCards));
        setCurrentIndex(0);
        setIsFlipped(false);
        return;
      }
    }

    // Background question chunks loaded: preserve the currently displayed card and append newly shuffled ones
    setDeck((prev) => {
      if (prev.length === 0) return fisherYatesShuffle(filteredCards);
      const existingIds = new Set(prev.map((c) => c.id));
      const additional = fisherYatesShuffle(filteredCards.filter((c) => !existingIds.has(c.id)));
      return additional.length > 0 ? [...prev, ...additional] : prev;
    });
  }, [filteredCards, selectedCategory, difficultyFilter, onlyBookmarks, currentIndex, isFlipped]);

  const currentCard = deck[currentIndex];

  const handleShuffle = () => {
    const shuffled = fisherYatesShuffle(deck);
    setDeck(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleRate = useCallback((rating: ConfidenceRating) => {
    if (!currentCard) return;

    // Spaced repetition & stats update
    updateCardSpacedRepetition(currentCard.id, rating);
    const isSuccess = rating === 'good' || rating === 'easy';
    const xpBonus = rating === 'easy' ? 20 : rating === 'good' ? 15 : rating === 'hard' ? 8 : 2;

    if (isSuccess) {
      playCorrectSound();
    } else {
      playWrongSound();
    }

    const updated = recordStudyActivity(currentCard.categoryId, isSuccess, xpBonus);
    onUpdateStats(updated);

    setSessionRatings((prev) => ({
      ...prev,
      [rating]: prev[rating] + 1,
    }));

    // If card was rated 'again', push to end of current study session to reinforce
    if (rating === 'again') {
      setDeck((prev) => [...prev, currentCard]);
    }

    // Advance to next
    if (currentIndex + 1 < deck.length) {
      setIsFlipped(false);
      setCurrentIndex((prev) => prev + 1);
    } else {
      setSessionCompleted(true);
      playStreakCelebration();
      fireConfetti();
    }
  }, [currentCard, currentIndex, deck.length, onUpdateStats]);

  const handleBookmarkToggle = () => {
    if (!currentCard) return;
    const next = toggleBookmark(currentCard.id);
    setBookmarks(next);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (isFlipped) {
        if (e.key === '1') handleRate('again');
        if (e.key === '2') handleRate('hard');
        if (e.key === '3') handleRate('good');
        if (e.key === '4') handleRate('easy');
      } else {
        if (e.key === 'ArrowRight' && currentIndex + 1 < deck.length) {
          setCurrentIndex((prev) => prev + 1);
        } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
          setCurrentIndex((prev) => prev - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFlipped, currentIndex, deck.length, handleRate]);

  const restartDeck = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSessionCompleted(false);
    setSessionRatings({ easy: 0, good: 0, hard: 0, again: 0 });
    setDeck(filteredCards);
  };

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === selectedCategory);
  const getCategoryDisplayCount = (catId: CategoryId | 'all') => {
    return catId === 'all' ? cards.length : cards.filter((c) => c.categoryId === catId).length;
  };
  const activeCount = getCategoryDisplayCount(selectedCategory);

  return (
    <div className="container-layout py-6 sm:py-8 min-h-[720px]">
      {/* Category & Filters Header */}
      <div className="mb-6 space-y-4">
        {/* Clean Subject Selection Dropdown & Quick Access */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Custom Interactive Subject Dropdown */}
          <div ref={subjectDropdownRef} className="relative w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setIsSubjectDropdownOpen((prev) => !prev)}
              className="w-full sm:w-auto min-w-[280px] md:min-w-[340px] flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#CBD5E1] transition cursor-pointer group text-left"
              aria-expanded={isSubjectDropdownOpen}
              aria-haspopup="listbox"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                  {selectedCategory === 'all' ? (
                    <Layers className="w-4 h-4" />
                  ) : (
                    <BookOpen className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#475569] flex items-center gap-1.5">
                    <span>Subject Deck</span>
                    {activeCategoryMeta?.marks && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0] font-semibold">
                        {activeCategoryMeta.marks} Marks
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors truncate">
                    {selectedCategory === 'all' ? 'All Subjects Combined' : activeCategoryMeta?.name}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono font-semibold text-[#0F172A] bg-[#F8FAFC] px-2 py-0.5 rounded border border-[#E2E8F0] tabular-nums">
                  {activeCount} Qs
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#475569] transition-transform duration-150 ${
                    isSubjectDropdownOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                  }`}
                />
              </div>
            </button>

            {/* Dropdown Menu Modal */}
            {isSubjectDropdownOpen && (
              <div className="absolute left-0 mt-2 w-full sm:w-[400px] max-h-[420px] overflow-y-auto rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-md z-50 p-2 space-y-1">
                <div className="px-3 py-2 text-[11px] font-semibold text-[#475569] flex items-center justify-between border-b border-[#E2E8F0] mb-1">
                  <span>Select Subject to Study</span>
                  <span className="text-[10px] text-[#1D4ED8] font-mono font-semibold">
                    {CATEGORIES.length} Decks
                  </span>
                </div>

                {/* Option: All Subjects Combined */}
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    setIsSubjectDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-[#1D4ED8] text-white font-semibold'
                      : 'hover:bg-[#F8FAFC] text-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        selectedCategory === 'all'
                          ? 'bg-white/20 text-white'
                          : 'bg-[#EFF6FF] text-[#1D4ED8]'
                      }`}
                    >
                      <Layers className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">All Subjects Combined</div>
                      <div
                        className={`text-[11px] ${
                          selectedCategory === 'all' ? 'text-blue-100' : 'text-[#475569]'
                        }`}
                      >
                        Complete syllabus question pool
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded tabular-nums ${
                        selectedCategory === 'all'
                          ? 'bg-white/20 text-white'
                          : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]'
                      }`}
                    >
                      {cards.length} Qs
                    </span>
                    {selectedCategory === 'all' && <Check className="w-4 h-4 text-white" />}
                  </div>
                </button>

                {/* Subject Categories List */}
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  const count = cards.filter((c) => c.categoryId === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        onSelectCategory(cat.id);
                        setIsSubjectDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition cursor-pointer ${
                        isSelected
                          ? 'bg-[#1D4ED8] text-white font-semibold'
                          : 'hover:bg-[#F8FAFC] text-[#0F172A]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]'
                          }`}
                        >
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{cat.name}</div>
                          <div className="flex items-center gap-2 mt-0.5">
                            {cat.marks && (
                              <span
                                className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                                  isSelected
                                    ? 'bg-white/20 text-white border-white/30'
                                    : 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]'
                                }`}
                              >
                                {cat.marks} Marks
                              </span>
                            )}
                            <span
                              className={`text-[10px] ${
                                isSelected ? 'text-blue-100' : 'text-[#475569]'
                              } truncate`}
                            >
                              {cat.syllabusRef}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-[11px] font-mono px-2 py-0.5 rounded tabular-nums ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]'
                          }`}
                        >
                          {count} Qs
                        </span>
                        {isSelected && <Check className="w-4 h-4 text-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick-Access Buttons for Fast Switching */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <span className="text-[11px] font-semibold text-[#475569] shrink-0 hidden md:inline">
              Quick:
            </span>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer border tabular-nums ${
                selectedCategory === 'all'
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#FFFFFF] text-[#475569] hover:text-[#0F172A] border-[#E2E8F0] hover:border-[#CBD5E1]'
              }`}
            >
              All ({cards.length})
            </button>
            {(['jkpsi', 'general', 'cs', 'grammar', 'accounting', 'math'] as CategoryId[]).map((catId) => {
              const cat = CATEGORIES.find((c) => c.id === catId);
              if (!cat) return null;
              const isSelected = selectedCategory === cat.id;
              const count = getCategoryDisplayCount(cat.id);
              const label = cat.id === 'jkpsi' ? 'JKPSI (SI)' : cat.name.split(' ')[0];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer flex items-center gap-1 border tabular-nums ${
                    isSelected
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-[#FFFFFF] text-[#475569] hover:text-[#0F172A] border-[#E2E8F0] hover:border-[#CBD5E1]'
                  }`}
                >
                  <span>{label}</span>
                  <span className="text-[11px] opacity-80 font-mono">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-Filters: Difficulty + Bookmarks + Shuffle */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0]">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-[#475569] flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" />
              Level:
            </span>
            {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficultyFilter(diff)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition cursor-pointer border ${
                  difficultyFilter === diff
                    ? 'bg-[#FFFFFF] text-[#1D4ED8] border-[#1D4ED8]'
                    : 'bg-transparent border-transparent text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {diff}
              </button>
            ))}

            <button
              onClick={() => setOnlyBookmarks(!onlyBookmarks)}
              className={`ml-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 border ${
                onlyBookmarks
                  ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                  : 'bg-transparent border-transparent text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <span>Bookmarked</span>
              <span className="text-[11px] font-mono tabular-nums">({bookmarks.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShuffle}
              disabled={deck.length <= 1}
              className="btn-ghost py-1.5 px-3 text-xs disabled:opacity-40"
              title="Shuffle card order"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Study Arena */}
      {deck.length === 0 ? (
        <div className="text-center py-14 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] p-8 max-w-lg mx-auto">
          <Award className="w-10 h-10 text-[#64748B] mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#0F172A] mb-2">No flashcards match these filters</h3>
          <p className="text-sm text-[#475569] mb-6">Try resetting filters or picking another category.</p>
          <button
            onClick={() => {
              setDifficultyFilter('all');
              setOnlyBookmarks(false);
              onSelectCategory('all');
            }}
            className="btn-primary text-xs"
          >
            Show All Cards
          </button>
        </div>
      ) : sessionCompleted ? (
        /* Session Completed Screen */
        <div className="max-w-xl mx-auto bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 sm:p-8 text-center">
          <div className="w-14 h-14 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-7 h-7 text-[#1D4ED8]" />
          </div>

          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight mb-1">
            Session Completed
          </h2>
          <p className="text-sm text-[#475569] mb-6">
            Your spaced repetition intervals and daily study streak have been updated.
          </p>

          {/* Stats Breakdown */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-6">
            <div className="p-3 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] text-center">
              <span className="block text-xl font-bold text-[#15803D] tabular-nums">{sessionRatings.easy}</span>
              <span className="text-[11px] text-[#15803D] font-semibold">Easy</span>
            </div>
            <div className="p-3 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-center">
              <span className="block text-xl font-bold text-[#1D4ED8] tabular-nums">{sessionRatings.good}</span>
              <span className="text-[11px] text-[#1D4ED8] font-semibold">Good</span>
            </div>
            <div className="p-3 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-center">
              <span className="block text-xl font-bold text-[#B45309] tabular-nums">{sessionRatings.hard}</span>
              <span className="text-[11px] text-[#B45309] font-semibold">Hard</span>
            </div>
            <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-center">
              <span className="block text-xl font-bold text-[#B91C1C] tabular-nums">{sessionRatings.again}</span>
              <span className="text-[11px] text-[#B91C1C] font-semibold">Again</span>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] mb-6 flex items-center justify-between text-left">
            <div>
              <span className="text-xs text-[#475569] block">Current Daily Streak</span>
              <span className="text-base font-bold text-[#0F172A] tabular-nums">
                {userStats.streak} Days Running
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#475569] block">XP Gained</span>
              <span className="text-base font-bold text-[#1D4ED8] flex items-center gap-1 justify-end tabular-nums">
                <Zap className="w-4 h-4" />
                +{(sessionRatings.easy * 20) + (sessionRatings.good * 15) + (sessionRatings.hard * 8) + (sessionRatings.again * 2)} XP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center">
            <button onClick={restartDeck} className="btn-primary text-xs">
              <RotateCcw className="w-4 h-4" />
              <span>Study Again</span>
            </button>
            <button onClick={handleShuffle} className="btn-ghost text-xs">
              <Shuffle className="w-4 h-4" />
              <span>Shuffle Deck</span>
            </button>
          </div>
        </div>
      ) : (
        /* Active Card View */
        <div className="space-y-6">
          {/* Card counter & Progress Bar */}
          <div className="space-y-2 max-w-2xl mx-auto">
            <div className="flex items-center justify-between text-xs font-semibold text-[#475569]">
              <span className="flex items-center gap-1.5 tabular-nums">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1D4ED8]" />
                Card <strong className="text-[#0F172A]">{currentIndex + 1}</strong> of{' '}
                <strong className="text-[#0F172A]">{deck.length}</strong>
              </span>
              <span className="tabular-nums font-mono">
                {Math.round(((currentIndex + 1) / deck.length) * 100)}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1D4ED8] rounded-full transition-all duration-150"
                style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
              />
            </div>
          </div>

          {/* 3D Flip Card */}
          <FlipCard
            card={currentCard}
            isFlipped={isFlipped}
            onFlip={() => setIsFlipped((prev) => !prev)}
            isBookmarked={bookmarks.includes(currentCard.id)}
            onToggleBookmark={handleBookmarkToggle}
          />

          {/* Navigation & Spaced Repetition Rating Buttons */}
          <div className="space-y-4">
            {isFlipped ? (
              /* Spaced Repetition Confidence Buttons */
              <div className="max-w-2xl mx-auto">
                <p className="text-xs font-semibold text-[#475569] text-center mb-3">
                  How well did you recall this? (Keyboard shortcuts: 1 – 4)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <button
                    onClick={() => handleRate('again')}
                    className="p-3 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] border border-[#FECACA] transition flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                  >
                    <span className="text-xs font-bold">1. Again</span>
                    <span className="text-[11px] opacity-80">Review soon (1d)</span>
                  </button>

                  <button
                    onClick={() => handleRate('hard')}
                    className="p-3 rounded-lg bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] transition flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                  >
                    <span className="text-xs font-bold">2. Hard</span>
                    <span className="text-[11px] opacity-80">Difficult recall</span>
                  </button>

                  <button
                    onClick={() => handleRate('good')}
                    className="p-3 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE] transition flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                  >
                    <span className="text-xs font-bold">3. Good</span>
                    <span className="text-[11px] opacity-80">Optimal recall</span>
                  </button>

                  <button
                    onClick={() => handleRate('easy')}
                    className="p-3 rounded-lg bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0] transition flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                  >
                    <span className="text-xs font-bold">4. Easy</span>
                    <span className="text-[11px] opacity-80">Mastered (+20 XP)</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Flip Card Prompt & Prev/Next button */
              <div className="flex items-center justify-between max-w-2xl mx-auto gap-3">
                <button
                  onClick={() => {
                    if (currentIndex > 0) {
                      setIsFlipped(false);
                      setCurrentIndex((prev) => prev - 1);
                    }
                  }}
                  disabled={currentIndex === 0}
                  className="btn-ghost text-xs disabled:opacity-35"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Previous</span>
                </button>

                <button
                  onClick={() => setIsFlipped(true)}
                  className="btn-primary flex-1 py-2.5 text-sm text-center justify-center"
                >
                  Flip Card (Reveal Answer)
                </button>

                <button
                  onClick={() => {
                    if (currentIndex + 1 < deck.length) {
                      setIsFlipped(false);
                      setCurrentIndex((prev) => prev + 1);
                    }
                  }}
                  disabled={currentIndex + 1 >= deck.length}
                  className="btn-ghost text-xs disabled:opacity-35"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
