import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Sparkles, XCircle } from 'lucide-react';
import { Flashcard } from '../types';

interface HeroNordicProps {
  totalUniqueMcqs: number;
  previewPool: Flashcard[];
  onStartFullMock: () => void;
  onExploreSubjects: () => void;
  onOpenPracticeModal: (title: string, subtitle: string, cards: Flashcard[]) => void;
}

const FALLBACK_HERO_SAMPLES: Flashcard[] = [
  {
    id: 'hero-sample-1',
    categoryId: 'general',
    difficulty: 'intermediate',
    question:
      'Under Section 14(4)(a) of the Jammu and Kashmir Reorganisation Act, 2019, how many seats in the UT Legislative Assembly remain vacant for Pakistan-occupied Jammu & Kashmir (PoJK)?',
    options: ['20 seats', '24 seats', '28 seats', '30 seats'],
    answer: '24 seats',
    explanation:
      'Section 14(4)(a) reserves 24 vacant seats for PoJK, keeping effective elected strength at 90 (post-delimitation) out of 114 total seats.',
  },
  {
    id: 'hero-sample-2',
    categoryId: 'accounting',
    difficulty: 'intermediate',
    question:
      'When preparing a Bank Reconciliation Statement starting with a favorable Debit Balance as per Cash Book, cheques issued but not yet presented for payment are:',
    options: [
      'Deducted from Cash Book balance',
      'Added to Cash Book balance',
      'Recorded as Bank Charges',
      'Ignored in reconciliation',
    ],
    answer: 'Added to Cash Book balance',
    explanation:
      'Issuing a cheque reduces the Cash Book bank column immediately, while the Pass Book remains higher until encashment; hence we add it back.',
  },
  {
    id: 'hero-sample-3',
    categoryId: 'cs',
    difficulty: 'intermediate',
    question:
      'In Microsoft PowerPoint, which keyboard shortcut launches the Slide Show directly from the CURRENT slide instead of Slide 1?',
    options: ['F5', 'Shift + F5', 'Ctrl + F5', 'Alt + F5'],
    answer: 'Shift + F5',
    explanation:
      'F5 starts the presentation from Slide 1, whereas Shift + F5 launches the Slide Show immediately from the currently selected slide.',
  },
];

function formatTimer(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const HeroNordic: React.FC<HeroNordicProps> = ({
  totalUniqueMcqs,
  previewPool,
  onStartFullMock,
  onExploreSubjects,
}) => {
  const samples = previewPool.length >= 3 ? previewPool.slice(0, 8) : FALLBACK_HERO_SAMPLES;
  const [sampleIndex, setSampleIndex] = useState(0);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(7122); // 01:58:42

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 7200));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const currentSample = samples[sampleIndex % samples.length] || FALLBACK_HERO_SAMPLES[0];
  const isAnswered = pickedOption !== null;
  const displayMcqsLabel = totalUniqueMcqs > 500 ? totalUniqueMcqs.toLocaleString() : '6,290';

  const handleNextSample = () => {
    setSampleIndex((prev) => (prev + 1) % samples.length);
    setPickedOption(null);
  };

  return (
    <section className="bg-[#FFFFFF] border-b border-[#E2E8F0]">
      <div className="container-layout py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Nordic Editorial Copy + 2 CTAs + Stat Strip */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#334155] border border-[#E2E8F0] bg-[#F9FAFB] px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#059669] shrink-0" aria-hidden="true" />
              <span>{displayMcqsLabel}+ Solved JKSSB MCQs • 10 Complete Subjects</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-[1.12] m-0">
                Master JKSSB Exams with Precision Practice.
              </h1>
              <p className="text-base text-[#334155] leading-[1.65] max-w-xl m-0">
                Built for JKSSB Finance Accounts Assistant (FAA), Accounts Assistant, VLW, JKPSI, AHTO, and Stock Assistant aspirants. Practice 120-question CBT mocks with −0.25 negative marking and instant explanations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartFullMock}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold border border-[#0F172A] cursor-pointer transition-colors"
              >
                <span>Start Full-Length Mock</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreSubjects}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FFFFFF] hover:bg-[#F9FAFB] text-[#0F172A] text-sm font-semibold border border-[#E2E8F0] hover:border-[#CBD5E1] cursor-pointer transition-colors"
              >
                <span>Explore 10 Subjects</span>
              </button>
            </div>

            {/* 4-Column Inline Stat Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E2E8F0]">
              <div>
                <div className="font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                  {displayMcqsLabel}+
                </div>
                <div className="text-xs text-[#64748B]">Solved MCQs</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                  10
                </div>
                <div className="text-xs text-[#64748B]">Syllabus Subjects</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                  120 Qs
                </div>
                <div className="text-xs text-[#64748B]">Full Mock CBT</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                  10:30 PM
                </div>
                <div className="text-xs text-[#64748B]">Nightly Drop</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive jkssb-cbt-simulator Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden">
              {/* Simulator Top Bar */}
              <div className="bg-[#F9FAFB] border-b border-[#E2E8F0] px-4 py-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#334155] tracking-tight">
                  jkssb-cbt-simulator
                </span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#0F172A] bg-[#FFFFFF] border border-[#E2E8F0] px-2 py-0.5 rounded tabular-nums">
                    <Clock className="w-3 h-3 text-[#64748B]" aria-hidden="true" />
                    {formatTimer(secondsLeft)}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#0F172A] bg-[#FFFFFF] border border-[#E2E8F0] px-2 py-0.5 rounded tabular-nums">
                    Q.{14 + (sampleIndex % 10)} / 120
                  </span>
                </div>
              </div>

              {/* Question Body */}
              <div className="p-4 sm:p-5 space-y-3.5">
                <p className="text-sm font-semibold text-[#0F172A] leading-[1.55] m-0">
                  {currentSample.question}
                </p>

                <div className="space-y-2">
                  {currentSample.options.map((opt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isPicked = pickedOption === opt;
                    const isCorrect = opt === currentSample.answer;

                    let cardCls =
                      'border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] hover:border-[#94A3B8] hover:bg-[#F9FAFB]';
                    if (isAnswered) {
                      if (isCorrect) {
                        cardCls =
                          'border-[#059669] bg-[#ECFDF5] text-[#065F46] font-semibold';
                      } else if (isPicked && !isCorrect) {
                        cardCls =
                          'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]';
                      } else {
                        cardCls = 'border-[#E2E8F0] bg-[#FFFFFF] text-[#64748B] opacity-75';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          if (!isAnswered) setPickedOption(opt);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${cardCls}`}
                      >
                        <span className="leading-snug">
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
                  <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E2E8F0] text-xs text-[#334155] leading-relaxed">
                    <span className="font-semibold text-[#0F172A]">Explanation: </span>
                    {currentSample.explanation}
                  </div>
                )}

                <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#64748B]">
                    <Sparkles className="w-3 h-3 text-[#059669]" aria-hidden="true" />
                    Marking: +1.00 / −0.25
                  </span>
                  <button
                    type="button"
                    onClick={handleNextSample}
                    className="font-mono text-xs font-semibold text-[#0F172A] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    Next Sample Question →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
