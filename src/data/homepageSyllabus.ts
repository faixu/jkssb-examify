import { CategoryId, Flashcard } from '../types';
import { getFaaTaxonomyTag, SYLLABUS_TAXONOMY } from '../utils/faaTaxonomyEngine';
import { filterCardsBySubjectTrack } from '../utils/subjectSections';

export type HomepageSubjectGroup = 'core_faa' | 'aptitude_reasoning';

export interface HomepageSubSectionDef {
  title: string;
  faaSubTopic?: string;
  trackFilter?: {
    trackId: 'competitive' | 'subject_gk' | 'computer_fundamentals';
    subSection: string;
  };
  regex?: RegExp;
}

export interface HomepageSubjectDef {
  number: string; // '01' .. '10'
  title: string;
  shortTitle: string;
  marksBadge: string;
  group: HomepageSubjectGroup;
  highWeightage: boolean;
  categoryId: CategoryId;
  subSections: HomepageSubSectionDef[];
}

export const HOMEPAGE_SYLLABUS_SUBJECTS: HomepageSubjectDef[] = [
  {
    number: '01',
    title: 'General Knowledge (with special reference to J&K UT)',
    shortTitle: 'General Knowledge & J&K UT',
    marksBadge: '30 Marks • FAA',
    group: 'core_faa',
    highWeightage: true,
    categoryId: 'general',
    subSections: [
      { title: 'Current Events of National & International Importance', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][0] },
      { title: 'Political & Physical Divisions of World & India', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][1] },
      { title: 'Indian Culture, Heritage & Freedom Struggle', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][2] },
      { title: 'Transport & Communication in India', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][3] },
      { title: 'Demography — Census Features & Functions', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][4] },
      { title: 'Important Rivers & Lakes in India', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][5] },
      { title: 'Weather, Climate, Crops & Soils of India', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][6] },
      { title: 'Environment, Ecology & Bio-diversity', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][7] },
      { title: 'J&K UT History & Dogra Rule', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][8] },
      { title: 'J&K UT Economy, Horticulture & Hydropower', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][9] },
      { title: 'J&K UT Geography (Rivers, Lakes, Flora & Fauna)', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][10] },
      { title: 'J&K UT Heritage, GI Tags & Culture', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][11] },
      { title: 'J&K UT Tourist Destinations', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][12] },
      { title: 'J&K Reorganisation Act, 2019', faaSubTopic: SYLLABUS_TAXONOMY['General Knowledge with special reference to J&K UT'][13] },
    ],
  },
  {
    number: '02',
    title: 'Accountancy & Book Keeping',
    shortTitle: 'Accountancy & Book Keeping',
    marksBadge: '30 Marks • FAA',
    group: 'core_faa',
    highWeightage: true,
    categoryId: 'accounting',
    subSections: [
      { title: 'Introduction to Financial Accounting & Terms', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][0] },
      { title: 'Accounting Equation & Journal', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][1] },
      { title: 'Voucher Approach in Accounting', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][2] },
      { title: 'Bank Reconciliation Statement (BRS)', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][3] },
      { title: 'Financial Management & Statements', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][4] },
      { title: 'Partnership Accounts', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][5] },
      { title: 'Ledger Accounts & Double Entry Book Keeping', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][6] },
      { title: 'Cash Book & Financial Audit', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][7] },
      { title: 'Trial Balance & Rectification of Errors', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][9] },
      { title: 'Trading, Profit & Loss Account and Balance Sheet', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][11] },
      { title: 'Social Accounting, Social Audit & Single Entry', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][12] },
      { title: 'Public Financial Management System (PFMS)', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][13] },
      { title: 'Direct & Indirect Taxation (GST)', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][15] },
      { title: 'Cost Accounting & Budgetary Control', faaSubTopic: SYLLABUS_TAXONOMY['Accountancy and Book Keeping'][17] },
    ],
  },
  {
    number: '03',
    title: 'General English',
    shortTitle: 'General English',
    marksBadge: '10–24 Marks',
    group: 'core_faa',
    highWeightage: false,
    categoryId: 'grammar',
    subSections: [
      { title: 'Tenses & Verb Agreement', faaSubTopic: SYLLABUS_TAXONOMY['General English'][0] },
      { title: 'Rearranging Jumbled Sentences', faaSubTopic: SYLLABUS_TAXONOMY['General English'][1] },
      { title: 'Direct & Indirect Narration', faaSubTopic: SYLLABUS_TAXONOMY['General English'][2] },
      { title: 'Modals & Auxiliaries', faaSubTopic: SYLLABUS_TAXONOMY['General English'][3] },
      { title: 'Articles (A, An, The)', faaSubTopic: SYLLABUS_TAXONOMY['General English'][4] },
      { title: 'Reading Comprehension & Clauses', faaSubTopic: SYLLABUS_TAXONOMY['General English'][5] },
      { title: 'Synonyms & Antonyms', faaSubTopic: SYLLABUS_TAXONOMY['General English'][7] },
      { title: 'Pairs of Words (Homonyms / Homophones)', faaSubTopic: SYLLABUS_TAXONOMY['General English'][8] },
      { title: 'Idioms & Phrases', faaSubTopic: SYLLABUS_TAXONOMY['General English'][9] },
      { title: 'Uses of Prepositions', faaSubTopic: SYLLABUS_TAXONOMY['General English'][10] },
      { title: 'Active & Passive Voice', faaSubTopic: SYLLABUS_TAXONOMY['General English'][11] },
    ],
  },
  {
    number: '04',
    title: 'Statistics',
    shortTitle: 'Statistics',
    marksBadge: '10 Marks • FAA',
    group: 'core_faa',
    highWeightage: false,
    categoryId: 'statistics',
    subSections: [
      { title: 'Primary & Secondary Data Collection', faaSubTopic: SYLLABUS_TAXONOMY.Statistics[0] },
      { title: 'Preparation of Questionnaires', faaSubTopic: SYLLABUS_TAXONOMY.Statistics[2] },
      { title: 'Tabulation & Compilation of Data', faaSubTopic: SYLLABUS_TAXONOMY.Statistics[3] },
      { title: 'Measures of Central Tendency & Dispersion', faaSubTopic: SYLLABUS_TAXONOMY.Statistics[4] },
      { title: 'Theory of Probability', faaSubTopic: SYLLABUS_TAXONOMY.Statistics[5] },
      { title: 'Theory of Attributes', faaSubTopic: SYLLABUS_TAXONOMY.Statistics[6] },
      { title: 'Theory of Index Numbers (WPI & CPI)', faaSubTopic: SYLLABUS_TAXONOMY.Statistics[7] },
      { title: 'Demography & Vital Statistics', faaSubTopic: SYLLABUS_TAXONOMY.Statistics[9] },
    ],
  },
  {
    number: '05',
    title: 'Mathematics (Core FAA)',
    shortTitle: 'Mathematics (Core FAA)',
    marksBadge: '10 Marks • FAA',
    group: 'core_faa',
    highWeightage: false,
    categoryId: 'math',
    subSections: [
      { title: 'Simple & Compound Interest', faaSubTopic: SYLLABUS_TAXONOMY.Mathematics[0] },
      { title: 'Linear Equations with Two Variables', faaSubTopic: SYLLABUS_TAXONOMY.Mathematics[1] },
      { title: 'Permutations, Combinations & Binomial Theorem', faaSubTopic: SYLLABUS_TAXONOMY.Mathematics[2] },
      { title: 'Limits & Derivatives', faaSubTopic: SYLLABUS_TAXONOMY.Mathematics[3] },
      { title: 'Set Theory — Basic Concepts', faaSubTopic: SYLLABUS_TAXONOMY.Mathematics[4] },
      { title: 'Relations & Functions', faaSubTopic: SYLLABUS_TAXONOMY.Mathematics[5] },
      { title: 'Matrices & Determinants', faaSubTopic: SYLLABUS_TAXONOMY.Mathematics[6] },
      { title: 'Probability', faaSubTopic: SYLLABUS_TAXONOMY.Mathematics[7] },
      { title: 'Coordinate & 3D Geometry', faaSubTopic: SYLLABUS_TAXONOMY.Mathematics[8] },
      { title: 'Vectors', faaSubTopic: SYLLABUS_TAXONOMY.Mathematics[9] },
    ],
  },
  {
    number: '06',
    title: 'General Economics',
    shortTitle: 'General Economics',
    marksBadge: '10 Marks • FAA',
    group: 'core_faa',
    highWeightage: false,
    categoryId: 'economics',
    subSections: [
      { title: 'Introduction, Concepts & Principles', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][0] },
      { title: 'Fiscal & Monetary Policy', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][1] },
      { title: 'Consumer Demand & Indifference Curves', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][2] },
      { title: 'Demand Analysis & Elasticity', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][3] },
      { title: 'Factor Pricing & Ricardian Rent', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][4] },
      { title: 'Pricing Under Various Market Forms', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][5] },
      { title: 'Factors & Laws of Production', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][6] },
      { title: 'Economic Growth & Developing Economy', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][7] },
      { title: 'Planning vs Market Economy & Reforms (1991)', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][10] },
      { title: 'National Income (GDP, GNP, NNP)', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][11] },
      { title: 'Role of RBI & Banking Awareness', faaSubTopic: SYLLABUS_TAXONOMY['General Economics'][12] },
    ],
  },
  {
    number: '07',
    title: 'General Science',
    shortTitle: 'General Science',
    marksBadge: '10–15 Marks',
    group: 'core_faa',
    highWeightage: false,
    categoryId: 'science',
    subSections: [
      { title: "Newton's Laws, Mass, Weight & Motion", faaSubTopic: SYLLABUS_TAXONOMY['General Science'][0] },
      { title: 'Electric Current, Power, Energy & Voltage', faaSubTopic: SYLLABUS_TAXONOMY['General Science'][1] },
      { title: 'Chemical Equations & Types of Reactions', faaSubTopic: SYLLABUS_TAXONOMY['General Science'][2] },
      { title: 'Metals & Non-Metals Properties', faaSubTopic: SYLLABUS_TAXONOMY['General Science'][3] },
      { title: 'Conventional & Non-Conventional Energy', faaSubTopic: SYLLABUS_TAXONOMY['General Science'][4] },
      { title: 'Plant & Human Nutrition, Respiration', faaSubTopic: SYLLABUS_TAXONOMY['General Science'][5] },
      { title: 'Communicable & Non-Communicable Diseases', faaSubTopic: SYLLABUS_TAXONOMY['General Science'][6] },
      { title: 'Vitamins & Deficiency Diseases', faaSubTopic: SYLLABUS_TAXONOMY['General Science'][7] },
      { title: 'Ecosystem, Food Chains & Bio-diversity', faaSubTopic: SYLLABUS_TAXONOMY['General Science'][8] },
      { title: 'Environmental Pollution, Ozone & Greenhouse', faaSubTopic: SYLLABUS_TAXONOMY['General Science'][9] },
    ],
  },
  {
    number: '08',
    title: 'Knowledge of Computers',
    shortTitle: 'Knowledge of Computers',
    marksBadge: '10–30 Marks',
    group: 'core_faa',
    highWeightage: true,
    categoryId: 'cs',
    subSections: [
      { title: 'Computer Fundamentals & Generations', trackFilter: { trackId: 'computer_fundamentals', subSection: 'Computer Fundamentals' } },
      { title: 'Hardware, CPU, Memory & I/O Devices', faaSubTopic: SYLLABUS_TAXONOMY['Knowledge of Computers'][9 - 1] },
      { title: 'Microsoft Word (Shortcuts & Formatting)', trackFilter: { trackId: 'computer_fundamentals', subSection: 'Microsoft Word' } },
      { title: 'Microsoft Excel (Formulas & Pivot)', trackFilter: { trackId: 'computer_fundamentals', subSection: 'Microsoft Excel' } },
      { title: 'MS Power Point & Presentations', trackFilter: { trackId: 'computer_fundamentals', subSection: 'MS Power Point' } },
      { title: 'Operating System (Windows, Linux, Deadlocks)', trackFilter: { trackId: 'computer_fundamentals', subSection: 'Operating System' } },
      { title: 'Internet, Email Protocols & OSI Layers', faaSubTopic: SYLLABUS_TAXONOMY['Knowledge of Computers'][6] },
      { title: 'Computer Virus, Malware & Cyber Security', faaSubTopic: SYLLABUS_TAXONOMY['Knowledge of Computers'][7] },
      { title: 'Open Source Technologies & e-Governance', faaSubTopic: SYLLABUS_TAXONOMY['Knowledge of Computers'][9] },
    ],
  },
  {
    number: '09',
    title: 'Reasoning (Logical & Mental Ability)',
    shortTitle: 'Reasoning & Mental Ability',
    marksBadge: '20–24 Marks',
    group: 'aptitude_reasoning',
    highWeightage: true,
    categoryId: 'jkpsi',
    subSections: [
      { title: 'Verbal Reasoning (Analogies & Coding-Decoding)', trackFilter: { trackId: 'competitive', subSection: 'Verbal Reasoning' } },
      { title: 'Non Verbal Reasoning (Mirror, Dice & Cubes)', trackFilter: { trackId: 'competitive', subSection: 'Non Verbal Reasoning' } },
      { title: 'Number & Letter Series', regex: /\b(number series|letter series|missing number|next term)\b/i },
      { title: 'Blood Relations & Direction Sense', regex: /\b(blood relation|direction|north|south|east|west|father|sister|uncle)\b/i },
      { title: 'Syllogisms & Venn Diagrams', regex: /\b(syllogism|conclusions|statements:|venn diagram)\b/i },
      { title: 'Ranking, Order & Mathematical Operations', regex: /\b(ranking|left end|right end|bodmas|replaces|alphabet)\b/i },
    ],
  },
  {
    number: '10',
    title: 'Quantitative Mathematics',
    shortTitle: 'Quantitative Mathematics',
    marksBadge: '18–20 Marks',
    group: 'aptitude_reasoning',
    highWeightage: true,
    categoryId: 'math',
    subSections: [
      { title: 'Quantitative Aptitude (Full Pool)', trackFilter: { trackId: 'competitive', subSection: 'Aptitude' } },
      { title: 'Data Interpretation (Tables, Bar & Pie)', trackFilter: { trackId: 'competitive', subSection: 'Data Interpretation(DI)' } },
      { title: 'Percentages, Profit & Loss', regex: /\b(percent|%|profit|loss|discount|marked price|cost price)\b/i },
      { title: 'Ratio, Proportion & Partnership', regex: /\b(ratio|proportion|mean proportional|shares)\b/i },
      { title: 'Time, Work, Speed & Distance', regex: /\b(time|work|pipes|cistern|speed|train|km\/h|m\/s)\b/i },
      { title: 'Number System, LCM, HCF & Averages', regex: /\b(lcm|hcf|average|remainder|divisible|prime|consecutive)\b/i },
    ],
  },
];

export function matchQuestionsForHomepageSubSection(
  allCards: Flashcard[],
  subject: HomepageSubjectDef,
  subSection: HomepageSubSectionDef
): Flashcard[] {
  if (subSection.trackFilter) {
    const matched = filterCardsBySubjectTrack(
      allCards,
      subSection.trackFilter.trackId,
      subSection.trackFilter.subSection
    );
    if (matched.length > 0) return matched;
  }

  if (subSection.faaSubTopic) {
    const matched = allCards.filter(
      (c) =>
        (c.categoryId === subject.categoryId ||
          (subject.categoryId === 'general' &&
            (c.categoryId === 'history' || c.categoryId === 'current_affairs'))) &&
        getFaaTaxonomyTag(c).sub_topic === subSection.faaSubTopic
    );
    if (matched.length > 0) return matched;
  }

  if (subSection.regex) {
    const rx = subSection.regex;
    const pool =
      subject.number === '09'
        ? allCards.filter(
            (c) =>
              c.categoryId === 'jkpsi' ||
              c.sectionLabel === 'Non Verbal Reasoning' ||
              c.sectionLabel === 'General Intelligence & Reasoning'
          )
        : allCards.filter(
            (c) =>
              c.categoryId === 'math' ||
              c.categoryId === 'jkpsi' ||
              c.sectionLabel === 'Aptitude' ||
              c.sectionLabel === 'Quantitative Aptitude'
          );
    const matched = pool.filter((c) =>
      rx.test(`${c.question} ${c.answer} ${c.explanation || ''}`)
    );
    if (matched.length > 0) return matched;
  }

  // Fallback to subject's primary category
  return allCards.filter((c) => c.categoryId === subject.categoryId);
}
