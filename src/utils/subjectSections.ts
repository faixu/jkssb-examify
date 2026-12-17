import { CategoryId, Flashcard } from '../types';

export type SubjectTrackId = 'competitive' | 'subject_gk' | 'computer_fundamentals';

export interface SubjectTrackConfig {
  id: SubjectTrackId;
  title: string;
  subtitle: string;
  subSections: string[];
}

export const SUBJECT_TRACKS: SubjectTrackConfig[] = [
  {
    id: 'competitive',
    title: 'Competitive Exams MCQs',
    subtitle: 'Aptitude, English, Verbal & Non-Verbal Reasoning, GK, GS, DI, Banking & Current Affairs',
    subSections: [
      'Aptitude',
      'English',
      'Verbal Reasoning',
      'Non Verbal Reasoning',
      'General Knowledge(GK)',
      'General Science(GS)',
      'Data Interpretation(DI)',
      'Banking Awareness',
      'Current Affairs',
    ],
  },
  {
    id: 'subject_gk',
    title: 'Subject wise GK MCQs',
    subtitle: 'General Knowledge, State Wise GK, History, Geography, Physics, Chemistry, Biology & Environmental Science',
    subSections: [
      'General Knowledge(GK)',
      'State Wise GK',
      'History GK',
      'Geography GK',
      'Physics GK',
      'Chemistry GK',
      'Biology GK',
      'Environmental Science GK',
    ],
  },
  {
    id: 'computer_fundamentals',
    title: 'Computer Fundamental MCQs',
    subtitle: 'Computer Fundamentals, Microsoft Word, Microsoft Excel, MS Power Point & Operating System',
    subSections: [
      'Computer Fundamentals',
      'Microsoft Word',
      'Microsoft Excel',
      'MS Power Point',
      'Operating System',
    ],
  },
];

export const SUBJECT_TRACK_BY_ID: Record<SubjectTrackId, SubjectTrackConfig> = {
  competitive: SUBJECT_TRACKS[0],
  subject_gk: SUBJECT_TRACKS[1],
  computer_fundamentals: SUBJECT_TRACKS[2],
};

export function isSubjectTrackId(value: string): value is SubjectTrackId {
  return value === 'competitive' || value === 'subject_gk' || value === 'computer_fundamentals';
}

export function getSuggestedCategoryForTrack(
  trackId: SubjectTrackId,
  subSection?: string
): CategoryId | 'all' {
  if (trackId === 'computer_fundamentals') return 'cs';

  if (subSection) {
    switch (subSection) {
      case 'Aptitude':
      case 'Data Interpretation(DI)':
        return 'math';
      case 'English':
        return 'grammar';
      case 'Verbal Reasoning':
      case 'Non Verbal Reasoning':
        return 'jkpsi';
      case 'Banking Awareness':
        return 'economics';
      case 'Current Affairs':
        return 'current_affairs';
      case 'History GK':
        return 'history';
      case 'General Science(GS)':
      case 'Physics GK':
      case 'Chemistry GK':
      case 'Biology GK':
      case 'Environmental Science GK':
        return 'science';
      case 'General Knowledge(GK)':
      case 'State Wise GK':
      case 'Geography GK':
        return 'general';
    }
  }

  return trackId === 'subject_gk' ? 'general' : 'all';
}

const VERBAL_REASONING_REGEX =
  /\b(analogy|analogies|syllogism|blood relation|coding|decoding|coding-decoding|letter series|number series|missing number|odd one out|direction sense|venn diagram|ranking|left end|right end|conclusions|statements:|bodmas|replaces|if "\+"|if "\-"|alphabet)\b/i;

const NON_VERBAL_REGEX =
  /\b(non[- ]?verbal|mirror image|water image|paper folding|paper cutting|dice|cube|painted cube|folded quarter|embedded figure|counting triangles|counting squares|rotates 90°|geometric shape|symmetric)\b/i;

const DI_REGEX =
  /\b(data interpretation|di table|di bar|di pie|di line|di ratio|di profit|di missing|di comparison|di pass|pie chart|bar graph|central angle|histogram|percentage increase|monthly sale|expenditure of a family)\b/i;

const BANKING_REGEX =
  /\b(bank|banking|rbi|reserve bank|repo rate|reverse repo|crr|slr|msf|sdf|laf|nabard|sebi|npci|upi|imps|rtgs|neft|ifsc|dicgc|npa|basel|priority sector|psl|mpc|monetary policy|commercial bank|cheque|passbook|deposit insurance|kyc)\b/i;

const STATE_GK_REGEX =
  /\b(state wise|first linguistic state|longest coastline|floating national park|hornbill|bihu|kuchipudi|andhra|gujarat|manipur|nagaland|kerala|goa|telangana|uttar pradesh|assam|sikkim|maharashtra|tamil nadu|odisha|karnataka|rajasthan|j&k reorganisation|kishtwar|district|statehood|ut of j&k|jammu and kashmir|capital of)\b/i;

const GEOGRAPHY_REGEX =
  /\b(river|lake|mountain|pass|valley|glacier|plateau|island|ocean|continent|monsoon|climate|soil|crop|dam|hydroelectric|hydropower|tropic of cancer|latitude|longitude|strait|himalaya|jhelum|chenab|indus|ganga|brahmaputra|wular|dal lake|narmada|godavari|desert|volcano|physiography|banihal|zojila|pir panjal)\b/i;

const HISTORY_REGEX =
  /\b(1857|revolt|mughal|delhi sultanate|maratha|maurya|gupta|ashoka|akbar|aurangzeb|gandhi|nehru|subhas|congress|inc |swadeshi|non-cooperation|civil disobedience|dandi|quit india|rowlatt|jallianwala|bhagat singh|dogra|gulab singh|ranbir singh|hari singh|karkota|lalitaditya|utpala|shah mir|zain-ul-abidin|rajatarangini|treaty of amritsar|ancient|medieval|freedom struggle|viceroy|governor-general)\b/i;

const PHYSICS_REGEX =
  /\b(newton|force|mass|weight|velocity|acceleration|speed of light|momentum|gravity|gravitation|thermodynamics|ohm|voltage|current|ampere|resistance|watt|joule|circuit|lens|mirror|refraction|reflection|optics|prism|sound|frequency|hertz|wavelength|magnetic|electricity|energy|kinetic|potential|nuclear|pascal|archimedes|barometer|si unit)\b/i;

const CHEMISTRY_REGEX =
  /\b(atom|atomic|electron|proton|neutron|molecule|covalent|ionic|bond|periodic table|metal|non-metal|alloy|amalgam|acid|base|alkali|ph |oxidation|reduction|redox|chemical equation|catalyst|polymer|isotopes|valency|hydrocarbon|methane|carbon|sodium|potassium|mercury|bromine|chlorine|rusting|galvanization|bleaching|plaster of paris|baking soda)\b/i;

const BIOLOGY_REGEX =
  /\b(cell|mitochondri|ribosome|dna|rna|chromosome|gene|vitamin|scurvy|rickets|beriberi|night blindness|nyctalopia|disease|bacteria|virus|protozoa|fungus|malaria|tuberculosis|cholera|typhoid|diabetes|blood|hemoglobin|heart|kidney|liver|lung|brain|neuron|photosynthesis|chlorophyll|xylem|phloem|transpiration|stomata|respiration|enzyme|hormone|insulin|nutrition|vaccine)\b/i;

const ENV_SCI_REGEX =
  /\b(ecosystem|food chain|food web|trophic|10% law|lindeman|ozone|montreal protocol|greenhouse|global warming|kyoto|paris agreement|acid rain|smog|bod|eutrophication|pollution|cfc|biodiversity|biosphere|national park|wildlife sanctuary|ramsar|wetland|iucn|red data|endangered|conservation|ecology|mangrove|forest|biomass|renewable)\b/i;

const WORD_REGEX =
  /\b(ms word|microsoft word|docx|mail merge|thesaurus|ctrl \+ b|ctrl\+b|ctrl \+ i|ctrl \+ u|drop cap|header and footer|word processing|spell check|track changes|gutter margin|page orientation)\b/i;

const EXCEL_REGEX =
  /\b(ms excel|microsoft excel|xlsx|spreadsheet|workbook|worksheet|vlookup|hlookup|xlookup|trim|counta|countblank|sumif|pivot table|cell reference|formula bar|shift \+ f11|macro|conditional formatting|chart|gridlines)\b/i;

const PPT_REGEX =
  /\b(powerpoint|power point|ms powerpoint|pptx|slide show|slide sorter|slide master|transition|animation|shift \+ f5|\bf5\b.*slide|speaker notes|handout|presentation|stars and banners)\b/i;

const OS_REGEX =
  /\b(operating system|rtos|windows|linux|unix|ubuntu|macos|android|kernel|deadlock|coffman|semaphore|paging|virtual memory|thrashing|scheduling|multitasking|booting|bios|uefi|device driver|file system|ntfs|fat32|inode|shell|process|thread)\b/i;

/**
 * Matches cards belonging to a given Subject Track + optional Sub-Section.
 * Works over the entire deduplicated flashcard pool.
 */
export function filterCardsBySubjectTrack(
  cards: Flashcard[],
  trackId: SubjectTrackId,
  subSection?: string
): Flashcard[] {
  const activeSub = subSection && subSection !== 'All Topics' ? subSection : null;

  if (!activeSub) {
    // Track-level pool (all sub-sections combined)
    switch (trackId) {
      case 'competitive':
        return cards.filter((c) =>
          [
            'math',
            'grammar',
            'jkpsi',
            'general',
            'science',
            'economics',
            'current_affairs',
            'statistics',
          ].includes(c.categoryId)
        );
      case 'subject_gk':
        return cards.filter((c) =>
          ['general', 'history', 'science', 'current_affairs'].includes(c.categoryId)
        );
      case 'computer_fundamentals':
        return cards.filter((c) => c.categoryId === 'cs');
    }
  }

  const textOf = (c: Flashcard) =>
    `${c.sectionLabel || ''} ${c.tip || ''} ${c.question} ${c.answer} ${c.explanation || ''}`;

  switch (activeSub) {
    // --- Competitive Exams MCQs ---
    case 'Aptitude':
      return cards.filter(
        (c) =>
          c.categoryId === 'math' ||
          c.sectionLabel === 'Aptitude' ||
          c.sectionLabel === 'Quantitative Aptitude' ||
          (c.categoryId === 'jkpsi' &&
            /\b(percentage|ratio|profit|loss|interest|average|time & work|time and work|lcm|hcf|speed|mensuration|algebra|discount)\b/i.test(
              textOf(c)
            ))
      );

    case 'English':
      return cards.filter(
        (c) =>
          c.categoryId === 'grammar' ||
          (c.categoryId === 'jkpsi' &&
            /\b(Part D|English|synonym|antonym|narration|passive|preposition|idiom|article|tense)\b/i.test(
              textOf(c)
            ))
      );

    case 'Verbal Reasoning':
      return cards.filter(
        (c) =>
          !NON_VERBAL_REGEX.test(textOf(c)) &&
          (c.sectionLabel === 'General Intelligence & Reasoning' ||
            (c.categoryId === 'jkpsi' &&
              (c.tip?.includes('Part A') || VERBAL_REASONING_REGEX.test(textOf(c)))) ||
            VERBAL_REASONING_REGEX.test(textOf(c)))
      );

    case 'Non Verbal Reasoning':
      return cards.filter(
        (c) =>
          c.sectionLabel === 'Non Verbal Reasoning' || NON_VERBAL_REGEX.test(textOf(c))
      );

    case 'General Knowledge(GK)':
      return cards.filter((c) => c.categoryId === 'general' || c.categoryId === 'history');

    case 'General Science(GS)':
      return cards.filter((c) => c.categoryId === 'science');

    case 'Data Interpretation(DI)':
      return cards.filter(
        (c) =>
          c.sectionLabel === 'Data Interpretation (DI)' || DI_REGEX.test(textOf(c))
      );

    case 'Banking Awareness':
      return cards.filter(
        (c) =>
          c.sectionLabel === 'Banking Awareness' ||
          ((c.categoryId === 'economics' || c.categoryId === 'current_affairs' || c.categoryId === 'accounting') &&
            BANKING_REGEX.test(textOf(c)))
      );

    case 'Current Affairs':
      return cards.filter((c) => c.categoryId === 'current_affairs');

    // --- Subject wise GK MCQs ---
    case 'State Wise GK':
      return cards.filter(
        (c) =>
          c.sectionLabel === 'State Wise GK' ||
          ((c.categoryId === 'general' || c.categoryId === 'current_affairs') &&
            STATE_GK_REGEX.test(textOf(c)))
      );

    case 'History GK':
      return cards.filter(
        (c) =>
          c.categoryId === 'history' ||
          (c.categoryId === 'general' && HISTORY_REGEX.test(textOf(c)))
      );

    case 'Geography GK':
      return cards.filter(
        (c) =>
          (c.categoryId === 'general' || c.categoryId === 'science') &&
          GEOGRAPHY_REGEX.test(textOf(c))
      );

    case 'Physics GK':
      return cards.filter(
        (c) => c.categoryId === 'science' && PHYSICS_REGEX.test(textOf(c))
      );

    case 'Chemistry GK':
      return cards.filter(
        (c) => c.categoryId === 'science' && CHEMISTRY_REGEX.test(textOf(c))
      );

    case 'Biology GK':
      return cards.filter(
        (c) => c.categoryId === 'science' && BIOLOGY_REGEX.test(textOf(c))
      );

    case 'Environmental Science GK':
      return cards.filter(
        (c) =>
          (c.categoryId === 'science' || c.categoryId === 'general') &&
          ENV_SCI_REGEX.test(textOf(c))
      );

    // --- Computer Fundamental MCQs ---
    case 'Computer Fundamentals':
      return cards.filter(
        (c) =>
          c.categoryId === 'cs' &&
          !WORD_REGEX.test(textOf(c)) &&
          !EXCEL_REGEX.test(textOf(c)) &&
          !PPT_REGEX.test(textOf(c)) &&
          !OS_REGEX.test(textOf(c))
      );

    case 'Microsoft Word':
      return cards.filter((c) => c.categoryId === 'cs' && WORD_REGEX.test(textOf(c)));

    case 'Microsoft Excel':
      return cards.filter((c) => c.categoryId === 'cs' && EXCEL_REGEX.test(textOf(c)));

    case 'MS Power Point':
      return cards.filter((c) => c.categoryId === 'cs' && PPT_REGEX.test(textOf(c)));

    case 'Operating System':
      return cards.filter((c) => c.categoryId === 'cs' && OS_REGEX.test(textOf(c)));

    default:
      return cards;
  }
}
