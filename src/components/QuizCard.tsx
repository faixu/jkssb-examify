import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { ChevronDown, ChevronUp, Bookmark, Maximize2, Minimize2, ArrowLeft } from 'lucide-react';
import { CategoryId, Flashcard, UserStats } from '../types';
import { CATEGORIES, deduplicateFlashcards, fisherYatesShuffle } from '../data/initialDecks';
import {
  SYLLABUS_TAXONOMY,
  FaaSubjectName,
  CATEGORY_ID_TO_SUBJECT,
  SUBJECT_TO_CATEGORY_ID,
  getFaaTaxonomyTag,
} from '../utils/faaTaxonomyEngine';
import {
  SUBJECT_TRACKS,
  SUBJECT_TRACK_BY_ID,
  SubjectTrackId,
  filterCardsBySubjectTrack,
  isSubjectTrackId,
} from '../utils/subjectSections';
import { recordStudyActivity } from '../utils/storage';
import { QuizProgress } from './QuizProgress';
import { Button } from './Button';
import { PushToTelegramButton } from './PushToTelegramButton';

interface QuizCardProps {
  cards: Flashcard[];
  userStats: UserStats;
  onUpdateStats: (newStats: UserStats) => void;
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  initialSubTopic?: string;
  pdfDownloadUrl?: string;
  isFocusMode?: boolean;
  onToggleFocusMode?: () => void;
}

const SYLLABUS_SUBJECTS = Object.keys(SYLLABUS_TAXONOMY) as FaaSubjectName[];

export const QuizCard: React.FC<QuizCardProps> = ({
  cards,
  onUpdateStats,
  selectedCategory,
  onSelectCategory,
  initialSubTopic,
  pdfDownloadUrl = '/assets/aistudio/JKSSB_Accounts_Assistant_Finance_120Q_Exam_Paper_de195f91.pdf',
  isFocusMode = false,
  onToggleFocusMode,
}) => {
  const [selectedTrackId, setSelectedTrackId] = useState<SubjectTrackId | null>(null);
  const [selectedSubTopic, setSelectedSubTopic] = useState<string>(initialSubTopic || 'All Topics');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [wrongCount, setWrongCount] = useState<number>(0);
  const [answeredMap, setAnsweredMap] = useState<Record<number, 'correct' | 'wrong'>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({});
  const [isQuizComplete, setIsQuizComplete] = useState<boolean>(false);
  const [sessionSize, setSessionSize] = useState<number>(10);
  const [isMobilePaletteOpen, setIsMobilePaletteOpen] = useState<boolean>(false);
  const [showAdminBroadcaster, setShowAdminBroadcaster] = useState<boolean>(false);

  // Sync sub-topic when category or route initialSubTopic changes
  useEffect(() => {
    setSelectedSubTopic(initialSubTopic || 'All Topics');
  }, [selectedCategory, initialSubTopic]);

  const activeFaaSubject: FaaSubjectName | '' = useMemo(() => {
    if (selectedTrackId || selectedCategory === 'all' || selectedCategory === 'jkpsi') return '';
    return CATEGORY_ID_TO_SUBJECT[selectedCategory] || '';
  }, [selectedTrackId, selectedCategory]);

  const availableSubTopics: readonly string[] = useMemo(() => {
    if (selectedTrackId) {
      return SUBJECT_TRACK_BY_ID[selectedTrackId].subSections;
    }
    if (!activeFaaSubject) return [];
    return SYLLABUS_TAXONOMY[activeFaaSubject] || [];
  }, [selectedTrackId, activeFaaSubject]);

  // Dynamically deduplicated full question bank & exact per-subject counts
  const allUniqueCards = useMemo(() => deduplicateFlashcards(cards), [cards]);

  const perCategoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const card of allUniqueCards) {
      counts[card.categoryId] = (counts[card.categoryId] || 0) + 1;
    }
    return counts;
  }, [allUniqueCards]);

  // Category-level or Track-level pool
  const categoryBasePool = useMemo(() => {
    if (selectedTrackId) {
      return filterCardsBySubjectTrack(allUniqueCards, selectedTrackId);
    }
    if (selectedCategory === 'all') return allUniqueCards;
    return allUniqueCards.filter((c) => c.categoryId === selectedCategory);
  }, [allUniqueCards, selectedCategory, selectedTrackId]);

  // Sub-topic filtered pool
  const filteredPool = useMemo(() => {
    if (selectedTrackId) {
      const subFiltered = filterCardsBySubjectTrack(
        allUniqueCards,
        selectedTrackId,
        selectedSubTopic
      );
      return subFiltered.length > 0 ? subFiltered : categoryBasePool;
    }
    if (selectedCategory !== 'all' && selectedCategory !== 'jkpsi' && selectedSubTopic !== 'All Topics') {
      const subFiltered = categoryBasePool.filter(
        (c) => getFaaTaxonomyTag(c).sub_topic === selectedSubTopic
      );
      if (subFiltered.length > 0) return subFiltered;
    }
    return categoryBasePool;
  }, [allUniqueCards, categoryBasePool, selectedCategory, selectedSubTopic, selectedTrackId]);

  const [questions, setQuestions] = useState<Flashcard[]>(() =>
    fisherYatesShuffle(filteredPool).slice(0, 10)
  );

  const startFreshSession = useCallback((poolToUse: Flashcard[], count: number) => {
    const shuffled = fisherYatesShuffle(poolToUse).slice(0, Math.min(count, poolToUse.length));
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsChecked(false);
    setCorrectCount(0);
    setWrongCount(0);
    setAnsweredMap({});
    setIsQuizComplete(false);
  }, []);

  useEffect(() => {
    if (filteredPool.length > 0) {
      startFreshSession(filteredPool, sessionSize);
    }
  }, [filteredPool, sessionSize, startFreshSession]);

  const currentCard = questions[currentIndex];

  const handleCheckAnswer = useCallback(() => {
    if (!selectedOption || !currentCard || isChecked) return;
    const isCorrect = selectedOption === currentCard.answer;
    setIsChecked(true);
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
      setAnsweredMap((prev) => ({ ...prev, [currentIndex]: 'correct' }));
    } else {
      setWrongCount((prev) => prev + 1);
      setAnsweredMap((prev) => ({ ...prev, [currentIndex]: 'wrong' }));
    }
    const updatedStats = recordStudyActivity(currentCard.categoryId, isCorrect);
    onUpdateStats(updatedStats);
  }, [selectedOption, currentCard, isChecked, currentIndex, onUpdateStats]);

  const handleNextQuestion = useCallback(() => {
    if (currentIndex + 1 >= questions.length) {
      setIsQuizComplete(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setIsChecked(false);
  }, [currentIndex, questions.length]);

  const handlePrevQuestion = useCallback(() => {
    if (currentIndex <= 0) return;
    setCurrentIndex((prev) => prev - 1);
    setSelectedOption(null);
    setIsChecked(false);
  }, [currentIndex]);

  const handleJumpToQuestion = (idx: number) => {
    if (idx < 0 || idx >= questions.length) return;
    setCurrentIndex(idx);
    setSelectedOption(null);
    setIsChecked(false);
  };

  // Effortless keyboard navigation (1-4 / A-D to select, Enter to check/next, ArrowLeft/Right to step)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isQuizComplete || !currentCard) return;
      const targetTag = (e.target as HTMLElement)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'SELECT' || targetTag === 'TEXTAREA') {
        if ((e.target as HTMLInputElement).type !== 'radio') return;
      }

      const key = e.key.toLowerCase();
      const optionIdx =
        key === '1' || key === 'a'
          ? 0
          : key === '2' || key === 'b'
          ? 1
          : key === '3' || key === 'c'
          ? 2
          : key === '4' || key === 'd'
          ? 3
          : -1;

      if (optionIdx >= 0 && optionIdx < currentCard.options.length && !isChecked) {
        e.preventDefault();
        setSelectedOption(currentCard.options[optionIdx]);
        return;
      }

      if (e.key === 'Enter') {
        if (!isChecked && selectedOption) {
          e.preventDefault();
          handleCheckAnswer();
        } else if (isChecked) {
          e.preventDefault();
          handleNextQuestion();
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextQuestion();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevQuestion();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isQuizComplete,
    currentCard,
    isChecked,
    selectedOption,
    handleCheckAnswer,
    handleNextQuestion,
    handlePrevQuestion,
  ]);

  const toggleBookmark = (cardId: string) => {
    setBookmarkedIds((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  const handleSubjectSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedSubTopic('All Topics');
    if (isSubjectTrackId(val)) {
      setSelectedTrackId(val);
      return;
    }
    setSelectedTrackId(null);
    if (val === 'all') {
      onSelectCategory('all');
      return;
    }
    if (val in SUBJECT_TO_CATEGORY_ID) {
      onSelectCategory(SUBJECT_TO_CATEGORY_ID[val as FaaSubjectName]);
      return;
    }
    onSelectCategory(val as CategoryId);
  };

  if (!currentCard) {
    return (
      <div className="ui-card text-center py-8">
        <p className="text-[#475569] text-sm m-0">Loading practice questions…</p>
      </div>
    );
  }

  const currentTag = getFaaTaxonomyTag(currentCard);
  const netScore = (correctCount * 1 - wrongCount * 0.25).toFixed(2);
  const answeredTotal = Object.keys(answeredMap).length;

  const renderPaletteGrid = (closeOnPick = false) => (
    <div className="grid grid-cols-5 gap-2">
      {questions.map((q, idx) => {
        const status = answeredMap[idx];
        const isCurrent = idx === currentIndex && !isQuizComplete;
        let btnStyle =
          'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:border-[#94A3B8] hover:text-[#0F172A]';
        if (status === 'correct') {
          btnStyle = 'bg-[#F0FDF4] border-[#16A34A] text-[#15803D] font-semibold';
        } else if (status === 'wrong') {
          btnStyle = 'bg-[#FEF2F2] border-[#DC2626] text-[#B91C1C] font-semibold';
        }
        if (isCurrent) {
          btnStyle += ' ring-2 ring-[#0F172A] ring-offset-1 text-[#0F172A] font-semibold';
        }

        return (
          <button
            key={q.id || idx}
            type="button"
            onClick={() => {
              setIsQuizComplete(false);
              handleJumpToQuestion(idx);
              if (closeOnPick) setIsMobilePaletteOpen(false);
            }}
            aria-label={`Go to Question ${idx + 1}`}
            className={`h-9 rounded-lg border text-xs font-mono tabular-nums cursor-pointer transition-colors ${btnStyle}`}
          >
            {idx + 1}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Compact 2-Tier Linked Filter Bar (Subject -> Sub-Topic -> Set Length) */}
      <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="subject-selector"
              className="block text-xs font-semibold text-[#334155] mb-1"
            >
              Subject / Track
            </label>
            <select
              id="subject-selector"
              value={selectedTrackId || activeFaaSubject || selectedCategory}
              onChange={handleSubjectSelectChange}
              className="ui-select"
            >
              <option value="all">
                All Subjects (Full Syllabus — {allUniqueCards.length.toLocaleString()} MCQs)
              </option>
              <optgroup label="Specialized MCQ Tracks">
                {SUBJECT_TRACKS.map((track) => (
                  <option key={track.id} value={track.id}>
                    {track.title} ({track.subSections.length} Sub-Sections)
                  </option>
                ))}
              </optgroup>
              <optgroup label="JKSSB Core Syllabus Subjects">
                {SYLLABUS_SUBJECTS.map((subj) => {
                  const catId = SUBJECT_TO_CATEGORY_ID[subj];
                  const cnt = perCategoryCounts[catId] || 0;
                  return (
                    <option key={subj} value={subj}>
                      {subj}
                      {cnt > 0 ? ` (${cnt.toLocaleString()} MCQs)` : ''}
                    </option>
                  );
                })}
                <option value="jkpsi">
                  JKPSI Sub-Inspector (200 Marks CBT)
                  {perCategoryCounts.jkpsi ? ` (${perCategoryCounts.jkpsi.toLocaleString()} MCQs)` : ''}
                </option>
                <option value="current_affairs">
                  J&amp;K &amp; National Current Affairs 2026
                  {perCategoryCounts.current_affairs
                    ? ` (${perCategoryCounts.current_affairs.toLocaleString()} MCQs)`
                    : ''}
                </option>
                <option value="history">
                  Indian Freedom Struggle &amp; Modern History
                  {perCategoryCounts.history ? ` (${perCategoryCounts.history.toLocaleString()} MCQs)` : ''}
                </option>
              </optgroup>
            </select>
          </div>

          <div>
            <label
              htmlFor="subtopic-selector"
              className="block text-xs font-semibold text-[#475569] mb-1"
            >
              Sub-Topic
            </label>
            <select
              id="subtopic-selector"
              value={selectedSubTopic}
              onChange={(e) => setSelectedSubTopic(e.target.value)}
              disabled={availableSubTopics.length === 0}
              className="ui-select disabled:opacity-60 disabled:bg-[#F8FAFC]"
            >
              <option value="All Topics">
                All Topics ({categoryBasePool.length.toLocaleString()} MCQs)
              </option>
              {availableSubTopics.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="question-count-selector"
                className="block text-xs font-semibold text-[#475569]"
              >
                Questions Per Set
              </label>
              {onToggleFocusMode && (
                <button
                  type="button"
                  onClick={onToggleFocusMode}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F172A] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                >
                  {isFocusMode ? (
                    <>
                      <Minimize2 className="w-3 h-3" aria-hidden="true" />
                      <span>Exit Focus</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      <span>Focus Mode</span>
                    </>
                  )}
                </button>
              )}
            </div>
            <select
              id="question-count-selector"
              value={sessionSize}
              onChange={(e) => setSessionSize(Number(e.target.value))}
              className="ui-select"
            >
              <option value={10}>10 Questions</option>
              <option value={20}>20 Questions</option>
              <option value={30}>30 Questions (Section Length)</option>
              <option value={50}>50 Questions</option>
            </select>
          </div>
        </div>
      </div>

      {/* Collapsible Mobile Question Palette Toggle */}
      <div className="md:hidden bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setIsMobilePaletteOpen((prev) => !prev)}
          aria-expanded={isMobilePaletteOpen}
          className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#0F172A] bg-transparent border-0 cursor-pointer"
        >
          <span>
            Question Palette{' '}
            <span className="font-mono font-normal text-[#475569] tabular-nums">
              ({answeredTotal}/{questions.length} Answered)
            </span>
          </span>
          {isMobilePaletteOpen ? (
            <ChevronUp className="w-4 h-4 text-[#475569]" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#475569]" aria-hidden="true" />
          )}
        </button>

        {isMobilePaletteOpen && (
          <div className="px-4 pb-4 pt-2 border-t border-[#E2E8F0] space-y-3">
            {renderPaletteGrid(true)}
            <div className="flex items-center justify-between text-[11px] font-mono text-[#475569] pt-2 border-t border-[#E2E8F0] tabular-nums">
              <span>Pool: {filteredPool.length.toLocaleString()} MCQs</span>
              <span>Marking: +1.00 / −0.25</span>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Two-Column Editorial Study Desk (1fr 296px) */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_296px] gap-6 items-start">
        {/* Left Column: Active Question Card or Score Summary */}
        <div className="ui-card p-5 sm:p-7">
          {isQuizComplete ? (
            <div className="py-5 text-center space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D] m-0">
                  Practice Set Complete
                </p>
                <h3 className="text-xl font-extrabold text-[#0F172A] m-0">
                  Your Score: {correctCount} / {questions.length}
                </h3>
                <p className="text-sm text-[#475569] m-0 font-mono tabular-nums">
                  Net CBT Score (−0.25 Marking):{' '}
                  <strong className="text-[#0F172A]">{netScore}</strong> · Accuracy:{' '}
                  <strong className="text-[#15803D]">
                    {Math.round((correctCount / Math.max(1, questions.length)) * 100)}%
                  </strong>
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-center">
                <div className="p-3 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0]">
                  <div className="text-lg font-bold font-mono text-[#15803D] tabular-nums">
                    {correctCount}
                  </div>
                  <div className="text-xs text-[#475569]">Correct (+1.0)</div>
                </div>
                <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA]">
                  <div className="text-lg font-bold font-mono text-[#B91C1C] tabular-nums">
                    {wrongCount}
                  </div>
                  <div className="text-xs text-[#475569]">Wrong (−0.25)</div>
                </div>
                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-lg font-bold font-mono text-[#0F172A] tabular-nums">
                    {netScore}
                  </div>
                  <div className="text-xs text-[#475569]">Net Marks</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Button
                  variant="primary"
                  onClick={() => startFreshSession(filteredPool, sessionSize)}
                >
                  Retake (New Shuffled Set)
                </Button>
                <a
                  href={pdfDownloadUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  Download Syllabus PDF
                </a>
                <Button
                  variant="ghost"
                  onClick={() => {
                    const nextCatIdx =
                      (CATEGORIES.findIndex((c) => c.id === selectedCategory) + 1) %
                      CATEGORIES.length;
                    onSelectCategory(CATEGORIES[nextCatIdx].id);
                  }}
                >
                  Try Another Subject
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <QuizProgress
                currentQuestion={currentIndex + 1}
                totalQuestions={questions.length}
                correctCount={correctCount}
                wrongCount={wrongCount}
              />

              {/* Unboxed Clean Metadata & Bookmark */}
              <div className="flex items-center justify-between gap-2 mb-4 text-xs text-[#475569]">
                <span className="font-medium truncate">
                  {selectedTrackId
                    ? `${SUBJECT_TRACK_BY_ID[selectedTrackId].title} · ${
                        selectedSubTopic !== 'All Topics'
                          ? selectedSubTopic
                          : currentCard.sectionLabel || currentTag.sub_topic
                      }`
                    : `${currentTag.subject} · ${currentTag.sub_topic}`}
                </span>
                <button
                  type="button"
                  onClick={() => toggleBookmark(currentCard.id)}
                  aria-label={
                    bookmarkedIds[currentCard.id] ? 'Remove bookmark' : 'Bookmark question'
                  }
                  className={`inline-flex items-center gap-1 text-xs font-medium bg-transparent border-0 p-0 cursor-pointer shrink-0 transition-colors ${
                    bookmarkedIds[currentCard.id]
                      ? 'text-[#059669]'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${bookmarkedIds[currentCard.id] ? 'fill-[#059669]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{bookmarkedIds[currentCard.id] ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
              </div>

              <fieldset className="border-0 p-0 m-0 space-y-3">
                <legend className="text-base sm:text-[17px] font-semibold text-[#0F172A] leading-[1.65] mb-4">
                  <span className="font-mono text-[#64748B] mr-2">Q{currentIndex + 1}.</span>
                  {currentCard.question}
                </legend>

                <div className="space-y-2.5">
                  {currentCard.options.map((optionText, optIdx) => {
                    const optionLetter = String.fromCharCode(65 + optIdx);
                    const isSelected = selectedOption === optionText;
                    const isCorrectAnswer = optionText === currentCard.answer;

                    let stateClass = '';
                    if (!isChecked) {
                      if (isSelected) stateClass = 'quiz-option-selected';
                    } else {
                      if (isCorrectAnswer) {
                        stateClass = 'quiz-option-correct';
                      } else if (isSelected && !isCorrectAnswer) {
                        stateClass = 'quiz-option-wrong';
                      }
                    }

                    return (
                      <label key={optIdx} className={`quiz-option ${stateClass}`}>
                        <input
                          type="radio"
                          name={`question-${currentCard.id}`}
                          value={optionText}
                          checked={isSelected}
                          disabled={isChecked}
                          onChange={() => {
                            if (!isChecked) {
                              setSelectedOption(optionText);
                            }
                          }}
                          className="mt-1 accent-[#0F172A] shrink-0"
                        />
                        <span className="text-sm sm:text-[15px] leading-[1.6] text-[#0F172A] flex-1">
                          <strong className="font-mono mr-2 text-[#64748B]">{optionLetter}.</strong>
                          {optionText}
                        </span>
                        {isChecked && isCorrectAnswer && (
                          <span className="text-xs font-mono font-semibold text-[#059669] shrink-0">
                            Correct
                          </span>
                        )}
                        {isChecked && isSelected && !isCorrectAnswer && (
                          <span className="text-xs font-mono font-semibold text-[#B91C1C] shrink-0">
                            Incorrect
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Instant Explanation Reveal */}
              {isChecked && (
                <div
                  role="region"
                  aria-label="Answer Explanation"
                  className="mt-5 p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5 text-sm"
                >
                  <div className="font-semibold">
                    {selectedOption === currentCard.answer ? (
                      <span className="text-[#15803D]">Correct (+1.00 Mark)</span>
                    ) : (
                      <span className="text-[#B91C1C]">
                        Incorrect (−0.25 Mark) — Correct Answer: {currentCard.answer}
                      </span>
                    )}
                  </div>
                  <p className="text-[#475569] text-sm leading-[1.65] m-0">
                    {currentCard.explanation}
                  </p>
                </div>
              )}

              {/* Primary Action Controls */}
              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="ghost"
                    onClick={handlePrevQuestion}
                    disabled={currentIndex === 0}
                    className="px-3"
                    aria-label="Previous question"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Prev</span>
                  </Button>

                  {!isChecked ? (
                    <Button
                      variant="primary"
                      onClick={handleCheckAnswer}
                      disabled={!selectedOption}
                    >
                      Check Answer
                    </Button>
                  ) : (
                    <Button variant="primary" onClick={handleNextQuestion}>
                      {currentIndex + 1 >= questions.length
                        ? 'Finish & View Score'
                        : 'Next Question →'}
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    onClick={() => startFreshSession(filteredPool, sessionSize)}
                  >
                    New Set
                  </Button>
                </div>

                <span className="text-xs font-mono font-semibold text-[#475569] tabular-nums">
                  Net Score: <strong className="text-[#0F172A]">{netScore}</strong>
                </span>
              </div>

              {/* Quiet Keyboard Hint & Collapsible Admin Telegram Broadcaster */}
              <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
                <span className="hidden sm:inline">
                  Shortcuts: Keys 1–4 select · Enter checks or advances · Arrows step
                </span>
                <button
                  type="button"
                  onClick={() => setShowAdminBroadcaster((prev) => !prev)}
                  className="text-[#64748B] hover:text-[#0F172A] bg-transparent border-0 p-0 cursor-pointer font-medium transition-colors"
                >
                  {showAdminBroadcaster ? 'Hide Admin Broadcaster' : 'Admin Broadcast (@flshmnd)'}
                </button>
              </div>

              {showAdminBroadcaster && (
                <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                  <span>Telegram Channel Broadcaster (@flshmnd)</span>
                  <PushToTelegramButton
                    mcq={{
                      question: currentCard.question,
                      options: currentCard.options,
                      correctIndex: Math.max(0, currentCard.options.indexOf(currentCard.answer)),
                      explanation: currentCard.explanation,
                    }}
                    compact={true}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column (Desktop Sticky Sidebar, 296px): Question Palette & Pool Stats */}
        <aside className="hidden md:block bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-4 sticky top-20 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider m-0">
              Question Palette
            </h3>
            <span className="text-xs font-mono text-[#475569] tabular-nums">
              {answeredTotal}/{questions.length} Answered
            </span>
          </div>

          {renderPaletteGrid(false)}

          {/* Legend */}
          <div className="flex items-center gap-3 text-[11px] text-[#475569] pt-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#F0FDF4] border border-[#16A34A]" />
              Correct
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#FEF2F2] border border-[#DC2626]" />
              Wrong
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#FFFFFF] border border-[#CBD5E1]" />
              Pending
            </span>
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] space-y-2 text-xs text-[#475569]">
            <div className="flex items-center justify-between">
              <span>Active Pool</span>
              <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                {filteredPool.length.toLocaleString()} MCQs
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Marking Scheme</span>
              <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                +1.00 / −0.25
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Bookmarked</span>
              <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                {Object.values(bookmarkedIds).filter(Boolean).length}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
