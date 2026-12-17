import React, { useState, useMemo } from 'react';
import {
  Calculator,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Share2,
  RotateCcw,
  ClipboardCheck,
  ShieldCheck,
  Info,
} from 'lucide-react';

interface NegativeMarkingCalculatorProps {
  isDarkMode?: boolean;
  onNavigateToMock?: () => void;
  onNavigateToQuiz?: () => void;
}

interface ExamPreset {
  id: string;
  name: string;
  badge: string;
  totalQuestions: number;
  marksPerCorrect: number;
  negativePerWrong: number;
  description: string;
}

const EXAM_PRESETS: ExamPreset[] = [
  {
    id: 'faa-patwari',
    name: 'JKSSB FAA / Patwari / Naib Tehsildar',
    badge: '120 Marks (-0.25)',
    totalQuestions: 120,
    marksPerCorrect: 1,
    negativePerWrong: 0.25,
    description: 'Official 120-Question CBT pattern (+1.00 for correct, -0.25 for each wrong answer).',
  },
  {
    id: 'jkpsi',
    name: 'JKPSI (Sub-Inspector)',
    badge: '200 Marks (-0.50)',
    totalQuestions: 100,
    marksPerCorrect: 2,
    negativePerWrong: 0.5,
    description: 'Official Notification 02 of 2024 pattern: 100 Questions for 200 Marks (+2.00 correct, -0.50 wrong).',
  },
  {
    id: 'jr-assistant',
    name: 'Junior Assistant (Written CBT)',
    badge: '80 Marks (-0.25)',
    totalQuestions: 80,
    marksPerCorrect: 1,
    negativePerWrong: 0.25,
    description: '80-Question CBT written stage (+1.00 for correct, -0.25 for wrong) + 35 WPM Skill Test.',
  },
  {
    id: 'forester-vlw',
    name: 'Forester / Panchayat Sec (VLW)',
    badge: '100 Marks (-0.25)',
    totalQuestions: 100,
    marksPerCorrect: 1,
    negativePerWrong: 0.25,
    description: '100-Question standard JKSSB pattern (+1.00 for correct, -0.25 negative marking).',
  },
];

interface CategoryCutoffBand {
  category: string;
  code: string;
  minPct: number;
  maxPct: number;
}

const CATEGORY_CUTOFF_BANDS: CategoryCutoffBand[] = [
  { category: 'Open Merit', code: 'OM', minPct: 74, maxPct: 79 },
  { category: 'Resident of Backward Area', code: 'RBA', minPct: 69, maxPct: 74 },
  { category: 'Economically Weaker Section', code: 'EWS', minPct: 67, maxPct: 72 },
  { category: 'OBC / ALC-IB', code: 'OBC / ALC', minPct: 65, maxPct: 70 },
  { category: 'Scheduled Caste', code: 'SC', minPct: 63, maxPct: 68 },
  { category: 'Scheduled Tribe', code: 'ST', minPct: 60, maxPct: 66 },
];

export const NegativeMarkingCalculator: React.FC<NegativeMarkingCalculatorProps> = ({
  onNavigateToMock,
}) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('faa-patwari');
  const [totalQuestions, setTotalQuestions] = useState<number>(120);
  const [marksPerCorrect, setMarksPerCorrect] = useState<number>(1);
  const [negativePerWrong, setNegativePerWrong] = useState<number>(0.25);

  const [correctCount, setCorrectCount] = useState<number>(88);
  const [wrongCount, setWrongCount] = useState<number>(16);
  const [selectedCategoryCode, setSelectedCategoryCode] = useState<string>('OM');

  const handleSelectPreset = (preset: ExamPreset) => {
    setSelectedPresetId(preset.id);
    setTotalQuestions(preset.totalQuestions);
    setMarksPerCorrect(preset.marksPerCorrect);
    setNegativePerWrong(preset.negativePerWrong);

    const defaultCorrect = Math.round(preset.totalQuestions * 0.72);
    const defaultWrong = Math.round(preset.totalQuestions * 0.13);
    setCorrectCount(defaultCorrect);
    setWrongCount(defaultWrong);
  };

  const handleTotalQuestionsChange = (val: number) => {
    const clampedTotal = Math.max(10, Math.min(200, val || 10));
    setTotalQuestions(clampedTotal);
    if (correctCount + wrongCount > clampedTotal) {
      const nextCorrect = Math.min(correctCount, clampedTotal);
      const nextWrong = Math.max(0, clampedTotal - nextCorrect);
      setCorrectCount(nextCorrect);
      setWrongCount(nextWrong);
    }
  };

  const handleCorrectChange = (val: number) => {
    const clamped = Math.max(0, Math.min(totalQuestions, val || 0));
    setCorrectCount(clamped);
    if (clamped + wrongCount > totalQuestions) {
      setWrongCount(Math.max(0, totalQuestions - clamped));
    }
  };

  const handleWrongChange = (val: number) => {
    const maxAllowedWrong = Math.max(0, totalQuestions - correctCount);
    const clamped = Math.max(0, Math.min(maxAllowedWrong, val || 0));
    setWrongCount(clamped);
  };

  const handleReset = () => {
    const preset = EXAM_PRESETS.find((p) => p.id === selectedPresetId) || EXAM_PRESETS[0];
    handleSelectPreset(preset);
  };

  const attemptedCount = correctCount + wrongCount;
  const unattemptedCount = Math.max(0, totalQuestions - attemptedCount);
  const maxMarks = Number((totalQuestions * marksPerCorrect).toFixed(2));
  const rawPositiveScore = Number((correctCount * marksPerCorrect).toFixed(2));
  const negativeDeduction = Number((wrongCount * negativePerWrong).toFixed(2));
  const netFinalScore = Number((rawPositiveScore - negativeDeduction).toFixed(2));
  const netPercentage =
    maxMarks > 0 ? Number(Math.max(0, (netFinalScore / maxMarks) * 100).toFixed(2)) : 0;
  const accuracyRate =
    attemptedCount > 0 ? Number(((correctCount / attemptedCount) * 100).toFixed(1)) : 0;

  const activeCutoffBand = useMemo(() => {
    return (
      CATEGORY_CUTOFF_BANDS.find((c) => c.code === selectedCategoryCode) ||
      CATEGORY_CUTOFF_BANDS[0]
    );
  }, [selectedCategoryCode]);

  const safeMinScore = Number(((activeCutoffBand.minPct / 100) * maxMarks).toFixed(1));
  const safeMaxScore = Number(((activeCutoffBand.maxPct / 100) * maxMarks).toFixed(1));

  const cutoffVerdict = useMemo(() => {
    if (netPercentage >= activeCutoffBand.minPct) {
      return {
        status: 'Safe Zone (High Selection Probability)',
        boxClass: 'text-[#14532D] bg-[#F0FDF4] border-[#BBF7D0]',
        message: `Your net score of ${netFinalScore}/${maxMarks} (${netPercentage}%) meets or exceeds the expected ${activeCutoffBand.code} safe cutoff range (${safeMinScore}–${safeMaxScore}).`,
      };
    }
    if (netPercentage >= activeCutoffBand.minPct - 6) {
      return {
        status: 'Borderline / Tie-Breaker Zone',
        boxClass: 'text-[#78350F] bg-[#FFFBEB] border-[#FDE68A]',
        message: `You are within ${(activeCutoffBand.minPct - netPercentage).toFixed(
          1
        )}% of the expected ${activeCutoffBand.code} safe cutoff (${safeMinScore}–${safeMaxScore}). Cutting 6–8 negative errors lifts you into the safe band.`,
      };
    }
    return {
      status: 'Needs Revision (Below Expected Cutoff)',
      boxClass: 'text-[#7F1D1D] bg-[#FEF2F2] border-[#FECACA]',
      message: `Target at least ${safeMinScore}+ marks (${activeCutoffBand.minPct}%) for ${activeCutoffBand.code}. Focus on high-weightage J&K GK and avoiding blind guesses.`,
    };
  }, [activeCutoffBand, maxMarks, netFinalScore, netPercentage, safeMaxScore, safeMinScore]);

  const handleShareCalculation = () => {
    const text = `JKSSB Negative Marking & Cutoff Calculation (FlashMind):\n• Total Questions: ${totalQuestions}\n• Attempted: ${attemptedCount} (${correctCount} Correct | ${wrongCount} Wrong)\n• Raw Marks: +${rawPositiveScore}\n• Negative Penalty (-${negativePerWrong}): -${negativeDeduction}\n• Net Official Score: ${netFinalScore} / ${maxMarks} (${netPercentage}%)\n• Accuracy: ${accuracyRate}% | Category (${selectedCategoryCode}): ${cutoffVerdict.status}\n\nCalculate your JKSSB score free: https://jkssb-mcq-quiz.ai.studio/jkssb-negative-marking-calculator`;
    const url = `https://t.me/share/url?url=${encodeURIComponent(
      'https://jkssb-mcq-quiz.ai.studio/jkssb-negative-marking-calculator'
    )}&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="container-layout space-y-6">
      {/* Top Toolbar & Exam Presets */}
      <div className="ui-card space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="text-xs font-semibold text-[#1D4ED8] flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Official JKSSB OMR &amp; CBT Score Utility</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight m-0">
              Calculate Raw Marks, −0.25 Penalty &amp; Category Cutoff
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed m-0">
              Select your exam pattern and enter correct and wrong counts to compute your exact net score and J&amp;K category standing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="btn-ghost text-xs py-2 px-3"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
            {onNavigateToMock && (
              <button
                type="button"
                onClick={onNavigateToMock}
                className="btn-primary text-xs py-2 px-3.5"
              >
                <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Test in 120Q CBT Simulator</span>
              </button>
            )}
          </div>
        </div>

        {/* Exam Pattern Presets */}
        <div className="pt-3.5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#475569] shrink-0 mr-1">
            Exam Pattern:
          </span>
          {EXAM_PRESETS.map((preset) => {
            const isActive = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer inline-flex items-center gap-2 border ${
                  isActive
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#94A3B8]'
                }`}
              >
                <span>{preset.name}</span>
                <span
                  className={`text-[11px] font-mono tabular-nums ${
                    isActive ? 'text-[#DBEAFE]' : 'text-[#475569]'
                  }`}
                >
                  {preset.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Calculator Grid: Left = Inputs & Sliders, Right = Live Scorecard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive Inputs (7 cols) */}
        <div className="lg:col-span-7 ui-card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
            <div>
              <h3 className="text-base font-bold text-[#0F172A] m-0">
                1. Enter Your Exam Attempts
              </h3>
              <p className="text-xs text-[#475569] m-0 mt-0.5">
                Use sliders or enter exact counts from your OMR response sheet
              </p>
            </div>
            <span className="text-xs font-mono font-semibold tabular-nums text-[#1D4ED8]">
              Attempted: {attemptedCount} / {totalQuestions}
            </span>
          </div>

          {/* Marking Scheme Configuration */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <label
                htmlFor="calc-total-questions"
                className="text-[11px] font-semibold text-[#475569] uppercase tracking-wider block mb-1"
              >
                Total Questions
              </label>
              <input
                id="calc-total-questions"
                type="number"
                min={10}
                max={200}
                value={totalQuestions}
                onChange={(e) => handleTotalQuestionsChange(Number(e.target.value))}
                className="w-full text-base font-bold font-mono tabular-nums rounded-lg px-2.5 py-1.5 bg-[#FFFFFF] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <label
                htmlFor="calc-marks-correct"
                className="text-[11px] font-semibold text-[#475569] uppercase tracking-wider block mb-1"
              >
                Marks / Correct (+)
              </label>
              <select
                id="calc-marks-correct"
                value={marksPerCorrect}
                onChange={(e) => setMarksPerCorrect(Number(e.target.value))}
                className="w-full text-xs sm:text-sm font-semibold font-mono tabular-nums rounded-lg px-2.5 py-2 bg-[#FFFFFF] border border-[#CBD5E1] text-[#15803D] focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value={1}>+1.00 (FAA / Patwari)</option>
                <option value={2}>+2.00 (JKPSI / JKPSC)</option>
                <option value={1.25}>+1.25 Marks</option>
              </select>
            </div>

            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <label
                htmlFor="calc-negative-penalty"
                className="text-[11px] font-semibold text-[#475569] uppercase tracking-wider block mb-1"
              >
                Negative Penalty (-)
              </label>
              <select
                id="calc-negative-penalty"
                value={negativePerWrong}
                onChange={(e) => setNegativePerWrong(Number(e.target.value))}
                className="w-full text-xs sm:text-sm font-semibold font-mono tabular-nums rounded-lg px-2.5 py-2 bg-[#FFFFFF] border border-[#CBD5E1] text-[#B91C1C] focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value={0.25}>-0.25 (1/4 JKSSB 1M)</option>
                <option value={0.5}>-0.50 (1/4 JKPSI 2M)</option>
                <option value={0.3125}>-0.3125 (1/4 of 1.25M)</option>
                <option value={0.33}>-0.33 (1/3 Penalty)</option>
                <option value={0}>0.00 (No Negative)</option>
              </select>
            </div>
          </div>

          {/* Correct Answers Slider + Number Input */}
          <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                <div>
                  <label
                    htmlFor="calc-correct-count"
                    className="text-sm font-bold text-[#14532D] block"
                  >
                    Correct Answers
                  </label>
                  <span className="text-xs text-[#15803D] tabular-nums">
                    +{marksPerCorrect} per answer = +{rawPositiveScore} Raw Score
                  </span>
                </div>
              </div>
              <input
                id="calc-correct-count"
                type="number"
                min={0}
                max={totalQuestions}
                value={correctCount}
                onChange={(e) => handleCorrectChange(Number(e.target.value))}
                className="w-20 text-center text-base font-bold font-mono tabular-nums rounded-lg py-1 px-2 bg-[#FFFFFF] border border-[#86EFAC] text-[#14532D] focus:outline-none focus:border-[#15803D]"
              />
            </div>
            <input
              type="range"
              aria-label="Correct answers slider"
              min={0}
              max={totalQuestions}
              value={correctCount}
              onChange={(e) => handleCorrectChange(Number(e.target.value))}
              className="w-full accent-[#15803D] cursor-pointer"
            />
          </div>

          {/* Incorrect Answers Slider + Number Input */}
          <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0" aria-hidden="true" />
                <div>
                  <label
                    htmlFor="calc-wrong-count"
                    className="text-sm font-bold text-[#7F1D1D] block"
                  >
                    Incorrect Answers (Negative Penalty)
                  </label>
                  <span className="text-xs text-[#B91C1C] tabular-nums">
                    −{negativePerWrong} per answer = −{negativeDeduction.toFixed(2)} Deducted
                  </span>
                </div>
              </div>
              <input
                id="calc-wrong-count"
                type="number"
                min={0}
                max={Math.max(0, totalQuestions - correctCount)}
                value={wrongCount}
                onChange={(e) => handleWrongChange(Number(e.target.value))}
                className="w-20 text-center text-base font-bold font-mono tabular-nums rounded-lg py-1 px-2 bg-[#FFFFFF] border border-[#FCA5A5] text-[#7F1D1D] focus:outline-none focus:border-[#B91C1C]"
              />
            </div>
            <input
              type="range"
              aria-label="Incorrect answers slider"
              min={0}
              max={Math.max(0, totalQuestions - correctCount)}
              value={wrongCount}
              onChange={(e) => handleWrongChange(Number(e.target.value))}
              className="w-full accent-[#B91C1C] cursor-pointer"
            />
          </div>

          {/* Unattempted Questions Summary */}
          <div className="px-4 py-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between text-xs text-[#475569]">
            <div className="flex items-center gap-2 font-medium">
              <MinusCircle className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
              <span>Unattempted / Skipped Questions (0.00 penalty)</span>
            </div>
            <span className="font-mono font-bold tabular-nums text-sm text-[#0F172A]">
              {unattemptedCount} Qs
            </span>
          </div>
        </div>

        {/* Right Column: Instant Net Score Breakdown & Cutoff Predictor (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="ui-card space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <h3 className="text-base font-bold text-[#0F172A] m-0">
                2. Official Net Scorecard
              </h3>
              <span className="text-xs font-mono tabular-nums text-[#475569]">
                ({correctCount}×{marksPerCorrect}) − ({wrongCount}×{negativePerWrong})
              </span>
            </div>

            {/* Net Score Highlight */}
            <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-center space-y-1.5">
              <span className="text-xs font-semibold text-[#475569] uppercase tracking-wider block">
                Final Net Official Marks
              </span>
              <div className="text-4xl font-extrabold font-mono tabular-nums tracking-tight text-[#0F172A]">
                {netFinalScore}{' '}
                <span className="text-lg font-semibold text-[#64748B]">/ {maxMarks}</span>
              </div>
              <div className="pt-1 flex items-center justify-center gap-3 text-xs font-semibold tabular-nums">
                <span className="text-[#15803D]">{netPercentage}% Score</span>
                <span className="text-[#CBD5E1]">·</span>
                <span className="text-[#1D4ED8]">{accuracyRate}% Accuracy</span>
              </div>
            </div>

            {/* 3-Metric Breakdown */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <span className="text-[11px] text-[#475569] font-medium block">Raw Score</span>
                <span className="text-base font-bold font-mono tabular-nums text-[#15803D]">
                  +{rawPositiveScore}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <span className="text-[11px] text-[#475569] font-medium block">Deducted</span>
                <span className="text-base font-bold font-mono tabular-nums text-[#B91C1C]">
                  −{negativeDeduction.toFixed(2)}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <span className="text-[11px] text-[#475569] font-medium block">Net %</span>
                <span className="text-base font-bold font-mono tabular-nums text-[#1D4ED8]">
                  {netPercentage}%
                </span>
              </div>
            </div>

            {/* Category Cutoff Selector & Live Verdict */}
            <div className="space-y-3 pt-3 border-t border-[#E2E8F0]">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-[#0F172A]">
                  Select J&amp;K Category:
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {CATEGORY_CUTOFF_BANDS.map((cat) => (
                    <button
                      key={cat.code}
                      type="button"
                      onClick={() => setSelectedCategoryCode(cat.code)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer border ${
                        selectedCategoryCode === cat.code
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                      }`}
                    >
                      {cat.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${cutoffVerdict.boxClass}`}>
                <div className="font-bold flex flex-wrap items-center justify-between gap-2">
                  <span>{cutoffVerdict.status}</span>
                  <span className="font-mono tabular-nums">
                    Safe Target: {safeMinScore}–{safeMaxScore}
                  </span>
                </div>
                <p className="text-xs leading-relaxed m-0">{cutoffVerdict.message}</p>
              </div>
            </div>

            {/* Share to Telegram CTA */}
            <button
              type="button"
              onClick={handleShareCalculation}
              className="btn-ghost w-full justify-center text-xs py-2.5"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Share Score Calculation to Telegram</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category-Wise Safe Cutoff Matrix & 2-Option Elimination Strategy */}
      <div className="ui-card space-y-5">
        <div>
          <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2 m-0">
            <ShieldCheck className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
            <span>Expected JKSSB Category-Wise Safe Score Matrix (Out of {maxMarks} Marks)</span>
          </h3>
          <p className="text-xs text-[#475569] mt-1 m-0">
            Estimated reference bands based on recent JKSSB OMR/CBT merit lists across J&amp;K districts.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CATEGORY_CUTOFF_BANDS.map((band) => {
            const minScore = ((band.minPct / 100) * maxMarks).toFixed(1);
            const maxScore = ((band.maxPct / 100) * maxMarks).toFixed(1);
            const isQualifying = netPercentage >= band.minPct;
            const isSelected = selectedCategoryCode === band.code;
            return (
              <button
                key={band.code}
                type="button"
                onClick={() => setSelectedCategoryCode(band.code)}
                className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                  isSelected
                    ? 'border-[#1D4ED8] bg-[#EFF6FF]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                }`}
              >
                <span className="text-xs font-bold text-[#1D4ED8] block">{band.code}</span>
                <span className="text-[11px] text-[#475569] block truncate mb-1">
                  {band.category}
                </span>
                <span className="text-sm font-bold font-mono tabular-nums text-[#0F172A] block">
                  {minScore} – {maxScore}
                </span>
                <span
                  className={`block mt-1 text-[11px] font-semibold ${
                    isQualifying ? 'text-[#15803D]' : 'text-[#B91C1C]'
                  }`}
                >
                  {isQualifying ? 'Above Safe Min' : 'Below Safe Min'}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Option Elimination Strategy Note */}
        <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-3 text-xs">
          <Info className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <span className="font-bold text-[#0F172A] block">
              The 2-Option Elimination Rule for −0.25 Negative Marking
            </span>
            <p className="text-[#475569] leading-relaxed m-0">
              In a −0.25 exam, if you eliminate 2 wrong options on 8 doubtful questions and choose between the remaining 2, statistically 4 will be right (+4.00) and 4 will be wrong (−1.00), yielding a net gain of +3.00 marks. Avoid blind guessing across 4 options, and always attempt when narrowed down to 2.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
