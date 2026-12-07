import React, { useState } from 'react';
import {
  RotateCw,
  Volume2,
  Bookmark,
  Sparkles,
  Lightbulb,
  CheckCircle,
  HelpCircle,
} from 'lucide-react';
import { Flashcard } from '../types';
import { CATEGORIES } from '../data/initialDecks';
import { playFlipSound, speakText, stopSpeaking } from '../utils/audio';

interface FlipCardProps {
  card: Flashcard;
  isFlipped: boolean;
  onFlip: () => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

export const FlipCard: React.FC<FlipCardProps> = ({
  card,
  isFlipped,
  onFlip,
  isBookmarked,
  onToggleBookmark,
}) => {
  const [showTip, setShowTip] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const category = CATEGORIES.find((c) => c.id === card.categoryId) || CATEGORIES[0];

  const handleFlipClick = () => {
    playFlipSound();
    onFlip();
  };

  const handleSpeak = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      const success = speakText(text);
      if (!success) setIsSpeaking(false);
      setTimeout(() => setIsSpeaking(false), 4000);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto perspective-1000 min-h-[300px] sm:min-h-[360px] md:min-h-[400px]">
      <div
        onClick={handleFlipClick}
        className={`relative w-full h-full min-h-[300px] sm:min-h-[360px] md:min-h-[400px] transition-transform duration-500 transform-style-3d cursor-pointer select-none ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* ================= FRONT SIDE ================= */}
        <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#CBD5E1] p-5 sm:p-8 flex flex-col justify-between shadow-sm transition-colors">
          <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                {category.name}
              </span>
              <span className="text-xs font-medium text-[#475569] capitalize px-2 py-0.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]">
                {card.difficulty}
              </span>
            </div>

            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={(e) => handleSpeak(e, card.question)}
                className={`p-2 rounded-lg border transition cursor-pointer ${
                  isSpeaking
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'text-[#475569] hover:text-[#0F172A] bg-[#F8FAFC] border-[#E2E8F0]'
                }`}
                title="Read question aloud"
              >
                <Volume2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onToggleBookmark}
                className={`p-2 rounded-lg border transition cursor-pointer ${
                  isBookmarked
                    ? 'text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]'
                    : 'text-[#475569] hover:text-[#0F172A] bg-[#F8FAFC] border-[#E2E8F0]'
                }`}
                title={isBookmarked ? 'Remove bookmark' : 'Bookmark card'}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-[#B45309]' : ''}`} />
              </button>
            </div>
          </div>

          <div className="my-auto py-4 sm:py-8 text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Question</span>
            </div>
            <h2 className="text-base sm:text-xl font-bold text-[#0F172A] leading-[1.55] max-w-xl mx-auto">
              {card.question}
            </h2>

            {card.tip && (
              <div className="mt-4" onClick={(e) => e.stopPropagation()}>
                {showTip ? (
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FFFBEB] text-[#B45309] text-xs font-medium border border-[#FDE68A]">
                    <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                    <span>{card.tip}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowTip(true)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#1D4ED8] bg-transparent border-0 cursor-pointer transition"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Show hint</span>
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0] text-xs text-[#475569]">
            <div>
              <span className="hidden sm:inline">
                Press <kbd className="px-1.5 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-mono text-[10px]">Space</kbd> or{' '}
              </span>
              <span>Tap to flip</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#1D4ED8] font-semibold">
              <span>Show Answer</span>
              <RotateCw className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* ================= BACK SIDE ================= */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-2xl bg-[#F8FAFC] border border-[#BFDBFE] p-5 sm:p-8 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]">
                <CheckCircle className="w-3.5 h-3.5" />
                Correct Answer
              </span>
              <span className="text-xs text-[#475569] font-medium">{category.name}</span>
            </div>

            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={(e) => handleSpeak(e, `${card.answer}. ${card.explanation}`)}
                className="p-2 rounded-lg text-[#475569] hover:text-[#0F172A] bg-[#FFFFFF] border border-[#E2E8F0] cursor-pointer transition"
                title="Read answer aloud"
              >
                <Volume2 className="w-4 h-4 text-[#1D4ED8]" />
              </button>
            </div>
          </div>

          <div className="my-auto py-4 overflow-y-auto max-h-[240px] pr-1">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#15803D] tracking-tight mb-3">
              {card.answer}
            </h3>

            <p className="text-sm sm:text-[15px] text-[#0F172A] leading-[1.6] font-normal mb-3">
              {card.explanation}
            </p>

            {card.tip && (
              <div className="mt-3 p-3 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-xs text-[#1E3A8A] flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block mb-0.5">Quick takeaway:</span>
                  <span>{card.tip}</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0] text-xs text-[#475569]">
            <span>Rate your recall below to schedule next review</span>
            <span className="flex items-center gap-1 text-[#1D4ED8] font-semibold">
              <span>Flip back</span>
              <RotateCw className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
