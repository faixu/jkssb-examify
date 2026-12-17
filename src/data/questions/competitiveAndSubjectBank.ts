import { Flashcard } from '../../types';

/**
 * Curated Solved MCQ Bank covering:
 * - Non-Verbal Reasoning
 * - Data Interpretation (DI)
 * - Banking Awareness
 * - State-Wise GK (India & J&K UT)
 * - Verbal Reasoning / Stock Assistant Quantitative & Reasoning drills
 */
export const COMPETITIVE_AND_SUBJECT_QUESTIONS: Flashcard[] = [
  // =========================================================================
  // 1. NON-VERBAL REASONING (14 MCQs)
  // =========================================================================
  {
    id: 'nvr-1',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'If a mirror is placed on the right vertical line MN next to the word "JKSSB", what will be the exact mirror image sequence from left to right?',
    options: [
      'B (reversed), S (reversed), S (reversed), K (reversed), J (reversed)',
      'J (reversed), K (reversed), S (reversed), S (reversed), B (reversed)',
      'B, S, S, K, J (unreversed letters)',
      'JKSSB inverted upside down',
    ],
    answer: 'B (reversed), S (reversed), S (reversed), K (reversed), J (reversed)',
    explanation:
      'In a vertical mirror placed on the right, the order of letters reverses (last letter appears first) and each asymmetric letter flips horizontally (left-to-right).',
    tip: '[Non Verbal Reasoning] Vertical Mirror: Reverse order + Horizontal flip.',
    difficulty: 'beginner',
  },
  {
    id: 'nvr-2',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'Which capital English letters look identical to their original shape in a vertical mirror image?',
    options: ['A, H, I, M, O, T, U, V, W, X, Y', 'B, C, D, E, K', 'F, G, J, L, N', 'P, Q, R, S, Z'],
    answer: 'A, H, I, M, O, T, U, V, W, X, Y',
    explanation:
      'There are 11 capital letters with vertical line symmetry: A, H, I, M, O, T, U, V, W, X, and Y. Their vertical mirror image remains unchanged.',
    tip: '[Non Verbal Reasoning] 11 letters remain identical in a vertical mirror.',
    difficulty: 'beginner',
  },
  {
    id: 'nvr-3',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'In a water image (horizontal mirror placed at the bottom), which set of capital English letters remains completely unchanged?',
    options: ['B, C, D, E, H, I, K, O, X', 'A, M, T, U, V', 'L, N, P, R, S', 'G, J, Q, Y, Z'],
    answer: 'B, C, D, E, H, I, K, O, X',
    explanation:
      'Letters with a horizontal line of symmetry (B, C, D, E, H, I, K, O, X) appear identical when flipped top-to-bottom in a water image.',
    tip: '[Non Verbal Reasoning] Horizontal symmetry = identical Water Image.',
    difficulty: 'intermediate',
  },
  {
    id: 'nvr-4',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'A square sheet of paper is folded in half vertically, then folded in half horizontally, and a single circular hole is punched in the center of the folded quarter. When unfolded, how many circular holes will appear?',
    options: ['4', '2', '8', '1'],
    answer: '4',
    explanation:
      'Two perpendicular half-folds create 4 overlapping layers (2 × 2 = 4). Punching through all 4 layers produces 4 symmetrically arranged holes when unfolded.',
    tip: '[Non Verbal Reasoning] Paper Folding: Each fold doubles the layers.',
    difficulty: 'beginner',
  },
  {
    id: 'nvr-5',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'A standard die is thrown twice. In position 1, top = 3, front = 1, right = 5. In position 2, top = 3, front = 6, right = 2. Which number is opposite to face 1?',
    options: ['6', '2', '5', '4'],
    answer: '6',
    explanation:
      'Face 3 is on the top in both views. Keeping the common face (3) in the same position, front corresponds to front (1 opposite 6) and right corresponds to right (5 opposite 2).',
    tip: '[Non Verbal Reasoning] Common face at same spot -> matching faces are opposite.',
    difficulty: 'intermediate',
  },
  {
    id: 'nvr-6',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'A solid cube of side 4 cm is painted red on all 6 faces and then cut into 64 smaller cubes of side 1 cm each. How many smaller cubes have NO face painted at all?',
    options: ['8', '16', '24', '12'],
    answer: '8',
    explanation:
      'Here n = 4/1 = 4. Cubes with 0 painted faces lie strictly in the interior: (n − 2)³ = (4 − 2)³ = 2³ = 8 cubes.',
    tip: '[Non Verbal Reasoning] Unpainted cubes = (n - 2)^3.',
    difficulty: 'intermediate',
  },
  {
    id: 'nvr-7',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'For the same 4×4×4 painted cube cut into 64 unit cubes, how many smaller cubes have EXACTLY TWO faces painted?',
    options: ['24', '12', '8', '36'],
    answer: '24',
    explanation:
      'Cubes with 2 painted faces sit along the 12 edges (excluding corners): 12 × (n − 2) = 12 × (4 − 2) = 12 × 2 = 24.',
    tip: '[Non Verbal Reasoning] 2-face painted = 12 × (n - 2).',
    difficulty: 'intermediate',
  },
  {
    id: 'nvr-8',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'How many total squares are there in a standard 3 × 3 grid made of 9 unit squares?',
    options: ['14', '9', '10', '13'],
    answer: '14',
    explanation:
      'Total squares in an n × n grid = 1² + 2² + ... + n². For n = 3: 1² + 2² + 3² = 1 + 4 + 9 = 14 squares.',
    tip: '[Non Verbal Reasoning] Squares in n×n grid = Σ k².',
    difficulty: 'beginner',
  },
  {
    id: 'nvr-9',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'A triangle is divided internally by 3 straight lines drawn from the top vertex to the base, creating 4 non-overlapping base segments. How many total triangles are formed in the figure?',
    options: ['10', '8', '6', '12'],
    answer: '10',
    explanation:
      'With n = 4 base segments meeting at one apex, total triangles = n(n + 1)/2 = (4 × 5)/2 = 10.',
    tip: '[Non Verbal Reasoning] Triangle counting = n(n+1)/2.',
    difficulty: 'beginner',
  },
  {
    id: 'nvr-10',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'A square has its two diagonals intersecting at the center, dividing it into 4 small triangles. How many total triangles exist in this figure?',
    options: ['8', '4', '6', '10'],
    answer: '8',
    explanation:
      'There are 4 individual quarter-triangles plus 4 larger triangles formed by combining pairs along each diagonal = 4 × 2 = 8 triangles.',
    tip: '[Non Verbal Reasoning] Crossed square = 2 × segments = 8.',
    difficulty: 'beginner',
  },
  {
    id: 'nvr-11',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'In a figure series, an arrow inside a square rotates 90° clockwise in each step: Up → Right → Down → ?. What is the 4th figure?',
    options: ['Arrow pointing Left', 'Arrow pointing Up', 'Arrow pointing Down', 'Arrow pointing North-East'],
    answer: 'Arrow pointing Left',
    explanation:
      'Starting Up (12 o’clock), +90° CW → Right (3 o’clock), +90° CW → Down (6 o’clock), +90° CW → Left (9 o’clock).',
    tip: '[Non Verbal Reasoning] Track clockwise vs anti-clockwise rotation step.',
    difficulty: 'beginner',
  },
  {
    id: 'nvr-12',
    categoryId: 'jkpsi',
    sectionLabel: 'Non Verbal Reasoning',
    question:
      'Which 2D geometric shape is an odd one out among the following four figures based on number of sides?',
    options: ['Circle', 'Square', 'Rhombus', 'Trapezium'],
    answer: 'Circle',
    explanation:
      'Square, Rhombus, and Trapezium are all 4-sided polygons (quadrilaterals), whereas a Circle is a curved figure with no straight sides or vertices.',
    tip: '[Non Verbal Reasoning] Classify by polygon count or symmetry.',
    difficulty: 'beginner',
  },

  // =========================================================================
  // 2. DATA INTERPRETATION (DI) (12 MCQs)
  // =========================================================================
  {
    id: 'di-1',
    categoryId: 'math',
    sectionLabel: 'Data Interpretation (DI)',
    question:
      'DI Table — A coaching institute enrolled students in 4 courses: FAA (240), JKPSI (360), Junior Assistant (180), and Stock Assistant (120). What is the central angle for FAA in a pie chart of total enrollments?',
    options: ['96°', '84°', '108°', '72°'],
    answer: '96°',
    explanation:
      'Total students = 240 + 360 + 180 + 120 = 900. FAA share = (240 / 900) × 360° = 96°.',
    tip: '[Data Interpretation] Pie Angle = (Value / Total) × 360°.',
    difficulty: 'beginner',
  },
  {
    id: 'di-2',
    categoryId: 'math',
    sectionLabel: 'Data Interpretation (DI)',
    question:
      'DI Bar Graph — Production of rice (in metric tons) in a district from 2022 to 2025 was: 400, 500, 450, 650. What is the percentage increase in production from 2022 to 2025?',
    options: ['62.5%', '50.0%', '60.0%', '55.5%'],
    answer: '62.5%',
    explanation:
      'Increase = 650 − 400 = 250. Percentage increase = (250 / 400) × 100 = 62.5%.',
    tip: '[Data Interpretation] % Change = ((New - Old) / Old) × 100.',
    difficulty: 'beginner',
  },
  {
    id: 'di-3',
    categoryId: 'math',
    sectionLabel: 'Data Interpretation (DI)',
    question:
      'DI Table — Annual expenditure of a family (Total ₹1,20,000): Food 35%, Rent 25%, Education 20%, Savings 20%. How much more money is spent on Food than on Education?',
    options: ['₹18,000', '₹15,000', '₹24,000', '₹12,000'],
    answer: '₹18,000',
    explanation:
      'Difference in share = 35% − 20% = 15%. Amount = 15% of ₹1,20,000 = ₹18,000.',
    tip: '[Data Interpretation] Subtract percentages first, then multiply total.',
    difficulty: 'beginner',
  },
  {
    id: 'di-4',
    categoryId: 'math',
    sectionLabel: 'Data Interpretation (DI)',
    question:
      'DI Line Chart — Monthly mobile data sales (in thousands): Jan = 45, Feb = 55, Mar = 60, Apr = 50, May = 70. What is the average monthly sale over these 5 months?',
    options: ['56 thousand', '55 thousand', '58 thousand', '54 thousand'],
    answer: '56 thousand',
    explanation: 'Sum = 45 + 55 + 60 + 50 + 70 = 280. Average = 280 / 5 = 56 thousand.',
    tip: '[Data Interpretation] Average = Sum of observations / Count.',
    difficulty: 'beginner',
  },
  {
    id: 'di-5',
    categoryId: 'math',
    sectionLabel: 'Data Interpretation (DI)',
    question:
      'DI Ratio Table — Candidates appearing from Jammu and Kashmir centres in Shift 1 and Shift 2 are: Jammu (450, 550) and Kashmir (600, 400). What is the ratio of total Shift 1 candidates to total Shift 2 candidates?',
    options: ['21 : 19', '19 : 21', '11 : 9', '10 : 9'],
    answer: '21 : 19',
    explanation:
      'Shift 1 total = 450 + 600 = 1,050. Shift 2 total = 550 + 400 = 950. Ratio = 1050 : 950 = 21 : 19.',
    tip: '[Data Interpretation] Sum each shift across centres before simplifying ratio.',
    difficulty: 'intermediate',
  },
  {
    id: 'di-6',
    categoryId: 'math',
    sectionLabel: 'Data Interpretation (DI)',
    question:
      'DI Profit Table — If a company’s Revenue in 2024 was ₹80 lakh and Expenditure was ₹64 lakh, what was its Profit Percentage on Expenditure?',
    options: ['25%', '20%', '16%', '22.5%'],
    answer: '25%',
    explanation:
      'Profit = 80 − 64 = ₹16 lakh. Profit % on Expenditure = (16 / 64) × 100 = 25%.',
    tip: '[Data Interpretation] Profit % = ((Income - Exp) / Exp) × 100.',
    difficulty: 'beginner',
  },
  {
    id: 'di-7',
    categoryId: 'math',
    sectionLabel: 'Data Interpretation (DI)',
    question:
      'DI Pie Chart — In a budget pie chart, if Agriculture receives a central angle of 54° out of 360°, what percentage of the total budget goes to Agriculture?',
    options: ['15%', '12%', '18%', '20%'],
    answer: '15%',
    explanation: 'Percentage = (54° / 360°) × 100 = (3 / 20) × 100 = 15%.',
    tip: '[Data Interpretation] 3.6° = 1%, so divide degrees by 3.6.',
    difficulty: 'beginner',
  },
  {
    id: 'di-8',
    categoryId: 'math',
    sectionLabel: 'Data Interpretation (DI)',
    question:
      'DI Missing Value — A shop sold 120, 150, 180, and X books in 4 weeks. If the 4-week average was 160 books, find X.',
    options: ['190', '185', '200', '175'],
    answer: '190',
    explanation:
      'Total required for 4 weeks = 160 × 4 = 640. Known sum = 120 + 150 + 180 = 450. Hence X = 640 − 450 = 190.',
    tip: '[Data Interpretation] Missing Value = (Mean × N) - Sum of known items.',
    difficulty: 'beginner',
  },
  {
    id: 'di-9',
    categoryId: 'math',
    sectionLabel: 'Data Interpretation (DI)',
    question:
      'DI Comparison — Apple harvest (in tonnes) in Shopian and Baramulla was 320 and 400 respectively. Shopian’s harvest is what percent LESS than Baramulla’s harvest?',
    options: ['20%', '25%', '16%', '18%'],
    answer: '20%',
    explanation:
      'Difference = 400 − 320 = 80. Percent less than Baramulla = (80 / 400) × 100 = 20%.',
    tip: '[Data Interpretation] Base is always the value after "than".',
    difficulty: 'beginner',
  },
  {
    id: 'di-10',
    categoryId: 'math',
    sectionLabel: 'Data Interpretation (DI)',
    question:
      'DI Pass Percentage — In Exam A, 420 out of 600 students passed. In Exam B, 360 out of 480 passed. Which exam had the higher pass percentage and by how many percentage points?',
    options: [
      'Exam B by 5 percentage points',
      'Exam A by 5 percentage points',
      'Both equal at 70%',
      'Exam B by 10 percentage points',
    ],
    answer: 'Exam B by 5 percentage points',
    explanation:
      'Exam A pass % = (420/600)×100 = 70%. Exam B pass % = (360/480)×100 = 75%. Difference = 75% − 70% = 5 percentage points.',
    tip: '[Data Interpretation] Compare calculated percentages, not raw counts.',
    difficulty: 'intermediate',
  },

  // =========================================================================
  // 3. BANKING AWARENESS (14 MCQs)
  // =========================================================================
  {
    id: 'bank-1',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'Under the Reserve Bank of India Act, 1934, how many members constitute India’s Monetary Policy Committee (MPC)?',
    options: ['6 members (3 RBI + 3 Govt nominees)', '5 members', '8 members', '4 members'],
    answer: '6 members (3 RBI + 3 Govt nominees)',
    explanation:
      'The statutory Monetary Policy Committee (constituted under Section 45ZB of RBI Act 1934) has 6 members: 3 from RBI (including the Governor as ex-officio Chairperson with a casting vote) and 3 external members appointed by the Central Government.',
    tip: '[Banking Awareness] MPC = 6 members (3 RBI + 3 Govt); Governor has casting vote.',
    difficulty: 'beginner',
  },
  {
    id: 'bank-2',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'Which digital payment infrastructure in India operates Unified Payments Interface (UPI), RuPay, IMPS, and AePS?',
    options: [
      'National Payments Corporation of India (NPCI)',
      'Securities and Exchange Board of India (SEBI)',
      'Clearing Corporation of India Ltd (CCIL)',
      'Small Industries Development Bank of India (SIDBI)',
    ],
    answer: 'National Payments Corporation of India (NPCI)',
    explanation:
      'NPCI, incorporated in 2008 as a not-for-profit umbrella organisation under RBI and IBA guidance, operates retail payment systems including UPI, IMPS, RuPay, NACH, FASTag, and AePS.',
    tip: '[Banking Awareness] NPCI runs UPI, RuPay, IMPS, FASTag, AePS.',
    difficulty: 'beginner',
  },
  {
    id: 'bank-3',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'What is the key difference between Cash Reserve Ratio (CRR) and Statutory Liquidity Ratio (SLR) in Indian banking?',
    options: [
      'CRR is kept in cash with RBI (no interest earned), whereas SLR is kept by banks themselves in liquid assets like cash, gold, or approved G-Secs',
      'SLR is kept in cash with RBI while CRR is invested in corporate equity',
      'CRR applies only to RRBs while SLR applies only to Foreign Banks',
      'Both CRR and SLR earn the Policy Repo Rate from RBI',
    ],
    answer:
      'CRR is kept in cash with RBI (no interest earned), whereas SLR is kept by banks themselves in liquid assets like cash, gold, or approved G-Secs',
    explanation:
      'Under Section 42 of RBI Act 1934, CRR mandates cash balances parked with RBI (earning 0% interest). Under Section 24 of the Banking Regulation Act 1949, SLR requires banks to maintain liquid assets (cash, gold, unencumbered approved securities) with themselves.',
    tip: '[Banking Awareness] CRR = Cash with RBI (RBI Act Sec 42); SLR = Liquid assets with bank (BR Act Sec 24).',
    difficulty: 'intermediate',
  },
  {
    id: 'bank-4',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'In which year was the National Bank for Agriculture and Rural Development (NABARD) established on the recommendations of the B. Sivaraman Committee?',
    options: ['1982 (12 July)', '1975 (2 October)', '1969 (19 July)', '1992 (12 April)'],
    answer: '1982 (12 July)',
    explanation:
      'NABARD was established on 12 July 1982 by an Act of Parliament following the Sivaraman Committee (CRAFICARD) recommendations, with headquarters in Mumbai.',
    tip: '[Banking Awareness] NABARD = 12 July 1982 (Sivaraman Committee).',
    difficulty: 'beginner',
  },
  {
    id: 'bank-5',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'What is the overall Priority Sector Lending (PSL) target fixed by RBI for Domestic Scheduled Commercial Banks?',
    options: [
      '40% of Adjusted Net Bank Credit (ANBC) or CEOBE, whichever is higher',
      '25% of Net Demand and Time Liabilities (NDTL)',
      '50% of Total Deposits',
      '18% of Net Profit',
    ],
    answer: '40% of Adjusted Net Bank Credit (ANBC) or CEOBE, whichever is higher',
    explanation:
      'Domestic commercial banks (including foreign banks with 20+ branches) must direct 40% of ANBC/CEOBE to Priority Sectors (18% Agriculture, 7.5% Micro Enterprises, 12% Weaker Sections). RRBs and Small Finance Banks have a 75% PSL target.',
    tip: '[Banking Awareness] Commercial Banks PSL = 40%; RRBs/SFBs = 75%.',
    difficulty: 'intermediate',
  },
  {
    id: 'bank-6',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'Which banking settlement system handles large-value, real-time, gross inter-bank fund transfers 24×7 with zero minimum limit waiver for retail or ₹2 lakh minimum threshold for RTGS?',
    options: ['RTGS (Real Time Gross Settlement)', 'NEFT', 'MICR Clearing', 'CTS Cheque Clearing'],
    answer: 'RTGS (Real Time Gross Settlement)',
    explanation:
      'RTGS settles transactions individually on a gross real-time basis (24×7 since Dec 2020) and is meant for high-value transfers of ₹2 lakh and above, whereas NEFT settles in half-hourly batches with no minimum limit.',
    tip: '[Banking Awareness] RTGS >= ₹2 Lakh (Real-Time); NEFT = No minimum (Batch).',
    difficulty: 'beginner',
  },
  {
    id: 'bank-7',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'What is the maximum deposit insurance coverage per depositor per bank provided by DICGC (Deposit Insurance and Credit Guarantee Corporation)?',
    options: ['₹5 lakh', '₹1 lakh', '₹10 lakh', '₹2 lakh'],
    answer: '₹5 lakh',
    explanation:
      'Effective from 4 February 2020, DICGC (a wholly-owned subsidiary of RBI) insures bank deposits (principal + interest) up to ₹5 lakh per depositor per bank.',
    tip: '[Banking Awareness] DICGC cover was raised from ₹1L to ₹5 Lakh.',
    difficulty: 'beginner',
  },
  {
    id: 'bank-8',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'In banking regulations, an asset (loan) becomes a Non-Performing Asset (NPA) when principal or interest remains overdue for more than:',
    options: ['90 days', '30 days', '180 days', '60 days'],
    answer: '90 days',
    explanation:
      'Under RBI prudential norms, a term loan is classified as an NPA if interest or instalment of principal remains overdue for a period of more than 90 days.',
    tip: '[Banking Awareness] Standard NPA threshold = 90+ days overdue.',
    difficulty: 'beginner',
  },
  {
    id: 'bank-9',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'What does the "F" stand for in the 11-character alphanumeric IFSC code printed on bank passbooks and cheques?',
    options: ['Financial (Indian Financial System Code)', 'Federal', 'Fiscal', 'Fund'],
    answer: 'Financial (Indian Financial System Code)',
    explanation:
      'IFSC stands for Indian Financial System Code: an 11-character code where the first 4 letters identify the bank, the 5th character is always 0, and the last 6 characters identify the branch.',
    tip: '[Banking Awareness] IFSC = 11 chars (4 Bank + 0 + 6 Branch).',
    difficulty: 'beginner',
  },
  {
    id: 'bank-10',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'Which RBI liquidity facility lets commercial banks borrow overnight funds in emergencies against SLR government securities at a penal rate above the Repo Rate?',
    options: [
      'Marginal Standing Facility (MSF)',
      'Standing Deposit Facility (SDF)',
      'Open Market Operations (OMO)',
      'Ways and Means Advances (WMA)',
    ],
    answer: 'Marginal Standing Facility (MSF)',
    explanation:
      'MSF forms the upper ceiling of the LAF corridor (above Policy Repo Rate), enabling scheduled banks to borrow overnight by dipping into their SLR portfolio up to specified limits.',
    tip: '[Banking Awareness] LAF Corridor: SDF (Floor) < Repo < MSF (Ceiling).',
    difficulty: 'intermediate',
  },
  {
    id: 'bank-11',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'Scheduled Commercial Banks in India are banks listed under which Schedule of the Reserve Bank of India Act, 1934?',
    options: ['Second Schedule', 'First Schedule', 'Third Schedule', 'Fifth Schedule'],
    answer: 'Second Schedule',
    explanation:
      'Banks included in the Second Schedule of the RBI Act, 1934 are termed Scheduled Banks and gain access to RBI borrowing facilities and clearing house membership.',
    tip: '[Banking Awareness] Scheduled Banks = 2nd Schedule of RBI Act 1934.',
    difficulty: 'intermediate',
  },
  {
    id: 'bank-12',
    categoryId: 'economics',
    sectionLabel: 'Banking Awareness',
    question:
      'Which international banking regulatory framework introduces Capital Adequacy Ratio (CRAR), Leverage Ratio, and Liquidity Coverage Ratio (LCR) standards?',
    options: ['Basel III Norms', 'Bretton Woods Accord', 'FEMA 1999', 'SARFAESI Act'],
    answer: 'Basel III Norms',
    explanation:
      'Issued by the Basel Committee on Banking Supervision (BCBS), Basel III strengthens bank capital buffers, stress testing, and liquidity risk management (LCR & NSFR).',
    tip: '[Banking Awareness] Basel III = Capital Adequacy + Liquidity Coverage Ratio.',
    difficulty: 'intermediate',
  },

  // =========================================================================
  // 4. STATE-WISE GK (INDIA STATES & UTs + J&K SPECIAL) (14 MCQs)
  // =========================================================================
  {
    id: 'state-gk-1',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'Which Indian state has the longest coastline along the Arabian Sea?',
    options: ['Gujarat', 'Maharashtra', 'Tamil Nadu', 'Andhra Pradesh'],
    answer: 'Gujarat',
    explanation:
      'Gujarat has the longest coastline among all Indian states (approx. 1,600 km), followed by Andhra Pradesh and Tamil Nadu.',
    tip: '[State Wise GK] Longest mainland coastline = Gujarat; 2nd = Andhra Pradesh.',
    difficulty: 'beginner',
  },
  {
    id: 'state-gk-2',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'Bihu is the major traditional harvest and folk festival of which North-Eastern Indian state?',
    options: ['Assam', 'Manipur', 'Nagaland', 'Meghalaya'],
    answer: 'Assam',
    explanation:
      'Assam celebrates three seasonal Bihu festivals: Bohag (Rongali) Bihu in April, Kati (Kongali) Bihu in October, and Magh (Bhogali) Bihu in January.',
    tip: '[State Wise GK] Bihu & Sattriya dance = Assam.',
    difficulty: 'beginner',
  },
  {
    id: 'state-gk-3',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'Which state was formed in 1953 as the first state in independent India created purely on a linguistic basis?',
    options: ['Andhra State (Andhra Pradesh)', 'Maharashtra', 'Karnataka', 'Kerala'],
    answer: 'Andhra State (Andhra Pradesh)',
    explanation:
      'Following Potti Sriramulu’s fast, Andhra State was carved out of Madras State on 1 October 1953 for Telugu-speaking people, before the States Reorganisation Act of 1956.',
    tip: '[State Wise GK] First linguistic state (1953) = Andhra.',
    difficulty: 'beginner',
  },
  {
    id: 'state-gk-4',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'Which Indian state is home to Keibul Lamjao National Park, the world’s only floating National Park?',
    options: ['Manipur', 'Mizoram', 'Tripura', 'Odisha'],
    answer: 'Manipur',
    explanation:
      'Keibul Lamjao National Park sits on floating phumdis on Loktak Lake in Manipur and is the natural habitat of the endangered Sangai (brow-antlered deer).',
    tip: '[State Wise GK] Loktak Lake & Floating Park = Manipur.',
    difficulty: 'beginner',
  },
  {
    id: 'state-gk-5',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'Which Indian state shares its land boundary with the maximum number of other Indian states (8 states + 1 UT)?',
    options: ['Uttar Pradesh', 'Madhya Pradesh', 'Maharashtra', 'Assam'],
    answer: 'Uttar Pradesh',
    explanation:
      'Uttar Pradesh borders 8 states (Uttarakhand, Himachal Pradesh, Haryana, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, Bihar) plus UT of Delhi.',
    tip: '[State Wise GK] UP borders 8 states + Delhi UT.',
    difficulty: 'intermediate',
  },
  {
    id: 'state-gk-6',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'Kuchipudi is a classical dance form originating from which Indian state?',
    options: ['Andhra Pradesh', 'Tamil Nadu', 'Kerala', 'Odisha'],
    answer: 'Andhra Pradesh',
    explanation:
      'Kuchipudi takes its name from Kuchelapuram village in Krishna district of Andhra Pradesh. (Bharatanatyam = Tamil Nadu; Kathakali & Mohiniyattam = Kerala; Odissi = Odisha).',
    tip: '[State Wise GK] Kuchipudi = Andhra Pradesh.',
    difficulty: 'beginner',
  },
  {
    id: 'state-gk-7',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'Which state is the smallest Indian state by geographical area (3,702 sq km)?',
    options: ['Goa', 'Sikkim', 'Tripura', 'Mizoram'],
    answer: 'Goa',
    explanation:
      'Goa is India’s smallest state by area (3,702 sq km), whereas Sikkim is the least populous state as per Census 2011.',
    tip: '[State Wise GK] Smallest by area = Goa; Least populous = Sikkim.',
    difficulty: 'beginner',
  },
  {
    id: 'state-gk-8',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'Which state became India’s 29th (now 28th after J&K reorganisation) state on 2 June 2014?',
    options: ['Telangana', 'Jharkhand', 'Chhattisgarh', 'Uttarakhand'],
    answer: 'Telangana',
    explanation:
      'Telangana was officially bifurcated from Andhra Pradesh on 2 June 2014 with Hyderabad as its capital.',
    tip: '[State Wise GK] Telangana Formation Day = 2 June 2014.',
    difficulty: 'beginner',
  },
  {
    id: 'state-gk-9',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'Hornbill Festival, known as the "Festival of Festivals", is celebrated every December in which state?',
    options: ['Nagaland', 'Arunachal Pradesh', 'Sikkim', 'Meghalaya'],
    answer: 'Nagaland',
    explanation:
      'The Hornbill Festival is held annually at Kisama Heritage Village near Kohima, Nagaland (1–10 December) to showcase Naga tribal heritage.',
    tip: '[State Wise GK] Hornbill Festival = Nagaland.',
    difficulty: 'beginner',
  },
  {
    id: 'state-gk-10',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'In which state is Gir National Park located, the only natural wild habitat of the Asiatic Lion?',
    options: ['Gujarat', 'Rajasthan', 'Madhya Pradesh', 'Maharashtra'],
    answer: 'Gujarat',
    explanation:
      'Gir National Park and Wildlife Sanctuary in Junagadh/Gir Somnath districts of Gujarat is the sole wild habitat of the Asiatic Lion.',
    tip: '[State Wise GK] Gir (Asiatic Lion) = Gujarat.',
    difficulty: 'beginner',
  },
  {
    id: 'state-gk-11',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'According to the J&K Reorganisation Act 2019, which district is the largest district in the Union Territory of Jammu and Kashmir by geographical area?',
    options: ['Kishtwar', 'Doda', 'Anantnag', 'Kathua'],
    answer: 'Kishtwar',
    explanation:
      'After Ladakh became a separate UT in 2019 (taking Leh and Kargil), Kishtwar became the largest district by area in the UT of Jammu & Kashmir.',
    tip: '[State Wise GK] Largest district in J&K UT = Kishtwar; Most populous = Jammu.',
    difficulty: 'intermediate',
  },
  {
    id: 'state-gk-12',
    categoryId: 'general',
    sectionLabel: 'State Wise GK',
    question:
      'Which Indian state is known as the "Spice Garden of India" and recorded the highest literacy rate (94%) in Census 2011?',
    options: ['Kerala', 'Karnataka', 'Mizoram', 'Tamil Nadu'],
    answer: 'Kerala',
    explanation:
      'Kerala leads India in spice cultivation (pepper, cardamom, cloves) and ranked first in literacy (94.0%) and sex ratio (1084) in Census 2011.',
    tip: '[State Wise GK] Highest Literacy & Sex Ratio (2011) = Kerala.',
    difficulty: 'beginner',
  },

  // =========================================================================
  // 5. STOCK ASSISTANT & APTITUDE / BASIC MATH SUPPLEMENT (8 MCQs)
  // =========================================================================
  {
    id: 'apt-stock-1',
    categoryId: 'math',
    sectionLabel: 'Aptitude',
    question:
      'What is the Highest Common Factor (HCF) and Least Common Multiple (LCM) of 24 and 36?',
    options: [
      'HCF = 12, LCM = 72',
      'HCF = 6, LCM = 144',
      'HCF = 12, LCM = 108',
      'HCF = 8, LCM = 72',
    ],
    answer: 'HCF = 12, LCM = 72',
    explanation:
      '24 = 2³ × 3¹ and 36 = 2² × 3². HCF = 2² × 3¹ = 12. LCM = 2³ × 3² = 72. Check: 12 × 72 = 864 = 24 × 36.',
    tip: '[Aptitude / Basic Math] HCF × LCM = Product of the two numbers.',
    difficulty: 'beginner',
  },
  {
    id: 'apt-stock-2',
    categoryId: 'math',
    sectionLabel: 'Aptitude',
    question:
      'The ratio of the present ages of Aman and Bilal is 4 : 5. After 6 years, the sum of their ages will be 48 years. What is Aman’s present age?',
    options: ['16 years', '20 years', '12 years', '24 years'],
    answer: '16 years',
    explanation:
      'Sum of present ages = 48 − (6 + 6) = 36 years. Let ages be 4x and 5x -> 9x = 36 -> x = 4. Aman’s age = 4 × 4 = 16 years.',
    tip: '[Aptitude / Basic Math] Subtract growth of BOTH persons to get present sum.',
    difficulty: 'beginner',
  },
  {
    id: 'apt-stock-3',
    categoryId: 'math',
    sectionLabel: 'Aptitude',
    question:
      'If a train 180 metres long crosses a telegraph pole in 9 seconds, what is its speed in km/h?',
    options: ['72 km/h', '60 km/h', '54 km/h', '80 km/h'],
    answer: '72 km/h',
    explanation:
      'Speed = Distance / Time = 180 / 9 = 20 m/s. Convert to km/h: 20 × (18 / 5) = 72 km/h.',
    tip: '[Aptitude / Basic Math] m/s to km/h: multiply by 18/5.',
    difficulty: 'beginner',
  },
  {
    id: 'apt-stock-4',
    categoryId: 'math',
    sectionLabel: 'Aptitude',
    question:
      'Pipe A can fill a tank in 12 hours and Pipe B can fill it in 15 hours. If both are opened together, how long will they take to fill the tank?',
    options: ['6 hours 40 minutes', '7 hours 20 minutes', '6 hours 15 minutes', '5 hours 30 minutes'],
    answer: '6 hours 40 minutes',
    explanation:
      'Combined 1-hour work = 1/12 + 1/15 = (5 + 4)/60 = 9/60 = 3/20. Total time = 20/3 hours = 6⅔ hours = 6 hours 40 minutes.',
    tip: '[Aptitude / Basic Math] Combined time = (AB)/(A+B).',
    difficulty: 'beginner',
  },
  {
    id: 'apt-stock-5',
    categoryId: 'math',
    sectionLabel: 'Aptitude',
    question:
      'The average weight of 10 students is 45 kg. When a teacher joins, the average increases by 1 kg. What is the teacher’s weight?',
    options: ['56 kg', '55 kg', '50 kg', '52 kg'],
    answer: '56 kg',
    explanation:
      'New average for 11 persons = 46 kg. Teacher’s weight = (11 × 46) − (10 × 45) = 506 − 450 = 56 kg.',
    tip: '[Aptitude / Basic Math] New Member = Old Avg + (New Count × Avg Increase).',
    difficulty: 'beginner',
  },
  {
    id: 'apt-stock-6',
    categoryId: 'math',
    sectionLabel: 'Aptitude',
    question:
      'What is the volume of a right circular cylinder with radius 7 cm and height 12 cm? (Use π = 22/7)',
    options: ['1,848 cm³', '1,540 cm³', '1,232 cm³', '2,156 cm³'],
    answer: '1,848 cm³',
    explanation:
      'Volume = πr²h = (22/7) × 7 × 7 × 12 = 154 × 12 = 1,848 cm³.',
    tip: '[Aptitude / Basic Math] Cylinder Volume = πr²h.',
    difficulty: 'beginner',
  },
];
