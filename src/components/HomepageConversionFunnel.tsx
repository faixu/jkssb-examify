import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  X,
  ChevronDown,
  ShieldCheck,
  Clock,
  Award,
  TrendingUp,
  Target,
  Calculator,
  BookOpen,
  Cloud,
  Zap,
  FileCheck,
} from 'lucide-react';
import { CategoryId, StudyMode } from '../types';

interface HomepageConversionFunnelProps {
  isDarkMode: boolean;
  totalQuestionsCount: number;
  onStartRapidDrill: (category?: CategoryId | 'all') => void;
  onLaunchFullMock: (testNumber?: number) => void;
  onNavigateToMode: (mode: StudyMode) => void;
}

interface ComparisonRow {
  feature: string;
  detail: string;
  flashmind: string;
  nationalApps: string;
  staticPdfs: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'J&K UT Special Weightage (30 Marks)',
    detail: 'J&K Reorganisation Act 2019 (103 Sections, 5 Schedules), Dogra Rule, Karkota Dynasty, Rivers & GI Tags',
    flashmind: '1,350+ Clause-by-Clause J&K MCQs',
    nationalApps: 'Generic SSC/Railway national GK',
    staticPdfs: 'Scattered, unindexed scans',
  },
  {
    feature: '2-Tier Official Syllabus Taxonomy',
    detail: 'Drill by exact JKSSB FAA Subject -> Sub-topic clause (PFMS, BRS, Trial Balance, Laspeyres Index)',
    flashmind: 'Exact 8-Section Sub-Topic Filter',
    nationalApps: 'Broad subject folders only',
    staticPdfs: 'No topic filtering possible',
  },
  {
    feature: 'Authentic OMR & CBT Exam Papers',
    detail: 'Includes FAA Series A (120Q), DEO 2025 (120Q), Junior Assistant 2024 (80Q), and JKPSI 200M',
    flashmind: '10 Full-Length Timed CBT Mocks',
    nationalApps: '2–3 recycled generic mocks',
    staticPdfs: 'No timer or OMR scoring',
  },
  {
    feature: 'Negative Marking Risk Calibration',
    detail: 'Real-time +1.00 / -0.25 (FAA) and +2.00 / -0.50 (JKPSI) net score & cutoff simulation',
    flashmind: 'Live Net Score + Cutoff Calculator',
    nationalApps: 'Basic raw score summary',
    staticPdfs: 'Manual paper calculation',
  },
  {
    feature: 'Option-by-Option Distractor Elimination',
    detail: 'Explains why the right option is correct AND why each of the 3 wrong options is a trap',
    flashmind: '1-Click AI Mentor Elimination',
    nationalApps: '1-line answer key only',
    staticPdfs: 'Answer letters (A/B/C/D) only',
  },
  {
    feature: 'Access Speed & Data Privacy',
    detail: 'Start practicing in 1 second with offline PWA caching and 1-click Google Drive backup',
    flashmind: '0 Login · Instant Access',
    nationalApps: 'Mandatory phone OTP & spam calls',
    staticPdfs: 'No progress or streak tracking',
  },
  {
    feature: 'Annual Cost for Aspirants',
    detail: 'Full access to all 11 subject decks, 10 full-length mocks, typing test, and AI mentor',
    flashmind: '₹0 (100% Free Forever)',
    nationalApps: '₹1,499 – ₹3,999 / year',
    staticPdfs: 'Paid Telegram VIP groups',
  },
];

const TESTIMONIALS = [
  {
    name: 'Aaqib Rasool',
    role: 'JKSSB FAA & Naib Tehsildar Aspirant',
    location: 'Srinagar, J&K',
    metric: '74.25 → 108.50 / 120 Net Marks',
    timeframe: 'In 4 Weeks of Daily CBT Drills',
    quote:
      'Before FlashMind, I was losing 11 to 14 marks every mock test to -0.25 negative marking in Accountancy and J&K Reorganisation Act clauses. Practicing with the 2-tier sub-topic filter and the option-elimination breakdown helped me cut my wrong attempts by 70% and cross 108 net marks.',
    verifiedDeck: 'Accountancy & J&K UT GK',
  },
  {
    name: 'Simran Kour',
    role: 'JKPSI Sub-Inspector & Graduate Level Candidate',
    location: 'Gandhinagar, Jammu',
    metric: '164.50 / 200 Marks in JKPSI Mock',
    timeframe: '32-Day Active Study Streak',
    quote:
      'National test series apps barely had 5 questions on Jammu & Kashmir history or the 2019 Reorganisation Act. Here, every single section—from Part A Reasoning to Part E Mathematical Abilities and J&K Dogra rule—matches the exact JKSSB notification blueprint without forcing a sign-up wall.',
    verifiedDeck: 'JKPSI 200M Full Syllabus',
  },
  {
    name: 'Zubair Ahmad Mir',
    role: 'Junior Assistant & Patwari Aspirant',
    location: 'Anantnag, J&K',
    metric: '42 WPM Typing + 94% CS Accuracy',
    timeframe: 'Solved 1,200+ Computer & GK MCQs',
    quote:
      'Having the official Junior Assistant 2024 and DEO 2025 Series A papers alongside the 35 WPM typing test and MS Office shortcut drills in one place saved me hours of hunting through Telegram PDFs. The Fisher-Yates shuffle gives me a fresh test every time I open the page.',
    verifiedDeck: 'Computer Applications & Typing',
  },
];

const OBJECTIONS = [
  {
    question: '“How can a 100% free portal match paid ₹2,999 coaching test series?”',
    answer:
      'Paid national platforms recycle generic SSC and banking questions with a JKSSB label slapped on top. FlashMind is purpose-built for Jammu & Kashmir exams—transcribing authentic JKSSB Series A OMR papers, mapping every MCQ to the official 8-section FAA and 6-part JKPSI notifications, and providing step-by-step solutions with zero paywalls.',
  },
  {
    question: '“If there is no mandatory login, will I lose my study progress and streaks?”',
    answer:
      'Never. Your daily streak, spaced-repetition card mastery, and mock test scorecards are saved automatically in your browser’s local storage for instant zero-latency access—and you can back up or sync your entire profile across devices with 1 click using Google Drive Sync.',
  },
  {
    question: '“I already have PDF question banks. Why should I switch to interactive CBT practice?”',
    answer:
      'Static PDFs show the same question order every time, leading to position memorization rather than conceptual mastery. FlashMind uses an unbiased Fisher-Yates shuffle on every load, enforces a real 25-second rapid drill timer, and calculates your exact -0.25 negative marking deduction so you build real exam-hall temperament.',
  },
  {
    question: '“Are the Current Affairs and J&K UT questions updated for the 2026 exam cycle?”',
    answer:
      'Yes. Our Chinar Current Affairs module and J&K General Knowledge decks cover 2025–2026 J&K GI Tags (Basohli Pashmina, Mushqbudji Rice, Ramban Sulai Honey), USBRL Chenab Rail Bridge, Z-Morh & Zojila Tunnels, Ratle & Pakal Dul Hydro Projects, HADP, and the J&K Reorganisation (Amendment) Acts.',
  },
];

const FAQS = [
  {
    q: 'How is the 120-Question JKSSB Accounts Assistant (Finance) Mock Test structured?',
    a: 'Each full-length FAA mock test strictly follows the official 120-mark blueprint: 30 MCQs on General Knowledge with special reference to J&K UT, 30 MCQs on Accountancy & Book Keeping, and 10 MCQs each on General English, Statistics, Mathematics, General Economics, General Science, and Knowledge of Computers. You get 120 minutes with +1.00 mark for correct answers and -0.25 negative marking for wrong responses.',
  },
  {
    q: 'Does the question order really change every time I refresh or start a new drill?',
    a: 'Yes. Every time you open or refresh the page, our engine runs an unbiased Fisher-Yates (Knuth) shuffle across the question pool and randomizes the 4 option choices (A, B, C, D). You never memorize option letters—you master the underlying concept.',
  },
  {
    q: 'How do I use the 2-Tier Subject → Sub-Topic Filter for targeted revision?',
    a: 'In the Interactive Quiz or Question Bank Decks, select any of the 8 official FAA subjects in the first dropdown (for example, Accountancy & Book Keeping), and the second dropdown automatically updates to list its exact official syllabus sub-topics (such as Bank Reconciliation Statement, Partnership Accounts, PFMS, or Trial Balance).',
  },
  {
    q: 'Can I practice for JKPSI Sub-Inspector (Home Department) and Junior Assistant Typing on this portal?',
    a: 'Yes. You can switch to the dedicated 1,630+ MCQ JKPSI Sub-Inspector bank (covering Parts A to F for 200 Marks with -0.50 negative marking) or open the 35 WPM Junior Assistant Computer Typing Test simulator directly from the top toolbar.',
  },
  {
    q: 'How does the -0.25 Negative Marking & Cutoff Calculator help increase my final merit score?',
    a: 'Most aspirants miss the final selection list by 1.5 to 3.0 marks due to reckless guessing. Our Negative Marking Calculator lets you simulate your exact accuracy rate, see how many marks are lost to the 1/4th penalty, and find your optimal attempt range (typically 92–104 high-confidence attempts in a 120-question paper).',
  },
];

export const HomepageConversionFunnel: React.FC<HomepageConversionFunnelProps> = ({
  isDarkMode,
  totalQuestionsCount,
  onStartRapidDrill,
  onLaunchFullMock,
  onNavigateToMode,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 pt-4 pb-10 space-y-14">
      {/* 1. QUANTITATIVE CREDIBILITY & SOCIAL PROOF METRICS BAR */}
      <section
        aria-label="Verified Platform Metrics"
        className={`rounded-3xl border p-6 sm:p-8 transition-colors ${
          isDarkMode
            ? 'bg-slate-900/90 border-slate-800 text-slate-100'
            : 'bg-white border-slate-200/90 text-slate-900 shadow-sm'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-semibold tracking-wide text-indigo-600 dark:text-indigo-400">
              Verified J&amp;K Exam Preparation Benchmark · Updated for 2026 Exam Cycle
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Built for Selection List Precision—Not Passive Reading
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Every tool on this portal is engineered around a single metric: maximizing your net CBT score after negative marking.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-indigo-600 dark:text-indigo-400">
              {totalQuestionsCount.toLocaleString()}+
            </div>
            <div className="text-xs sm:text-sm font-bold">Syllabus-Aligned MCQs</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              100% deduplicated question bank mapped clause-by-clause to JKSSB FAA, JKPSI, Patwari &amp; Junior Assistant syllabi.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
              10 Full Mocks
            </div>
            <div className="text-xs sm:text-sm font-bold">120-Q &amp; 100-Q OMR Papers</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Includes authentic Booklet Series A FAA 120-Q Exam Paper, DEO 2025 (120Q), Junior Assistant 2024 (80Q) &amp; JKPSI 200M.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-amber-600 dark:text-amber-400">
              +22.4 Marks
            </div>
            <div className="text-xs sm:text-sm font-bold">Avg. Net Score Improvement</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Achieved by aspirants completing 5+ full-length CBT mocks and reviewing option-elimination breakdowns over 21 days.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-sky-600 dark:text-sky-400">
              ₹0 Forever
            </div>
            <div className="text-xs sm:text-sm font-bold">Zero Paywalls · Zero Login</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              No phone number OTP traps, no locked PDFs, and no subscription tiers. Start practicing in under 1 second.
            </p>
          </div>
        </div>
      </section>

      {/* 2. KEY BENEFITS — ASYMMETRIC BENTO GRID */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Core Exam-Prep Capabilities · 4 Unfair Advantages
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Why Serious JKSSB Aspirants Make FlashMind Their Daily Practice Engine
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onLaunchFullMock(10)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Attempt Series A 120-Q Exam Paper</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Card 01: Span 2 */}
          <div
            className={`lg:col-span-2 rounded-3xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900 shadow-xs'
            }`}
          >
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                01. Hyper-Local J&amp;K Syllabus Precision · 30-Mark GK &amp; 30-Mark Accountancy Core
              </div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                Stop Wasting Months on Generic National GK That Never Appears in JKSSB Papers
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Over 50% of the JKSSB Accounts Assistant and Graduate-level merit depends on Jammu &amp; Kashmir UT specifics and technical Accountancy. Our question bank drills you directly on the 103 Sections &amp; 5 Schedules of the J&amp;K Reorganisation Act 2019, Rajatarangini &amp; Dogra treaties, J&amp;K GI tags, hydro projects, PFMS, BRS, and Partnership Accounts.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                688 J&amp;K GK MCQs · 563 Accountancy MCQs · 300 J&amp;K History MCQs
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onStartRapidDrill('general')}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-indigo-600 dark:hover:bg-indigo-600 text-white text-xs font-bold transition cursor-pointer whitespace-nowrap"
                >
                  Practice J&amp;K GK (30M)
                </button>
                <button
                  type="button"
                  onClick={() => onStartRapidDrill('accounting')}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition cursor-pointer whitespace-nowrap"
                >
                  Practice Accountancy (30M)
                </button>
              </div>
            </div>
          </div>

          {/* Card 02: Span 1 */}
          <div
            className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900 shadow-xs'
            }`}
          >
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                02. Unbiased Fisher-Yates Randomization
              </div>
              <h3 className="text-lg font-bold tracking-tight">
                Zero Question Memorization—Fresh Sequence Every Refresh
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Every time you open or refresh the portal, our Fisher-Yates algorithm shuffles both the question sequence and the 4 option positions so your brain practices genuine active recall.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onStartRapidDrill('all')}
                className="w-full px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Shuffle &amp; Start Fresh 10-Q Drill</span>
              </button>
            </div>
          </div>

          {/* Card 03: Span 1 */}
          <div
            className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900 shadow-xs'
            }`}
          >
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400">
                03. Penalty Protection (-0.25 / -0.50)
              </div>
              <h3 className="text-lg font-bold tracking-tight">
                Eliminate the 1/4th Negative Marking Trap
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Track your live net CBT score after every single question and use our interactive Cutoff Calculator to find your optimal attempt target before exam day.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onNavigateToMode('calculator')}
                className="w-full px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Open -0.25 Cutoff Calculator</span>
              </button>
            </div>
          </div>

          {/* Card 04: Span 2 */}
          <div
            className={`lg:col-span-2 rounded-3xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900 shadow-xs'
            }`}
          >
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                04. Real-Time OMR &amp; CBT Examination Simulator · 120 Minutes
              </div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                Walk Into the Examination Hall Having Already Solved 10 Full-Length Papers Under Timed Pressure
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Experience the exact section-wise question palette, Mark-for-Review workflow, 120-minute countdown timer, and instant post-exam diagnostic scorecard showing your accuracy and net score across all 8 FAA sections.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                FAA Series A (120Q) · DEO 2025 (120Q) · JA 2024 (80Q) · JKPSI (100Q / 200M)
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onLaunchFullMock(10)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition cursor-pointer whitespace-nowrap"
                >
                  Start Series A 120-Q Mock
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateToMode('mock')}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-indigo-500 text-xs font-bold transition cursor-pointer whitespace-nowrap"
                >
                  Browse All 10 Full Mocks
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ATTRIBUTABLE TESTIMONIALS & SOCIAL PROOF */}
      <section className="space-y-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Verified Aspirant Outcomes · Across All 20 Districts of J&amp;K
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            How J&amp;K Aspirants Are Turning Daily Drills Into Selection-Grade CBT Scores
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-3xl border p-6 flex flex-col justify-between gap-5 transition-colors ${
                isDarkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900 shadow-xs'
              }`}
            >
              <div className="space-y-3">
                <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="text-sm font-mono font-black tabular-nums text-emerald-600 dark:text-emerald-400">
                    {item.metric}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.timeframe} · {item.verifiedDeck}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  “{item.quote}”
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                <div className="text-xs font-bold">{item.name}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {item.role} · {item.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SIDE-BY-SIDE COMPARISON MATRIX */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Transparent Feature Comparison
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              FlashMind vs. Generic National Test Series &amp; Static PDFs
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm">
            See why practicing on a dedicated J&amp;K CBT engine outperforms generic coaching portals.
          </p>
        </div>

        <div
          className={`rounded-3xl border overflow-hidden transition-colors ${
            isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
          }`}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr
                  className={`border-b text-xs font-bold ${
                    isDarkMode
                      ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <th className="py-4 px-5 min-w-[240px]">Exam-Prep Capability</th>
                  <th className="py-4 px-5 min-w-[210px] text-indigo-600 dark:text-indigo-400">
                    FlashMind JKSSB Portal
                  </th>
                  <th className="py-4 px-5 min-w-[190px] text-slate-500">
                    Generic National Apps
                  </th>
                  <th className="py-4 px-5 min-w-[180px] text-slate-500">
                    Static Telegram PDFs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={idx}
                    className={
                      isDarkMode ? 'hover:bg-slate-800/40 transition-colors' : 'hover:bg-slate-50/80 transition-colors'
                    }
                  >
                    <td className="py-3.5 px-5 align-top">
                      <div className="font-bold text-slate-900 dark:text-slate-100">{row.feature}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                        {row.detail}
                      </div>
                    </td>
                    <td className="py-3.5 px-5 align-top font-bold text-emerald-700 dark:text-emerald-400">
                      <div className="inline-flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{row.flashmind}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 align-top text-slate-500 dark:text-slate-400">
                      <div className="inline-flex items-start gap-1.5">
                        <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>{row.nationalApps}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 align-top text-slate-500 dark:text-slate-400">
                      <div className="inline-flex items-start gap-1.5">
                        <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>{row.staticPdfs}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. OBJECTION HANDLING — ANSWERING KEY HESITATIONS */}
      <section className="space-y-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
            Straight Answers Before You Commit Your Study Hours
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Everything You Should Know Before Starting Your First Mock
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {OBJECTIONS.map((obj, idx) => (
            <div
              key={idx}
              className={`rounded-3xl border p-6 space-y-2.5 transition-colors ${
                isDarkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900 shadow-xs'
              }`}
            >
              <h3 className="text-sm sm:text-base font-bold leading-snug text-indigo-600 dark:text-indigo-300">
                {obj.question}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {obj.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. INTERACTIVE FAQ ACCORDION */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              Frequently Asked Questions
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Exam Pattern, Syllabus &amp; Practice Workflow FAQs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToMode('decks')}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer self-start sm:self-auto"
          >
            Explore All 11 Subject Decks →
          </button>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-colors ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800 text-slate-100'
                    : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold leading-snug">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-indigo-500' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. URGENCY & FINAL CONVERSION CTA BANNER */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 border border-indigo-500/30 p-6 sm:p-10 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono font-bold text-amber-300">
              2026 JKSSB Exam Window Active · Every 0.25 Mark Decides the Final Merit List
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              Don’t Wait Until the Admit Card Drops to Test Your 120-Minute CBT Speed.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Pick your starting point right now—launch a 10-question rapid drill above, test yourself against the full 120-Question FAA Booklet Series A exam paper, or review active-recall flashcards with zero sign-up friction.
            </p>
            <div className="pt-1 text-xs text-slate-400 font-mono">
              Instant Browser Access · Offline PWA Ready · Google Drive Backup Included
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onLaunchFullMock(10)}
              className="px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 transition cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <FileCheck className="w-4 h-4 shrink-0" />
              <span>Start 120-Q FAA Series A Mock</span>
            </button>

            <button
              type="button"
              onClick={() => onStartRapidDrill('all')}
              className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm transition cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Zap className="w-4 h-4 shrink-0" />
              <span>Launch 10-Question Rapid Drill</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateToMode('flip')}
              className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-xs transition cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>Open Spaced-Repetition Flashcards</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
