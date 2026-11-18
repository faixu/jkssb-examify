import { Flashcard } from '../../types';
import { GENERAL_QUESTIONS } from './general';
import { HISTORY_QUESTIONS } from './history';
import { ECONOMICS_QUESTIONS } from './economics';
import { SCIENCE_QUESTIONS } from './science';
import { CURRENT_AFFAIRS_QUESTIONS } from './currentAffairs';
import { MATHEMATICS_QUESTIONS } from './math';
import { STATISTICS_QUESTIONS } from './statistics';
import { GRAMMAR_QUESTIONS } from './grammar';
import { CS_QUESTIONS } from './cs';
import { JKSSB_DEO_2025_PDF_QUESTIONS } from './jkssbDeo2025PdfQuestions';
import { JKSSB_JA_2024_PDF_QUESTIONS } from './jkssbJuniorAssistant2024PdfQuestions';

export type JkpsiSectionCode = 'all' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface JkpsiSyllabusSectionMeta {
  code: Exclude<JkpsiSectionCode, 'all'>;
  name: string;
  shortName: string;
  questions: number;
  marks: number;
  level: string;
  topics: string;
}

/**
 * Official JKSSB Sub-Inspector (Home Department / J&K Police) Syllabus Structure
 * Notification No. 02 of 2024 (Dated 22.11.2024 / Notice Dated 26.12.2024)
 * Total Questions: 100 | Total Marks: 200 (2 Marks each) | Negative Marking: -0.50 | Duration: 120 Mins
 */
export const JKPSI_OFFICIAL_SYLLABUS_PDF =
  '/assets/aistudio/Syllabus_SI_Home_Department_26122024_0a0b733b.pdf';

export const JKPSI_SYLLABUS_SECTIONS: JkpsiSyllabusSectionMeta[] = [
  {
    code: 'A',
    name: 'Part A: General Intelligence & Reasoning',
    shortName: 'A. Reasoning (40M)',
    questions: 20,
    marks: 40,
    level: 'Graduation Level',
    topics:
      'Semantic/Symbolic/Figural Analogy & Classification, Number & Figural Series, Coding & Decoding, Problem Solving, Blood Relations, Space Visualization, Venn Diagrams, Syllogistic Reasoning, Statement & Conclusion, Indexing, Address/Date/City Matching, Critical, Emotional & Social Intelligence.',
  },
  {
    code: 'B',
    name: 'Part B: General Awareness (India & J&K Special)',
    shortName: 'B. Gen Awareness (40M)',
    questions: 20,
    marks: 40,
    level: 'Graduation Level',
    topics:
      'History, Culture, Geography, Economics, General Policy (related to India with special reference to J&K), J&K Reorganisation Act 2019, Sports, Science, Scientific Research, People in News & Current Affairs.',
  },
  {
    code: 'C',
    name: 'Part C: Quantitative Aptitude',
    shortName: 'C. Quant Aptitude (30M)',
    questions: 15,
    marks: 30,
    level: '10th Standard Level',
    topics:
      'Whole Numbers, Decimals, Fractions, Number Relationships, Percentage, Ratio & Proportion, Square Roots, Averages, Simple & Compound Interest, Profit & Loss, Discount, Partnership Business, Mixture & Alligation, Time & Distance, Time & Work.',
  },
  {
    code: 'D',
    name: 'Part D: English Comprehension',
    shortName: 'D. English (30M)',
    questions: 15,
    marks: 30,
    level: 'Graduation Level',
    topics:
      'Vocabulary, Grammar, Sentence Structure, Synonyms/Homonyms, Antonyms, Spot the Error, Fill in the Blanks, Spellings, Idioms & Phrases, One Word Substitution, Sentence Improvement, Active/Passive Voice, Direct/Indirect Narration, Para-Jumbles, Cloze & Reading Comprehension.',
  },
  {
    code: 'E',
    name: 'Part E: Mathematical Abilities',
    shortName: 'E. Math & Stats (30M)',
    questions: 15,
    marks: 30,
    level: '10th Standard Level',
    topics:
      'Algebra (Identities, Elementary Surds, Graphs of Linear Equations), Geometry (Triangles, Centres, Congruence/Similarity, Circles, Chords, Tangents), Mensuration (2D & 3D Prism, Cone, Cylinder, Sphere, Hemisphere, Pyramid), Trigonometry (Ratios, Complementary Angles, Height & Distances), Statistics & Probability (Histogram, Bar/Pie Charts, Mean, Median, Mode, Standard Deviation, Simple Probabilities).',
  },
  {
    code: 'F',
    name: 'Part F: Computer Proficiency',
    shortName: 'F. Computers (30M)',
    questions: 15,
    marks: 30,
    level: '10th Standard Level',
    topics:
      'Computer Basics (CPU, I/O Devices, Memory Organization, Backup Devices, PORTs, Windows Explorer, Keyboard Shortcuts), Software (Windows OS, MS Word, MS Excel, PowerPoint), Internet & E-mails (Web Browsing, Downloading/Uploading, E-Banking), Networking & Cyber Security (Devices, Protocols, Hacking, Virus, Worms, Trojan & Preventive Measures).',
  },
];

/**
 * Core General Intelligence & Reasoning + Mensuration/Geometry/Trigonometry questions
 * supplementing the existing question bank for Part A and Part E of the JKPSI syllabus.
 */
const CORE_JKPSI_REASONING_AND_MATH_QUESTIONS: Flashcard[] = [
  {
    id: 'jkpsi-partA-core-1',
    categoryId: 'jkpsi',
    question:
      'In a certain code language, "SRINAGAR" is written as "TSJOBHBS". How is "JAMMU" written in that code language?',
    answer: 'KBNNV',
    options: ['KBNNV', 'KBMNV', 'IANNT', 'KCNNV'],
    explanation:
      'Each letter in the word is shifted one position forward (+1) in the English alphabet: J(+1)=K, A(+1)=B, M(+1)=N, M(+1)=N, U(+1)=V.',
    tip: '[Part A: Reasoning] Coding & Decoding (+1 Shift)',
    difficulty: 'beginner',
  },
  {
    id: 'jkpsi-partA-core-2',
    categoryId: 'jkpsi',
    question: 'Find the missing number in the series: 7, 15, 31, 63, 127, ?',
    answer: '255',
    options: ['253', '254', '255', '256'],
    explanation:
      'The pattern follows ×2 + 1 at each step: 7×2+1 = 15; 15×2+1 = 31; 31×2+1 = 63; 63×2+1 = 127; 127×2+1 = 255.',
    tip: '[Part A: Reasoning] Number Series (×2 + 1)',
    difficulty: 'beginner',
  },
  {
    id: 'jkpsi-partA-core-3',
    categoryId: 'jkpsi',
    question:
      'Statements: All rivers are lakes. Some lakes are oceans.\nConclusions:\nI. Some oceans are rivers.\nII. Some lakes are rivers.\nWhich of the conclusions logically follows?',
    answer: 'Only Conclusion II follows',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both I and II follow',
      'Neither I nor II follows',
    ],
    explanation:
      'Since all rivers are lakes, the intersection of lakes and rivers is non-empty, so "Some lakes are rivers" (II) definitely follows. There is no definite overlap between oceans and rivers, so (I) does not necessarily follow.',
    tip: '[Part A: Reasoning] Syllogistic Reasoning & Venn Diagrams',
    difficulty: 'intermediate',
  },
  {
    id: 'jkpsi-partA-core-4',
    categoryId: 'jkpsi',
    question:
      'Pointing to a photograph of a boy, Tariq said, "He is the son of the only son of my mother." How is Tariq related to that boy?',
    answer: 'Father',
    options: ['Brother', 'Uncle', 'Cousin', 'Father'],
    explanation:
      '"The only son of my mother" is Tariq himself. Therefore, the boy in the photograph is the son of Tariq, making Tariq his Father.',
    tip: '[Part A: Reasoning] Relationship Concepts (Blood Relations)',
    difficulty: 'beginner',
  },
  {
    id: 'jkpsi-partA-core-5',
    categoryId: 'jkpsi',
    question:
      'Select the related word pair from the given alternatives: Ornithology : Birds :: Seismology : ?',
    answer: 'Earthquakes',
    options: ['Insects', 'Fossils', 'Earthquakes', 'Volcanoes'],
    explanation:
      'Ornithology is the scientific study of birds; similarly, Seismology is the scientific study of earthquakes and seismic waves.',
    tip: '[Part A: Reasoning] Semantic Analogy',
    difficulty: 'beginner',
  },
  {
    id: 'jkpsi-partA-core-6',
    categoryId: 'jkpsi',
    question:
      'A police patrol van travels 12 km North, then turns East and travels 5 km. What is the shortest straight-line distance from the starting point?',
    answer: '13 km',
    options: ['11 km', '13 km', '15 km', '17 km'],
    explanation:
      'By Pythagoras theorem on the right-angled path: Distance = √(12² + 5²) = √(144 + 25) = √169 = 13 km.',
    tip: '[Part A: Reasoning] Spatial Orientation & Direction Sense',
    difficulty: 'beginner',
  },
  {
    id: 'jkpsi-partA-core-7',
    categoryId: 'jkpsi',
    question:
      'If "+" means "÷", "÷" means "−", "−" means "×", and "×" means "+", then what is the value of: 24 + 6 ÷ 2 − 4 × 8?',
    answer: '4',
    options: ['4', '8', '12', '0'],
    explanation:
      'Replacing the symbols according to the rule: 24 ÷ 6 − 2 × 4 + 8 = 4 − 8 + 8 = 4 (by BODMAS).',
    tip: '[Part A: Reasoning] Symbolic & Numerical Operations',
    difficulty: 'intermediate',
  },
  {
    id: 'jkpsi-partA-core-8',
    categoryId: 'jkpsi',
    question: 'Choose the odd one out from the following number-pairs: (4, 65), (5, 126), (6, 215), (7, 344)',
    answer: '(6, 215)',
    options: ['(4, 65)', '(5, 126)', '(6, 215)', '(7, 344)'],
    explanation:
      'In (4, 65), 4³ + 1 = 65; in (5, 126), 5³ + 1 = 126; in (7, 344), 7³ + 1 = 344. However, in (6, 215), 6³ − 1 = 215 instead of 217.',
    tip: '[Part A: Reasoning] Symbolic/Number Classification',
    difficulty: 'intermediate',
  },
  {
    id: 'jkpsi-partA-core-9',
    categoryId: 'jkpsi',
    question:
      'In a row of 45 cadets facing North,Danish is 18th from the left end. What is his position from the right end?',
    answer: '28th',
    options: ['26th', '27th', '28th', '29th'],
    explanation:
      'Position from right = (Total − Position from left) + 1 = (45 − 18) + 1 = 28th.',
    tip: '[Part A: Reasoning] Arithmetical Reasoning & Ranking',
    difficulty: 'beginner',
  },
  {
    id: 'jkpsi-partA-core-10',
    categoryId: 'jkpsi',
    question: 'Complete the letter-cluster series: BDF, CFI, DHL, ?',
    answer: 'EJO',
    options: ['EJO', 'EJN', 'FKO', 'EJM'],
    explanation:
      '1st letters: B(+1)=C, C(+1)=D, D(+1)=E. 2nd letters: D(+2)=F, F(+2)=H, H(+2)=J. 3rd letters: F(+3)=I, I(+3)=L, L(+3)=O. Thus EJO.',
    tip: '[Part A: Reasoning] Alphabet & Symbolic Series',
    difficulty: 'intermediate',
  },
  {
    id: 'jkpsi-partE-core-1',
    categoryId: 'jkpsi',
    question:
      'In a circle of radius 10 cm, what is the length of a chord that is at a perpendicular distance of 6 cm from the centre of the circle?',
    answer: '16 cm',
    options: ['8 cm', '12 cm', '16 cm', '18 cm'],
    explanation:
      'The perpendicular from the centre bisects the chord. Half-chord = √(r² − d²) = √(10² − 6²) = √(100 − 36) = √64 = 8 cm. Full chord length = 2 × 8 = 16 cm.',
    tip: '[Part E: Mathematical Abilities] Geometry — Circle & Chords',
    difficulty: 'intermediate',
  },
  {
    id: 'jkpsi-partE-core-2',
    categoryId: 'jkpsi',
    question:
      'What is the curved surface area of a right circular cylinder whose base radius is 7 cm and height is 10 cm? (Take π = 22/7)',
    answer: '440 cm²',
    options: ['220 cm²', '440 cm²', '748 cm²', '1540 cm²'],
    explanation:
      'Curved Surface Area (CSA) of a right circular cylinder = 2πrh = 2 × (22/7) × 7 × 10 = 440 cm².',
    tip: '[Part E: Mathematical Abilities] Mensuration — Cylinder CSA = 2πrh',
    difficulty: 'beginner',
  },
  {
    id: 'jkpsi-partE-core-3',
    categoryId: 'jkpsi',
    question:
      'From a point on the ground 30 m away from the foot of a vertical tower, the angle of elevation of the top of the tower is 45°. What is the height of the tower?',
    answer: '30 m',
    options: ['15 m', '30 m', '30√3 m', '15√3 m'],
    explanation:
      'tan 45° = Height / Base = h / 30. Since tan 45° = 1, Height h = 30 m.',
    tip: '[Part E: Mathematical Abilities] Trigonometry — Height & Distances',
    difficulty: 'beginner',
  },
  {
    id: 'jkpsi-partE-core-4',
    categoryId: 'jkpsi',
    question:
      'In a triangle, the point of intersection of its three medians, which divides each median in the ratio 2:1, is called the:',
    answer: 'Centroid',
    options: ['Incentre', 'Circumcentre', 'Orthocentre', 'Centroid'],
    explanation:
      'The three medians of a triangle intersect at the Centroid, which divides each median in a 2:1 ratio from the vertex.',
    tip: '[Part E: Mathematical Abilities] Geometry — Triangle & Its Centres',
    difficulty: 'beginner',
  },
  {
    id: 'jkpsi-partE-core-5',
    categoryId: 'jkpsi',
    question:
      'If x + 1/x = 5, what is the value of x² + 1/x²?',
    answer: '23',
    options: ['23', '25', '27', '21'],
    explanation:
      'Using the algebraic identity (x + 1/x)² = x² + 1/x² + 2 => 5² = x² + 1/x² + 2 => x² + 1/x² = 25 − 2 = 23.',
    tip: '[Part E: Mathematical Abilities] School Algebra Identities',
    difficulty: 'beginner',
  },
];

function tagCardForJkpsi(card: Flashcard, sectionCode: Exclude<JkpsiSectionCode, 'all'>, sectionLabel: string): Flashcard {
  const cleanTip = card.tip ? card.tip.replace(/^\[Part [A-F]:[^\]]+\]\s*/, '') : '';
  return {
    ...card,
    id: `jkpsi-${sectionCode}-${card.id}`,
    categoryId: 'jkpsi',
    tip: cleanTip ? `[Part ${sectionCode}: ${sectionLabel}] ${cleanTip}` : `[Part ${sectionCode}: ${sectionLabel}] Official JKPSI Syllabus`,
  };
}

let cachedJkpsiBank: Flashcard[] | null = null;

/**
 * Builds the complete JKPSI Sub-Inspector (Home Department) Question Bank
 * mapped directly from the existing question bank on the website across all 6 official sections (Parts A to F).
 */
export function buildJkpsiQuestionBank(): Flashcard[] {
  if (cachedJkpsiBank) return cachedJkpsiBank;

  // --- PART A: General Intelligence & Reasoning (20 Questions / 40 Marks in exam) ---
  // Pull reasoning, series, coding, blood relation, direction, syllogism, analogy & mental ability questions from DEO 2025, JA 2024, and Math bank
  const reasoningRegex =
    /series|cod(e|ing)|analog|odd one|blood|relation|mother|father|sister|brother|direction|north|south|east|west|syllogism|statement|conclusion|venn|clock|calendar|ranking|row|arrangement|dice|cube|mirror|figure|pattern|sequence|missing|alpha|letter|logic|assert/i;

  const deoJaReasoning = [
    ...JKSSB_DEO_2025_PDF_QUESTIONS,
    ...JKSSB_JA_2024_PDF_QUESTIONS,
    ...MATHEMATICS_QUESTIONS,
  ].filter((q) => reasoningRegex.test(q.question) || reasoningRegex.test(q.explanation || ''));

  const partAQuestions: Flashcard[] = [
    ...CORE_JKPSI_REASONING_AND_MATH_QUESTIONS.filter((q) => q.id.startsWith('jkpsi-partA-')),
    ...deoJaReasoning.slice(0, 180).map((q) => tagCardForJkpsi(q, 'A', 'Reasoning')),
  ];

  // --- PART B: General Awareness (20 Questions / 40 Marks in exam) ---
  // History, Culture, Geography, Economics, General Policy (India with special reference to J&K), Sports, Science, Scientific Research, Current Affairs
  const partBSource = [
    ...GENERAL_QUESTIONS.slice(0, 260),
    ...HISTORY_QUESTIONS.slice(0, 120),
    ...ECONOMICS_QUESTIONS.slice(0, 80),
    ...SCIENCE_QUESTIONS.slice(0, 100),
    ...CURRENT_AFFAIRS_QUESTIONS.slice(0, 120),
  ];
  const partBQuestions: Flashcard[] = partBSource.map((q) =>
    tagCardForJkpsi(q, 'B', 'General Awareness')
  );

  // --- PART C: Quantitative Aptitude (15 Questions / 30 Marks in exam) ---
  // Whole numbers, decimals, fractions, Percentage, Ratio & Proportion, Square roots, Averages, SI/CI, Profit & Loss, Discount, Partnership, Mixture, Time & Distance, Time & Work
  const quantRegex =
    /interest|percent|%|ratio|proportion|average|profit|loss|discount|partner|mixture|alligation|time|work|speed|distance|train|boat|stream|fraction|decimal|root|number|sum|invest|cost price|selling price|salary|age/i;

  const quantMatched = MATHEMATICS_QUESTIONS.filter(
    (q) => quantRegex.test(q.question) || quantRegex.test(q.explanation || '')
  );
  const quantPool =
    quantMatched.length >= 120
      ? quantMatched.slice(0, 250)
      : MATHEMATICS_QUESTIONS.slice(0, 220);

  const partCQuestions: Flashcard[] = quantPool.map((q) =>
    tagCardForJkpsi(q, 'C', 'Quant Aptitude')
  );

  // --- PART D: English Comprehension (15 Questions / 30 Marks in exam) ---
  // Vocabulary, grammar, sentence structure, synonyms, antonyms, Spot the Error, Fill in the Blanks, Spellings, Idioms & Phrases, One word substitution, Active/Passive, Narration, Para-jumbles, Cloze/Comprehension
  const partDQuestions: Flashcard[] = GRAMMAR_QUESTIONS.slice(0, 300).map((q) =>
    tagCardForJkpsi(q, 'D', 'English Comprehension')
  );

  // --- PART E: Mathematical Abilities (15 Questions / 30 Marks in exam) ---
  // Algebra (identities, surds, linear equations), Geometry (triangles, circles, chords, tangents), Mensuration (2D/3D), Trigonometry, Statistics & Probability (Mean, Median, Mode, SD, Graphs, Probability)
  const mathAbilitiesRegex =
    /equation|linear|algebra|surd|triangle|circle|chord|tangent|angle|area|volume|perimeter|cylinder|cone|sphere|hemisphere|prism|pyramid|polygon|quadrilateral|sin|cos|tan|trigonometr|elevation|depression|probability|dice|card|coin|mean|median|mode|deviation|variance|histogram|bar|pie|graph|table|frequency/i;

  const algebraGeoTrigFromMath = MATHEMATICS_QUESTIONS.filter(
    (q) => mathAbilitiesRegex.test(q.question) || mathAbilitiesRegex.test(q.explanation || '')
  );
  const statsProbFromStats = STATISTICS_QUESTIONS.filter(
    (q) => mathAbilitiesRegex.test(q.question) || mathAbilitiesRegex.test(q.explanation || '')
  );

  const partEQuestions: Flashcard[] = [
    ...CORE_JKPSI_REASONING_AND_MATH_QUESTIONS.filter((q) => q.id.startsWith('jkpsi-partE-')),
    ...algebraGeoTrigFromMath.slice(0, 140).map((q) => tagCardForJkpsi(q, 'E', 'Mathematical Abilities')),
    ...(statsProbFromStats.length > 0 ? statsProbFromStats : STATISTICS_QUESTIONS)
      .slice(0, 140)
      .map((q) => tagCardForJkpsi(q, 'E', 'Mathematical Abilities')),
  ];

  // --- PART F: Computer Proficiency (15 Questions / 30 Marks in exam) ---
  // Computer Basics (CPU, I/O, Memory, Ports, Windows Explorer, Shortcuts), Software (Windows OS, MS Word, Excel, PowerPoint), Internet & Email, Networking & Cyber Security
  const partFQuestions: Flashcard[] = CS_QUESTIONS.slice(0, 300).map((q) =>
    tagCardForJkpsi(q, 'F', 'Computer Proficiency')
  );

  // Interleave questions across Parts A, B, C, D, E, F so default quizzes & flashcard sessions sample all 6 JKPSI sections evenly
  const buckets = [
    partAQuestions,
    partBQuestions,
    partCQuestions,
    partDQuestions,
    partEQuestions,
    partFQuestions,
  ];
  const maxLen = Math.max(...buckets.map((b) => b.length));
  const seenQuestions = new Set<string>();
  const combined: Flashcard[] = [];

  for (let i = 0; i < maxLen; i++) {
    for (const bucket of buckets) {
      if (i < bucket.length) {
        const item = bucket[i];
        const normKey = item.question
          .trim()
          .toLowerCase()
          .replace(/\s+/g, ' ')
          .replace(/[^a-z0-9 ]/g, '');
        if (!seenQuestions.has(normKey)) {
          seenQuestions.add(normKey);
          combined.push(item);
        }
      }
    }
  }

  cachedJkpsiBank = combined;
  return combined;
}

/**
 * Helper to identify which JKPSI Part (A-F) a JKPSI flashcard belongs to
 */
export function getJkpsiCardSection(card: Flashcard): Exclude<JkpsiSectionCode, 'all'> {
  if (card.id.startsWith('jkpsi-A-') || card.id.startsWith('jkpsi-partA-') || card.tip?.includes('[Part A:')) {
    return 'A';
  }
  if (card.id.startsWith('jkpsi-B-') || card.tip?.includes('[Part B:')) {
    return 'B';
  }
  if (card.id.startsWith('jkpsi-C-') || card.tip?.includes('[Part C:')) {
    return 'C';
  }
  if (card.id.startsWith('jkpsi-D-') || card.tip?.includes('[Part D:')) {
    return 'D';
  }
  if (card.id.startsWith('jkpsi-E-') || card.id.startsWith('jkpsi-partE-') || card.tip?.includes('[Part E:')) {
    return 'E';
  }
  return 'F';
}

/**
 * Generates an official 100-Question (200 Marks) JKPSI Sub-Inspector Mock Test
 * strictly following Notification 02 of 2024:
 * - Part A (Reasoning): 20 Qs
 * - Part B (General Awareness): 20 Qs
 * - Part C (Quant Aptitude): 15 Qs
 * - Part D (English Comprehension): 15 Qs
 * - Part E (Mathematical Abilities & Stats): 15 Qs
 * - Part F (Computer Proficiency): 15 Qs
 */
export function getJkpsiOfficial100MockQuestions(): Flashcard[] {
  const bank = buildJkpsiQuestionBank();
  const bySection: Record<Exclude<JkpsiSectionCode, 'all'>, Flashcard[]> = {
    A: [],
    B: [],
    C: [],
    D: [],
    E: [],
    F: [],
  };

  for (const card of bank) {
    const sec = getJkpsiCardSection(card);
    bySection[sec].push(card);
  }

  return [
    ...bySection.A.slice(0, 20),
    ...bySection.B.slice(0, 20),
    ...bySection.C.slice(0, 15),
    ...bySection.D.slice(0, 15),
    ...bySection.E.slice(0, 15),
    ...bySection.F.slice(0, 15),
  ];
}
