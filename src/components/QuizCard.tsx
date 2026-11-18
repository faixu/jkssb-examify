import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { CategoryId, Flashcard, UserStats } from '../types';
import { CATEGORIES, deduplicateFlashcards, fisherYatesShuffle } from '../data/initialDecks';
import {
  SYLLABUS_TAXONOMY,
  FaaSubjectName,
  CATEGORY_ID_TO_SUBJECT,
  SUBJECT_TO_CATEGORY_ID,
  getFaaTaxonomyTag,
} from '../utils/faaTaxonomyEngine';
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
}

const SYLLABUS_SUBJECTS = Object.keys(SYLLABUS_TAXONOMY) as FaaSubjectName[];

export const QuizCard: React.FC<QuizCardProps> = ({
  cards,
  onUpdateStats,
  selectedCategory,
  onSelectCategory,
  initialSubTopic,
  pdfDownloadUrl = '/assets/aistudio/JKSSB_Accounts_Assistant_Finance_120Q_Exam_Paper_de195f91.pdf',
}) => {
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

  // Sync sub-topic when category or route initialSubTopic changes
  useEffect(() => {
    setSelectedSubTopic(initialSubTopic || 'All Topics');
  }, [selectedCategory, initialSubTopic]);

  const activeFaaSubject: FaaSubjectName | '' = useMemo(() => {
    if (selectedCategory === 'all' || selectedCategory === 'jkpsi') return '';
    return CATEGORY_ID_TO_SUBJECT[selectedCategory] || '';
  }, [selectedCategory]);

  const availableSubTopics: readonly string[] = useMemo(() => {
    if (!activeFaaSubject) return [];
    return SYLLABUS_TAXONOMY[activeFaaSubject] || [];
  }, [activeFaaSubject]);

  // Filter pool by category and sub-topic
  const filteredPool = useMemo(() => {
    const base = deduplicateFlashcards(
      cards.filter((c) => selectedCategory === 'all' || c.categoryId === selectedCategory)
    );
    if (selectedCategory !== 'all' && selectedCategory !== 'jkpsi' && selectedSubTopic !== 'All Topics') {
      const subFiltered = base.filter((c) => getFaaTaxonomyTag(c).sub_topic === selectedSubTopic);
      if (subFiltered.length > 0) return subFiltered;
    }
    return base;
  }, [cards, selectedCategory, selectedSubTopic]);

  // Unbiased Fisher-Yates shuffle on load and whenever pool/sessionSize changes
  const [questions, setQuestions] = useState<Flashcard[]>(() =>
    fisherYatesShuffle(filteredPool).slice(0, 10)
  );

  const startFreshSession = useCallback(
    (poolToUse: Flashcard[], count: number) => {
      const shuffled = fisherYatesShuffle(poolToUse).slice(0, Math.min(count, poolToUse.length));
      setQuestions(shuffled);
      setCurrentIndex(0);
      setSelectedOption(null);
      setIsChecked(false);
      setCorrectCount(0);
      setWrongCount(0);
      setAnsweredMap({});
      setIsQuizComplete(false);
    },
    []
  );

  useEffect(() => {
    if (filteredPool.length > 0) {
      startFreshSession(filteredPool, sessionSize);
    }
  }, [filteredPool, sessionSize, startFreshSession]);

  const currentCard = questions[currentIndex];

  const handleCheckAnswer = () => {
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
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 >= questions.length) {
      setIsQuizComplete(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setIsChecked(false);
  };

  const handleJumpToQuestion = (idx: number) => {
    if (idx < 0 || idx >= questions.length) return;
    setCurrentIndex(idx);
    setSelectedOption(null);
    setIsChecked(false);
  };

  const toggleBookmark = (cardId: string) => {
    setBookmarkedIds((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  const handleSubjectSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedSubTopic('All Topics');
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
        <p className="text-[#94a3b8] text-sm">Loading practice questions...</p>
      </div>
    );
  }

  const currentTag = getFaaTaxonomyTag(currentCard);
  const netScore = (correctCount * 1 - wrongCount * 0.25).toFixed(2);

  return (
    <div className="space-y-6">
      {/* 2-Tier Linked Dropdown Selector (Subject -> Sub-Topic) */}
      <div className="ui-card space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="subject-selector"
              className="block text-xs font-medium text-[#94a3b8] mb-1"
            >
              1. Select Subject (JKSSB Syllabus)
            </label>
            <select
              id="subject-selector"
              value={activeFaaSubject || selectedCategory}
              onChange={handleSubjectSelectChange}
              className="ui-select"
            >
              <option value="all">All Subjects (Full Syllabus — 6,290+ MCQs)</option>
              {SYLLABUS_SUBJECTS.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
              <option value="jkpsi">JKPSI Sub-Inspector (200 Marks CBT)</option>
              <option value="current_affairs">J&amp;K &amp; National Current Affairs 2026</option>
              <option value="history">Indian Freedom Struggle &amp; Modern History</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="subtopic-selector"
              className="block text-xs font-medium text-[#94a3b8] mb-1"
            >
              2. Select Sub-Topic
            </label>
            <select
              id="subtopic-selector"
              value={selectedSubTopic}
              onChange={(e) => setSelectedSubTopic(e.target.value)}
              disabled={availableSubTopics.length === 0}
              className="ui-select disabled:opacity-50"
            >
              <option value="All Topics">
                All Topics ({filteredPool.length.toLocaleString()} MCQs)
              </option>
              {availableSubTopics.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="question-count-selector"
              className="block text-xs font-medium text-[#94a3b8] mb-1"
            >
              3. Questions Per Practice Set
            </label>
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

      {/* Desktop Two-Column Grid (1fr 300px) for Quiz + Sidebar */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-6 items-start">
        {/* Left Column: Active Question or End Screen */}
        <div className="ui-card">
          {isQuizComplete ? (
            <div className="py-6 text-center space-y-6">
              <div>
                <span className="ui-badge ui-badge-success mb-2">Practice Set Complete</span>
                <h3 className="text-xl font-bold text-[#f1f5f9]">
                  Your Score: {correctCount} / {questions.length}
                </h3>
                <p className="text-sm text-[#94a3b8] mt-1 font-mono">
                  Net CBT Score (-0.25 Marking): <strong className="text-[#f1f5f9]">{netScore}</strong> ·
                  Accuracy:{' '}
                  <strong className="text-[#22c55e]">
                    {Math.round((correctCount / Math.max(1, questions.length)) * 100)}%
                  </strong>
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-center">
                <div className="p-3 rounded-lg bg-[#030712] border border-[#1e293b]">
                  <div className="text-lg font-bold font-mono text-[#22c55e]">{correctCount}</div>
                  <div className="text-xs text-[#94a3b8]">Correct (+1.0)</div>
                </div>
                <div className="p-3 rounded-lg bg-[#030712] border border-[#1e293b]">
                  <div className="text-lg font-bold font-mono text-[#ef4444]">{wrongCount}</div>
                  <div className="text-xs text-[#94a3b8]">Wrong (-0.25)</div>
                </div>
                <div className="p-3 rounded-lg bg-[#030712] border border-[#1e293b]">
                  <div className="text-lg font-bold font-mono text-[#f1f5f9]">{netScore}</div>
                  <div className="text-xs text-[#94a3b8]">Net Marks</div>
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
                  Download PDF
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
                  Try Another Topic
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

              <div className="flex items-center justify-between gap-2 mb-3 text-xs text-[#94a3b8]">
                <span>
                  {currentTag.subject} · {currentTag.sub_topic}
                </span>
                <button
                  type="button"
                  onClick={() => toggleBookmark(currentCard.id)}
                  aria-label={
                    bookmarkedIds[currentCard.id] ? 'Remove bookmark' : 'Bookmark question'
                  }
                  className="text-xs font-medium text-[#94a3b8] hover:text-[#f1f5f9] cursor-pointer"
                >
                  {bookmarkedIds[currentCard.id] ? '★ Bookmarked' : '☆ Bookmark'}
                </button>
              </div>

              <fieldset className="border-0 p-0 m-0 space-y-3">
                <legend className="text-base font-semibold text-[#f1f5f9] leading-relaxed mb-4">
                  Q{currentIndex + 1}. {currentCard.question}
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
                      <label
                        key={optIdx}
                        className={`quiz-option ${stateClass}`}
                      >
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
                          className="mt-1 accent-[#6366f1] shrink-0"
                        />
                        <span className="text-sm leading-relaxed flex-1">
                          <strong className="font-mono mr-2 text-[#94a3b8]">{optionLetter}.</strong>
                          {optionText}
                        </span>
                        {isChecked && isCorrectAnswer && (
                          <span className="text-xs font-mono font-semibold text-[#22c55e] shrink-0">
                            Correct
                          </span>
                        )}
                        {isChecked && isSelected && !isCorrectAnswer && (
                          <span className="text-xs font-mono font-semibold text-[#ef4444] shrink-0">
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
                  className="mt-4 p-4 rounded-lg bg-[#030712] border border-[#1e293b] space-y-1.5 text-sm"
                >
                  <div className="font-semibold">
                    {selectedOption === currentCard.answer ? (
                      <span className="text-[#22c55e]">✓ Correct (+1.00 Mark)</span>
                    ) : (
                      <span className="text-[#ef4444]">
                        ✗ Incorrect (-0.25 Mark) — Correct Answer: {currentCard.answer}
                      </span>
                    )}
                  </div>
                  <p className="text-[#94a3b8] text-xs leading-relaxed">
                    {currentCard.explanation}
                  </p>
                </div>
              )}

              {/* Primary Action Controls */}
              <div className="mt-6 pt-4 border-t border-[#1e293b] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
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
                      {currentIndex + 1 >= questions.length ? 'Finish & View Score' : 'Next Question →'}
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    onClick={() => startFreshSession(filteredPool, sessionSize)}
                  >
                    Shuffle New Set
                  </Button>
                </div>

                <span className="text-xs font-mono text-[#94a3b8]">
                  Net Score: {netScore}
                </span>
              </div>

              {/* Telegram Admin Broadcaster (Authorized ID: 5542228305) */}
              <div className="mt-4 pt-3 border-t border-[#1e293b] flex items-center justify-between gap-2 text-xs text-[#94a3b8]">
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
            </div>
          )}
        </div>

        {/* Right Column (Desktop Only, 300px): Progress, Question Palette & Bookmarks */}
        <aside className="hidden md:block ui-card sticky top-20 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1e293b] pb-2">
            <h3 className="text-xs font-semibold text-[#f1f5f9] uppercase tracking-wider">
              Question Palette
            </h3>
            <span className="text-xs font-mono text-[#94a3b8]">
              {Object.keys(answeredMap).length}/{questions.length} Answered
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const status = answeredMap[idx];
              const isCurrent = idx === currentIndex && !isQuizComplete;
              let btnStyle = 'bg-[#030712] border-[#1e293b] text-[#94a3b8] hover:border-[#334155]';
              if (status === 'correct') {
                btnStyle = 'bg-[#22c55e]/15 border-[#22c55e] text-[#22c55e] font-semibold';
              } else if (status === 'wrong') {
                btnStyle = 'bg-[#ef4444]/15 border-[#ef4444] text-[#ef4444] font-semibold';
              }
              if (isCurrent) {
                btnStyle += ' ring-2 ring-[#6366f1] text-[#f1f5f9]';
              }

              return (
                <button
                  key={q.id || idx}
                  type="button"
                  onClick={() => {
                    setIsQuizComplete(false);
                    handleJumpToQuestion(idx);
                  }}
                  aria-label={`Go to Question ${idx + 1}`}
                  className={`h-9 rounded-lg border text-xs font-mono cursor-pointer transition-colors ${btnStyle}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#1e293b] space-y-2 text-xs text-[#94a3b8]">
            <div className="flex items-center justify-between">
              <span>Pool Size</span>
              <span className="font-mono text-[#f1f5f9]">{filteredPool.length.toLocaleString()} MCQs</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Marking Scheme</span>
              <span className="font-mono text-[#f1f5f9]">+1.00 / -0.25</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Bookmarked</span>
              <span className="font-mono text-[#f1f5f9]">
                {Object.values(bookmarkedIds).filter(Boolean).length}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
