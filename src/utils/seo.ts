import { CategoryId, StudyMode } from '../types';
import {
  KEYWORD_MAP,
  PROGRAMMATIC_QUESTION_ROUTES,
  ProgrammaticQuestionRoute,
  TODAY_ISO_DATE,
} from '../data/keywordMap';

export interface SampleQuestionSEO {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface TopicSEOConfig {
  slug: string;
  legacySlug?: string;
  categoryId: CategoryId | 'all';
  path: string;
  title: string;
  h1: string;
  description: string;
  shortName: string;
  navAnchorText: string;
  marksWeightage: string;
  intro: string;
}

export const SITE_ORIGIN = 'https://flashmindpro.in';

export function getActiveOrigin(overrideOrigin?: string): string {
  if (overrideOrigin && /^https?:\/\//i.test(overrideOrigin)) {
    return overrideOrigin.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return SITE_ORIGIN;
}

export const EXTRA_LANDING_PATHS: Record<
  string,
  {
    mode: StudyMode;
    category: CategoryId | 'all';
    shortName: string;
    marksWeightage: string;
    intro: string;
  }
> = {
  '/jkssb-ahto-mock-test': {
    mode: 'mock',
    category: 'cs',
    shortName: 'JKSSB AHTO (Advt 13/2025)',
    marksWeightage: '120 Marks • 2 Hours (-0.25)',
    intro:
      'Practice official Advt No. 13 of 2025 Assistant Handloom / Handicrafts Training Officer (AHTO) mock tests: 30 Marks Basic Computers, 24 Marks J&K GK, 24 Marks General English, 24 Marks General Intelligence & Reasoning (Verbal + Non-Verbal), and 18 Marks Quantitative Aptitude.',
  },
  '/jkssb-stock-assistant-mock-test': {
    mode: 'mock',
    category: 'science',
    shortName: 'JKSSB Stock Assistant',
    marksWeightage: '120 Marks • 2 Hours (-0.25)',
    intro:
      'Prepare for the JKSSB Stock Assistant (Animal & Sheep Husbandry / Fisheries Department) written test with Matric/10+2 Science-level mocks: 50 Marks General Awareness & Science, 30 Marks General English, 20 Marks Math, and 20 Marks Reasoning.',
  },
  '/jkssb-notification-13-2025-mock-test': {
    mode: 'mock',
    category: 'all',
    shortName: 'JKSSB Notification 13/2025 (A–H)',
    marksWeightage: 'Annexures A–H • 120 Marks CBT',
    intro:
      'Attempt full syllabus-mapped CBT mocks for all 8 Annexures (A–H) of JKSSB Notification No. 13 of 2025: AHTO, Supervisor (Mission Poshan), MVTA, Fitter, Greaser Washer, Mechanic, Stores Officer, and Upholster.',
  },
  '/jkssb-reasoning-aptitude-di-mcq': {
    mode: 'quiz',
    category: 'math',
    shortName: 'Aptitude, Reasoning & DI',
    marksWeightage: 'Competitive Exams Track',
    intro:
      'Drill high-yield Quantitative Aptitude, Verbal Reasoning, Non-Verbal Reasoning, Data Interpretation (DI), and Banking Awareness MCQs designed for JKSSB FAA, AHTO, Stock Assistant, JKPSI, and SSC examinations.',
  },
};

export const TOPIC_SEO_MAP: Record<CategoryId | 'all', TopicSEOConfig> = {
  all: {
    slug: '',
    categoryId: 'all',
    path: '/',
    title: KEYWORD_MAP['/'].title,
    h1: KEYWORD_MAP['/'].h1,
    description: KEYWORD_MAP['/'].description,
    shortName: 'All JKSSB Subjects',
    navAnchorText: 'JKSSB Mock Test Free (All Subjects)',
    marksWeightage: '120 Marks Full Syllabus',
    intro:
      'Revise Smarter. Retain Longer. Score Higher. Attempt a JKSSB mock test free and master 6,290+ solved practice questions in our interactive 120-question CBT simulator covering J&K Special GK, Accountancy, Computer Applications, Science, English, Statistics, Mathematics, and Economics.',
  },
  general: {
    slug: 'jkssb-general-knowledge-quiz',
    legacySlug: 'jk-special-gk',
    categoryId: 'general',
    path: '/jkssb-general-knowledge-quiz',
    title: KEYWORD_MAP['/jkssb-general-knowledge-quiz'].title,
    h1: KEYWORD_MAP['/jkssb-general-knowledge-quiz'].h1,
    description: KEYWORD_MAP['/jkssb-general-knowledge-quiz'].description,
    shortName: 'J&K Special GK',
    navAnchorText: 'JKSSB General Knowledge Quiz',
    marksWeightage: '30 Marks Weightage',
    intro:
      'Master the highest-scoring 30-mark section with our JKSSB general knowledge quiz. Practice 1,284+ solved MCQs on Jammu & Kashmir History, Physiography, Rivers, Lakes, Ramsar Wetlands, Hydropower Projects, and the J&K Reorganisation Act 2019.',
  },
  cs: {
    slug: 'jkssb-computer-applications-mcq',
    legacySlug: 'computer-fundamentals',
    categoryId: 'cs',
    path: '/jkssb-computer-applications-mcq',
    title: KEYWORD_MAP['/jkssb-computer-applications-mcq'].title,
    h1: KEYWORD_MAP['/jkssb-computer-applications-mcq'].h1,
    description: KEYWORD_MAP['/jkssb-computer-applications-mcq'].description,
    shortName: 'Computer Applications',
    navAnchorText: 'JKSSB Computer Applications MCQ',
    marksWeightage: '30 Marks Weightage',
    intro:
      'Prepare for the 30-mark IT section with 1,210+ solved JKSSB computer applications MCQ questions. Master Computer Generations, CPU Architecture, Input/Output Devices, MS Word, Excel, PowerPoint, Operating Systems, DBMS, and Cyber Security.',
  },
  science: {
    slug: 'jkssb-general-science-quiz',
    legacySlug: 'general-science',
    categoryId: 'science',
    path: '/jkssb-general-science-quiz',
    title: KEYWORD_MAP['/jkssb-general-science-quiz'].title,
    h1: KEYWORD_MAP['/jkssb-general-science-quiz'].h1,
    description: KEYWORD_MAP['/jkssb-general-science-quiz'].description,
    shortName: 'General Science',
    navAnchorText: 'JKSSB General Science Quiz',
    marksWeightage: '10–15 Marks Weightage',
    intro:
      'Test your scientific concepts with 1,004+ solved JKSSB general science quiz questions. Covers Newton’s Laws, Optics, Electricity, Chemical Reactions, Metals & Non-Metals, Human Nutrition, Vitamins, Communicable Diseases, and Environmental Ecology.',
  },
  accounting: {
    slug: 'jkssb-accountancy-mock-test',
    legacySlug: 'accountancy',
    categoryId: 'accounting',
    path: '/jkssb-accountancy-mock-test',
    title: KEYWORD_MAP['/jkssb-accountancy-mock-test'].title,
    h1: KEYWORD_MAP['/jkssb-accountancy-mock-test'].h1,
    description: KEYWORD_MAP['/jkssb-accountancy-mock-test'].description,
    shortName: 'Accountancy',
    navAnchorText: 'JKSSB Accountancy Mock Test',
    marksWeightage: '30 Marks Weightage',
    intro:
      'Ace the core 30-mark Finance section with 815+ high-yield questions in our JKSSB accountancy mock test. Practice Double Entry Bookkeeping, Accounting Equations, Journal, Ledger, Trial Balance, Bank Reconciliation Statement (BRS), Partnership Accounts, GST, and PFMS.',
  },
  grammar: {
    slug: 'jkssb-general-english-quiz',
    legacySlug: 'general-english',
    categoryId: 'grammar',
    path: '/jkssb-general-english-quiz',
    title: KEYWORD_MAP['/jkssb-general-english-quiz'].title,
    h1: KEYWORD_MAP['/jkssb-general-english-quiz'].h1,
    description: KEYWORD_MAP['/jkssb-general-english-quiz'].description,
    shortName: 'General English',
    navAnchorText: 'JKSSB General English Quiz',
    marksWeightage: '10 Marks Weightage',
    intro:
      'Boost your accuracy in the 10-mark English section with 433+ JKSSB general english quiz MCQs. Practice Tenses, Articles, Prepositions, Active & Passive Voice, Direct & Indirect Narration, Clauses, Synonyms, Antonyms, Idioms & Phrases, and Error Spotting.',
  },
  statistics: {
    slug: 'jkssb-statistics-quiz',
    legacySlug: 'statistics',
    categoryId: 'statistics',
    path: '/jkssb-statistics-quiz',
    title: KEYWORD_MAP['/jkssb-statistics-quiz'].title,
    h1: KEYWORD_MAP['/jkssb-statistics-quiz'].h1,
    description: KEYWORD_MAP['/jkssb-statistics-quiz'].description,
    shortName: 'Statistics',
    navAnchorText: 'JKSSB Statistics Quiz',
    marksWeightage: '10 Marks Weightage',
    intro:
      'Master all statistical concepts and numerical formulas with 372+ solved JKSSB statistics quiz questions. Covers Primary & Secondary Data, Measures of Central Tendency, Dispersion, Skewness, Correlation, Price Index Numbers, and Demography/Vital Statistics.',
  },
  math: {
    slug: 'jkssb-mathematics-quiz',
    legacySlug: 'mathematics',
    categoryId: 'math',
    path: '/jkssb-mathematics-quiz',
    title: KEYWORD_MAP['/jkssb-mathematics-quiz'].title,
    h1: KEYWORD_MAP['/jkssb-mathematics-quiz'].h1,
    description: KEYWORD_MAP['/jkssb-mathematics-quiz'].description,
    shortName: 'Mathematics',
    navAnchorText: 'JKSSB Mathematics Quiz',
    marksWeightage: '10 Marks Weightage',
    intro:
      'Sharpen your calculation speed with 305+ step-by-step solved JKSSB mathematics quiz questions. Practice Simple & Compound Interest, Linear Equations, Permutations & Combinations, Binomial Theorem, Set Theory, Relations & Functions, Matrices, Limits, and Probability.',
  },
  economics: {
    slug: 'jkssb-economics-quiz',
    legacySlug: 'economics',
    categoryId: 'economics',
    path: '/jkssb-economics-quiz',
    title: KEYWORD_MAP['/jkssb-economics-quiz'].title,
    h1: KEYWORD_MAP['/jkssb-economics-quiz'].h1,
    description: KEYWORD_MAP['/jkssb-economics-quiz'].description,
    shortName: 'Economics',
    navAnchorText: 'JKSSB Economics Quiz',
    marksWeightage: '10 Marks Weightage',
    intro:
      'Master microeconomics and Indian macroeconomics with 467+ solved JKSSB economics quiz questions. Covers Theory of Consumer Demand, Laws of Production, Market Structures, National Income Accounting (GDP, GNP, NNP), RBI Monetary Policy, Fiscal Policy, and Economic Reforms (1991).',
  },
  history: {
    slug: 'jkssb-modern-history-quiz',
    legacySlug: 'history',
    categoryId: 'history',
    path: '/jkssb-modern-history-quiz',
    title: KEYWORD_MAP['/jkssb-modern-history-quiz'].title,
    h1: KEYWORD_MAP['/jkssb-modern-history-quiz'].h1,
    description: KEYWORD_MAP['/jkssb-modern-history-quiz'].description,
    shortName: 'Modern History',
    navAnchorText: 'JKSSB Modern History Quiz',
    marksWeightage: 'High-Yield GK Section',
    intro:
      'Revise India’s struggle for independence with 216+ curated JKSSB modern history quiz questions. Covers the Revolt of 1857, Socio-Religious Reform Movements, Indian National Congress Sessions, Swadeshi Movement, Non-Cooperation, Civil Disobedience, Quit India Movement, and Cabinet Mission.',
  },
  current_affairs: {
    slug: 'jkssb-current-affairs-quiz',
    legacySlug: 'jk-current-affairs',
    categoryId: 'current_affairs',
    path: '/jkssb-current-affairs-quiz',
    title: KEYWORD_MAP['/jkssb-current-affairs-quiz'].title,
    h1: KEYWORD_MAP['/jkssb-current-affairs-quiz'].h1,
    description: KEYWORD_MAP['/jkssb-current-affairs-quiz'].description,
    shortName: 'JK & JKSSB Current Affairs',
    navAnchorText: 'JKSSB Current Affairs MCQ Quiz',
    marksWeightage: 'Daily & Monthly 2026 MCQs',
    intro:
      'Rank higher with our daily and monthly JKSSB current affairs MCQ quiz covering Jammu & Kashmir UT infrastructure (Chenab Rail Bridge, Anji Khad Bridge, Z-Morh & Zojila Tunnels), J&K GI-tagged products (Basohli Pashmina, Bhaderwah Rajmash, Ramban Sulai Honey, Mushqbudji Rice), J&K Budget, ISRO Missions, and Sports.',
  },
  jkpsi: {
    slug: 'jkpsi-sub-inspector-mock-test',
    legacySlug: 'jkpsi-syllabus-quiz',
    categoryId: 'jkpsi',
    path: '/jkpsi-sub-inspector-mock-test',
    title: KEYWORD_MAP['/jkpsi-sub-inspector-mock-test'].title,
    h1: KEYWORD_MAP['/jkpsi-sub-inspector-mock-test'].h1,
    description: KEYWORD_MAP['/jkpsi-sub-inspector-mock-test'].description,
    shortName: 'JKPSI Sub-Inspector',
    navAnchorText: 'JKPSI Sub-Inspector Mock Test (200 Marks)',
    marksWeightage: '100 Qs • 200 Marks (-0.50)',
    intro:
      'Prepare for the J&K Police Sub-Inspector (Home Department) written examination (Notification 02 of 2024) with our JKPSI mock test and 1,450+ curated MCQs across all 6 official sections: Reasoning (40M), General Awareness (40M), Quant (30M), English (30M), Mathematical Abilities (30M), and Computer Proficiency (30M).',
  },
};

export const MODE_SEO_MAP: Record<
  Exclude<StudyMode, 'quiz'>,
  { path: string; legacyPaths?: string[]; title: string; h1: string; description: string }
> = {
  mock: {
    path: '/jkssb-faa-mock-test',
    legacyPaths: ['/mock-tests'],
    title: KEYWORD_MAP['/jkssb-faa-mock-test'].title,
    h1: KEYWORD_MAP['/jkssb-faa-mock-test'].h1,
    description: KEYWORD_MAP['/jkssb-faa-mock-test'].description,
  },
  flip: {
    path: '/flashcards',
    title: KEYWORD_MAP['/flashcards'].title,
    h1: KEYWORD_MAP['/flashcards'].h1,
    description: KEYWORD_MAP['/flashcards'].description,
  },
  speed: {
    path: '/speed-rush',
    title: 'JKSSB Speed Rush 60s Quiz | Rapid Recall Practice MCQs',
    h1: 'JKSSB Speed Rush 60-Second Rapid Recall Quiz Challenge',
    description:
      'Test your reflex speed on JKSSB General Knowledge, Computer & Science MCQs in our 60-second Speed Rush challenge. Play free rapid quiz now!',
  },
  stats: {
    path: '/study-progress',
    title: 'JKSSB Study Progress & Analytics | Mock Test Scorecard',
    h1: 'JKSSB Exam Preparation Analytics & Mastery Progress Tracker',
    description:
      'Track your JKSSB FAA mock test online free accuracy, subject-wise mastery, daily study streaks & Leitner box progress. View your stats now!',
  },
  decks: {
    path: '/custom-decks',
    title: 'JKSSB Custom Question Decks | Create & Practice MCQs',
    h1: 'JKSSB Custom Question Bank & Study Deck Manager',
    description:
      'Create, import, export, and organize custom JKSSB account assistant practice questions and flashcard decks. Manage your study decks now!',
  },
  drive: {
    path: '/cloud-backup',
    title: 'JKSSB Cloud Backup & Sync | Save Mock Test Progress',
    h1: 'JKSSB Study Progress Cloud Backup & Google Drive Sync',
    description:
      'Back up and synchronize your JKSSB mock test scores, streaks, and custom question decks across devices with Google Drive. Sync your data now!',
  },
  chat: {
    path: '/ai-mentor',
    title: 'JKSSB AI Doubt Solver | Instant MCQ Explanations',
    h1: 'JKSSB AI Doubt Solver & Step-by-Step Exam Mentor',
    description:
      'Get instant step-by-step explanations for JKSSB Accountancy, Mathematics, Statistics & J&K GK questions. Ask your exam doubt free now!',
  },
  current_affairs: {
    path: '/current-affairs',
    legacyPaths: ['/jk-current-affairs', '/jkssb-current-affairs', '/jammu-kashmir-current-affairs'],
    title: KEYWORD_MAP['/current-affairs'].title,
    h1: KEYWORD_MAP['/current-affairs'].h1,
    description: KEYWORD_MAP['/current-affairs'].description,
  },
  calculator: {
    path: '/jkssb-negative-marking-calculator',
    title: KEYWORD_MAP['/jkssb-negative-marking-calculator'].title,
    h1: KEYWORD_MAP['/jkssb-negative-marking-calculator'].h1,
    description: KEYWORD_MAP['/jkssb-negative-marking-calculator'].description,
  },
  typing: {
    path: '/jkssb-typing-test',
    title: KEYWORD_MAP['/jkssb-typing-test'].title,
    h1: KEYWORD_MAP['/jkssb-typing-test'].h1,
    description: KEYWORD_MAP['/jkssb-typing-test'].description,
  },
  photo_resizer: {
    path: '/jkssb-photo-signature-resizer',
    legacyPaths: ['/photo-resizer', '/photo-signature-resizer'],
    title: KEYWORD_MAP['/jkssb-photo-signature-resizer'].title,
    h1: KEYWORD_MAP['/jkssb-photo-signature-resizer'].h1,
    description: KEYWORD_MAP['/jkssb-photo-signature-resizer'].description,
  },
};

export function resolveRouteFromLocation(
  pathname: string,
  search: string
): {
  mode: StudyMode;
  category: CategoryId | 'all';
  subTopic?: string;
  programmaticSlug?: string;
  landingPath?: string;
} {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const queryTopic = params.get('topic') as CategoryId | null;

  // 0. Check high-intent Exam & Track Landing Routes (AHTO, Stock Assistant, Notif 13/2025, Reasoning/Aptitude/DI)
  if (cleanPath === '/jkssb-ahto-mock-test' || cleanPath === '/ahto-mock-test') {
    return {
      mode: 'mock',
      category: 'cs',
      landingPath: '/jkssb-ahto-mock-test',
    };
  }
  if (cleanPath === '/jkssb-stock-assistant-mock-test' || cleanPath === '/stock-assistant-mock-test') {
    return {
      mode: 'mock',
      category: 'science',
      landingPath: '/jkssb-stock-assistant-mock-test',
    };
  }
  if (cleanPath === '/jkssb-notification-13-2025-mock-test' || cleanPath === '/notification-13-2025') {
    return {
      mode: 'mock',
      category: 'all',
      landingPath: '/jkssb-notification-13-2025-mock-test',
    };
  }
  if (cleanPath === '/jkssb-reasoning-aptitude-di-mcq') {
    return {
      mode: 'quiz',
      category: 'math',
      landingPath: '/jkssb-reasoning-aptitude-di-mcq',
    };
  }

  // 1. Check programmatic /questions/:slug routes
  if (cleanPath.startsWith('/questions/')) {
    const slug = cleanPath.replace('/questions/', '').trim();
    const prog = PROGRAMMATIC_QUESTION_ROUTES[slug];
    if (prog) {
      return {
        mode: 'quiz',
        category: prog.categoryId,
        subTopic: prog.subTopic,
        programmaticSlug: prog.slug,
      };
    }
  }

  if (cleanPath === '/jkssb-faa-mock-test' || cleanPath === '/mock-tests') {
    return { mode: 'mock', category: 'all' };
  }
  if (cleanPath === '/flashcards') {
    return { mode: 'flip', category: 'all' };
  }
  if (cleanPath === '/speed-rush') {
    return { mode: 'speed', category: 'all' };
  }
  if (cleanPath === '/study-progress') {
    return { mode: 'stats', category: 'all' };
  }
  if (cleanPath === '/custom-decks') {
    return { mode: 'decks', category: 'all' };
  }
  if (cleanPath === '/cloud-backup') {
    return { mode: 'drive', category: 'all' };
  }
  if (cleanPath === '/ai-mentor') {
    return { mode: 'chat', category: 'all' };
  }
  if (
    cleanPath === '/current-affairs' ||
    cleanPath === '/jk-current-affairs' ||
    cleanPath === '/jkssb-current-affairs' ||
    cleanPath === '/jammu-kashmir-current-affairs'
  ) {
    return { mode: 'current_affairs', category: 'current_affairs' };
  }
  if (cleanPath === '/jkssb-negative-marking-calculator' || cleanPath === '/calculator') {
    return { mode: 'calculator', category: 'all' };
  }
  if (cleanPath === '/jkssb-typing-test' || cleanPath === '/typing-test') {
    return { mode: 'typing', category: 'all' };
  }
  if (
    cleanPath === '/jkssb-photo-signature-resizer' ||
    cleanPath === '/photo-resizer' ||
    cleanPath === '/photo-signature-resizer'
  ) {
    return { mode: 'photo_resizer', category: 'all' };
  }

  // Match canonical top-level topic landing pages (/jkssb-general-knowledge-quiz, /jkssb-accountancy-mock-test, etc.)
  const rootSlug = cleanPath.replace(/^\//, '');
  for (const config of Object.values(TOPIC_SEO_MAP)) {
    if (config.categoryId !== 'all' && (config.slug === rootSlug || config.legacySlug === rootSlug)) {
      return { mode: 'quiz', category: config.categoryId };
    }
  }

  // Match legacy /quizzes/<slug> routes for full backward compatibility
  if (cleanPath.startsWith('/quizzes/')) {
    const slug = cleanPath.replace('/quizzes/', '').trim();
    for (const config of Object.values(TOPIC_SEO_MAP)) {
      if (config.slug === slug || config.legacySlug === slug || config.categoryId === slug) {
        return { mode: 'quiz', category: config.categoryId };
      }
    }
  }

  if (queryTopic && queryTopic in TOPIC_SEO_MAP) {
    return { mode: 'quiz', category: queryTopic };
  }

  return { mode: 'quiz', category: 'all' };
}

export interface CanonicalSEOResult {
  path: string;
  canonicalUrl: string;
  title: string;
  h1: string;
  description: string;
  keywords: string;
  ogImage: string;
  lastmod: string;
  topic: TopicSEOConfig;
  programmaticRoute?: ProgrammaticQuestionRoute;
}

export function getCanonicalSEO(
  mode: StudyMode,
  category: CategoryId | 'all',
  programmaticSlug?: string | null,
  landingPath?: string | null,
  originOverride?: string
): CanonicalSEOResult {
  const origin = getActiveOrigin(originOverride);

  if (landingPath && EXTRA_LANDING_PATHS[landingPath] && KEYWORD_MAP[landingPath]) {
    const extra = EXTRA_LANDING_PATHS[landingPath];
    const kwEntry = KEYWORD_MAP[landingPath];
    const baseTopic = TOPIC_SEO_MAP[extra.category] || TOPIC_SEO_MAP.all;
    return {
      path: landingPath,
      canonicalUrl: `${origin}${landingPath}`,
      title: kwEntry.title,
      h1: kwEntry.h1,
      description: kwEntry.description,
      keywords: [kwEntry.primary, ...kwEntry.secondary].join(', '),
      ogImage: `${origin}${kwEntry.ogImage}`,
      lastmod: kwEntry.lastmod || TODAY_ISO_DATE,
      topic: {
        ...baseTopic,
        path: landingPath,
        title: kwEntry.title,
        h1: kwEntry.h1,
        description: kwEntry.description,
        shortName: extra.shortName,
        marksWeightage: extra.marksWeightage,
        intro: extra.intro,
      },
    };
  }

  if (programmaticSlug && PROGRAMMATIC_QUESTION_ROUTES[programmaticSlug]) {
    const prog = PROGRAMMATIC_QUESTION_ROUTES[programmaticSlug];
    const baseTopic = TOPIC_SEO_MAP[prog.categoryId] || TOPIC_SEO_MAP.all;
    return {
      path: prog.path,
      canonicalUrl: `${origin}${prog.path}`,
      title: prog.title,
      h1: prog.h1,
      description: prog.description,
      keywords: [prog.primary, ...prog.secondary].join(', '),
      ogImage: `${origin}${prog.ogImage}`,
      lastmod: prog.lastmod,
      topic: {
        ...baseTopic,
        path: prog.path,
        title: prog.title,
        h1: prog.h1,
        description: prog.description,
        shortName: prog.subTopic,
      },
      programmaticRoute: prog,
    };
  }

  if (mode !== 'quiz') {
    const modeConfig = MODE_SEO_MAP[mode];
    const baseTopic = TOPIC_SEO_MAP[category] || TOPIC_SEO_MAP.all;
    const kwEntry = KEYWORD_MAP[modeConfig.path] || KEYWORD_MAP['/'];
    return {
      path: modeConfig.path,
      canonicalUrl: `${origin}${modeConfig.path}`,
      title: modeConfig.title,
      h1: modeConfig.h1,
      description: modeConfig.description,
      keywords: [kwEntry.primary, ...kwEntry.secondary].join(', '),
      ogImage: `${origin}${kwEntry.ogImage}`,
      lastmod: kwEntry.lastmod || TODAY_ISO_DATE,
      topic: baseTopic,
    };
  }

  const topic = TOPIC_SEO_MAP[category] || TOPIC_SEO_MAP.all;
  const kwEntry = KEYWORD_MAP[topic.path] || KEYWORD_MAP['/'];
  return {
    path: topic.path,
    canonicalUrl: `${origin}${topic.path}`,
    title: topic.title,
    h1: topic.h1,
    description: topic.description,
    keywords: [kwEntry.primary, ...kwEntry.secondary].join(', '),
    ogImage: `${origin}${kwEntry.ogImage}`,
    lastmod: kwEntry.lastmod || TODAY_ISO_DATE,
    topic,
  };
}
