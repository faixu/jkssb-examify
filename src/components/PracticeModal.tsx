import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, X, XCircle } from 'lucide-react';
import { Flashcard } from '../types';
import { fisherYatesShuffle } from '../data/initialDecks';

interface PracticeModalProps {
  isOpen: boolean;
  subjectLabel: string;
  subSectionLabel: string;
  sourcePool: Flashcard[];
  onClose: () => void;
  onOpenFullCbtMock: () => void;
}

export const PracticeModal: React.FC<PracticeModalProps> = ({
  isOpen,
  subjectLabel,
  subSectionLabel,
  sourcePool,
  onClose,
  onOpenFullCbtMock,
}) => {
  const [sessionCards, setSessionCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const buildSession = (pool: Flashcard[]) => {
    const shuffled = fisherYatesShuffle(pool).slice(0, Math.min(20, pool.length));
    setSessionCards(shuffled);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setWrongCount(0);
    setFinished(false);
  };

  useEffect(() => {
    if (isOpen && sourcePool.length > 0) {
      buildSession(sourcePool);
    }
  }, [isOpen, sourcePool]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || sessionCards.length === 0) return null;

  const currentCard = sessionCards[currentIndex];
  const isAnswered = selectedOption !== null;
  const progressPct = Math.round(((currentIndex + (finished ? 1 : 0)) / sessionCards.length) * 100);

  const handleSelectOption = (opt: string) => {
    if (isAnswered) return;
    setSelectedOption(opt);
    if (opt === currentCard.answer) {
      setScore((prev) => prev + 1);
    } else {
      setWrongCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= sessionCards.length) {
      setFinished(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="practice-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-[1px] p-4"
    >
      <div className="w-full max-w-2xl rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="bg-[#F9FAFB] px-5 py-3.5 border-b border-[#E2E8F0] flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-0.5">
            <div className="font-mono text-[11px] font-semibold text-[#64748B] truncate">
              {subjectLabel}
            </div>
            <h2
              id="practice-modal-title"
              className="text-sm sm:text-base font-bold text-[#0F172A] truncate m-0"
            >
              {subSectionLabel}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close practice modal"
            className="p-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] hover:text-[#0F172A] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-5 pt-3 pb-2 border-b border-[#E2E8F0] space-y-2 bg-[#FFFFFF]">
          <div className="flex items-center justify-between text-xs font-mono text-[#334155] tabular-nums">
            <span>
              Question {Math.min(currentIndex + 1, sessionCards.length)} / {sessionCards.length}
            </span>
            <span>
              Score: <strong className="text-[#059669]">{score}</strong> · Wrong:{' '}
              <strong className="text-[#E11D48]">{wrongCount}</strong>
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
            <div
              className="h-full bg-[#0F172A] transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {finished ? (
            <div className="py-6 text-center space-y-5">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-semibold text-[#059669] m-0">
                  SESSION COMPLETE
                </p>
                <h3 className="text-2xl font-extrabold text-[#0F172A] m-0">
                  {score} / {sessionCards.length} Correct
                </h3>
                <p className="font-mono text-xs text-[#64748B] m-0 tabular-nums">
                  Net CBT Score (−0.25): {(score - wrongCount * 0.25).toFixed(2)} marks
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => buildSession(sourcePool)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold border-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restart Shuffled Set</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFullCbtMock();
                  }}
                  className="px-4 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0F172A] text-[#0F172A] text-xs font-semibold cursor-pointer"
                >
                  Open Full 120-Q CBT Mock
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="text-base font-semibold text-[#0F172A] leading-[1.6] m-0">
                <span className="font-mono text-[#64748B] mr-2">Q{currentIndex + 1}.</span>
                {currentCard.question}
              </p>

              <div className="space-y-2.5">
                {currentCard.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isPicked = selectedOption === opt;
                  const isCorrect = opt === currentCard.answer;

                  let cls =
                    'border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] hover:bg-[#F9FAFB] hover:border-[#94A3B8]';
                  if (isAnswered) {
                    if (isCorrect) {
                      cls = 'border-[#059669] bg-[#ECFDF5] text-[#065F46] font-semibold';
                    } else if (isPicked && !isCorrect) {
                      cls = 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]';
                    } else {
                      cls = 'border-[#E2E8F0] bg-[#FFFFFF] text-[#64748B] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(opt)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm flex items-center justify-between gap-3 cursor-pointer transition-colors ${cls}`}
                    >
                      <span>
                        <strong className="font-mono mr-2">{letter}.</strong>
                        {opt}
                      </span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                      )}
                      {isAnswered && isPicked && !isCorrect && (
                        <XCircle className="w-4 h-4 text-[#E11D48] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="p-3.5 rounded-lg bg-[#F9FAFB] border border-[#E2E8F0] text-xs text-[#334155] leading-relaxed">
                  <div className="font-semibold text-[#0F172A] mb-1">
                    {selectedOption === currentCard.answer
                      ? 'Correct (+1.00)'
                      : `Incorrect (−0.25) · Answer: ${currentCard.answer}`}
                  </div>
                  {currentCard.explanation}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {!finished && (
          <div className="bg-[#F9FAFB] px-5 py-3 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => buildSession(sourcePool)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] hover:text-[#0F172A] text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restart</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!isAnswered}
              className="px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-semibold border-0 cursor-pointer transition-colors"
            >
              {currentIndex + 1 >= sessionCards.length ? 'Finish Practice' : 'Next Question →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
