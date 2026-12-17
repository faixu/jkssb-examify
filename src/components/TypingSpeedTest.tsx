import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Keyboard,
  RotateCcw,
  Trophy,
  CheckCircle2,
  AlertTriangle,
  Share2,
  Lock,
  Unlock,
  FileText,
  Info,
} from 'lucide-react';

interface TypingSpeedTestProps {
  isDarkMode?: boolean;
}

interface OfficialPassage {
  id: string;
  title: string;
  category: string;
  difficulty: 'Standard' | 'Official Exam' | 'Numeric & Orders';
  text: string;
}

const OFFICIAL_PASSAGES: OfficialPassage[] = [
  {
    id: 'secretariat-order',
    title: 'Passage 1: J&K Civil Secretariat Administrative Order',
    category: 'Official Correspondence',
    difficulty: 'Official Exam',
    text: `In exercise of the powers conferred under the Jammu and Kashmir Civil Services Regulations, the Administrative Department hereby directs all Drawing and Disbursing Officers across all twenty districts of the Union Territory to ensure timely reconciliation of monthly expenditure statements. Every Junior Assistant posted in the district treasury and secretariat sections shall maintain an updated digital register of files received, processed, and dispatched through the electronic office portal. Strict adherence to procedural transparency, punctuality, and accuracy in drafting official communications is mandatory for efficient public service delivery. Any discrepancy noticed in the service books or pension cases of retiring employees must be rectified within fifteen working days without fail.`,
  },
  {
    id: 'reorg-act-2019',
    title: 'Passage 2: J&K Reorganisation Act 2019 & Governance',
    category: 'Constitutional Framework',
    difficulty: 'Official Exam',
    text: `The Jammu and Kashmir Reorganisation Act of 2019 reorganized the erstwhile state into two distinct Union Territories, namely the Union Territory of Jammu and Kashmir with a Legislative Assembly and the Union Territory of Ladakh without a legislature. Comprising one hundred and three sections and five comprehensive schedules, the legislation outlines the allocation of parliamentary seats, delimitation of assembly constituencies, and the applicability of central laws. Under the fifth schedule, over one hundred central enactments were extended to ensure administrative uniformity, social justice, and accelerated economic development for residents across both regions.`,
  },
  {
    id: 'pfms-treasury',
    title: 'Passage 3: Public Financial Management System (PFMS) & Audit',
    category: 'Finance & Accounts',
    difficulty: 'Official Exam',
    text: `The Public Financial Management System has transformed government accounting by establishing a real-time electronic fund tracking mechanism from the central treasury down to the last implementing agency. Before generating any payment advice, the dealing assistant must verify that the expenditure sanction is duly approved by the competent authority and that sufficient budget allocation exists under the relevant head of account. Bank reconciliation statements and internal audit inspections safeguard public revenue against irregular withdrawals, double payments, and clerical omissions in financial ledgers.`,
  },
  {
    id: 'jk-geography-hydro',
    title: 'Passage 4: Rivers, Passes & Hydropower Projects of J&K',
    category: 'J&K Geography',
    difficulty: 'Standard',
    text: `Jammu and Kashmir possesses immense hydroelectric potential primarily harnessed across the Chenab, Jhelum, and Indus river basins. Major run-of-the-river projects such as Baglihar, Dul Hasti, Salal, Ratle, Pakal Dul, and Kishanganga play a vital role in meeting regional energy demands. The Pir Panjal and Greater Himalayan mountain ranges feature strategic passes including Banihal, Zojila, Sinthan, and Razdan, which connect remote valleys during harsh winter months through modern all-weather tunnels and engineered national highways.`,
  },
  {
    id: 'panchayati-raj',
    title: 'Passage 5: Grassroots Democracy & Halqa Panchayats',
    category: 'Governance & RTI',
    difficulty: 'Standard',
    text: `Empowering local self-government institutions through the three-tier Panchayati Raj system has strengthened participatory planning across rural villages of Jammu and Kashmir. The Halqa Panchayat, Block Development Council, and District Development Council work in close coordination to implement flagship welfare schemes, rural employment guarantees, and sanitation drives. Regular social audits and proactive disclosure of development grants under the Right to Information framework ensure that public funds directly benefit grassroots citizens.`,
  },
  {
    id: 'digital-jk-it',
    title: 'Passage 6: Digital J&K & E-Governance Transformation',
    category: 'Computer & IT',
    difficulty: 'Standard',
    text: `Modern office automation requires every clerical and ministerial staff member to demonstrate high proficiency in word processing, spreadsheet management, and secure electronic mail correspondence. With the rapid adoption of online citizen portals, domicile certificates, revenue extracts, and scholarship disbursements are now processed digitally without requiring physical visits to government offices. Maintaining strong keyboard speed with at least ninety percent accuracy ensures zero backlog in high-volume public grievance cells.`,
  },
  {
    id: 'numeric-order-drill',
    title: 'Passage 7: Official Notification & Numeric Order Drill',
    category: 'High-Accuracy Drill',
    difficulty: 'Numeric & Orders',
    text: `Pursuant to Government Order No. 418-JK(GAD) of 2026 dated 14th November, the Services Selection Board has notified 1,240 vacancies for the post of Junior Assistant across 18 departments. Candidates must achieve a minimum net typing speed of 35 words per minute with 90% accuracy during the computer skill test. Out of 100 total marks, 80 marks are allocated to the written examination and 20 marks are proportionally awarded based on the candidate's qualified typing speed.`,
  },
];

const DURATION_OPTIONS = [
  { seconds: 60, label: '1 Min (Warmup)' },
  { seconds: 180, label: '3 Min (Sprint)' },
  { seconds: 300, label: '5 Min (Standard)' },
  { seconds: 600, label: '10 Min (Official JKSSB)' },
];

export const TypingSpeedTest: React.FC<TypingSpeedTestProps> = () => {
  const [selectedPassageId, setSelectedPassageId] = useState<string>(OFFICIAL_PASSAGES[0].id);
  const [durationSeconds, setDurationSeconds] = useState<number>(60);
  const [strictNoBackspace, setStrictNoBackspace] = useState<boolean>(false);

  const [typedText, setTypedText] = useState<string>('');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [backspaceCount, setBackspaceCount] = useState<number>(0);

  const [bestWpm, setBestWpm] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    return Number(localStorage.getItem('flashmind_best_typing_wpm') || 0);
  });

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activePassage = useMemo(() => {
    return OFFICIAL_PASSAGES.find((p) => p.id === selectedPassageId) || OFFICIAL_PASSAGES[0];
  }, [selectedPassageId]);

  const targetText = useMemo(() => {
    return `${activePassage.text} ${activePassage.text}`;
  }, [activePassage]);

  const handleReset = useCallback(
    (newDuration?: number, newPassageId?: string) => {
      const dur = newDuration ?? durationSeconds;
      if (newDuration !== undefined) setDurationSeconds(newDuration);
      if (newPassageId !== undefined) setSelectedPassageId(newPassageId);
      setTypedText('');
      setIsRunning(false);
      setIsFinished(false);
      setTimeLeft(dur);
      setBackspaceCount(0);
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 30);
    },
    [durationSeconds]
  );

  useEffect(() => {
    if (!isRunning || isFinished) return;
    if (timeLeft <= 0) {
      setIsRunning(false);
      setIsFinished(true);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setIsFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isFinished, timeLeft]);

  const metrics = useMemo(() => {
    const elapsedSeconds = Math.max(1, durationSeconds - timeLeft);
    const elapsedMinutes = elapsedSeconds / 60;

    const totalTypedChars = typedText.length;
    let correctChars = 0;
    let errorChars = 0;

    for (let i = 0; i < totalTypedChars; i++) {
      if (typedText[i] === targetText[i]) {
        correctChars++;
      } else {
        errorChars++;
      }
    }

    const grossWords = totalTypedChars / 5;
    const errorWords = errorChars / 5;
    const grossWpm = isRunning || isFinished ? Math.round(grossWords / elapsedMinutes) : 0;
    const netWpm =
      isRunning || isFinished ? Math.max(0, Math.round((grossWords - errorWords) / elapsedMinutes)) : 0;
    const accuracy =
      totalTypedChars > 0 ? Number(((correctChars / totalTypedChars) * 100).toFixed(1)) : 100;
    const cpm = isRunning || isFinished ? Math.round(totalTypedChars / elapsedMinutes) : 0;

    const isQualified = netWpm >= 35 && accuracy >= 90;
    const estimatedSkillMarks = isQualified
      ? Math.min(20, Number(((netWpm / 60) * 20).toFixed(2)))
      : 0;

    return {
      totalTypedChars,
      correctChars,
      errorChars,
      grossWpm,
      netWpm,
      accuracy,
      cpm,
      isQualified,
      estimatedSkillMarks,
    };
  }, [durationSeconds, timeLeft, typedText, targetText, isRunning, isFinished]);

  useEffect(() => {
    if (isFinished && metrics.netWpm > bestWpm && metrics.accuracy >= 90) {
      setBestWpm(metrics.netWpm);
      try {
        localStorage.setItem('flashmind_best_typing_wpm', String(metrics.netWpm));
      } catch {
        // ignore
      }
    }
  }, [isFinished, metrics.netWpm, metrics.accuracy, bestWpm]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (isFinished) return;
    if (e.key === 'Backspace') {
      setBackspaceCount((prev) => prev + 1);
      if (strictNoBackspace) {
        e.preventDefault();
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (isFinished) return;
    const val = e.target.value;
    if (!isRunning && val.length > 0) {
      setIsRunning(true);
    }
    if (val.length <= targetText.length) {
      setTypedText(val);
    }
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  };

  const handleShareScorecard = () => {
    const statusText = metrics.isQualified
      ? 'QUALIFIED (>=35 WPM & >=90% Accuracy)'
      : 'In Training (Target: 35 WPM)';
    const shareMsg = `JKSSB Junior Assistant Typing Test Result (FlashMind):\n• Net Speed: ${metrics.netWpm} WPM (Gross: ${metrics.grossWpm} WPM)\n• Accuracy: ${metrics.accuracy}%\n• Keystrokes: ${metrics.totalTypedChars} chars (${metrics.cpm} CPM)\n• Status: ${statusText}\n\nPractice the 35 WPM JKSSB Typing Test free: https://jkssb-mcq-quiz.ai.studio/jkssb-typing-test`;
    const url = `https://t.me/share/url?url=${encodeURIComponent(
      'https://jkssb-mcq-quiz.ai.studio/jkssb-typing-test'
    )}&text=${encodeURIComponent(shareMsg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="container-layout space-y-5">
      {/* Control Header */}
      <div className="ui-card space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="text-xs font-semibold text-[#1D4ED8] flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5" aria-hidden="true" />
              <span>JKSSB Junior Assistant Stage-1 Skill Test Simulator</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight m-0">
              35 WPM Typing Speed &amp; 90% Accuracy Drill
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed m-0">
              Practice on Secretariat orders, Reorganisation Act, and PFMS passages with live WPM, accuracy, and skill-mark telemetry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="px-3.5 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              <div>
                <span className="text-[11px] text-[#475569] block font-medium">
                  Personal Best (≥90% Acc)
                </span>
                <span className="font-mono font-bold tabular-nums text-[#0F172A] text-sm">
                  {bestWpm > 0 ? `${bestWpm} WPM` : 'Not set yet'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleReset()}
              className="btn-primary text-xs py-2.5 px-4"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restart Test</span>
            </button>
          </div>
        </div>

        {/* Passage Selector & Duration Controls */}
        <div className="pt-3.5 border-t border-[#E2E8F0] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full lg:w-auto lg:flex-1 min-w-0">
            <FileText className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
            <select
              aria-label="Select typing passage"
              value={selectedPassageId}
              onChange={(e) => handleReset(durationSeconds, e.target.value)}
              className="w-full min-w-0 truncate bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3 py-2 text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#1D4ED8] cursor-pointer"
            >
              {OFFICIAL_PASSAGES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.category})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {DURATION_OPTIONS.map((opt) => (
              <button
                key={opt.seconds}
                type="button"
                onClick={() => handleReset(opt.seconds, selectedPassageId)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                  durationSeconds === opt.seconds
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
              >
                {opt.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setStrictNoBackspace((prev) => !prev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border inline-flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                strictNoBackspace
                  ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
              }`}
              title="Lock Backspace key for strict accuracy training"
            >
              {strictNoBackspace ? (
                <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Unlock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>Backspace: {strictNoBackspace ? 'Locked' : 'Allowed'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] text-center">
          <span className="text-[11px] font-semibold text-[#475569] uppercase tracking-wider block">
            Net Speed (≥35)
          </span>
          <div
            className={`text-2xl font-extrabold font-mono tabular-nums mt-0.5 ${
              metrics.netWpm >= 35
                ? 'text-[#15803D]'
                : metrics.netWpm >= 28
                ? 'text-[#B45309]'
                : 'text-[#1D4ED8]'
            }`}
          >
            {metrics.netWpm} <span className="text-xs font-semibold">WPM</span>
          </div>
          <span className="text-[11px] text-[#475569] font-mono tabular-nums">
            Gross: {metrics.grossWpm} WPM
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] text-center">
          <span className="text-[11px] font-semibold text-[#475569] uppercase tracking-wider block">
            Accuracy (≥90%)
          </span>
          <div
            className={`text-2xl font-extrabold font-mono tabular-nums mt-0.5 ${
              metrics.accuracy >= 90 ? 'text-[#15803D]' : 'text-[#B91C1C]'
            }`}
          >
            {metrics.accuracy}%
          </div>
          <span className="text-[11px] text-[#475569] font-mono tabular-nums">
            {metrics.errorChars} Errors · {backspaceCount} Backspaces
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] text-center">
          <span className="text-[11px] font-semibold text-[#475569] uppercase tracking-wider block">
            Time Remaining
          </span>
          <div
            className={`text-2xl font-extrabold font-mono tabular-nums mt-0.5 ${
              timeLeft <= 15 && isRunning ? 'text-[#B91C1C]' : 'text-[#0F172A]'
            }`}
          >
            {formatTime(timeLeft)}
          </div>
          <span className="text-[11px] text-[#475569]">
            {isRunning ? 'Running' : isFinished ? 'Completed' : 'Starts on 1st key'}
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] text-center">
          <span className="text-[11px] font-semibold text-[#475569] uppercase tracking-wider block">
            Keystrokes
          </span>
          <div className="text-2xl font-extrabold font-mono tabular-nums mt-0.5 text-[#1D4ED8]">
            {metrics.totalTypedChars}
          </div>
          <span className="text-[11px] text-[#475569] font-mono tabular-nums">
            {metrics.cpm} chars/min
          </span>
        </div>

        <div
          className={`col-span-2 sm:col-span-1 p-3.5 rounded-xl border text-center flex flex-col justify-center ${
            metrics.isQualified
              ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
              : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569]'
          }`}
        >
          <span className="text-[11px] font-semibold uppercase tracking-wider block">
            JKSSB Standard
          </span>
          <span className="text-xs sm:text-sm font-bold mt-0.5 block">
            {metrics.isQualified ? 'Qualifying Pace' : 'Target: 35 WPM / 90%'}
          </span>
          <span className="text-[11px] font-mono tabular-nums mt-0.5 block">
            Est. Marks: {metrics.estimatedSkillMarks} / 20
          </span>
        </div>
      </div>

      {/* Main Typing Arena */}
      <div className="ui-card space-y-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
            <span className="font-semibold text-[#0F172A]">
              {activePassage.title}
            </span>
            <span className="font-mono text-[11px] text-[#475569]">
              Green = Correct · Red = Typo · Blue = Current Cursor
            </span>
          </div>

          <div
            onClick={() => textareaRef.current?.focus()}
            className="p-4 sm:p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] font-mono text-sm sm:text-base leading-[1.7] max-h-[220px] overflow-y-auto select-none cursor-text"
          >
            {targetText.slice(0, Math.max(420, typedText.length + 220)).split('').map((char, idx) => {
              let charStyle = 'text-[#475569]';

              if (idx < typedText.length) {
                if (typedText[idx] === char) {
                  charStyle = 'text-[#15803D] bg-[#DCFCE7] font-semibold';
                } else {
                  charStyle = 'text-[#FFFFFF] bg-[#B91C1C] rounded px-0.5 font-semibold';
                }
              } else if (idx === typedText.length) {
                charStyle = 'bg-[#1D4ED8] text-[#FFFFFF] rounded px-0.5 font-semibold underline decoration-2';
              }

              return (
                <span key={idx} className={charStyle}>
                  {char}
                </span>
              );
            })}
          </div>
        </div>

        <div>
          <textarea
            ref={textareaRef}
            rows={4}
            value={typedText}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            disabled={isFinished}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            placeholder="Click here and start typing the passage above. The countdown begins on your first keystroke."
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-4 font-mono text-sm sm:text-base leading-relaxed text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] transition"
          />
        </div>

        {/* End-of-Test Official JKSSB Qualification Scorecard */}
        {isFinished && (
          <div
            className={`p-5 rounded-xl border space-y-4 ${
              metrics.isQualified
                ? 'bg-[#F0FDF4] border-[#BBF7D0]'
                : 'bg-[#FFFBEB] border-[#FDE68A]'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    metrics.isQualified
                      ? 'bg-[#15803D] text-white'
                      : 'bg-[#B45309] text-white'
                  }`}
                >
                  {metrics.isQualified ? (
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider block ${
                      metrics.isQualified ? 'text-[#15803D]' : 'text-[#B45309]'
                    }`}
                  >
                    {metrics.isQualified
                      ? 'Qualified — Meets JKSSB 35 WPM & 90% Accuracy Norms'
                      : 'Not Qualified Yet — Target 35+ WPM & 90%+ Accuracy'}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] font-mono tabular-nums mt-0.5 m-0">
                    Net Speed: {metrics.netWpm} WPM · Accuracy: {metrics.accuracy}%
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleReset()}
                  className="btn-primary text-xs py-2 px-3.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Try Again</span>
                </button>
                <button
                  type="button"
                  onClick={handleShareScorecard}
                  className="btn-ghost text-xs py-2 px-3.5 bg-[#FFFFFF]"
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Share Result</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
              <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0]">
                <span className="text-[#475569] block">Gross Speed</span>
                <span className="text-base font-bold font-mono tabular-nums text-[#0F172A]">
                  {metrics.grossWpm} WPM
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0]">
                <span className="text-[#475569] block">Character Errors</span>
                <span className="text-base font-bold font-mono tabular-nums text-[#B91C1C]">
                  {metrics.errorChars}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0]">
                <span className="text-[#475569] block">Backspaces Used</span>
                <span className="text-base font-bold font-mono tabular-nums text-[#B45309]">
                  {backspaceCount}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0]">
                <span className="text-[#475569] block">Est. Skill Marks</span>
                <span className="text-base font-bold font-mono tabular-nums text-[#15803D]">
                  {metrics.estimatedSkillMarks} / 20
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Evaluation Rules */}
      <div className="ui-card-muted text-xs space-y-2">
        <div className="font-bold text-[#0F172A] flex items-center gap-1.5">
          <Info className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
          <span>Official JKSSB Junior Assistant Skill Test Evaluation Rules</span>
        </div>
        <ul className="list-disc list-inside space-y-1 text-[#475569] m-0">
          <li>
            <strong className="text-[#0F172A]">Minimum Qualifying Threshold:</strong> At least{' '}
            <strong className="text-[#0F172A]">35 Words Per Minute (WPM)</strong> net speed with{' '}
            <strong className="text-[#0F172A]">90% accuracy</strong>; candidates below either threshold are disqualified.
          </li>
          <li>
            <strong className="text-[#0F172A]">5-Keystroke Word Standard:</strong> Every 5 keystrokes (including spaces and punctuation) count as 1 standard word.
          </li>
          <li>
            <strong className="text-[#0F172A]">20-Mark Weightage:</strong> In the 100-mark Junior Assistant selection scheme (80 Written CBT + 20 Typing Test), skill marks out of 20 scale proportionally with your qualified speed.
          </li>
        </ul>
      </div>
    </div>
  );
};
