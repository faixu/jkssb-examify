import { CategoryId, Flashcard } from '../types';

export interface FaaTaxonomyTag {
  subject: FaaSubjectName;
  sub_topic: string;
  slug: string;
}

export interface TaggedFaaMcq {
  id: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  subject: FaaSubjectName;
  sub_topic: string;
  slug: string;
}

/**
 * Exact hierarchical data mapping directly derived from the official
 * JKSSB Accounts Assistant (Finance) syllabus.
 */
export const SYLLABUS_TAXONOMY = {
  'General Knowledge with special reference to J&K UT': [
    'Current Events of National and International importance',
    'Political & Physical divisions of world & India',
    'Indian Culture, Heritage and Freedom Struggle/Movement',
    'Transport & Communication',
    'Demography - Census, its feature and functions',
    'Important Rivers & Lakes in India',
    'Weather, Climate, Crops, Means of Transport of India',
    'Environment, Ecology & Bio-diversity',
    'J&K UT - History',
    'J&K UT - Economy',
    'J&K UT - Geography (Weather, Climate, Crops, Rivers, Lakes, Flora, Fauna etc.)',
    'J&K UT - Heritage & Culture',
    'J&K UT - Important Tourist Destinations',
    'J&K Reorganisation Act, 2019',
  ],
  'Accountancy and Book Keeping': [
    'Introduction to Financial Accounting and its terms',
    'Accounting equation and Journal',
    'Voucher Approach in Accounting',
    'Bank Reconciliation Statement',
    'Financial Management/Statements',
    'Partnership Accounts',
    'Ledger Accounts',
    'Cash Book, Financial Audit',
    'Elements of Double entry Book Keeping',
    'Trial Balance',
    'Trading Account',
    'Profit Loss Account and Balance Sheet',
    'Concept of Social Accounting, Social Audit and cash based single entry system of accounting',
    'Public Financial Management System (PFMS)',
    'Indian Financial Management System',
    'Taxation, Tax Laws - Direct, Indirect',
    'Cost Management - Budgetary control',
    'Cost Accounting',
    'Developments in Accounting',
  ],
  'General English': [
    'Tenses',
    'Rearranging of jumbled sentences',
    'Narration',
    'Modals',
    'Articles',
    'Comprehension (Phrases, Pronouns, Homonyms/homophones)',
    'Clauses',
    'Synonyms and antonyms',
    'Pairs of words and their use in meaningful sentences',
    'Idioms and phrases',
    'Uses of Prepositions',
    'Active & Passive Voice',
  ],
  Statistics: [
    'Primary and secondary data',
    'Methods of collecting Primary and Secondary Data',
    'Preparation of questionnaires',
    'Tabulation and compilation of Data',
    'Measures of central Tendency',
    'Theory of Probability',
    'Theory of Attributes - Basic concepts and their applications',
    'Theory of Index Numbers (Tests of Index numbers - Wholesale and CPI)',
    'Demography - Census, its features and functions',
    'Vital Statistics (Fertility rates, reproduction rates, mortality)',
  ],
  Mathematics: [
    'Simple / Compound interest',
    'Linear equations with two variables',
    'Permutations / Combinations & Binomial Theorem',
    'Limits & Derivatives',
    'Set Theory - Basic Concepts and Applications',
    'Relations and Functions',
    'Matrices & Determinants',
    'Probability',
    'Coordinate & Three dimensional Geometry',
    'Vectors',
  ],
  'General Economics': [
    'Introduction of Economics - Basic concept and Principles',
    'Fiscal & Monetary Policy - Meaning, Scope and Methodology',
    'Theory of consumers demand using indifference curve technique',
    'Demand Analysis',
    'Factor Pricing - Marginal productivity Theory & Ricardian Theory of Rent',
    'Pricing under various forms of Market',
    'Factors of production & Laws of Production',
    'Concept of Economic Growth and its measurement',
    'Characteristics and problems of developing economy',
    'Planning vs Market Economy',
    'Economic Reforms in India',
    'Concept & Measurement of National Income',
    'Role of RBI',
  ],
  'General Science': [
    'Newtons Laws of Motion, Mass, Weight, Acceleration, Velocity, Speed',
    'Electric Current, Power, Energy, Voltage',
    'Chemical Equation, types',
    'Metals, Non-metals - Physical & Chemical properties',
    'Sources of energy (Conventional, Biomass, Wind, Non-conventional)',
    'Nutrition and its types, Respiration, Transportation in plants',
    'Communicable & Non-Communicable Diseases',
    'Vitamins - Diseases related to vitamin deficiency',
    'Ecosystem - Its components, Food chains and Food webs',
    'Environmental pollution, Ozone layer depletion, Green House Effect',
  ],
  'Knowledge of Computers': [
    'Basic Applications of Computer and its component',
    'Fundamentals of computer sciences',
    'Concept of Open Source Technologies',
    'Input & output Devices',
    'Operating system',
    'Knowledge of MS Word, MS Excel, MS Access, MS Powerpoint, PDF',
    'Internet and E-mail',
    'Concept of Computer Virus and Anti-Virus',
    'Hardware & Software (Processing system, CPU, Peripherals, Storage Media)',
    'Role of Information Technology in Governance',
  ],
} as const;

export type FaaSubjectName = keyof typeof SYLLABUS_TAXONOMY;

export const OFFICIAL_FAA_TAXONOMY = SYLLABUS_TAXONOMY;

/**
 * Bidirectional mapping between Official FAA Subject Names and App CategoryIds
 */
export const SUBJECT_TO_CATEGORY_ID: Record<FaaSubjectName, CategoryId> = {
  'General Knowledge with special reference to J&K UT': 'general',
  'Accountancy and Book Keeping': 'accounting',
  'General English': 'grammar',
  Statistics: 'statistics',
  Mathematics: 'math',
  'General Economics': 'economics',
  'General Science': 'science',
  'Knowledge of Computers': 'cs',
};

export const CATEGORY_ID_TO_SUBJECT: Partial<Record<CategoryId, FaaSubjectName>> = {
  general: 'General Knowledge with special reference to J&K UT',
  history: 'General Knowledge with special reference to J&K UT',
  current_affairs: 'General Knowledge with special reference to J&K UT',
  accounting: 'Accountancy and Book Keeping',
  grammar: 'General English',
  statistics: 'Statistics',
  math: 'Mathematics',
  economics: 'General Economics',
  science: 'General Science',
  cs: 'Knowledge of Computers',
};

/**
 * Generates a clean, URL-safe slug from any official sub-topic clause.
 */
export function toSubTopicSlug(subTopic: string): string {
  return subTopic
    .toLowerCase()
    .replace(/j&k/g, 'jk')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const JK_KEYWORDS_REGEX =
  /\b(j&k|jammu|kashmir|ladakh|srinagar|gulmarg|sonamarg|pahalgam|anantnag|baramulla|kathua|doda|kishtwar|reasi|rajouri|poonch|pulwama|shopian|kulgam|budgam|ganderbal|bandipora|kupwara|samba|udhampur|ramban|wular|dal lake|mansar|surinsar|pangong|jhelum|chenab|tawi|zanskar|shyok|karewa|dachigam|kazinag|hemis|hokersar|hygam|shallabugh|dogra|gulab singh|ranbir singh|pratap singh|hari singh|karkota|lalitaditya|utpala|avantivarman|lohara|shah mir|zain-ul-abidin|budshah|chak|rajatarangini|kalhana|nilamata|martand|shankaracharya|hari parbat|hazratbal|vaishno devi|amarnath|bahu fort|mubarak mandi|amar mahal|shalimar|nishat|chashme shahi|pari mahal|reorganisation act|reorganization act|article 370|article 35a|pashmina|kani shawl|papier|rouf|hafiza|bhand pather|kashmiri|wazwan|kangri|samovar|mushqbudji|kaladi|rajmash|sulai)\b/i;

/**
 * Deterministic rule-based curriculum tagger that maps any Flashcard/MCQ
 * strictly to one of the 8 official JKSSB Accounts Assistant (Finance) subjects
 * and its exact matching sub-topic clause from SYLLABUS_TAXONOMY.
 */
export function getFaaTaxonomyTag(card: Flashcard): FaaTaxonomyTag {
  const combinedText = `${card.question} ${card.answer} ${card.explanation || ''}`;
  const lower = combinedText.toLowerCase();

  // 1. Accountancy and Book Keeping
  if (card.categoryId === 'accounting') {
    const subject: FaaSubjectName = 'Accountancy and Book Keeping';
    let sub_topic = 'Introduction to Financial Accounting and its terms';

    if (/\b(pfms|public financial management system)\b/i.test(lower)) {
      sub_topic = 'Public Financial Management System (PFMS)';
    } else if (/\b(indian financial management|cga|comptroller|consolidated fund|public account|contingency fund)\b/i.test(lower)) {
      sub_topic = 'Indian Financial Management System';
    } else if (/\b(social accounting|social audit|single entry|incomplete records|statement of affairs)\b/i.test(lower)) {
      sub_topic = 'Concept of Social Accounting, Social Audit and cash based single entry system of accounting';
    } else if (/\b(bank reconciliation|brs|pass book|passbook|unpresented cheque|uncredited)\b/i.test(lower)) {
      sub_topic = 'Bank Reconciliation Statement';
    } else if (/\b(gst|goods and services tax|cgst|sgst|igst|income tax|direct tax|indirect tax|taxation|101st amendment|cess|tds)\b/i.test(lower)) {
      sub_topic = 'Taxation, Tax Laws - Direct, Indirect';
    } else if (/\b(partnership|goodwill|sacrificing ratio|gaining ratio|admission of a partner|retirement|dissolution|profit sharing|garner vs murray)\b/i.test(lower)) {
      sub_topic = 'Partnership Accounts';
    } else if (/\b(voucher|source document|debit note|credit note|pay-in-slip|invoice|cash memo)\b/i.test(lower)) {
      sub_topic = 'Voucher Approach in Accounting';
    } else if (/\b(trial balance|suspense account|arithmetical accuracy)\b/i.test(lower)) {
      sub_topic = 'Trial Balance';
    } else if (/\b(trading account|gross profit|gross loss|cost of goods sold|cogs|opening stock|closing stock|carriage inward)\b/i.test(lower)) {
      sub_topic = 'Trading Account';
    } else if (/\b(profit and loss|profit & loss|p&l|balance sheet|net profit|net loss|marshalling|contingent liabilit)\b/i.test(lower)) {
      sub_topic = 'Profit Loss Account and Balance Sheet';
    } else if (/\b(cash book|petty cash|imprest|contra entry|audit|auditing|vouching|internal check|internal control|sa 610|section 138)\b/i.test(lower)) {
      sub_topic = 'Cash Book, Financial Audit';
    } else if (/\b(budget|budgetary control|zero base|flexible budget|master budget|cash budget)\b/i.test(lower)) {
      sub_topic = 'Cost Management - Budgetary control';
    } else if (/\b(cost accounting|prime cost|overheads|cost sheet|marginal cost|break-even|fifo|lifo|eoq)\b/i.test(lower)) {
      sub_topic = 'Cost Accounting';
    } else if (/\b(ledger|posting|folio|balancing of account|principal book)\b/i.test(lower)) {
      sub_topic = 'Ledger Accounts';
    } else if (/\b(double entry|golden rules|personal account|real account|nominal account|luca pacioli|debit the receiver|debit what comes in|debit all expenses)\b/i.test(lower)) {
      sub_topic = 'Elements of Double entry Book Keeping';
    } else if (/\b(accounting equation|assets =|liabilities \+ capital|journal|journalising|narration|compound entry)\b/i.test(lower)) {
      sub_topic = 'Accounting equation and Journal';
    } else if (/\b(ifrs|ind as|human resource accounting|inflation accounting|environmental accounting|forensic accounting|blockchain)\b/i.test(lower)) {
      sub_topic = 'Developments in Accounting';
    } else if (/\b(financial statement|financial management|working capital|ratio analysis|cash flow|fund flow)\b/i.test(lower)) {
      sub_topic = 'Financial Management/Statements';
    }

    return { subject, sub_topic, slug: toSubTopicSlug(sub_topic) };
  }

  // 2. General English
  if (card.categoryId === 'grammar') {
    const subject: FaaSubjectName = 'General English';
    let sub_topic = 'Comprehension (Phrases, Pronouns, Homonyms/homophones)';

    if (/\b(passive voice|active voice|passive form|active form)\b/i.test(lower)) {
      sub_topic = 'Active & Passive Voice';
    } else if (/\b(indirect speech|direct speech|narration|reported speech)\b/i.test(lower)) {
      sub_topic = 'Narration';
    } else if (/\b(preposition|senior to|junior to|prefer to|fond of|abide by|accused of|comprise)\b/i.test(lower)) {
      sub_topic = 'Uses of Prepositions';
    } else if (/\b(idiom|proverb|burn the midnight oil|apple of discord|once in a blue moon|spill the beans|phrase)\b/i.test(lower)) {
      sub_topic = 'Idioms and phrases';
    } else if (/\b(synonym|antonym|nearest in meaning|opposite in meaning)\b/i.test(lower)) {
      sub_topic = 'Synonyms and antonyms';
    } else if (/\b(article|'a'|'an'|'the'|definite article|indefinite article)\b/i.test(lower)) {
      sub_topic = 'Articles';
    } else if (/\b(modal|can|could|may|might|must|shall|should|ought to|need not|dare)\b/i.test(lower)) {
      sub_topic = 'Modals';
    } else if (/\b(tense|present perfect|past continuous|past perfect|future continuous|present simple|since|for)\b/i.test(lower)) {
      sub_topic = 'Tenses';
    } else if (/\b(clause|subordinate clause|noun clause|adjective clause|adverb clause|relative clause|conditional)\b/i.test(lower)) {
      sub_topic = 'Clauses';
    } else if (/\b(jumbled|rearrange|para-jumble|pqrs|correct sequence|sentence arrangement)\b/i.test(lower)) {
      sub_topic = 'Rearranging of jumbled sentences';
    } else if (/\b(pair of words|homonym|homophone|confusing words|accept\/except|affect\/effect|stationary\/stationery|principal\/principle)\b/i.test(lower)) {
      sub_topic = 'Pairs of words and their use in meaningful sentences';
    }

    return { subject, sub_topic, slug: toSubTopicSlug(sub_topic) };
  }

  // 3. Statistics
  if (card.categoryId === 'statistics') {
    const subject: FaaSubjectName = 'Statistics';
    let sub_topic = 'Measures of central Tendency';

    if (/\b(index number|laspeyres|paasche|fisher|time reversal|factor reversal|wholesale price index|wpi|cpi|consumer price index|base year)\b/i.test(lower)) {
      sub_topic = 'Theory of Index Numbers (Tests of Index numbers - Wholesale and CPI)';
    } else if (/\b(vital statistics|fertility|mortality|crude birth rate|cbr|cdr|infant mortality|imr|net reproduction rate|nrr|grr|total fertility|life table)\b/i.test(lower)) {
      sub_topic = 'Vital Statistics (Fertility rates, reproduction rates, mortality)';
    } else if (/\b(census|demograph|sex ratio|literacy rate|population density|decadal growth|registrar general|2011 census)\b/i.test(lower)) {
      sub_topic = 'Demography - Census, its features and functions';
    } else if (/\b(attribute|yule|dichotomous|manifold|contingency table|association of attributes|consistence of data)\b/i.test(lower)) {
      sub_topic = 'Theory of Attributes - Basic concepts and their applications';
    } else if (/\b(questionnaire|schedule|pilot survey|open-ended|multiple choice questions in survey)\b/i.test(lower)) {
      sub_topic = 'Preparation of questionnaires';
    } else if (/\b(tabulation|stub|caption|headnote|footnote|frequency distribution|class interval|ogive|histogram|compilation)\b/i.test(lower)) {
      sub_topic = 'Tabulation and compilation of Data';
    } else if (/\b(enumerator|direct personal|indirect oral|mailed questionnaire|sample survey|sampling|snowball|stratified|quota)\b/i.test(lower)) {
      sub_topic = 'Methods of collecting Primary and Secondary Data';
    } else if (/\b(primary data|secondary data|unpublished sources|published sources|csos|nsso)\b/i.test(lower)) {
      sub_topic = 'Primary and secondary data';
    } else if (/\b(probability|bayes|random variable|binomial distribution|poisson|normal distribution|mutually exclusive|sample space)\b/i.test(lower)) {
      sub_topic = 'Theory of Probability';
    }

    return { subject, sub_topic, slug: toSubTopicSlug(sub_topic) };
  }

  // 4. Mathematics
  if (card.categoryId === 'math') {
    const subject: FaaSubjectName = 'Mathematics';
    let sub_topic = 'Simple / Compound interest';

    if (/\b(simple interest|compound interest|principal|rate per annum|compounded annually|ci - si)\b/i.test(lower)) {
      sub_topic = 'Simple / Compound interest';
    } else if (/\b(matrix|matrices|determinant|singular matrix|transpose|adjoint|inverse of a matrix|cramer|eigen|skew-symmetric)\b/i.test(lower)) {
      sub_topic = 'Matrices & Determinants';
    } else if (/\b(limit|derivative|differentiation|dy\/dx|chain rule|l'hospital|continuity|differentiable)\b/i.test(lower)) {
      sub_topic = 'Limits & Derivatives';
    } else if (/\b(permutation|combination|binomial theorem|factorial|ncr|npr|middle term|arrangements of the letters)\b/i.test(lower)) {
      sub_topic = 'Permutations / Combinations & Binomial Theorem';
    } else if (/\b(vector|dot product|cross product|scalar product|unit vector|collinear|projection of vector|position vector)\b/i.test(lower)) {
      sub_topic = 'Vectors';
    } else if (/\b(coordinate|3d|three dimensional|direction cosine|direction ratio|distance between two points|section formula|centroid|slope of line|plane)\b/i.test(lower)) {
      sub_topic = 'Coordinate & Three dimensional Geometry';
    } else if (/\b(relation|function|reflexive|symmetric|transitive|equivalence|bijective|one-one|onto|domain|range|co-domain)\b/i.test(lower)) {
      sub_topic = 'Relations and Functions';
    } else if (/\b(set|subset|power set|union|intersection|de morgan|venn diagram|empty set|null set|cardinality)\b/i.test(lower)) {
      sub_topic = 'Set Theory - Basic Concepts and Applications';
    } else if (/\b(probability|dice|coin|card|deck|conditional probability|bayes)\b/i.test(lower)) {
      sub_topic = 'Probability';
    } else if (/\b(linear equation|two variables|consistent|inconsistent|unique solution|infinitely many solutions|parallel lines)\b/i.test(lower)) {
      sub_topic = 'Linear equations with two variables';
    }

    return { subject, sub_topic, slug: toSubTopicSlug(sub_topic) };
  }

  // 5. General Economics
  if (card.categoryId === 'economics') {
    const subject: FaaSubjectName = 'General Economics';
    let sub_topic = 'Introduction of Economics - Basic concept and Principles';

    if (/\b(rbi|reserve bank|repo rate|reverse repo|crr|cash reserve ratio|slr|bank rate|open market operations|monetary policy committee|central bank)\b/i.test(lower)) {
      sub_topic = 'Role of RBI';
    } else if (/\b(national income|gdp|gnp|nnp|ndp|factor cost|market price|personal income|disposable income|value added|depreciation|nfia)\b/i.test(lower)) {
      sub_topic = 'Concept & Measurement of National Income';
    } else if (/\b(fiscal policy|monetary policy|fiscal deficit|primary deficit|revenue deficit|union budget|frbm|public debt|taxation policy)\b/i.test(lower)) {
      sub_topic = 'Fiscal & Monetary Policy - Meaning, Scope and Methodology';
    } else if (/\b(indifference curve|marginal rate of substitution|mrs|budget line|consumer equilibrium|ordinal utility)\b/i.test(lower)) {
      sub_topic = 'Theory of consumers demand using indifference curve technique';
    } else if (/\b(demand|elasticity of demand|giffen|law of demand|cross elasticity|income elasticity|demand curve)\b/i.test(lower)) {
      sub_topic = 'Demand Analysis';
    } else if (/\b(ricardian|rent|quasi-rent|marginal productivity|factor pricing|wage determination)\b/i.test(lower)) {
      sub_topic = 'Factor Pricing - Marginal productivity Theory & Ricardian Theory of Rent';
    } else if (/\b(monopoly|perfect competition|monopolistic competition|oligopoly|kinked demand|price discrimination|duopoly|cartel|market structure)\b/i.test(lower)) {
      sub_topic = 'Pricing under various forms of Market';
    } else if (/\b(law of variable proportions|returns to scale|production function|cobb-douglas|isoquant|factors of production|diminishing returns)\b/i.test(lower)) {
      sub_topic = 'Factors of production & Laws of Production';
    } else if (/\b(1991|lpg|liberalisation|privatisation|globalisation|economic reform|new economic policy|narasimham|manmohan)\b/i.test(lower)) {
      sub_topic = 'Economic Reforms in India';
    } else if (/\b(planning|five year plan|niti aayog|mixed economy|socialist|capitalist|market economy|mahalanobis|planning commission)\b/i.test(lower)) {
      sub_topic = 'Planning vs Market Economy';
    } else if (/\b(developing economy|disguised unemployment|vicious circle of poverty|underdeveloped|demographic transition|poverty line|gini|lorenz)\b/i.test(lower)) {
      sub_topic = 'Characteristics and problems of developing economy';
    } else if (/\b(economic growth|economic development|hdi|human development index|pqli|per capita income|harrod-domar|solow)\b/i.test(lower)) {
      sub_topic = 'Concept of Economic Growth and its measurement';
    }

    return { subject, sub_topic, slug: toSubTopicSlug(sub_topic) };
  }

  // 6. General Science
  if (card.categoryId === 'science') {
    const subject: FaaSubjectName = 'General Science';
    let sub_topic = 'Newtons Laws of Motion, Mass, Weight, Acceleration, Velocity, Speed';

    if (/\b(vitamin|scurvy|rickets|beriberi|night blindness|nyctalopia|pellagra|retinol|ascorbic|calciferol|tocopherol|phylloquinone|cobalamin)\b/i.test(lower)) {
      sub_topic = 'Vitamins - Diseases related to vitamin deficiency';
    } else if (/\b(disease|malaria|tuberculosis|cholera|typhoid|dengue|polio|rabies|aids|hiv|hepatitis|diabetes|cancer|protozoa|bacteria|virus|vaccine|communicable)\b/i.test(lower)) {
      sub_topic = 'Communicable & Non-Communicable Diseases';
    } else if (/\b(ozone|montreal protocol|greenhouse|global warming|kyoto|acid rain|smog|bod|eutrophication|pollution|cfc|carbon dioxide|methane)\b/i.test(lower)) {
      sub_topic = 'Environmental pollution, Ozone layer depletion, Green House Effect';
    } else if (/\b(ecosystem|trophic level|10% law|lindeman|food chain|food web|producer|decomposer|autotroph|biotic|abiotic|ecological pyramid)\b/i.test(lower)) {
      sub_topic = 'Ecosystem - Its components, Food chains and Food webs';
    } else if (/\b(photosynthesis|chlorophyll|xylem|phloem|transpiration|stomata|respiration|krebs|atp|glycolysis|nutrition|parasitic|saprophytic)\b/i.test(lower)) {
      sub_topic = 'Nutrition and its types, Respiration, Transportation in plants';
    } else if (/\b(solar|wind energy|biomass|biogas|tidal|geothermal|nuclear energy|fossil fuel|coal|petroleum|renewable|non-renewable|conventional)\b/i.test(lower)) {
      sub_topic = 'Sources of energy (Conventional, Biomass, Wind, Non-conventional)';
    } else if (/\b(metal|non-metal|alloy|amalgam|bauxite|hematite|galvanization|corrosion|malleab|ductil|reactivity series|sodium|potassium|mercury|bromine)\b/i.test(lower)) {
      sub_topic = 'Metals, Non-metals - Physical & Chemical properties';
    } else if (/\b(chemical equation|redox|oxidation|reduction|exothermic|endothermic|displacement reaction|combination reaction|decomposition|catalyst|ph )\b/i.test(lower)) {
      sub_topic = 'Chemical Equation, types';
    } else if (/\b(ohm|electric current|voltage|resistance|ampere|voltmeter|ammeter|watt|kilowatt|joule|fuse|resistor|coulomb|circuit)\b/i.test(lower)) {
      sub_topic = 'Electric Current, Power, Energy, Voltage';
    }

    return { subject, sub_topic, slug: toSubTopicSlug(sub_topic) };
  }

  // 7. Knowledge of Computers
  if (card.categoryId === 'cs') {
    const subject: FaaSubjectName = 'Knowledge of Computers';
    let sub_topic = 'Fundamentals of computer sciences';

    const validCsTopics = SYLLABUS_TAXONOMY['Knowledge of Computers'];
    const bracketMatch = card.tip?.match(/^\[([^\]]+)\]/);
    if (bracketMatch && (validCsTopics as readonly string[]).includes(bracketMatch[1])) {
      sub_topic = bracketMatch[1];
      return { subject, sub_topic, slug: toSubTopicSlug(sub_topic) };
    }

    if (/\b(ms word|ms excel|ms access|powerpoint|spreadsheet|workbook|worksheet|slide show|mail merge|pdf|portable document|shift \+ f11|shift \+ f5|ctrl \+|vlookup)\b/i.test(lower)) {
      sub_topic = 'Knowledge of MS Word, MS Excel, MS Access, MS Powerpoint, PDF';
    } else if (/\b(virus|antivirus|malware|trojan|worm|ransomware|spyware|phishing|firewall|keylogger|creeper|stuxnet)\b/i.test(lower)) {
      sub_topic = 'Concept of Computer Virus and Anti-Virus';
    } else if (/\b(input|output|scanner|ocr|omr|micr|barcode|printer|plotter|keyboard|mouse|joystick|trackball|monitor|vdu|touchscreen)\b/i.test(lower)) {
      sub_topic = 'Input & output Devices';
    } else if (/\b(operating system|windows|linux|unix|android|macos|kernel|deadlock|paging|virtual memory|scheduling|multitasking|booting|bios)\b/i.test(lower)) {
      sub_topic = 'Operating system';
    } else if (/\b(open source|gnu|gpl|apache|mozilla|libreoffice|ubuntu|source code)\b/i.test(lower)) {
      sub_topic = 'Concept of Open Source Technologies';
    } else if (/\b(internet|e-mail|email|smtp|pop3|imap|http|https|tcp\/ip|osi model|router|ip address|dns|url|browser|www|world wide web)\b/i.test(lower)) {
      sub_topic = 'Internet and E-mail';
    } else if (/\b(e-governance|digital india|umang|digilocker|aadhaar|csc|g2c|g2b|nic|swayam|information technology in governance)\b/i.test(lower)) {
      sub_topic = 'Role of Information Technology in Governance';
    } else if (/\b(cpu|alu|control unit|register|cache|sram|dram|ram|rom|eeprom|ssd|hdd|firmware|human-ware|humanware|motherboard|hardware|peripheral)\b/i.test(lower)) {
      sub_topic = 'Hardware & Software (Processing system, CPU, Peripherals, Storage Media)';
    } else if (/\b(generation of computer|vacuum tube|transistor|integrated circuit|microprocessor|abacus|charles babbage|turing|univac|eniac|edvac|siddhartha|param|microcomputer|minicomputer|mainframe|supercomputer|raspberry-pi|diligent|benefits of computer)\b/i.test(lower)) {
      sub_topic = 'Basic Applications of Computer and its component';
    }

    return { subject, sub_topic, slug: toSubTopicSlug(sub_topic) };
  }

  // 8. General Knowledge with special reference to J&K UT
  const subject: FaaSubjectName = 'General Knowledge with special reference to J&K UT';
  let sub_topic = 'Current Events of National and International importance';
  const isJkSpecific = JK_KEYWORDS_REGEX.test(combinedText);

  if (/\b(reorganisation act|reorganization act|section 13|section 57|section 3|section 4|section 9|31 october 2019|5 august 2019|14 parts, 103 sections|article 239a)\b/i.test(lower)) {
    sub_topic = 'J&K Reorganisation Act, 2019';
  } else if (isJkSpecific) {
    if (/\b(treaty of amritsar|gulab singh|ranbir singh|pratap singh|hari singh|dogra|karkota|lalitaditya|utpala|avantivarman|lohara|shah mir|zain-ul-abidin|budshah|chak|rajatarangini|kalhana|nilamata|instrument of accession|quit kashmir|sheikh abdullah|praja parishad|begar)\b/i.test(lower)) {
      sub_topic = 'J&K UT - History';
    } else if (/\b(rouf|hafiza|bhand pather|chakri|sufiana|pashmina|kani shawl|papier|kashmiri language|dogri|habba khatoon|lalleshwari|lal ded|nund rishi|sheikh noor|basohli painting|wazwan|kangri|samovar|losar|hemis festival|kheer bhawani)\b/i.test(lower)) {
      sub_topic = 'J&K UT - Heritage & Culture';
    } else if (/\b(martand|shankaracharya|hari parbat|hazratbal|vaishno devi|amarnath|bahu fort|mubarak mandi|amar mahal|shalimar|nishat|chashme shahi|pari mahal|gulmarg|sonamarg|pahalgam|patnitop|mansar|yusmarg|sinthan|gurez|bungus|tourist|shrined|temple|mosque|fort|garden)\b/i.test(lower)) {
      sub_topic = 'J&K UT - Important Tourist Destinations';
    } else if (/\b(hadp|budget|horticulture|handicraft|hydroelectric|hydropower|ratle|baglihar|salal|dul hasti|uri-ii|pakal dul|kiru|kwar|industrial|gi tag|saffron gi|economy|gsdp|bank|tourism sector|silk|sericulture|mineral|sapphire)\b/i.test(lower)) {
      sub_topic = 'J&K UT - Economy';
    } else {
      sub_topic = 'J&K UT - Geography (Weather, Climate, Crops, Rivers, Lakes, Flora, Fauna etc.)';
    }
  } else {
    if (/\b(1857|congress|inc|gandhi|nehru|subhas chandra bose|quit india|non-cooperation|civil disobedience|dandi|swadeshi|partition of bengal|rowlatt|jallianwala|bhagat singh|brahmo samaj|arya samaj|satya shodhak|governor-general|viceroy|freedom struggle|purna swaraj|cabinet mission|cripps|ajanta|ellora|bharatanatyam|kathak)\b/i.test(lower)) {
      sub_topic = 'Indian Culture, Heritage and Freedom Struggle/Movement';
    } else if (/\b(census|sex ratio|literacy|population density|demographic dividend|2011 census)\b/i.test(lower)) {
      sub_topic = 'Demography - Census, its feature and functions';
    } else if (/\b(national highway|nh-|golden quadrilateral|bharatmala|sagarmala|railway|vande bharat|port|airport|waterway|transport|communication|usbrl)\b/i.test(lower)) {
      sub_topic = 'Transport & Communication';
    } else if (/\b(ganga|brahmaputra|godavari|krishna|kaveri|narmada|tapi|mahanadi|chilika|sambhar|pulicat|vembanad|loktak|kolleru|river|lake|tributary|dam)\b/i.test(lower)) {
      sub_topic = 'Important Rivers & Lakes in India';
    } else if (/\b(monsoon|kharif|rabi|zaid|alluvial|black soil|regur|laterite|crop|climate|rainfall|el nino|western disturbance)\b/i.test(lower)) {
      sub_topic = 'Weather, Climate, Crops, Means of Transport of India';
    } else if (/\b(national park|wildlife sanctuary|biosphere reserve|ramsar|project tiger|project elephant|biodiversity|iucn|red data|endangered|wetland|mangrove|sundarbans|kaziranga|jim corbett)\b/i.test(lower)) {
      sub_topic = 'Environment, Ecology & Bio-diversity';
    } else if (/\b(tropic of cancer|standard meridian|himalaya|western ghats|eastern ghats|deccan|strait|pass|continent|ocean|latitude|longitude|border|radcliffe|mcmahon|durand|island|andaman|lakshadweep)\b/i.test(lower)) {
      sub_topic = 'Political & Physical divisions of world & India';
    } else {
      sub_topic = 'Current Events of National and International importance';
    }
  }

  return { subject, sub_topic, slug: toSubTopicSlug(sub_topic) };
}

/**
 * Formats a single Flashcard into the exact JKSSB Accounts Assistant (Finance)
 * tagged JSON schema (`id`, `question`, `options`, `answer`, `explanation`, `subject`, `sub_topic`, `slug`).
 */
export function classifyMcqWithFaaTaxonomy(card: Flashcard): TaggedFaaMcq {
  const tag = getFaaTaxonomyTag(card);
  return {
    id: card.id,
    question: card.question,
    options: card.options,
    answer: card.answer,
    explanation: card.explanation,
    subject: tag.subject,
    sub_topic: tag.sub_topic,
    slug: tag.slug,
  };
}

/**
 * Batch-tags an array of Flashcards with the official JKSSB Accounts Assistant (Finance) taxonomy.
 */
export function classifyMcqListWithFaaTaxonomy(cards: Flashcard[]): TaggedFaaMcq[] {
  return cards.map(classifyMcqWithFaaTaxonomy);
}
