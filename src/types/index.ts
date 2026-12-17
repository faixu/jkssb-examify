export type CategoryId =
  | 'accounting'
  | 'general'
  | 'grammar'
  | 'statistics'
  | 'math'
  | 'economics'
  | 'science'
  | 'cs'
  | 'history'
  | 'current_affairs'
  | 'jkpsi';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Flashcard {
  id: string;
  categoryId: CategoryId;
  sectionLabel?: string; // Optional syllabus module/unit label for exam-specific mocks
  question: string;
  answer: string;
  options: string[]; // 4 options for quiz mode (one matches answer)
  explanation: string;
  tip?: string; // Mnemonic or quick formula
  difficulty: Difficulty;
  isCustom?: boolean;
}

export type ConfidenceRating = 'again' | 'hard' | 'good' | 'easy';

export interface CardProgress {
  cardId: string;
  timesReviewed: number;
  timesCorrect: number;
  lastReviewed: string; // ISO string
  nextReview: string;   // ISO string
  intervalDays: number;
  easeFactor: number;
  mastered: boolean;
}

export interface UserStats {
  xp: number;
  streak: number;
  longestStreak: number;
  lastStudyDate: string; // YYYY-MM-DD
  activeDays: string[];   // Array of YYYY-MM-DD
  totalCardsReviewed: number;
  totalCorrect: number;
  totalTimeMinutes: number;
  categoryStats: Record<CategoryId, { reviewed: number; correct: number }>;
}

export type StudyMode =
  | 'flip'
  | 'quiz'
  | 'mock'
  | 'speed'
  | 'stats'
  | 'decks'
  | 'drive'
  | 'chat'
  | 'current_affairs'
  | 'calculator'
  | 'typing'
  | 'photo_resizer';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  modelUsed?: string;
  isError?: boolean;
}

export type ChatRolePreset = 'mentor' | 'accounting' | 'gk' | 'mnemonics' | 'custom';

export interface ActiveMockConfig {
  type: 'full' | 'section' | 'notif13';
  testNumber?: number; // 1 to 10 for full syllabus tests
  sectionId?: CategoryId | 'all';
  annexure?: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'SA';
  autoStart?: boolean;
}

export interface MockTestResult {
  id: string;
  title: string;
  sectionId: CategoryId | 'all';
  testNumber?: number;
  examKey?: string;
  date: string;
  totalQuestions: number;
  timeTakenSeconds: number;
  totalTimeSeconds: number;
  score: number;
  maxMarks: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  accuracy: number;
  negativeDeduction: number;
  sectionBreakdown: {
    sectionId: string;
    sectionName: string;
    total: number;
    correct: number;
    incorrect: number;
    unattempted: number;
    score: number;
  }[];
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  marks?: number;
  syllabusRef?: string;
  description: string;
  color: string;
  borderColor: string;
  bgLight: string;
  iconName: string;
  badge: string;
}
