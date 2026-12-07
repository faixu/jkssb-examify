import React from 'react';

interface QuizProgressProps {
  currentQuestion: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
}

export const QuizProgress: React.FC<QuizProgressProps> = ({
  currentQuestion,
  totalQuestions,
  correctCount,
  wrongCount,
}) => {
  const safeTotal = Math.max(1, totalQuestions);
  const clampedCurrent = Math.min(safeTotal, Math.max(1, currentQuestion));
  const percentage = Math.round((clampedCurrent / safeTotal) * 100);

  return (
    <div className="mb-4 space-y-2">
      <div className="flex items-center justify-between text-xs text-[#475569] font-mono tabular-nums">
        <span className="font-medium text-[#0F172A]">
          Question {clampedCurrent} of {safeTotal}
        </span>
        <span>
          Correct: <strong className="text-[#15803D]">{correctCount}</strong> · Wrong:{' '}
          <strong className="text-[#B91C1C]">{wrongCount}</strong>
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={clampedCurrent}
        aria-valuemin={1}
        aria-valuemax={safeTotal}
        aria-label={`Question ${clampedCurrent} of ${safeTotal}`}
        className="w-full h-1.5 bg-[#F1F5F9] border border-[#E2E8F0] rounded-full overflow-hidden"
      >
        <div
          className="h-full bg-[#1D4ED8] transition-all duration-150"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
