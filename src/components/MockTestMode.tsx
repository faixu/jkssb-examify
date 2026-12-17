import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Trophy,
  AlertTriangle,
  BookmarkCheck,
  ChevronRight,
  Filter,
  Check,
  Pause,
  Play,
  FileCheck,
  BarChart2,
  Sparkles,
  BookOpen,
  Award,
  Flame,
  Calendar,
  Layers,
  ChevronDown,
  ClipboardList,
  Send,
  Loader2,
  LogOut,
} from 'lucide-react';
import type { User } from '@firebase/auth';
import { CategoryId, Flashcard, UserStats, MockTestResult, ActiveMockConfig } from '../types';
import { CATEGORIES } from '../data/initialDecks';
import { recordStudyActivity, saveMockTestResult, loadMockTestResults } from '../utils/storage';
import { playStreakCelebration, fireConfetti } from '../utils/audio';
import {
  FULL_MOCKS_META,
  TOTAL_MOCKS_COUNT,
  getQuestionsForFullMock,
  getQuestionsForSectionMock,
  loadQuestionsForFullMockAsync,
  loadQuestionsForSectionMockAsync,
  FullMockMeta,
} from '../data/mockTests';
import { NOTIF_13_EXAMS, Notif13AnnexureCode } from '../data/notif13Mocks/blueprints';
import {
  getNotif13Blueprint,
  loadQuestionsForNotif13Exam,
  Notif13MockMode,
} from '../data/notif13Mocks/loader';
import { Notif13MockHub } from './Notif13MockHub';
import { BulkTelegramBroadcaster } from './BulkTelegramBroadcaster';
import { PushToTelegramButton } from './PushToTelegramButton';
import { TelegramMcqPayload } from '../services/telegramService';
import { subscribeToGmailAuth, signOutGmail } from '../services/firebaseAuth';
import { MockAuthGate } from './MockAuthGate';

interface MockTestModeProps {
  cards: Flashcard[];
  userStats: UserStats;
  onUpdateStats: (newStats: UserStats) => void;
  activeMockConfig?: ActiveMockConfig | null;
  onClearActiveMockConfig?: () => void;
  onBackToPractice?: () => void;
}

const TOTAL_TEST_TIME = 120 * 60; // 120 minutes = 7200 seconds
const MARKS_PER_CORRECT = 1.0;
const NEGATIVE_MARK = 0.25;

type TestStatus = 'idle' | 'running' | 'paused' | 'submitted';
type QuestionStatus = 'unvisited' | 'answered' | 'review' | 'review_answered';

interface UserAnswerState {
  selectedOption: string | null;
  isMarkedForReview: boolean;
  timeSpentSeconds: number;
}

export const MockTestMode: React.FC<MockTestModeProps> = ({
  cards,
  userStats,
  onUpdateStats,
  activeMockConfig,
  onClearActiveMockConfig,
  onBackToPractice,
}) => {
  // Gmail Authentication State
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  // Test Setup Config
  const [selectedSection, setSelectedSection] = useState<CategoryId | 'all'>('all');
  const [currentTestNumber, setCurrentTestNumber] = useState<number | null>(1);
  const [currentExamKey, setCurrentExamKey] = useState<string | null>(null);
  const [activeNotif13, setActiveNotif13] = useState<{
    annexure: Notif13AnnexureCode;
    mode: Notif13MockMode;
  } | null>(null);
  const [loadingNotif13Key, setLoadingNotif13Key] = useState<string | null>(null);
  const [currentTestTitle, setCurrentTestTitle] = useState('FAA Mock Test 01 • Official Blueprint Baseline');
  const [testQuestions, setTestQuestions] = useState<Flashcard[]>([]);
  const [testStatus, setTestStatus] = useState<TestStatus>('idle');
  const [currentIndex, setCurrentIndex] = useState(0);

  // Tab on the idle dashboard: 'notif13' | 'full' | 'sections' | 'history'
  const [hubTab, setHubTab] = useState<'notif13' | 'full' | 'sections' | 'history'>('notif13');

  // User state map: question index -> answer state
  const [userAnswers, setUserAnswers] = useState<Record<number, UserAnswerState>>({});

  // Timer duration
  const [totalDurationSeconds, setTotalDurationSeconds] = useState(TOTAL_TEST_TIME);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_TEST_TIME);

  // Review & Scorecard state
  const [testResult, setTestResult] = useState<MockTestResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct' | 'unattempted' | 'review'>('all');
  const [paletteFilterSection, setPaletteFilterSection] = useState<string>('all');
  const [isMobilePaletteOpen, setIsMobilePaletteOpen] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [savedResults, setSavedResults] = useState<MockTestResult[]>([]);

  // Bulk Push to Telegram drawer state (Portal, Active CBT, and Review views)
  const [bulkPanelData, setBulkPanelData] = useState<{
    title: string;
    questions: Flashcard[];
  } | null>(null);
  const [loadingBulkKey, setLoadingBulkKey] = useState<string | null>(null);
  const [showActiveExamTelegram, setShowActiveExamTelegram] = useState(false);

  const toTelegramPayloads = useCallback((list: Flashcard[]): TelegramMcqPayload[] => {
    return list.map((q) => ({
      question: q.question,
      options: q.options,
      correctIndex: Math.max(0, q.options.indexOf(q.answer)),
      explanation: q.explanation,
    }));
  }, []);

  // Subscribe to Firebase Gmail authentication state
  useEffect(() => {
    const unsubscribe = subscribeToGmailAuth((user, ready) => {
      setAuthUser(user);
      setAuthReady(ready);
    });
    return () => unsubscribe();
  }, []);

  const handleGmailSignOut = useCallback(async () => {
    setIsSigningOut(true);
    try {
      await signOutGmail();
      setTestStatus('idle');
      setTestResult(null);
      setBulkPanelData(null);
      setShowActiveExamTelegram(false);
      setShowSubmitModal(false);
    } finally {
      setIsSigningOut(false);
    }
  }, []);

  // Load previous mock test results synchronously from localStorage without preloading 3.5 MB of question chunks
  useEffect(() => {
    setSavedResults(loadMockTestResults());
  }, []);

  // Handler to start Full Syllabus Mock Test (1 to 8)
  const handleStartFullMock = useCallback(async (testNum: number) => {
    const meta = FULL_MOCKS_META.find((m) => m.testNumber === testNum) || FULL_MOCKS_META[0];
    let questions = getQuestionsForFullMock(cards, testNum);
    if (questions.length < (meta.questionCount || 80)) {
      questions = await loadQuestionsForFullMockAsync(cards, testNum);
    }
    if (questions.length === 0) return;

    const testDuration = (meta.timeMinutes || 120) * 60;
    setCurrentTestNumber(testNum);
    setCurrentExamKey(null);
    setActiveNotif13(null);
    setCurrentTestTitle(`${meta.title} • ${meta.subtitle}`);
    setSelectedSection('all');
    setTestQuestions(questions);
    setCurrentIndex(0);
    setUserAnswers({});
    setTotalDurationSeconds(testDuration);
    setSecondsLeft(testDuration);
    setTestStatus('running');
    setTestResult(null);
    setShowSubmitModal(false);
    setPaletteFilterSection('all');
  }, [cards]);

  // Handler to start Sectional 120-Q Mock Test
  const handleStartSectionMock = useCallback(async (catId: CategoryId) => {
    const catMeta = CATEGORIES.find((c) => c.id === catId);
    let questions = getQuestionsForSectionMock(cards, catId);
    if (questions.length < 50) {
      questions = await loadQuestionsForSectionMockAsync(cards, catId);
    }
    if (questions.length === 0) return;

    setCurrentTestNumber(null);
    setCurrentExamKey(null);
    setActiveNotif13(null);
    setCurrentTestTitle(`${catMeta?.name || catId} 120-Q Intensive Mock`);
    setSelectedSection(catId);
    setTestQuestions(questions);
    setCurrentIndex(0);
    setUserAnswers({});
    setTotalDurationSeconds(TOTAL_TEST_TIME);
    setSecondsLeft(TOTAL_TEST_TIME);
    setTestStatus('running');
    setTestResult(null);
    setShowSubmitModal(false);
    setPaletteFilterSection('all');
  }, [cards]);

  // Handler to start JKSSB Notification No. 13 of 2025 Mock Test (Annexures A–H)
  const handleStartNotif13Mock = useCallback(
    async (annexure: Notif13AnnexureCode, mode: Notif13MockMode = 'full') => {
      const blueprint = getNotif13Blueprint(annexure);
      const loadKey = `${blueprint.examKey}-${mode}`;
      setLoadingNotif13Key(loadKey);

      try {
        const questions = await loadQuestionsForNotif13Exam(annexure, mode);
        if (questions.length === 0) return;

        const durationMins = mode === 'sprint' ? 30 : blueprint.mockDurationMins;
        const durationSecs = durationMins * 60;

        setCurrentTestNumber(null);
        setCurrentExamKey(mode === 'sprint' ? `${blueprint.examKey}-sprint` : blueprint.examKey);
        setActiveNotif13({ annexure, mode });
        setCurrentTestTitle(
          `Annexure ${blueprint.annexure}: ${blueprint.shortTitle} • ${
            mode === 'sprint' ? '30-Q Sprint' : `${questions.length}-Q CBT Mock`
          }`
        );
        setSelectedSection('all');
        setTestQuestions(questions);
        setCurrentIndex(0);
        setUserAnswers({});
        setTotalDurationSeconds(durationSecs);
        setSecondsLeft(durationSecs);
        setTestStatus('running');
        setTestResult(null);
        setShowSubmitModal(false);
        setPaletteFilterSection('all');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } finally {
        setLoadingNotif13Key(null);
      }
    },
    []
  );

  // Handlers to load mock tests directly into Bulk Telegram Broadcaster (@flshmnd)
  const handleBulkPushFullMock = useCallback(
    async (testNum: number) => {
      const meta = FULL_MOCKS_META.find((m) => m.testNumber === testNum) || FULL_MOCKS_META[0];
      const key = `full-${testNum}`;
      setLoadingBulkKey(key);
      try {
        let questions = getQuestionsForFullMock(cards, testNum);
        if (questions.length < (meta.questionCount || 80)) {
          questions = await loadQuestionsForFullMockAsync(cards, testNum);
        }
        if (questions.length > 0) {
          setBulkPanelData({ title: meta.title, questions });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } finally {
        setLoadingBulkKey(null);
      }
    },
    [cards]
  );

  const handleBulkPushSectionMock = useCallback(
    async (catId: CategoryId) => {
      const catMeta = CATEGORIES.find((c) => c.id === catId);
      const key = `sec-${catId}`;
      setLoadingBulkKey(key);
      try {
        let questions = getQuestionsForSectionMock(cards, catId);
        if (questions.length < 50) {
          questions = await loadQuestionsForSectionMockAsync(cards, catId);
        }
        if (questions.length > 0) {
          setBulkPanelData({
            title: `${catMeta?.name || catId} 120-Q Mock`,
            questions,
          });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } finally {
        setLoadingBulkKey(null);
      }
    },
    [cards]
  );

  const handleBulkPushNotif13 = useCallback(async (annexure: Notif13AnnexureCode) => {
    const blueprint = getNotif13Blueprint(annexure);
    setLoadingBulkKey(blueprint.examKey);
    try {
      const questions = await loadQuestionsForNotif13Exam(annexure, 'full');
      if (questions.length > 0) {
        setBulkPanelData({
          title: `Annexure ${blueprint.annexure}: ${blueprint.shortTitle}`,
          questions,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } finally {
      setLoadingBulkKey(null);
    }
  }, []);

  // React to external activeMockConfig triggers from Header or navigation once Gmail session is verified
  useEffect(() => {
    if (!authReady || !authUser || !activeMockConfig) return;

    if (activeMockConfig.type === 'notif13') {
      if (activeMockConfig.annexure && activeMockConfig.autoStart) {
        handleStartNotif13Mock(activeMockConfig.annexure, 'full');
      } else {
        setHubTab('notif13');
        setTestStatus('idle');
      }
    } else if (activeMockConfig.type === 'full') {
      if (activeMockConfig.testNumber && activeMockConfig.autoStart) {
        handleStartFullMock(activeMockConfig.testNumber);
      } else if (activeMockConfig.testNumber) {
        setHubTab('full');
        setCurrentTestNumber(activeMockConfig.testNumber);
      } else {
        setHubTab('full');
        setTestStatus('idle');
      }
    } else if (activeMockConfig.type === 'section') {
      if (activeMockConfig.sectionId && activeMockConfig.autoStart) {
        handleStartSectionMock(activeMockConfig.sectionId as CategoryId);
      } else {
        setHubTab('sections');
        setTestStatus('idle');
      }
    }

    if (onClearActiveMockConfig) {
      onClearActiveMockConfig();
    }
  }, [authReady, authUser, activeMockConfig, handleStartFullMock, handleStartSectionMock, handleStartNotif13Mock, onClearActiveMockConfig]);

  // Timer ticker
  useEffect(() => {
    if (testStatus !== 'running') return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitTestFinal();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [testStatus]);

  // Format seconds to HH:MM:SS
  const formatTime = (totalSeconds: number): string => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const currentQuestion = testQuestions[currentIndex];
  const currentAnswerState = userAnswers[currentIndex] || {
    selectedOption: null,
    isMarkedForReview: false,
    timeSpentSeconds: 0,
  };

  // Handle option select
  const handleSelectOption = (option: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: {
        ...(prev[currentIndex] || { isMarkedForReview: false, timeSpentSeconds: 0 }),
        selectedOption: option,
      },
    }));
  };

  // Clear current response
  const handleClearResponse = () => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: {
        ...(prev[currentIndex] || { timeSpentSeconds: 0 }),
        selectedOption: null,
        isMarkedForReview: false,
      },
    }));
  };

  // Toggle Mark for Review
  const handleToggleReview = () => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: {
        ...(prev[currentIndex] || { selectedOption: null, timeSpentSeconds: 0 }),
        isMarkedForReview: !prev[currentIndex]?.isMarkedForReview,
      },
    }));
    // Auto advance if not at end
    if (currentIndex < testQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  // Get status of question at index
  const getQuestionStatus = (idx: number): QuestionStatus => {
    const ans = userAnswers[idx];
    if (!ans) return 'unvisited';
    if (ans.isMarkedForReview && ans.selectedOption) return 'review_answered';
    if (ans.isMarkedForReview) return 'review';
    if (ans.selectedOption) return 'answered';
    return 'unvisited';
  };

  // Counts of answered, review, unattempted
  const testStats = useMemo(() => {
    let answered = 0;
    let review = 0;
    let unattempted = 0;

    for (let i = 0; i < testQuestions.length; i++) {
      const state = userAnswers[i];
      if (state?.selectedOption) {
        answered++;
      } else {
        unattempted++;
      }
      if (state?.isMarkedForReview) {
        review++;
      }
    }

    return {
      answered,
      review,
      unattempted,
      total: testQuestions.length,
    };
  }, [testQuestions.length, userAnswers]);

  // Submit test and calculate comprehensive score & breakdowns
  const handleSubmitTestFinal = () => {
    const timeTaken = totalDurationSeconds - secondsLeft;
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;

    const breakdownMap: Record<
      string,
      { label: string; total: number; correct: number; incorrect: number; unattempted: number; score: number }
    > = {};

    testQuestions.forEach((q, idx) => {
      const catMeta = CATEGORIES.find((c) => c.id === q.categoryId);
      const secKey = q.sectionLabel || q.categoryId;
      const secLabel = q.sectionLabel || (catMeta ? catMeta.name : q.categoryId);
      if (!breakdownMap[secKey]) {
        breakdownMap[secKey] = {
          label: secLabel,
          total: 0,
          correct: 0,
          incorrect: 0,
          unattempted: 0,
          score: 0,
        };
      }
      breakdownMap[secKey].total += 1;

      const userAns = userAnswers[idx]?.selectedOption;
      if (!userAns) {
        unattempted++;
        breakdownMap[secKey].unattempted += 1;
      } else if (userAns === q.answer) {
        correct++;
        breakdownMap[secKey].correct += 1;
        breakdownMap[secKey].score += MARKS_PER_CORRECT;
      } else {
        incorrect++;
        breakdownMap[secKey].incorrect += 1;
        breakdownMap[secKey].score -= NEGATIVE_MARK;
      }
    });

    const negativeDeduction = incorrect * NEGATIVE_MARK;
    const rawScore = correct * MARKS_PER_CORRECT - negativeDeduction;
    const finalScore = Math.max(0, Math.round(rawScore * 100) / 100);
    const accuracy = correct + incorrect > 0 ? Math.round((correct / (correct + incorrect)) * 1000) / 10 : 0;

    const sectionBreakdown = Object.entries(breakdownMap)
      .filter(([_, data]) => data.total > 0)
      .map(([secId, data]) => ({
        sectionId: secId,
        sectionName: data.label,
        total: data.total,
        correct: data.correct,
        incorrect: data.incorrect,
        unattempted: data.unattempted,
        score: Math.round(data.score * 100) / 100,
      }));

    const result: MockTestResult = {
      id: `mock-${Date.now()}`,
      title: currentTestTitle,
      sectionId: selectedSection,
      testNumber: currentTestNumber || undefined,
      examKey: currentExamKey || undefined,
      date: new Date().toISOString(),
      totalQuestions: testQuestions.length,
      timeTakenSeconds: timeTaken,
      totalTimeSeconds: totalDurationSeconds,
      score: finalScore,
      maxMarks: testQuestions.length * MARKS_PER_CORRECT,
      correctCount: correct,
      incorrectCount: incorrect,
      unattemptedCount: unattempted,
      accuracy,
      negativeDeduction,
      sectionBreakdown,
    };

    // Save result to storage
    const updatedHistory = saveMockTestResult(result);
    setSavedResults(updatedHistory);
    setTestResult(result);
    setTestStatus('submitted');
    setShowSubmitModal(false);

    // Audio & celebratory confetti
    playStreakCelebration();
    fireConfetti();

    // Award XP based on score
    const xpEarned = Math.round(finalScore * 10);
    if (xpEarned > 0) {
      const updatedStats = recordStudyActivity(
        selectedSection === 'all' ? 'accounting' : selectedSection,
        true,
        xpEarned
      );
      onUpdateStats(updatedStats);
    }
  };

  // Filtered review questions
  const filteredReviewIndices = useMemo(() => {
    if (!testResult) return [];
    return testQuestions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q, idx }) => {
        const userAns = userAnswers[idx]?.selectedOption;
        const isMarked = userAnswers[idx]?.isMarkedForReview;
        const isCorrect = userAns === q.answer;

        if (reviewFilter === 'all') return true;
        if (reviewFilter === 'correct') return userAns && isCorrect;
        if (reviewFilter === 'incorrect') return userAns && !isCorrect;
        if (reviewFilter === 'unattempted') return !userAns;
        if (reviewFilter === 'review') return isMarked;
        return true;
      })
      .map((item) => item.idx);
  }, [testResult, testQuestions, userAnswers, reviewFilter]);

  // Distinct section tabs for palette filtering (supports custom sectionLabel & CategoryId)
  const paletteSections = useMemo(() => {
    const seen = new Map<string, string>();
    testQuestions.forEach((q) => {
      const key = q.sectionLabel || q.categoryId;
      if (!seen.has(key)) {
        const catMeta = CATEGORIES.find((c) => c.id === q.categoryId);
        const shortLabel = q.sectionLabel
          ? q.sectionLabel.split(':')[0].split('(')[0].trim().slice(0, 22)
          : catMeta
          ? catMeta.name.split(' ')[0]
          : q.categoryId;
        seen.set(key, shortLabel);
      }
    });
    return Array.from(seen.entries()).map(([key, label]) => ({ key, label }));
  }, [testQuestions]);

  // Question indices visible in palette
  const visiblePaletteIndices = useMemo(() => {
    if (paletteFilterSection === 'all') {
      return Array.from({ length: testQuestions.length }, (_, i) => i);
    }
    return testQuestions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => (q.sectionLabel || q.categoryId) === paletteFilterSection)
      .map(({ idx }) => idx);
  }, [testQuestions, paletteFilterSection]);

  // Helper to find best score for a specific mock test number
  const getBestScoreForMock = (testNum: number) => {
    const attempts = savedResults.filter((r) => r.testNumber === testNum);
    if (attempts.length === 0) return null;
    return Math.max(...attempts.map((r) => r.score));
  };

  // -------------------------------------------------------------
  // GMAIL AUTH CHECK & LOGIN GATE FOR MOCK TESTS
  // -------------------------------------------------------------
  if (!authReady) {
    return (
      <div className="max-w-2xl mx-auto py-8">
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-8 flex flex-col items-center justify-center gap-3 text-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#0F172A]" aria-hidden="true" />
          <p className="text-sm font-medium text-[#334155] m-0">
            Checking your Gmail session for Mock Tests...
          </p>
        </div>
      </div>
    );
  }

  if (!authUser) {
    return <MockAuthGate onBackToPractice={onBackToPractice} />;
  }

  // -------------------------------------------------------------
  // VIEW 1: PORTAL / SELECTION DASHBOARD (10 FULL MOCKS + SECTIONALS)
  // -------------------------------------------------------------
  if (testStatus === 'idle') {
    const userInitial = (authUser.displayName?.[0] || authUser.email?.[0] || 'G').toUpperCase();

    return (
      <div className="w-full space-y-6">
        {/* Verified Gmail Session Bar */}
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {authUser.photoURL ? (
              <img
                src={authUser.photoURL}
                alt={authUser.displayName || 'Gmail User'}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full border border-[#E2E8F0] object-cover shrink-0"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#0F172A] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                {userInitial}
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-bold text-[#0F172A] truncate">
                  {authUser.displayName || 'JKSSB Aspirant'}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 rounded">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" aria-hidden="true" />
                  Verified Gmail
                </span>
              </div>
              {authUser.email && (
                <p className="font-mono text-[11px] text-[#64748B] truncate m-0">
                  {authUser.email}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={isSigningOut}
            onClick={handleGmailSignOut}
            className="btn-ghost py-1.5 px-3 text-xs shrink-0"
          >
            {isSigningOut ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{isSigningOut ? 'Signing out...' : 'Sign Out'}</span>
          </button>
        </div>

        {/* Clean Editorial Overview Banner */}
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono font-semibold text-[#1D4ED8] uppercase tracking-wider m-0">
                JKSSB Official CBT Simulator · +1.00 / −0.25 Negative Marking
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight m-0">
                Full-Length 120-Question CBT Mock Series &amp; Notif. 13/2025 Exams
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed m-0">
                Attempt full-length JKSSB FAA, Notification 13/2025 (Annexures A–H), and sectional CBT
                exams with a live countdown timer, question palette, −0.25 negative marking scorecard,
                and step-by-step explanations.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-xs font-mono text-[#0F172A] tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                  120 Minutes
                </span>
                <span className="text-[#CBD5E1]">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <FileCheck className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                  120 MCQs · 120 Marks
                </span>
                <span className="text-[#CBD5E1]">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#B45309] font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  +1.00 / −0.25 Marking
                </span>
              </div>
            </div>

            <div className="w-full lg:w-auto shrink-0 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleStartFullMock(10)}
                className="btn-primary w-full sm:w-auto px-5 py-3 text-sm"
              >
                <span>Launch FAA Series A (120-Q)</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={loadingBulkKey !== null}
                onClick={() => {
                  if (bulkPanelData) {
                    setBulkPanelData(null);
                  } else {
                    handleBulkPushFullMock(10);
                  }
                }}
                className="btn-ghost w-full sm:w-auto px-4 py-2 text-xs"
              >
                {loadingBulkKey === 'full-10' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-3.5 h-3.5 text-[#0F172A]" aria-hidden="true" />
                )}
                <span>
                  {bulkPanelData ? 'Hide Telegram Broadcaster' : 'Bulk Push Mock to Telegram'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mock Portal Bulk Telegram Broadcaster Drawer */}
        {bulkPanelData && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-1">
              <span className="font-semibold text-[#0F172A]">
                Ready to Broadcast:{' '}
                <span className="font-mono text-[#059669]">{bulkPanelData.title}</span> (
                {bulkPanelData.questions.length} MCQs loaded)
              </span>
              <span className="text-[11px] text-[#64748B]">
                Tip: Click &ldquo;Bulk Push&rdquo; on any Notif. 13/2025, FAA, or Section card below to switch mock sets.
              </span>
            </div>
            <BulkTelegramBroadcaster
              mcqs={toTelegramPayloads(bulkPanelData.questions)}
              batchTitle={bulkPanelData.title}
              defaultCount={20}
              onClose={() => setBulkPanelData(null)}
            />
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex border-b border-[#E2E8F0] gap-1 sm:gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setHubTab('notif13')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer border-b-2 whitespace-nowrap bg-transparent ${
              hubTab === 'notif13'
                ? 'border-[#1D4ED8] text-[#1D4ED8]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <ClipboardList className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Notification 13/2025 (Annexures A–H)</span>
            <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
              ({NOTIF_13_EXAMS.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setHubTab('full')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer border-b-2 whitespace-nowrap bg-transparent ${
              hubTab === 'full'
                ? 'border-[#1D4ED8] text-[#1D4ED8]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>FAA &amp; Past Papers</span>
            <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
              ({FULL_MOCKS_META.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setHubTab('sections')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer border-b-2 whitespace-nowrap bg-transparent ${
              hubTab === 'sections'
                ? 'border-[#1D4ED8] text-[#1D4ED8]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Section-Wise Mocks</span>
            <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
              ({CATEGORIES.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setHubTab('history')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer border-b-2 whitespace-nowrap bg-transparent ${
              hubTab === 'history'
                ? 'border-[#1D4ED8] text-[#1D4ED8]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Past Scorecards</span>
            <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
              ({savedResults.length})
            </span>
          </button>
        </div>

        {/* TAB 0: JKSSB NOTIFICATION NO. 13 OF 2025 (ANNEXURES A–H) */}
        {hubTab === 'notif13' && (
          <Notif13MockHub
            savedResults={savedResults}
            loadingExamKey={loadingNotif13Key}
            loadingBulkKey={loadingBulkKey}
            onStartExam={handleStartNotif13Mock}
            onBulkPushExam={handleBulkPushNotif13}
          />
        )}

        {/* TAB 1: FULL SYLLABUS MOCK TESTS */}
        {hubTab === 'full' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#0F172A] flex items-center gap-2 m-0">
                  <Award className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>{FULL_MOCKS_META.length} Full-Length JKSSB Mock Tests</span>
                </h2>
                <p className="text-xs text-[#475569] mt-1 mb-0">
                  Official FAA pattern: 30 GK (J&amp;K Special) + 30 Accountancy + 10 English + 10 Statistics + 10 Math + 10 Economics + 10 Science + 10 Computers.
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] px-2.5 py-1 rounded-md self-start sm:self-center">
                1,160+ Mock Questions
              </span>
            </div>

            {/* Featured Official PDF Mock Banner */}
            <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="text-xs font-mono font-semibold text-[#15803D] uppercase tracking-wider m-0">
                    Series A 120-Q Exam Paper · 120 Minutes · −0.25 Negative Marking
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] m-0">
                    JKSSB Accounts Assistant (Finance) — 120-Q Examination Paper (Series A)
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed m-0">
                    Complete 120-question Booklet Series A Examination Paper with Master OMR Answer Key across all 8 sections (Sections A–H), freshly shuffled on every attempt.
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                  <a
                    href="/assets/aistudio/JKSSB_Accounts_Assistant_Finance_120Q_Exam_Paper_de195f91.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost text-xs"
                  >
                    <BookOpen className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                    <span>View Series A PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleStartFullMock(10)}
                    className="btn-primary text-xs"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Start Series A 120-Q Exam</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Grid of Full Mocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FULL_MOCKS_META.map((mock) => {
                const bestScore = getBestScoreForMock(mock.testNumber);
                const hasAttempted = bestScore !== null;

                return (
                  <div
                    key={mock.testNumber}
                    className="p-5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#CBD5E1] transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono">
                        <span className="font-semibold text-[#1D4ED8]">
                          {mock.shortTitle} · {mock.difficulty}
                        </span>
                        <span className="text-[#475569] inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" /> 120m · 120 Qs
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#0F172A] m-0">{mock.title}</h3>
                      <p className="text-xs font-medium text-[#1D4ED8] m-0">{mock.subtitle}</p>
                      <p className="text-xs text-[#475569] leading-relaxed m-0">{mock.description}</p>

                      <p className="text-[11px] font-mono text-[#64748B] pt-2 border-t border-[#E2E8F0] m-0">
                        30 GK · 30 Acc · 10 Eng · 10 Stat · 10 Math · 10 Econ · 10 Sci · 10 CS
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                      <div>
                        {hasAttempted ? (
                          <span className="text-xs font-semibold text-[#15803D] inline-flex items-center gap-1 tabular-nums">
                            <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                            Best: {bestScore} / 120
                          </span>
                        ) : (
                          <span className="text-xs text-[#64748B]">Not attempted yet</span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        {mock.pdfPath && (
                          <a
                            href={mock.pdfPath}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-ghost py-1.5 px-3 text-xs"
                          >
                            PDF
                          </a>
                        )}
                        <button
                          type="button"
                          disabled={loadingBulkKey !== null}
                          onClick={() => handleBulkPushFullMock(mock.testNumber)}
                          title={`Load ${mock.shortTitle} into Bulk Telegram Broadcaster`}
                          className="btn-ghost py-1.5 px-2.5 text-xs"
                        >
                          {loadingBulkKey === `full-${mock.testNumber}` ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <Send className="w-3.5 h-3.5 text-[#0F172A]" aria-hidden="true" />
                          )}
                          <span>Bulk Push</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStartFullMock(mock.testNumber)}
                          className="btn-primary py-1.5 px-3.5 text-xs"
                        >
                          <span>{hasAttempted ? 'Retake Exam' : 'Start 120m Exam'}</span>
                          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: SECTION-WISE 120-Q MOCKS */}
        {hubTab === 'sections' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A] flex items-center gap-2 m-0">
                <BookOpen className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>Section-Wise Intensive CBT Mocks</span>
              </h2>
              <p className="text-xs text-[#475569] mt-1 mb-0">
                Drill deep into any individual syllabus subject with a dedicated timed CBT session.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map((cat) => {
                const count = cards.filter((c) => c.categoryId === cat.id).length;
                return (
                  <div
                    key={cat.id}
                    className="p-5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#CBD5E1] transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-semibold text-[#0F172A]">{cat.badge}</span>
                        <span className="text-[#64748B] tabular-nums">120 Qs · 120m</span>
                      </div>

                      <h3 className="text-sm font-bold text-[#0F172A] m-0">{cat.name}</h3>
                      <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed m-0">
                        {cat.description}
                      </p>
                      <div className="text-[11px] font-mono text-[#64748B] tabular-nums">
                        Pool: {count.toLocaleString()} Qs
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        disabled={loadingBulkKey !== null}
                        onClick={() => handleBulkPushSectionMock(cat.id)}
                        className="btn-ghost py-1.5 px-2.5 text-xs"
                        title={`Load ${cat.name} mock into Bulk Telegram Broadcaster`}
                      >
                        {loadingBulkKey === `sec-${cat.id}` ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <Send className="w-3.5 h-3.5 text-[#0F172A]" aria-hidden="true" />
                        )}
                        <span>Bulk Push</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleStartSectionMock(cat.id)}
                        className="btn-primary py-1.5 px-3 text-xs"
                      >
                        <span>Take Mock</span>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: PAST RESULTS & SCORECARDS */}
        {hubTab === 'history' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A] flex items-center gap-2 m-0">
                <Trophy className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                <span>Your Mock Test Attempt History</span>
              </h2>
              <p className="text-xs text-[#475569] mt-1 mb-0">
                Review net marks after −0.25 negative deductions, accuracy, and time taken.
              </p>
            </div>

            {savedResults.length === 0 ? (
              <div className="p-8 text-center bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-3">
                <FileCheck className="w-9 h-9 text-[#94A3B8] mx-auto" aria-hidden="true" />
                <h3 className="text-sm font-bold text-[#0F172A] m-0">No Mock Tests Attempted Yet</h3>
                <p className="text-xs text-[#475569] max-w-md mx-auto m-0">
                  Attempt any Notification 13/2025 or Full Syllabus FAA Mock above to benchmark your score under official CBT conditions.
                </p>
                <button
                  type="button"
                  onClick={() => handleStartFullMock(1)}
                  className="btn-primary text-xs"
                >
                  Start Mock Test 01
                </button>
              </div>
            ) : (
              <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl overflow-hidden divide-y divide-[#E2E8F0]">
                {savedResults.map((res) => {
                  const dateStr = new Date(res.date).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });
                  const minutesTaken = Math.round(res.timeTakenSeconds / 60);

                  return (
                    <div
                      key={res.id}
                      className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors"
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-sm text-[#0F172A]">{res.title}</span>
                          <span className="text-[11px] font-mono text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 rounded">
                            {res.totalQuestions} Qs
                          </span>
                        </div>
                        <span className="text-xs text-[#475569]">
                          {dateStr} · Time taken: {minutesTaken} mins
                        </span>
                      </div>

                      <div className="flex items-center gap-5 self-end sm:self-center">
                        <div className="text-right font-mono tabular-nums">
                          <span className="text-[11px] text-[#64748B] block font-sans">Net Marks</span>
                          <span className="text-sm font-bold text-[#0F172A]">
                            {res.score} <span className="text-xs font-normal text-[#64748B]">/ {res.maxMarks}</span>
                          </span>
                        </div>

                        <div className="text-right font-mono tabular-nums">
                          <span className="text-[11px] text-[#64748B] block font-sans">Accuracy</span>
                          <span className="text-sm font-bold text-[#15803D]">{res.accuracy}%</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setTestResult(res);
                            setTestStatus('submitted');
                          }}
                          className="btn-ghost py-1.5 px-3 text-xs"
                        >
                          Review
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEW 2: ACTIVE CBT EXAM ENGINE
  // -------------------------------------------------------------
  if (testStatus === 'running' || testStatus === 'paused') {
    const isPaused = testStatus === 'paused';
    const isTimeUrgent = secondsLeft < 900;
    const isTimeCritical = secondsLeft < 300;
    const activeCat = CATEGORIES.find((c) => c.id === currentQuestion?.categoryId);

    return (
      <div className="w-full space-y-4">
        {/* Sticky CBT Control Header */}
        <div className="sticky top-16 z-30 bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#E2E8F0] rounded-xl p-3 sm:p-4 shadow-sm space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <FileCheck className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
              <span className="font-bold text-xs sm:text-sm text-[#0F172A] truncate">
                {currentTestTitle.split('•')[0].trim()}
              </span>
              <span className="text-[11px] px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] font-mono font-semibold shrink-0 tabular-nums">
                {testQuestions.length}Q
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setTestStatus(isPaused ? 'running' : 'paused')}
                className="btn-ghost py-1.5 px-2.5 text-xs"
                title={isPaused ? 'Resume exam' : 'Pause exam'}
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                ) : (
                  <Pause className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{isPaused ? 'Resume' : 'Pause'}</span>
              </button>

              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-mono font-bold border tabular-nums ${
                  isTimeCritical
                    ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]'
                    : isTimeUrgent
                    ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{formatTime(secondsLeft)}</span>
              </div>

              <button
                type="button"
                onClick={() => setShowActiveExamTelegram((prev) => !prev)}
                className="btn-ghost py-1.5 px-2.5 text-xs"
                title="Bulk Push Mock Questions to Telegram (@flshmnd)"
              >
                <Send className="w-3.5 h-3.5 text-[#0F172A]" aria-hidden="true" />
                <span className="hidden md:inline">
                  {showActiveExamTelegram ? 'Hide Telegram' : 'Telegram Bulk'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="btn-primary py-1.5 px-3.5 text-xs"
              >
                Submit
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] text-xs text-[#475569] font-mono tabular-nums">
            <div className="flex items-center gap-2.5">
              <span>
                Q <strong className="text-[#0F172A]">{currentIndex + 1}</strong>/{testQuestions.length}
              </span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="text-[#15803D] font-semibold">{testStats.answered} Ans</span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="text-[#B45309] font-semibold">{testStats.review} Rev</span>
            </div>

            <button
              type="button"
              onClick={() => setIsMobilePaletteOpen(true)}
              className="lg:hidden btn-ghost py-1 px-2.5 text-[11px]"
            >
              <Layers className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
              <span>Palette ({testQuestions.length})</span>
            </button>
          </div>
        </div>

        {/* Collapsible Telegram Single & Bulk Broadcaster during Active Mock Exam */}
        {showActiveExamTelegram && testQuestions.length > 0 && (
          <div className="space-y-3">
            {currentQuestion && (
              <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-medium text-[#334155]">
                  Push Active Question (<strong className="font-mono text-[#0F172A]">Q{currentIndex + 1}</strong>) or broadcast the full mock batch below:
                </span>
                <PushToTelegramButton
                  mcq={{
                    question: currentQuestion.question,
                    options: currentQuestion.options,
                    correctIndex: Math.max(0, currentQuestion.options.indexOf(currentQuestion.answer)),
                    explanation: currentQuestion.explanation,
                  }}
                  compact={true}
                />
              </div>
            )}
            <BulkTelegramBroadcaster
              mcqs={toTelegramPayloads(testQuestions)}
              batchTitle={currentTestTitle.split('•')[0].trim()}
              defaultCount={20}
              onClose={() => setShowActiveExamTelegram(false)}
            />
          </div>
        )}

        {/* Paused Overlay */}
        {isPaused ? (
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-10 text-center space-y-4 max-w-lg mx-auto my-8">
            <div className="w-12 h-12 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] flex items-center justify-center mx-auto">
              <Pause className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-[#0F172A] m-0">Exam Paused</h2>
            <p className="text-xs text-[#475569] m-0">
              The {Math.round(totalDurationSeconds / 60)}-minute timer is paused. Questions are hidden while paused.
            </p>
            <button
              type="button"
              onClick={() => setTestStatus('running')}
              className="btn-primary text-xs"
            >
              Resume Test ({formatTime(secondsLeft)} Left)
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 8 Cols: Question Panel */}
            <div className="lg:col-span-8">
              <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 flex-wrap gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-0.5 rounded tabular-nums">
                      Question {currentIndex + 1} of {testQuestions.length}
                    </span>
                    <span className="text-xs font-medium text-[#475569]">
                      {currentQuestion?.sectionLabel || activeCat?.name || currentQuestion?.categoryId}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                    <span className="text-[#15803D] font-semibold">
                      +{MARKS_PER_CORRECT.toFixed(2)}
                    </span>
                    <span className="text-[#CBD5E1]">/</span>
                    <span className="text-[#B91C1C] font-semibold">
                      −{NEGATIVE_MARK.toFixed(2)}
                    </span>
                  </div>
                </div>

                <h2 className="text-base sm:text-[17px] font-semibold text-[#0F172A] leading-[1.6] m-0">
                  {currentQuestion?.question}
                </h2>

                <div className="space-y-2.5">
                  {currentQuestion?.options.map((opt, optIdx) => {
                    const isSelected = currentAnswerState.selectedOption === opt;
                    const letter = String.fromCharCode(65 + optIdx);

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(opt)}
                        className={`quiz-option ${isSelected ? 'quiz-option-selected' : ''}`}
                      >
                        <span
                          className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                            isSelected
                              ? 'bg-[#1D4ED8] text-white'
                              : 'bg-[#F1F5F9] text-[#475569]'
                          }`}
                        >
                          {letter}
                        </span>
                        <span className="text-sm sm:text-[15px] leading-[1.6] text-[#0F172A] flex-1">
                          {opt}
                        </span>
                        {isSelected && (
                          <Check className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-1" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleReview}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                        currentAnswerState.isMarkedForReview
                          ? 'bg-[#FFFBEB] text-[#B45309] border-[#F59E0B]'
                          : 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                      }`}
                    >
                      <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {currentAnswerState.isMarkedForReview ? 'Marked for Review' : 'Mark for Review'}
                      </span>
                    </button>

                    {currentAnswerState.selectedOption && (
                      <button
                        type="button"
                        onClick={handleClearResponse}
                        className="btn-ghost py-2 px-3 text-xs"
                      >
                        Clear Response
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={currentIndex === 0}
                      onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                      className="btn-ghost py-2 px-3.5 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Previous</span>
                    </button>

                    {currentIndex < testQuestions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setCurrentIndex((prev) => prev + 1)}
                        className="btn-primary py-2 px-4 text-xs"
                      >
                        <span>Save &amp; Next</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowSubmitModal(true)}
                        className="btn-primary py-2 px-4 text-xs"
                      >
                        <span>Submit Exam</span>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Desktop Sticky Question Palette */}
            <aside className="hidden lg:block lg:col-span-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 space-y-4 sticky top-36">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] m-0">
                  Question Palette ({testQuestions.length})
                </h3>
                <span className="text-[11px] text-[#64748B]">Click to jump</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-[#475569] tabular-nums">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#16A34A]" />
                  <span>Answered ({testStats.answered})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#D97706]" />
                  <span>Review ({testStats.review})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#FFFFFF] border border-[#CBD5E1]" />
                  <span>Pending ({testStats.unattempted})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#1D4ED8]" />
                  <span>Current</span>
                </div>
              </div>

              {selectedSection === 'all' && paletteSections.length > 1 && (
                <div className="flex items-center gap-1 overflow-x-auto pb-1 border-t border-[#E2E8F0] pt-3">
                  <button
                    type="button"
                    onClick={() => setPaletteFilterSection('all')}
                    className={`px-2 py-1 rounded text-[10px] font-semibold whitespace-nowrap cursor-pointer border transition-colors ${
                      paletteFilterSection === 'all'
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                    }`}
                  >
                    All ({testQuestions.length})
                  </button>
                  {paletteSections.map((sec) => (
                    <button
                      key={sec.key}
                      type="button"
                      onClick={() => setPaletteFilterSection(sec.key)}
                      className={`px-2 py-1 rounded text-[10px] font-semibold whitespace-nowrap cursor-pointer border transition-colors ${
                        paletteFilterSection === sec.key
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                      }`}
                    >
                      {sec.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="max-h-96 overflow-y-auto pr-1">
                <div className="grid grid-cols-6 gap-1.5">
                  {visiblePaletteIndices.map((idx) => {
                    const status = getQuestionStatus(idx);
                    const isCurrent = idx === currentIndex;

                    let btnStyle =
                      'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:border-[#94A3B8] hover:text-[#0F172A]';
                    if (status === 'answered') {
                      btnStyle = 'bg-[#F0FDF4] text-[#15803D] font-bold border-[#16A34A]';
                    } else if (status === 'review_answered' || status === 'review') {
                      btnStyle = 'bg-[#FFFBEB] text-[#B45309] font-bold border-[#D97706]';
                    }

                    if (isCurrent) {
                      btnStyle += ' ring-2 ring-[#1D4ED8] ring-offset-1';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-full aspect-square rounded-lg text-xs font-mono border flex items-center justify-center transition-colors cursor-pointer tabular-nums ${btnStyle}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="btn-primary w-full text-xs"
              >
                Submit Mock Test
              </button>
            </aside>
          </div>
        )}

        {/* Mobile Question Palette Drawer */}
        {isMobilePaletteOpen && !isPaused && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F172A]/50 backdrop-blur-xs p-0 sm:p-4">
            <div className="w-full sm:max-w-lg bg-[#FFFFFF] border border-[#E2E8F0] rounded-t-2xl sm:rounded-2xl p-5 shadow-xl max-h-[85vh] flex flex-col space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-[#0F172A] uppercase tracking-wider m-0">
                    Question Palette ({testQuestions.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobilePaletteOpen(false)}
                  aria-label="Close question palette"
                  className="p-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              </div>

              {selectedSection === 'all' && paletteSections.length > 1 && (
                <div className="flex items-center gap-1 overflow-x-auto pb-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPaletteFilterSection('all')}
                    className={`px-2.5 py-1 rounded text-[10px] font-semibold whitespace-nowrap cursor-pointer border ${
                      paletteFilterSection === 'all'
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                    }`}
                  >
                    All ({testQuestions.length})
                  </button>
                  {paletteSections.map((sec) => (
                    <button
                      key={sec.key}
                      type="button"
                      onClick={() => setPaletteFilterSection(sec.key)}
                      className={`px-2.5 py-1 rounded text-[10px] font-semibold whitespace-nowrap cursor-pointer border ${
                        paletteFilterSection === sec.key
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                      }`}
                    >
                      {sec.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="overflow-y-auto flex-1 pr-1 max-h-72">
                <div className="grid grid-cols-6 sm:grid-cols-8 gap-2">
                  {visiblePaletteIndices.map((idx) => {
                    const status = getQuestionStatus(idx);
                    const isCurrent = idx === currentIndex;

                    let btnStyle = 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0]';
                    if (status === 'answered') {
                      btnStyle = 'bg-[#F0FDF4] text-[#15803D] font-bold border-[#16A34A]';
                    } else if (status === 'review_answered' || status === 'review') {
                      btnStyle = 'bg-[#FFFBEB] text-[#B45309] font-bold border-[#D97706]';
                    }
                    if (isCurrent) {
                      btnStyle += ' ring-2 ring-[#1D4ED8]';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setIsMobilePaletteOpen(false);
                        }}
                        className={`h-9 rounded-lg flex items-center justify-center text-xs font-mono border cursor-pointer tabular-nums ${btnStyle}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setIsMobilePaletteOpen(false)}
                  className="btn-ghost w-full text-xs"
                >
                  Return to Question {currentIndex + 1}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Submission Confirmation Modal */}
        {showSubmitModal && (
          <div className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 max-w-md w-full shadow-xl space-y-5">
              <div className="text-center space-y-2">
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] flex items-center justify-center mx-auto">
                  <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] m-0">Submit Exam Confirmation</h3>
                <p className="text-xs text-[#475569] m-0">
                  Are you ready to submit your exam? Answers cannot be modified after submission.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 p-3 bg-[#F8FAFC] rounded-xl text-center border border-[#E2E8F0] font-mono tabular-nums">
                <div>
                  <span className="text-[10px] text-[#64748B] block uppercase font-sans">Answered</span>
                  <span className="text-lg font-bold text-[#15803D]">{testStats.answered}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#64748B] block uppercase font-sans">Review</span>
                  <span className="text-lg font-bold text-[#B45309]">{testStats.review}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#64748B] block uppercase font-sans">Unanswered</span>
                  <span className="text-lg font-bold text-[#B91C1C]">{testStats.unattempted}</span>
                </div>
              </div>

              <div className="text-center text-xs text-[#475569]">
                Time Remaining:{' '}
                <strong className="text-[#0F172A] font-mono tabular-nums">
                  {formatTime(secondsLeft)}
                </strong>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="btn-ghost flex-1 text-xs"
                >
                  Return to Test
                </button>
                <button
                  type="button"
                  onClick={handleSubmitTestFinal}
                  className="btn-primary flex-1 text-xs"
                >
                  Confirm &amp; Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEW 3: POST-SUBMISSION SCORECARD & SOLUTIONS
  // -------------------------------------------------------------
  if (testStatus === 'submitted' && testResult) {
    const isPassingScore = testResult.score >= testResult.maxMarks * 0.6;
    const timeSpentMins = Math.round(testResult.timeTakenSeconds / 60);
    const totalMins = Math.round((testResult.totalTimeSeconds || TOTAL_TEST_TIME) / 60);

    return (
      <div className="w-full space-y-6">
        {/* Scorecard Summary Card */}
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="ui-badge ui-badge-success">Test Evaluated</span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight m-0">
                {testResult.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] m-0">
                Time taken: <strong className="text-[#0F172A]">{timeSpentMins} minutes</strong> out of{' '}
                {totalMins} minutes · {testResult.totalQuestions} Questions
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-center shrink-0 min-w-52 font-mono tabular-nums">
              <span className="text-xs font-sans text-[#475569] font-semibold uppercase tracking-wider block mb-1">
                Net Score
              </span>
              <div className="text-4xl font-extrabold text-[#1D4ED8]">{testResult.score}</div>
              <span className="text-xs text-[#64748B] block mt-1">
                out of {testResult.maxMarks} Marks
              </span>
              <div className="mt-2.5 pt-2.5 border-t border-[#E2E8F0] text-xs font-sans font-semibold text-[#0F172A]">
                {isPassingScore ? 'Strong Qualifying Score' : 'Good Practice Attempt'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-[#E2E8F0] font-mono tabular-nums">
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-center">
              <span className="text-xs font-sans text-[#475569] block">Accuracy</span>
              <span className="text-xl font-bold text-[#15803D]">{testResult.accuracy}%</span>
            </div>
            <div className="p-3 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] text-center">
              <span className="text-xs font-sans text-[#475569] block">Correct (+1.00)</span>
              <span className="text-xl font-bold text-[#15803D]">{testResult.correctCount}</span>
            </div>
            <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-center">
              <span className="text-xs font-sans text-[#475569] block">Incorrect (−0.25)</span>
              <span className="text-xl font-bold text-[#B91C1C]">{testResult.incorrectCount}</span>
              <span className="block text-[11px] text-[#B91C1C]">
                −{testResult.negativeDeduction.toFixed(2)} M
              </span>
            </div>
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-center">
              <span className="text-xs font-sans text-[#475569] block">Unattempted</span>
              <span className="text-xl font-bold text-[#475569]">{testResult.unattemptedCount}</span>
            </div>
          </div>
        </div>

        {/* Section Breakdown Table */}
        {testResult.sectionBreakdown.length > 1 && (
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-5 space-y-3">
            <h2 className="text-base font-bold text-[#0F172A] flex items-center gap-2 m-0">
              <BarChart2 className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
              <span>Section-Wise Performance Breakdown</span>
            </h2>

            <div className="overflow-x-auto">
              <table className="ui-table text-xs">
                <thead>
                  <tr>
                    <th>Section</th>
                    <th className="text-center">Questions</th>
                    <th className="text-center">Correct</th>
                    <th className="text-center">Incorrect</th>
                    <th className="text-center">Unattempted</th>
                    <th className="text-right">Net Score</th>
                  </tr>
                </thead>
                <tbody className="font-mono tabular-nums">
                  {testResult.sectionBreakdown.map((sec) => (
                    <tr key={sec.sectionId}>
                      <td className="font-sans font-medium text-[#0F172A]">{sec.sectionName}</td>
                      <td className="text-center text-[#475569]">{sec.total}</td>
                      <td className="text-center text-[#15803D] font-bold">{sec.correct}</td>
                      <td className="text-center text-[#B91C1C]">{sec.incorrect}</td>
                      <td className="text-center text-[#64748B]">{sec.unattempted}</td>
                      <td className="text-right font-bold text-[#1D4ED8]">
                        {sec.score.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Question Solutions & Explanations */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#0F172A] flex items-center gap-2 m-0">
                <HelpCircle className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>Question Review &amp; Explanations</span>
              </h2>
              <p className="text-xs text-[#475569] mt-1 mb-0">
                Step-by-step verified solutions for every question in this attempt.
              </p>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {(
                [
                  { id: 'all', label: `All (${testQuestions.length})` },
                  { id: 'incorrect', label: `Incorrect (${testResult.incorrectCount})` },
                  { id: 'unattempted', label: `Unattempted (${testResult.unattemptedCount})` },
                  { id: 'correct', label: `Correct (${testResult.correctCount})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReviewFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                    reviewFilter === f.id
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bulk Push Reviewed / Filtered Mock Questions to Telegram */}
          {filteredReviewIndices.length > 0 && (
            <BulkTelegramBroadcaster
              mcqs={toTelegramPayloads(filteredReviewIndices.map((idx) => testQuestions[idx]))}
              batchTitle={`${testResult.title} (${reviewFilter})`}
              defaultCount={20}
            />
          )}

          <div className="space-y-3">
            {filteredReviewIndices.map((qIdx) => {
              const q = testQuestions[qIdx];
              const ansState = userAnswers[qIdx];
              const userAns = ansState?.selectedOption;
              const isCorrect = userAns === q.answer;
              const cat = CATEGORIES.find((c) => c.id === q.categoryId);

              let statusBadge = (
                <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0]">
                  Unattempted (0.00)
                </span>
              );

              if (userAns) {
                if (isCorrect) {
                  statusBadge = (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0] inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" /> Correct (+1.00)
                    </span>
                  );
                } else {
                  statusBadge = (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] inline-flex items-center gap-1">
                      <XCircle className="w-3 h-3" aria-hidden="true" /> Incorrect (−0.25)
                    </span>
                  );
                }
              }

              return (
                <div
                  key={qIdx}
                  className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-5 space-y-3.5"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-[#1D4ED8]">Q{qIdx + 1}.</span>
                      <span className="text-[#475569] font-medium">
                        {q.sectionLabel || cat?.name || q.categoryId}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {statusBadge}
                      <PushToTelegramButton
                        mcq={{
                          question: q.question,
                          options: q.options,
                          correctIndex: Math.max(0, q.options.indexOf(q.answer)),
                          explanation: q.explanation,
                        }}
                        compact={true}
                      />
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-semibold text-[#0F172A] leading-[1.6] m-0">
                    {q.question}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {q.options.map((opt, optIdx) => {
                      const isOptionCorrect = opt === q.answer;
                      const isOptionSelected = opt === userAns;

                      let style = 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]';
                      if (isOptionCorrect) {
                        style = 'bg-[#F0FDF4] border-[#16A34A] text-[#0F172A] font-semibold';
                      } else if (isOptionSelected && !isOptionCorrect) {
                        style = 'bg-[#FEF2F2] border-[#DC2626] text-[#B91C1C] font-semibold';
                      }

                      return (
                        <div
                          key={optIdx}
                          className={`p-3 rounded-lg border flex items-start gap-2.5 ${style}`}
                        >
                          <span className="font-mono font-bold text-[#475569] shrink-0">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span className="leading-snug flex-1">{opt}</span>
                          {isOptionCorrect && (
                            <Check className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                          )}
                          {isOptionSelected && !isOptionCorrect && (
                            <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0" aria-hidden="true" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569] space-y-1">
                    <div className="font-bold text-[#0F172A] uppercase tracking-wider text-[11px]">
                      Explanation
                    </div>
                    <p className="leading-[1.6] text-[#475569] m-0">{q.explanation}</p>
                    {q.tip && (
                      <div className="text-[11px] text-[#1D4ED8] pt-1 font-medium">
                        <strong>Tip:</strong> {q.tip}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              if (activeNotif13) {
                handleStartNotif13Mock(activeNotif13.annexure, activeNotif13.mode);
              } else if (currentTestNumber) {
                handleStartFullMock(currentTestNumber);
              } else if (selectedSection !== 'all') {
                handleStartSectionMock(selectedSection);
              } else {
                handleStartFullMock(1);
              }
            }}
            className="btn-primary w-full sm:w-auto"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Retake This Exam</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTestStatus('idle');
              setTestResult(null);
            }}
            className="btn-ghost w-full sm:w-auto"
          >
            Back to Mock Test Portal
          </button>
        </div>
      </div>
    );
  }

  return null;
};
