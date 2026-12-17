import { CategoryId } from '../types';
import {
  SYLLABUS_TAXONOMY,
  FaaSubjectName,
  SUBJECT_TO_CATEGORY_ID,
  toSubTopicSlug,
} from '../utils/faaTaxonomyEngine';

export interface RouteKeywordEntry {
  path: string;
  slug: string;
  primary: string;
  secondary: string[];
  h1: string;
  title: string;
  description: string;
  ogImage: string;
  lastmod: string;
  questionCount: number;
}

export interface ProgrammaticQuestionRoute {
  slug: string;
  path: string;
  categoryId: CategoryId;
  categorySlug: string;
  subjectName: string;
  subTopic: string;
  parentPath: string;
  parentTitle: string;
  primary: string;
  secondary: string[];
  h1: string;
  title: string;
  description: string;
  ogImage: string;
  lastmod: string;
  relatedSlugs: string[];
}

export const TODAY_ISO_DATE = new Date().toISOString().split('T')[0];

/**
 * Exact 17-route Keyword Map for De-Cannibalization (KD 25-40 target)
 */
export const KEYWORD_MAP: Record<string, RouteKeywordEntry> = {
  '/': {
    path: '/',
    slug: 'home',
    primary: 'JKSSB mock test free',
    secondary: [
      'JKSSB FAA mock test 2026',
      'JKSSB AHTO Notification 13/2025 mock test',
      'JKSSB Stock Assistant practice quiz',
      'JKSSB CBT exam simulator',
    ],
    h1: 'Free JKSSB Mock Tests & 6,290+ Solved Practice Questions (2026)',
    title: 'Flashmind Pro — Free JKSSB Mock Tests, FAA, AHTO & 6,290+ MCQs (2026)',
    description:
      'Practice free JKSSB CBT mock tests with 6,290+ solved MCQs, -0.25 negative marking analytics, AHTO & Stock Assistant Notification 13/2025 exams, J&K Current Affairs, and photo resizer.',
    ogImage: '/assets/og/home.svg',
    lastmod: TODAY_ISO_DATE,
    questionCount: 6290,
  },
  '/jkssb-ahto-mock-test': {
    path: '/jkssb-ahto-mock-test',
    slug: 'jkssb-ahto-mock-test',
    primary: 'JKSSB AHTO mock test 2026',
    secondary: [
      'JKSSB Assistant Handicrafts Training Officer syllabus',
      'JKSSB Advt 13 of 2025 AHTO mock test',
      'AHTO 120 marks exam pattern Computers 30 GK 24',
    ],
    h1: 'JKSSB AHTO Mock Test 2026 — Notification 13/2025 (120 Marks CBT)',
    title: 'JKSSB AHTO Mock Test 2026 | Advt 13/2025 Syllabus & 120-Q CBT',
    description:
      'Practice official Advt 13/2025 JKSSB AHTO mock tests (120 Marks, 2 Hours, -0.25 penalty): 30M Computers, 24M J&K GK, 24M English, 24M Verbal & Non-Verbal Reasoning, 18M Quant.',
    ogImage: '/assets/og/jkssb-ahto-mock-test.svg',
    lastmod: TODAY_ISO_DATE,
    questionCount: 640,
  },
  '/jkssb-stock-assistant-mock-test': {
    path: '/jkssb-stock-assistant-mock-test',
    slug: 'jkssb-stock-assistant-mock-test',
    primary: 'JKSSB Stock Assistant mock test',
    secondary: [
      'JKSSB Animal Husbandry Stock Assistant syllabus',
      'Stock Assistant 120 marks 50 GA Science MCQs',
      'JKSSB Sheep Husbandry Stock Assistant practice test',
    ],
    h1: 'JKSSB Stock Assistant Mock Test 2026 — 120 Marks OMR/CBT Simulator',
    title: 'JKSSB Stock Assistant Mock Test 2026 | 120-Q Animal Husbandry CBT',
    description:
      'Attempt JKSSB Stock Assistant mock tests (Animal & Sheep Husbandry, 120 Marks, -0.25 penalty): 50M General Awareness & Science, 30M English, 20M Math, and 20M Reasoning.',
    ogImage: '/assets/og/jkssb-stock-assistant-mock-test.svg',
    lastmod: TODAY_ISO_DATE,
    questionCount: 520,
  },
  '/jkssb-notification-13-2025-mock-test': {
    path: '/jkssb-notification-13-2025-mock-test',
    slug: 'jkssb-notification-13-2025-mock-test',
    primary: 'JKSSB Notification 13 of 2025 mock test',
    secondary: [
      'JKSSB Advt 13/2025 Annexures A to H mock test',
      'JKSSB Supervisor MVTA Fitter Mechanic CBT',
      'JKSSB 2026 academic calendar syllabus mock',
    ],
    h1: 'JKSSB Notification No. 13 of 2025 Mock Tests — Annexures A to H (2026)',
    title: 'JKSSB Notification 13 of 2025 Mock Tests | Annexures A–H CBT Series',
    description:
      'Complete CBT mock series for JKSSB Notification 13 of 2025 Annexures A–H: AHTO, Supervisor, MVTA, Fitter, Greaser Washer, Mechanic, Stores Officer & Upholster with -0.25 analytics.',
    ogImage: '/assets/og/jkssb-notification-13-2025-mock-test.svg',
    lastmod: TODAY_ISO_DATE,
    questionCount: 960,
  },
  '/jkssb-reasoning-aptitude-di-mcq': {
    path: '/jkssb-reasoning-aptitude-di-mcq',
    slug: 'jkssb-reasoning-aptitude-di-mcq',
    primary: 'JKSSB reasoning and aptitude MCQs',
    secondary: [
      'Verbal and Non Verbal Reasoning MCQs',
      'Data Interpretation Banking Awareness MCQs',
      'Competitive Exams Aptitude Quiz 2026',
    ],
    h1: 'JKSSB Reasoning, Verbal, Non-Verbal, Aptitude & DI MCQs (2026)',
    title: 'JKSSB Reasoning, Verbal/Non-Verbal, DI & Aptitude MCQs | Flashmind Pro',
    description:
      'Practice solved Competitive Exam MCQs across Quantitative Aptitude, Verbal & Non-Verbal Reasoning, Data Interpretation (DI), and Banking Awareness for JKSSB & SSC exams.',
    ogImage: '/assets/og/jkssb-reasoning-aptitude-di-mcq.svg',
    lastmod: TODAY_ISO_DATE,
    questionCount: 680,
  },
  '/jkssb-faa-mock-test': {
    path: '/jkssb-faa-mock-test',
    slug: 'jkssb-faa-mock-test',
    primary: 'JKSSB FAA mock test 120 questions',
    secondary: [
      'JKSSB Finance Account Assistant test series',
      'FAA CBT practice test free',
      'JKSSB FAA previous year question paper',
    ],
    h1: 'JKSSB FAA Mock Test — Full 120-Question CBT Simulator (Free)',
    title: 'JKSSB FAA Mock Test 120 Questions | Free Finance Account Assistant CBT',
    description:
      'Practice full-length JKSSB FAA mock test 120 questions CBT exams with -0.25 negative marking, real OMR/CBT timer, section-wise analytics, and solved explanations.',
    ogImage: '/assets/og/jkssb-faa-mock-test.svg',
    lastmod: '2026-11-12',
    questionCount: 1200,
  },
  '/jkpsi-sub-inspector-mock-test': {
    path: '/jkpsi-sub-inspector-mock-test',
    slug: 'jkpsi-sub-inspector-mock-test',
    primary: 'JKPSI mock test',
    secondary: [
      'JK Police Sub Inspector practice set',
      'JKPSI 200 marks mock test',
      'JKSSB SI Home Department syllabus MCQs',
    ],
    h1: 'JKPSI Sub-Inspector Mock Test — 100 Qs, 200 Marks CBT Practice',
    title: 'JKPSI Mock Test 2026 | J&K Police Sub-Inspector 200-Mark CBT Practice',
    description:
      'Take the official pattern JKPSI mock test (100 Questions, 200 Marks, -0.50 negative marking) mapped to Notification 02 of 2024 across Reasoning, GK, Quant, English & Computers.',
    ogImage: '/assets/og/jkpsi-sub-inspector-mock-test.svg',
    lastmod: '2026-11-12',
    questionCount: 1450,
  },
  '/current-affairs': {
    path: '/current-affairs',
    slug: 'current-affairs',
    primary: 'JK current affairs 2026',
    secondary: [
      'Jammu Kashmir daily current affairs',
      'J&K monthly GK update',
      'J&K UT schemes and GI tags 2026',
    ],
    h1: 'J&K Current Affairs 2026 — Daily & Monthly Updates for JKSSB & JKPSC',
    title: 'JK Current Affairs 2026 | Daily & Monthly J&K UT GK Updates & PDF',
    description:
      'Stay ahead with daily JK current affairs 2026 covering J&K UT Budget, GI Tags (Basohli Pashmina, Mushqbudji Rice), Chenab Rail Bridge, Z-Morh Tunnel, HADP & National news.',
    ogImage: '/assets/og/current-affairs.svg',
    lastmod: TODAY_ISO_DATE,
    questionCount: 420,
  },
  '/jkssb-current-affairs-quiz': {
    path: '/jkssb-current-affairs-quiz',
    slug: 'jkssb-current-affairs-quiz',
    primary: 'JKSSB current affairs MCQ',
    secondary: [
      'J&K current affairs quiz 2026',
      'JKSSB GK current events test',
      'Jammu and Kashmir current affairs MCQs with answers',
    ],
    h1: 'JKSSB Current Affairs Quiz 2026 — Test Your J&K & National GK',
    title: 'JKSSB Current Affairs MCQ Quiz 2026 | Solved J&K & National GK Questions',
    description:
      'Practice 400+ high-yield JKSSB current affairs MCQ questions with detailed explanations on J&K infrastructure, hydropower projects, GI tags, awards, ISRO & sports.',
    ogImage: '/assets/og/jkssb-current-affairs-quiz.svg',
    lastmod: TODAY_ISO_DATE,
    questionCount: 420,
  },
  '/jkssb-general-knowledge-quiz': {
    path: '/jkssb-general-knowledge-quiz',
    slug: 'jkssb-general-knowledge-quiz',
    primary: 'JKSSB general knowledge quiz',
    secondary: [
      'J&K special GK MCQs',
      'J&K Reorganisation Act 2019 questions',
      'Jammu and Kashmir history and geography MCQs',
    ],
    h1: 'JKSSB General Knowledge Quiz — 1,284+ J&K Special GK MCQs',
    title: 'JKSSB General Knowledge Quiz | 1,284+ J&K Special GK & Reorganisation Act MCQs',
    description:
      'Master the 30-mark GK section with our JKSSB general knowledge quiz. Practice 1,284+ solved MCQs on J&K History, Rivers, Lakes, Ramsar Wetlands, Culture & Reorganisation Act 2019.',
    ogImage: '/assets/og/jkssb-general-knowledge-quiz.svg',
    lastmod: '2026-11-10',
    questionCount: 1284,
  },
  '/jkssb-accountancy-mock-test': {
    path: '/jkssb-accountancy-mock-test',
    slug: 'jkssb-accountancy-mock-test',
    primary: 'JKSSB accountancy mock test',
    secondary: [
      'JKSSB bookkeeping MCQs',
      'Account Assistant accounting questions',
      'JKSSB FAA accountancy practice set',
    ],
    h1: 'JKSSB Accountancy & Bookkeeping Mock Test — 815+ Solved MCQs',
    title: 'JKSSB Accountancy Mock Test | 815+ Solved Bookkeeping, BRS, GST & PFMS MCQs',
    description:
      'Ace the 30-mark Finance section with our JKSSB accountancy mock test. Practice 815+ solved MCQs on Double Entry Bookkeeping, Journal, Ledger, Trial Balance, BRS, Partnership, GST & PFMS.',
    ogImage: '/assets/og/jkssb-accountancy-mock-test.svg',
    lastmod: '2026-11-11',
    questionCount: 815,
  },
  '/jkssb-computer-applications-mcq': {
    path: '/jkssb-computer-applications-mcq',
    slug: 'jkssb-computer-applications-mcq',
    primary: 'JKSSB computer applications MCQ',
    secondary: [
      'JKSSB computer fundamentals quiz',
      'MS Office MCQs for JKSSB',
      'JKSSB Junior Assistant computer questions',
    ],
    h1: 'JKSSB Computer Applications MCQ — 1,210+ Questions with Explanations',
    title: 'JKSSB Computer Applications MCQ | 1,210+ MS Office, OS, DBMS & Hardware Quiz',
    description:
      'Score full marks in Computer Proficiency with 1,210+ solved JKSSB computer applications MCQ questions covering Hardware, CPU, Memory, MS Word, Excel, PowerPoint, OS, DBMS & Networking.',
    ogImage: '/assets/og/jkssb-computer-applications-mcq.svg',
    lastmod: '2026-11-12',
    questionCount: 1210,
  },
  '/jkssb-general-science-quiz': {
    path: '/jkssb-general-science-quiz',
    slug: 'jkssb-general-science-quiz',
    primary: 'JKSSB general science quiz',
    secondary: [
      'JKSSB physics chemistry biology MCQs',
      'general science for JKSSB FAA',
      'JKSSB environment and ecology MCQs',
    ],
    h1: 'JKSSB General Science Quiz — 1,004+ Physics, Chemistry & Biology MCQs',
    title: 'JKSSB General Science Quiz | 1,004+ Physics, Chemistry, Biology & Ecology MCQs',
    description:
      'Practice 1,004+ NCERT-aligned JKSSB general science quiz questions with answers on Mechanics, Electricity, Optics, Chemical Equations, Metals, Vitamins, Diseases & Ecosystems.',
    ogImage: '/assets/og/jkssb-general-science-quiz.svg',
    lastmod: '2026-11-10',
    questionCount: 1004,
  },
  '/jkssb-general-english-quiz': {
    path: '/jkssb-general-english-quiz',
    slug: 'jkssb-general-english-quiz',
    primary: 'JKSSB general english quiz',
    secondary: [
      'JKSSB grammar MCQs',
      'English comprehension for JKSSB',
      'active passive voice and narration MCQs JKSSB',
    ],
    h1: 'JKSSB General English Quiz — 433+ Grammar, Vocabulary & Comprehension MCQs',
    title: 'JKSSB General English Quiz | 433+ Grammar, Voice, Narration & Vocabulary MCQs',
    description:
      'Boost your score in the English section with 433+ solved JKSSB general english quiz questions on Tenses, Articles, Prepositions, Active/Passive Voice, Narration, Idioms & Synonyms.',
    ogImage: '/assets/og/jkssb-general-english-quiz.svg',
    lastmod: '2026-11-09',
    questionCount: 433,
  },
  '/jkssb-statistics-quiz': {
    path: '/jkssb-statistics-quiz',
    slug: 'jkssb-statistics-quiz',
    primary: 'JKSSB statistics quiz',
    secondary: [
      'JKSSB FAA statistics MCQs',
      'vital statistics index numbers JKSSB',
      'measures of central tendency and probability MCQs',
    ],
    h1: 'JKSSB Statistics & Probability Quiz — 372+ Solved MCQs',
    title: 'JKSSB Statistics Quiz | 372+ Central Tendency, Index Numbers & Demography MCQs',
    description:
      'Master numericals and formulas with 372+ solved JKSSB statistics quiz questions on Primary/Secondary Data, Mean/Median/Mode, Probability, Fisher Ideal Index, Census 2011 & Vital Statistics.',
    ogImage: '/assets/og/jkssb-statistics-quiz.svg',
    lastmod: '2026-11-09',
    questionCount: 372,
  },
  '/jkssb-mathematics-quiz': {
    path: '/jkssb-mathematics-quiz',
    slug: 'jkssb-mathematics-quiz',
    primary: 'JKSSB mathematics quiz',
    secondary: [
      'JKSSB quantitative aptitude MCQs',
      'math questions for JKSSB FAA',
      'set theory matrices and probability MCQs JKSSB',
    ],
    h1: 'JKSSB Mathematics & Quantitative Aptitude Quiz — 305+ MCQs',
    title: 'JKSSB Mathematics Quiz | 305+ Quantitative Aptitude, Matrices, Sets & Calculus MCQs',
    description:
      'Sharpen your calculation speed with 305+ step-by-step solved JKSSB mathematics quiz questions covering SI/CI, Linear Equations, Permutations, Set Theory, Matrices, Limits & Vectors.',
    ogImage: '/assets/og/jkssb-mathematics-quiz.svg',
    lastmod: '2026-11-09',
    questionCount: 305,
  },
  '/jkssb-economics-quiz': {
    path: '/jkssb-economics-quiz',
    slug: 'jkssb-economics-quiz',
    primary: 'JKSSB economics quiz',
    secondary: [
      'JKSSB fiscal policy RBI MCQs',
      'Indian economy questions JKSSB',
      'national income and demand analysis MCQs',
    ],
    h1: 'JKSSB General Economics Quiz — 467+ Macroeconomics & Policy MCQs',
    title: 'JKSSB Economics Quiz | 467+ National Income, RBI Policy, Fiscal Deficit & Demand MCQs',
    description:
      'Practice 467+ solved JKSSB economics quiz questions covering Microeconomics, Indifference Curves, Laws of Production, Market Structures, National Income (GDP/NNP), RBI Monetary Policy & Reforms.',
    ogImage: '/assets/og/jkssb-economics-quiz.svg',
    lastmod: '2026-11-10',
    questionCount: 467,
  },
  '/jkssb-modern-history-quiz': {
    path: '/jkssb-modern-history-quiz',
    slug: 'jkssb-modern-history-quiz',
    primary: 'JKSSB modern history quiz',
    secondary: [
      'Indian freedom struggle MCQs JKSSB',
      '1857 revolt INC sessions quiz',
      'Gandhian era movements MCQs with answers',
    ],
    h1: 'JKSSB Modern History & Freedom Struggle Quiz — 216+ MCQs',
    title: 'JKSSB Modern History Quiz | 216+ Indian Freedom Struggle, 1857 Revolt & INC MCQs',
    description:
      'Revise Indian Modern History with 216+ solved JKSSB modern history quiz questions covering Revolt of 1857, Socio-Religious Reforms, INC Sessions, Non-Cooperation, Dandi March & Quit India.',
    ogImage: '/assets/og/jkssb-modern-history-quiz.svg',
    lastmod: '2026-11-08',
    questionCount: 216,
  },
  '/jkssb-negative-marking-calculator': {
    path: '/jkssb-negative-marking-calculator',
    slug: 'jkssb-negative-marking-calculator',
    primary: 'JKSSB negative marking calculator',
    secondary: [
      'JKSSB 0.25 deduction calculator',
      'JKSSB net score predictor',
      'JKSSB category cutoff calculator',
    ],
    h1: 'JKSSB Negative Marking Calculator (-0.25 & -0.50) — Instant Net Score & Cutoff Predictor',
    title: 'JKSSB Negative Marking Calculator (-0.25 & -0.50) | Net Score & Safe Cutoff Predictor',
    description:
      'Use our free JKSSB negative marking calculator to compute your exact net score after -0.25 (FAA/Patwari) or -0.50 (JKPSI) deductions and compare against OM, RBA, SC, ST & EWS cutoffs.',
    ogImage: '/assets/og/jkssb-negative-marking-calculator.svg',
    lastmod: '2026-11-11',
    questionCount: 120,
  },
  '/jkssb-typing-test': {
    path: '/jkssb-typing-test',
    slug: 'jkssb-typing-test',
    primary: 'JKSSB typing test practice',
    secondary: [
      'JKSSB Junior Assistant typing test 35 WPM',
      'online typing speed test JKSSB',
      'JKSSB skill test accuracy calculator',
    ],
    h1: 'JKSSB Junior Assistant Typing Test — Free 35 WPM Practice with Live Accuracy',
    title: 'JKSSB Typing Test Practice Online | Junior Assistant 35 WPM & 90% Accuracy Simulator',
    description:
      'Practice official JKSSB typing test practice passages online with live Gross/Net WPM, 90% accuracy check, backspace counter, and 10-minute Junior Assistant skill test timer.',
    ogImage: '/assets/og/jkssb-typing-test.svg',
    lastmod: '2026-11-11',
    questionCount: 50,
  },
  '/flashcards': {
    path: '/flashcards',
    slug: 'flashcards',
    primary: 'JKSSB flashcards',
    secondary: [
      'JKSSB spaced repetition revision',
      'J&K GK flashcards online',
      'Leitner 5-box active recall JKSSB',
    ],
    h1: 'JKSSB Active Recall Flashcards — 5-Box Leitner Spaced Repetition System',
    title: 'JKSSB Flashcards Online Free | 5-Box Leitner Spaced Repetition Revision Decks',
    description:
      'Retain 90%+ of J&K GK dates, Reorganisation Act sections, Accountancy formulas, and Computer shortcuts with interactive JKSSB flashcards powered by 5-box Leitner spaced repetition.',
    ogImage: '/assets/og/flashcards.svg',
    lastmod: '2026-11-10',
    questionCount: 6290,
  },
  '/jkssb-photo-signature-resizer': {
    path: '/jkssb-photo-signature-resizer',
    slug: 'jkssb-photo-signature-resizer',
    primary: 'JKSSB photo and signature resizer',
    secondary: [
      'JKSSB photo size 20kb to 50kb',
      'JKSSB signature resizer 10kb to 20kb',
      'JKSSB exam form photo upload tool',
    ],
    h1: 'JKSSB Photo & Signature Resizer — Exam Form Upload Utility',
    title: 'JKSSB Photo & Signature Resizer (20-50 KB Photo, 10-20 KB Sign) | FlashMind',
    description:
      'Resize your JKSSB exam form photograph (JPG/JPEG, 20–50 KB, 3.5 × 4.5 cm) and signature (10–20 KB, 3.5 × 1.5 cm) accurately before uploading.',
    ogImage: '/assets/og/home.svg',
    lastmod: TODAY_ISO_DATE,
    questionCount: 6290,
  },
};

const CATEGORY_TO_PARENT_META: Record<
  CategoryId,
  { categorySlug: string; parentPath: string; parentTitle: string }
> = {
  general: {
    categorySlug: 'jk-gk',
    parentPath: '/jkssb-general-knowledge-quiz',
    parentTitle: 'JKSSB General Knowledge Quiz',
  },
  accounting: {
    categorySlug: 'accountancy',
    parentPath: '/jkssb-accountancy-mock-test',
    parentTitle: 'JKSSB Accountancy Mock Test',
  },
  cs: {
    categorySlug: 'computer-applications',
    parentPath: '/jkssb-computer-applications-mcq',
    parentTitle: 'JKSSB Computer Applications MCQ',
  },
  science: {
    categorySlug: 'general-science',
    parentPath: '/jkssb-general-science-quiz',
    parentTitle: 'JKSSB General Science Quiz',
  },
  grammar: {
    categorySlug: 'general-english',
    parentPath: '/jkssb-general-english-quiz',
    parentTitle: 'JKSSB General English Quiz',
  },
  statistics: {
    categorySlug: 'statistics',
    parentPath: '/jkssb-statistics-quiz',
    parentTitle: 'JKSSB Statistics Quiz',
  },
  math: {
    categorySlug: 'mathematics',
    parentPath: '/jkssb-mathematics-quiz',
    parentTitle: 'JKSSB Mathematics Quiz',
  },
  economics: {
    categorySlug: 'economics',
    parentPath: '/jkssb-economics-quiz',
    parentTitle: 'JKSSB General Economics Quiz',
  },
  history: {
    categorySlug: 'modern-history',
    parentPath: '/jkssb-modern-history-quiz',
    parentTitle: 'JKSSB Modern History Quiz',
  },
  current_affairs: {
    categorySlug: 'current-affairs',
    parentPath: '/jkssb-current-affairs-quiz',
    parentTitle: 'JKSSB Current Affairs Quiz',
  },
  jkpsi: {
    categorySlug: 'jkpsi',
    parentPath: '/jkpsi-sub-inspector-mock-test',
    parentTitle: 'JKPSI Sub-Inspector Mock Test',
  },
};

const EXTRA_PROGRAMMATIC_SUBTOPICS: Array<{
  categoryId: CategoryId;
  subjectName: string;
  subTopics: string[];
}> = [
  {
    categoryId: 'history',
    subjectName: 'Modern Indian History & Freedom Struggle',
    subTopics: [
      'Revolt of 1857 Causes and Leaders',
      'Socio-Religious Reform Movements in India',
      'Indian National Congress Sessions 1885 to 1947',
      'Partition of Bengal and Swadeshi Movement',
      'Gandhian Era Non-Cooperation and Civil Disobedience',
      'Quit India Movement and Cabinet Mission Plan',
      'Governor-Generals and Viceroys of India',
      'Dogra Rule and Treaty of Amritsar 1846',
    ],
  },
  {
    categoryId: 'current_affairs',
    subjectName: 'JK Current Affairs 2026 & National Updates',
    subTopics: [
      'JK Geographical Indication GI Tags 2026',
      'Chenab Rail Bridge and USBRL Connectivity Project',
      'Z-Morh and Zojila Strategic Tunnels in JK',
      'Holistic Agriculture Development Programme HADP JK',
      'JK UT Budget 2026 and Mission Youth Schemes',
      'Hydroelectric Power Projects on Chenab and Jhelum',
      'Ramsar Wetland Conservation Sites in Jammu and Kashmir',
      'ISRO Space Missions and National Awards 2026',
    ],
  },
  {
    categoryId: 'jkpsi',
    subjectName: 'JKPSI Sub-Inspector (Home Department)',
    subTopics: [
      'Part A General Intelligence and Reasoning',
      'Part B General Awareness and JK Special GK',
      'Part C Quantitative Aptitude and Arithmetic',
      'Part D English Comprehension and Grammar',
      'Part E Mathematical Abilities Geometry and Mensuration',
      'Part F Computer Proficiency and Cyber Security',
    ],
  },
  {
    categoryId: 'cs',
    subjectName: 'Computer Fundamentals & MS Office (AHTO 30-Mark Track)',
    subTopics: [
      'Computer Fundamentals Generations and Hardware',
      'Microsoft Word Shortcuts Formatting and Mail Merge',
      'Microsoft Excel Formulas VLOOKUP and Pivot Tables',
      'MS PowerPoint Slide Views Transitions and Shortcuts',
      'Operating System Process Scheduling and Memory Management',
    ],
  },
  {
    categoryId: 'science',
    subjectName: 'Subject-Wise GK & General Science (Stock Assistant Track)',
    subTopics: [
      'State Wise GK of India and Union Territories',
      'Physics GK Mechanics Optics and Electricity',
      'Chemistry GK Acids Bases Salts and Metals',
      'Biology GK Human Nutrition Vitamins and Diseases',
      'Environmental Science GK Ecosystems and Ramsar Sites',
    ],
  },
  {
    categoryId: 'math',
    subjectName: 'Competitive Exams Aptitude, Reasoning & Data Interpretation',
    subTopics: [
      'Verbal Reasoning Coding Decoding Analogies and Syllogisms',
      'Non Verbal Reasoning Mirror Images and Pattern Series',
      'Data Interpretation Bar Graphs Pie Charts and Tables',
      'Banking Awareness RBI Monetary Policy and Repo Rate',
    ],
  },
];

function buildProgrammaticRoutes(): Record<string, ProgrammaticQuestionRoute> {
  const routes: ProgrammaticQuestionRoute[] = [];

  // 1. All 98 official FAA Syllabus sub-topics from SYLLABUS_TAXONOMY
  (Object.keys(SYLLABUS_TAXONOMY) as FaaSubjectName[]).forEach((subjectName) => {
    const categoryId = SUBJECT_TO_CATEGORY_ID[subjectName];
    const parentMeta = CATEGORY_TO_PARENT_META[categoryId];
    const subTopics = SYLLABUS_TAXONOMY[subjectName];

    subTopics.forEach((subTopic) => {
      const subSlug = toSubTopicSlug(subTopic);
      const fullSlug = `${parentMeta.categorySlug}-${subSlug}`;
      const path = `/questions/${fullSlug}`;
      routes.push({
        slug: fullSlug,
        path,
        categoryId,
        categorySlug: parentMeta.categorySlug,
        subjectName,
        subTopic,
        parentPath: parentMeta.parentPath,
        parentTitle: parentMeta.parentTitle,
        primary: `${subTopic} JKSSB MCQ`,
        secondary: [
          `${subTopic} practice questions with answers`,
          `JKSSB ${subjectName} ${subTopic} quiz`,
          `${subTopic} notes and previous year MCQs`,
        ],
        h1: `${subTopic} — Solved JKSSB MCQs, Answer Key & Topic Notes`,
        title: `${subTopic} MCQs for JKSSB | Solved Questions & Explanation (${subjectName})`,
        description: `Practice 20+ solved JKSSB MCQs on ${subTopic} (${subjectName}) with detailed explanations, exam weightage, previous year trends, and revision notes.`,
        ogImage: `/assets/og/${parentMeta.parentPath.replace(/^\//, '')}.svg`,
        lastmod: '2026-11-12',
        relatedSlugs: [],
      });
    });
  });

  // 2. Additional Modern History, Current Affairs & JKPSI sub-topics (total > 120 programmatic pages)
  EXTRA_PROGRAMMATIC_SUBTOPICS.forEach((group) => {
    const parentMeta = CATEGORY_TO_PARENT_META[group.categoryId];
    group.subTopics.forEach((subTopic) => {
      const subSlug = toSubTopicSlug(subTopic);
      const fullSlug = `${parentMeta.categorySlug}-${subSlug}`;
      const path = `/questions/${fullSlug}`;
      routes.push({
        slug: fullSlug,
        path,
        categoryId: group.categoryId,
        categorySlug: parentMeta.categorySlug,
        subjectName: group.subjectName,
        subTopic,
        parentPath: parentMeta.parentPath,
        parentTitle: parentMeta.parentTitle,
        primary: `${subTopic} JKSSB MCQ`,
        secondary: [
          `${subTopic} solved questions`,
          `JKSSB ${subTopic} mock test`,
          `${subTopic} important MCQs PDF`,
        ],
        h1: `${subTopic} — Solved JKSSB MCQs, Answer Key & Topic Notes`,
        title: `${subTopic} MCQs for JKSSB | Solved Practice Questions & Notes`,
        description: `Master ${subTopic} (${group.subjectName}) with 20+ solved JKSSB multiple-choice questions, step-by-step explanations, and exam preparation tips.`,
        ogImage: `/assets/og/${parentMeta.parentPath.replace(/^\//, '')}.svg`,
        lastmod: group.categoryId === 'current_affairs' ? TODAY_ISO_DATE : '2026-11-12',
        relatedSlugs: [],
      });
    });
  });

  // Populate 3 sibling relatedSlugs for every programmatic route
  const byCategory: Record<string, ProgrammaticQuestionRoute[]> = {};
  routes.forEach((r) => {
    if (!byCategory[r.categoryId]) byCategory[r.categoryId] = [];
    byCategory[r.categoryId].push(r);
  });

  routes.forEach((r) => {
    const siblings = byCategory[r.categoryId] || [];
    const idx = siblings.findIndex((s) => s.slug === r.slug);
    const picked: string[] = [];
    for (let offset = 1; offset <= 3; offset++) {
      if (siblings.length > offset) {
        const candidate = siblings[(idx + offset) % siblings.length];
        if (candidate && candidate.slug !== r.slug) {
          picked.push(candidate.slug);
        }
      }
    }
    r.relatedSlugs = picked;
  });

  const map: Record<string, ProgrammaticQuestionRoute> = {};
  routes.forEach((r) => {
    map[r.slug] = r;
  });
  return map;
}

export const PROGRAMMATIC_QUESTION_ROUTES: Record<string, ProgrammaticQuestionRoute> =
  buildProgrammaticRoutes();

export const PROGRAMMATIC_ROUTES_LIST: ProgrammaticQuestionRoute[] = Object.values(
  PROGRAMMATIC_QUESTION_ROUTES
);

export function getProgrammaticRoutesByCategory(
  categoryId: CategoryId | 'all'
): ProgrammaticQuestionRoute[] {
  if (categoryId === 'all') {
    return PROGRAMMATIC_ROUTES_LIST.slice(0, 24);
  }
  return PROGRAMMATIC_ROUTES_LIST.filter((r) => r.categoryId === categoryId);
}
