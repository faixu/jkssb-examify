import { CategoryId } from '../types';
import { SampleQuestionSEO } from '../utils/seo';
import { KEYWORD_MAP, PROGRAMMATIC_QUESTION_ROUTES, TODAY_ISO_DATE } from './keywordMap';

export interface ExamPatternRow {
  section: string;
  questions: number | string;
  marks: number | string;
  time: string;
}

export interface PYQDownloadLink {
  title: string;
  year: string;
  exam: string;
  pdfUrl: string;
  fileSize: string;
}

export interface SubjectWeightageItem {
  subject: string;
  marks: string;
  highYieldTopics: string;
}

export interface RouteFAQItem {
  q: string;
  a: string;
}

export interface LeadMagnetConfig {
  title: string;
  subtitle: string;
  badge: string;
  pdfUrl: string;
  ctaLabel: string;
}

export interface PageContentConfig {
  path: string;
  examTitle: string;
  lastUpdated: string;
  questionCount: number;
  keyTakeaway: string;
  examPatternTable: ExamPatternRow[];
  markingSchemeSummary: string;
  sampleQuestions: SampleQuestionSEO[];
  pyqLinks: PYQDownloadLink[];
  preparationStrategy: string[];
  subjectWeightage: SubjectWeightageItem[];
  faqs: RouteFAQItem[];
  leadMagnet: LeadMagnetConfig;
}

const OFFICIAL_PDF_LINKS: PYQDownloadLink[] = [
  {
    title: 'JKSSB Notification No. 13 of 2025 Official Syllabus PDF (Annexures A–H, AHTO & Technical Cadres)',
    year: '2025–2026',
    exam: 'JKSSB Notification 13/2025',
    pdfUrl: '/assets/aistudio/Syllabus_13OF2025_10082026_b8948992.pdf',
    fileSize: '1.1 MB PDF',
  },
  {
    title: 'JKSSB Accounts Assistant (Finance) Official 120-Question Exam Paper (Series A) Solved PDF',
    year: '2024–2026',
    exam: 'JKSSB FAA (Finance)',
    pdfUrl: '/assets/aistudio/JKSSB_Accounts_Assistant_Finance_120Q_Exam_Paper_de195f91.pdf',
    fileSize: '1.8 MB PDF',
  },
  {
    title: 'JKSSB Sub-Inspector (Home Department) Official Notification 02 of 2024 Syllabus & Pattern PDF',
    year: '2025–2026',
    exam: 'JKPSI Sub-Inspector',
    pdfUrl: '/assets/aistudio/Syllabus_SI_Home_Department_26122024_0a0b733b.pdf',
    fileSize: '940 KB PDF',
  },
  {
    title: 'JKSSB Computer Applications & Fundamentals Solved Practice Session Question Bank PDF',
    year: '2025–2026',
    exam: 'JKSSB FAA / AHTO / Junior Assistant',
    pdfUrl: '/assets/aistudio/1._Practice_Session_Introduction_to_Computer_22166149.pdf',
    fileSize: '1.2 MB PDF',
  },
];

const CATEGORY_QUESTIONS_POOL: Record<CategoryId | 'all', SampleQuestionSEO[]> = {
  general: [
    {
      question: 'How many Parts, Sections, and Schedules are contained in the Jammu and Kashmir Reorganisation Act, 2019?',
      options: ['12 Parts, 95 Sections, 4 Schedules', '14 Parts, 103 Sections, 5 Schedules', '15 Parts, 110 Sections, 6 Schedules', '10 Parts, 88 Sections, 5 Schedules'],
      answer: '14 Parts, 103 Sections, 5 Schedules',
      explanation: 'The Jammu and Kashmir Reorganisation Act, 2019 (Act No. 34 of 2019) enacted by Parliament contains 14 Parts, 103 Sections, and 5 Schedules, coming into force on 31 October 2019.',
    },
    {
      question: 'Which Section of the J&K Reorganisation Act, 2019 states that the provisions of Article 239A of the Indian Constitution shall apply to the UT of Jammu and Kashmir?',
      options: ['Section 9', 'Section 13', 'Section 14', 'Section 57'],
      answer: 'Section 13',
      explanation: 'Section 13 of the J&K Reorganisation Act, 2019 stipulates that Article 239A of the Constitution (originally framed for Puducherry) applies to the Union Territory of Jammu and Kashmir.',
    },
    {
      question: 'Who built the historic Martand Sun Temple near Anantnag in the 8th century CE?',
      options: ['Avantivarman', 'Lalitaditya Muktapida', 'Zain-ul-Abidin', 'Maharaja Gulab Singh'],
      answer: 'Lalitaditya Muktapida',
      explanation: 'Lalitaditya Muktapida of the Karkota dynasty constructed the iconic Martand Sun Temple at Mattan (Anantnag) during the 8th century CE.',
    },
    {
      question: 'The 850 MW Ratle Hydroelectric Project is constructed on which river in Kishtwar district of Jammu and Kashmir?',
      options: ['Jhelum River', 'Chenab River', 'Ravi River', 'Suru River'],
      answer: 'Chenab River',
      explanation: 'The 850 MW Ratle Hydroelectric Project is a run-of-the-river hydroelectric scheme located on the Chenab River at Drabshalla in Kishtwar district.',
    },
    {
      question: 'Which Schedule of the Jammu and Kashmir Reorganisation Act, 2019 lists the Central Laws made applicable to the Union Territory of J&K?',
      options: ['First Schedule', 'Third Schedule', 'Fourth Schedule', 'Fifth Schedule'],
      answer: 'Fifth Schedule',
      explanation: 'The Fifth Schedule of the J&K Reorganisation Act, 2019 contains 106 Central Laws made applicable to the UT of J&K, while 153 state laws were repealed under Table-3.',
    },
    {
      question: 'When was the Treaty of Amritsar signed between the British East India Company and Maharaja Gulab Singh?',
      options: ['9 March 1846', '16 March 1846', '26 October 1947', '15 August 1846'],
      answer: '16 March 1846',
      explanation: 'The Treaty of Amritsar was executed on 16 March 1846 between Maharaja Gulab Singh and the British following the First Anglo-Sikh War for 75 lakh Nanakshahi rupees.',
    },
    {
      question: 'Which wetland in Baramulla district of Jammu and Kashmir was designated as a Ramsar Site of International Importance in 2022?',
      options: ['Hokersar Wetland', 'Hygam Wetland Conservation Reserve', 'Gharana Wetland', 'Nigeen Lake'],
      answer: 'Hygam Wetland Conservation Reserve',
      explanation: 'Hygam Wetland Conservation Reserve in Baramulla and Shallabugh Wetland in Ganderbal were designated as Ramsar sites in 2022, bringing J&K’s total Ramsar sites to 5.',
    },
    {
      question: 'Who is the author of "Rajatarangini" (River of Kings), the Sanskrit chronicle of the kings of Kashmir completed in 1148–1150 CE?',
      options: ['Bilhana', 'Kalhana', 'Jonaraja', 'Kshemendra'],
      answer: 'Kalhana',
      explanation: 'Kalhana composed the Rajatarangini in Sanskrit verse divided into 8 Tarangas (books) during the reign of King Jayasimha of the Lohara dynasty.',
    },
    {
      question: 'Which mountain pass connects the Kashmir Valley with the Pir Panjal region (Shopian to Rajouri and Poonch) via the historic Mughal Road?',
      options: ['Zojila Pass', 'Banihal Pass', 'Pir Ki Gali (Pir Panjal Pass)', 'Sinthan Top'],
      answer: 'Pir Ki Gali (Pir Panjal Pass)',
      explanation: 'Pir Ki Gali (at ~11,450 ft) is the highest point along the historic Mughal Road connecting Shopian in the Kashmir Valley with Bafliaz in Poonch/Rajouri.',
    },
    {
      question: 'Which ruler of the Utpala dynasty founded the town of Avantipura and patronized the irrigation engineer Suyya?',
      options: ['Durlabhavardhana', 'Avantivarman', 'Shankaravarman', 'Harsha'],
      answer: 'Avantivarman',
      explanation: 'King Avantivarman (855–883 CE), founder of the Utpala dynasty, established Avantipura and commissioned his brilliant engineer Suyya to dredge the Jhelum River and prevent floods.',
    },
    {
      question: 'In which district of Jammu and Kashmir are the famous sapphire mines of Paddar located?',
      options: ['Doda', 'Kishtwar', 'Ramban', 'Reasi'],
      answer: 'Kishtwar',
      explanation: 'The world-renowned Kashmiri Blue Sapphire mines are located in the Paddar valley (Sumjam area) of Kishtwar district.',
    },
    {
      question: 'What is the local name of the alluvial lacustrine plateau deposits in the Kashmir Valley that are ideal for cultivating Zafran (Saffron)?',
      options: ['Bhangar', 'Khadar', 'Karewas (Wudr)', 'Bhabar'],
      answer: 'Karewas (Wudr)',
      explanation: 'Karewas (locally called Wudr in Kashmiri) are thick Plio-Pleistocene lacustrine deposits in the Kashmir Valley, famous for Pampore Saffron and almond cultivation.',
    },
    {
      question: 'Under Section 14 of the J&K Reorganisation Act, 2019, how many seats in the Legislative Assembly of J&K remain vacant for Pakistan-occupied Jammu and Kashmir (PoJK)?',
      options: ['20 seats', '24 seats', '28 seats', '30 seats'],
      answer: '24 seats',
      explanation: 'Section 14(4)(a) stipulates that 24 seats in the Legislative Assembly of the UT of Jammu and Kashmir remain vacant until the area under Pakistan occupation ceases to be so occupied.',
    },
    {
      question: 'Which ruler of Kashmir is popularly revered as "Budshah" (The Great King) for abolishing Jizya and promoting papier-mâché and carpet weaving?',
      options: ['Sultan Sikandar', 'Sultan Shihab-ud-Din', 'Sultan Zain-ul-Abidin', 'Yusuf Shah Chak'],
      answer: 'Sultan Zain-ul-Abidin',
      explanation: 'Sultan Zain-ul-Abidin (1420–1470 CE) of the Shah Mir dynasty is called Budshah for his religious tolerance, price control system, and patronage of Kashmiri handicrafts.',
    },
    {
      question: 'Which river originates from the Kailash Kund (Kaplash Kund) glacier in Bhaderwah/Doda hills and flows through Jammu city?',
      options: ['Chenab River', 'Tawi River', 'Ujh River', 'Basantar River'],
      answer: 'Tawi River',
      explanation: 'The Tawi River originates from the Kailash Kund glacier at Seoj Dhar near Bhaderwah and flows through Udhampur and Jammu city before joining the Chenab.',
    },
    {
      question: 'Dachigam National Park in Srinagar/Tral is the primary natural habitat of which critically endangered species?',
      options: ['Snow Leopard', 'Kashmir Stag (Hangul)', 'Markhor', 'Tibetan Antelope (Chiru)'],
      answer: 'Kashmir Stag (Hangul)',
      explanation: 'Dachigam National Park (141 sq km) is home to the critically endangered Kashmir Stag or Hangul (Cervus hanglu hanglu), the UT animal of Jammu and Kashmir.',
    },
    {
      question: 'Which folk theatre form of Kashmir combines dance, drama, mimicry, and social satire performed by traditional actors?',
      options: ['Rouf', 'Bhand Pather', 'Kud Dance', 'Hafiza Nagma'],
      answer: 'Bhand Pather',
      explanation: 'Bhand Pather is the centuries-old traditional folk theatre of Kashmir performed by open-air travelling troupes (Bhands) using the Swarnai and Nagara instruments.',
    },
    {
      question: 'Which Section of the J&K Reorganisation Act, 2019 deals with the abolition of the Legislative Council of the erstwhile State of Jammu and Kashmir?',
      options: ['Section 52', 'Section 57', 'Section 61', 'Section 75'],
      answer: 'Section 57',
      explanation: 'Section 57 of the J&K Reorganisation Act, 2019 formally abolished the Legislative Council (Upper House) of the erstwhile state, establishing a unicameral legislature.',
    },
    {
      question: 'Which lake in Bandipora district of Jammu and Kashmir is the largest freshwater lake in India, fed by the Jhelum River?',
      options: ['Dal Lake', 'Manasbal Lake', 'Wular Lake', 'Anchar Lake'],
      answer: 'Wular Lake',
      explanation: 'Wular Lake in Bandipora district is India’s largest freshwater lake of tectonic origin, regulating the flow of the Jhelum River and designated as a Ramsar site in 1990.',
    },
    {
      question: 'On which date did Maharaja Hari Singh sign the Instrument of Accession of Jammu and Kashmir with the Dominion of India?',
      options: ['15 August 1947', '24 October 1947', '26 October 1947', '27 October 1947'],
      answer: '26 October 1947',
      explanation: 'Maharaja Hari Singh signed the Instrument of Accession on 26 October 1947, which was accepted by Governor-General Lord Mountbatten on 27 October 1947.',
    },
  ],
  accounting: [
    {
      question: 'Under the traditional Golden Rules of Accounting, what is the rule for a Nominal Account?',
      options: [
        'Debit the receiver, Credit the giver',
        'Debit what comes in, Credit what goes out',
        'Debit all expenses and losses, Credit all incomes and gains',
        'Debit assets, Credit liabilities',
      ],
      answer: 'Debit all expenses and losses, Credit all incomes and gains',
      explanation: 'Nominal accounts represent revenue, expenses, gains, and losses. Therefore, all expenses and losses are debited, and all incomes and gains are credited.',
    },
    {
      question: 'If Total Assets of a business are ₹8,50,000 and External Liabilities are ₹3,20,000, what is the Owner’s Capital?',
      options: ['₹11,70,000', '₹5,30,000', '₹3,20,000', '₹4,25,000'],
      answer: '₹5,30,000',
      explanation: 'By the fundamental Accounting Equation (Assets = Liabilities + Capital), Capital = ₹8,50,000 − ₹3,20,000 = ₹5,30,000.',
    },
    {
      question: 'When starting with a Debit Balance (favorable balance) as per Cash Book in a Bank Reconciliation Statement (BRS), how are "Cheques issued but not yet presented for payment" treated?',
      options: ['Deducted from Cash Book balance', 'Added to Cash Book balance', 'Ignored completely', 'Recorded as an expense'],
      answer: 'Added to Cash Book balance',
      explanation: 'Issuing a cheque immediately reduces the Cash Book bank column, whereas the Pass Book balance remains higher until presentation. Hence it is added back to match the Pass Book.',
    },
    {
      question: 'Which Constitutional Amendment Act introduced the Goods and Services Tax (GST) in India?',
      options: ['100th Amendment Act', '101st Amendment Act, 2016', '102nd Amendment Act', '103rd Amendment Act'],
      answer: '101st Amendment Act, 2016',
      explanation: 'The 101st Constitutional Amendment Act, 2016 inserted Articles 246A, 269A, and 279A (GST Council), enabling the rollout of GST on 1 July 2017.',
    },
    {
      question: 'Which accounting concept states that a business enterprise is separate and distinct from its owner, making owner’s capital a liability of the firm?',
      options: ['Going Concern Concept', 'Business Entity Concept', 'Money Measurement Concept', 'Dual Aspect Concept'],
      answer: 'Business Entity Concept',
      explanation: 'Under the Separate Business Entity Concept, business transactions are recorded from the firm’s viewpoint, treating capital contributed by the proprietor as an internal liability.',
    },
    {
      question: 'Which accounting principle requires that anticipated losses should be provided for immediately, but anticipated profits should not be recorded until realized?',
      options: ['Consistency Convention', 'Materiality Convention', 'Conservatism (Prudence) Principle', 'Full Disclosure Principle'],
      answer: 'Conservatism (Prudence) Principle',
      explanation: 'The Convention of Conservatism (Prudence) follows the rule "anticipate no profit, but provide for all possible losses" (e.g., valuing closing stock at lower of cost or net realizable value).',
    },
    {
      question: 'What is the full form of PFMS, the web-based financial management application administered by the Controller General of Accounts (CGA)?',
      options: [
        'Public Fund Monitoring System',
        'Public Financial Management System',
        'Primary Financial Management Service',
        'Permanent Fund Management Scheme',
      ],
      answer: 'Public Financial Management System',
      explanation: 'PFMS (Public Financial Management System), developed by the Office of the Controller General of Accounts (Ministry of Finance), tracks funds released under Central and State schemes in real time.',
    },
    {
      question: 'A transaction that affects both the Cash Column and Bank Column on opposite sides of a Three-Column Cash Book is called a:',
      options: ['Compound Entry', 'Adjusting Entry', 'Contra Entry', 'Rectification Entry'],
      answer: 'Contra Entry',
      explanation: 'A Contra Entry (marked with "C" in the Ledger Folio column) occurs when cash is deposited into the bank or withdrawn from the bank for office use.',
    },
    {
      question: 'When a new partner is admitted into a partnership firm, the goodwill premium brought in by the incoming partner is shared by existing partners in their:',
      options: ['New Profit Sharing Ratio', 'Old Profit Sharing Ratio', 'Sacrificing Ratio', 'Gaining Ratio'],
      answer: 'Sacrificing Ratio',
      explanation: 'Existing partners are compensated for the share of profit they surrender in favor of the new partner; thus, goodwill premium is credited in the Sacrificing Ratio (Old Ratio − New Ratio).',
    },
    {
      question: 'Which book of original entry is also known as both a "Subsidiary Book" and a "Principal Book" (Ledger)?',
      options: ['Purchase Book', 'Sales Return Book', 'Cash Book', 'Journal Proper'],
      answer: 'Cash Book',
      explanation: 'The Cash Book serves as a book of original entry (recording cash/bank transactions chronologically) and as a ledger account (eliminating the need for a separate Cash Account).',
    },
    {
      question: 'Which type of error IS disclosed by a Trial Balance and causes its debit and credit totals to disagree?',
      options: ['Error of Complete Omission', 'Error of Principle', 'Compensating Error', 'Posting a wrong amount to one side of an account'],
      answer: 'Posting a wrong amount to one side of an account',
      explanation: 'One-sided errors (such as casting errors or posting the wrong figure to one account) cause the Trial Balance totals to disagree, whereas omission, principle, and compensating errors do not.',
    },
    {
      question: 'Wages paid for the installation of a new machinery should be debited to which account?',
      options: ['Wages Account', 'Machinery Account', 'Repairs Account', 'Profit and Loss Account'],
      answer: 'Machinery Account',
      explanation: 'Any expenditure incurred to bring a fixed asset to its working condition prior to put-to-use is a Capital Expenditure and must be capitalized into the Machinery Account.',
    },
    {
      question: 'In Cost Accounting, the aggregate of Direct Material, Direct Labour, and Direct Expenses is known as:',
      options: ['Factory Cost (Works Cost)', 'Cost of Production', 'Prime Cost', 'Total Cost'],
      answer: 'Prime Cost',
      explanation: 'Prime Cost (Flat Cost or Basic Cost) = Direct Material + Direct Labour + Direct Expenses.',
    },
    {
      question: 'Which source voucher is prepared by a seller and sent to a buyer when goods are returned by the buyer (Sales Return) to reduce the buyer’s liability?',
      options: ['Debit Note', 'Credit Note', 'Cash Memo', 'Pay-in-Slip'],
      answer: 'Credit Note',
      explanation: 'A Credit Note is issued by the seller to inform the buyer that their account has been credited on account of goods returned inward or an overcharge.',
    },
    {
      question: 'Under the Single Entry System (Accounts from Incomplete Records), the Statement of Affairs prepared to ascertain capital is similar to a:',
      options: ['Trial Balance', 'Trading Account', 'Balance Sheet', 'Cash Flow Statement'],
      answer: 'Balance Sheet',
      explanation: 'A Statement of Affairs lists assets on the right side and liabilities on the left side at a given date (like a Balance Sheet) to compute Opening or Closing Capital as a balancing figure.',
    },
    {
      question: 'If Opening Stock is ₹40,000, Net Purchases are ₹2,00,000, Direct Expenses are ₹20,000, and Closing Stock is ₹50,000, what is the Cost of Goods Sold (COGS)?',
      options: ['₹2,10,000', '₹2,60,000', '₹1,90,000', '₹2,40,000'],
      answer: '₹2,10,000',
      explanation: 'Cost of Goods Sold (COGS) = Opening Stock + Net Purchases + Direct Expenses − Closing Stock = 40,000 + 2,00,000 + 20,000 − 50,000 = ₹2,10,000.',
    },
    {
      question: 'In the absence of a Partnership Deed, what rate of interest is allowed on a loan advanced by a partner to the firm under the Indian Partnership Act, 1932?',
      options: ['No interest is allowed', '6% per annum', '10% per annum', '12% per annum'],
      answer: '6% per annum',
      explanation: 'Under Section 13(d) of the Indian Partnership Act, 1932, a partner is entitled to interest at 6% per annum on any loan or advance made to the firm beyond agreed capital.',
    },
    {
      question: 'Which tax is levied by the Central Government on inter-state supply of goods and services under the GST regime?',
      options: ['CGST', 'SGST', 'IGST (Integrated GST)', 'UTGST'],
      answer: 'IGST (Integrated GST)',
      explanation: 'Under Article 269A of the Constitution, Integrated GST (IGST) is levied and collected by the Centre on all inter-state supplies and imports, then apportioned between the Centre and destination State.',
    },
    {
      question: 'Which statement in auditing is captured by the famous legal dictum from the Kingston Cotton Mill case: "An auditor is a watchdog and not a _____"?',
      options: ['Police officer', 'Bloodhound', 'Judge', 'Guarantor'],
      answer: 'Bloodhound',
      explanation: 'In Re: Kingston Cotton Mill Co. (1896), Lord Justice Lopes held that "An auditor is not bound to be a detective; he is a watchdog, but not a bloodhound."',
    },
    {
      question: 'What is the Break-Even Point (in units) if Fixed Cost is ₹1,20,000, Selling Price per unit is ₹50, and Variable Cost per unit is ₹30?',
      options: ['4,000 units', '6,000 units', '2,400 units', '8,000 units'],
      answer: '6,000 units',
      explanation: 'Contribution per unit = Selling Price − Variable Cost = ₹50 − ₹30 = ₹20. Break-Even Point = Fixed Cost / Contribution per unit = ₹1,20,000 / ₹20 = 6,000 units.',
    },
  ],
  cs: [
    {
      question: 'Which type of semiconductor memory is used to build CPU Cache memory because of its ultra-fast access speed and no need for periodic refreshing?',
      options: ['DRAM (Dynamic RAM)', 'SRAM (Static RAM)', 'EEPROM', 'Magnetic Core Memory'],
      answer: 'SRAM (Static RAM)',
      explanation: 'Static RAM (SRAM) uses flip-flop latches rather than capacitors, requires no refresh cycles, and is significantly faster than DRAM, making it the standard for L1/L2/L3 CPU cache.',
    },
    {
      question: 'At which layer of the 7-layer OSI Reference Model do Routers operate to route packets using logical IP addresses?',
      options: ['Data Link Layer (Layer 2)', 'Network Layer (Layer 3)', 'Transport Layer (Layer 4)', 'Session Layer (Layer 5)'],
      answer: 'Network Layer (Layer 3)',
      explanation: 'Routers operate at the Network Layer (Layer 3) of the OSI model, inspecting logical IP headers to determine the optimal path across interconnected networks.',
    },
    {
      question: 'In Microsoft PowerPoint, which shortcut key starts the slide show from the CURRENT slide instead of the first slide?',
      options: ['F5', 'Shift + F5', 'Ctrl + F5', 'Alt + F5'],
      answer: 'Shift + F5',
      explanation: 'Pressing F5 launches the presentation from Slide 1, whereas Shift + F5 launches the slide show directly from the currently active slide.',
    },
    {
      question: 'Which shortcut key in Microsoft Excel immediately inserts a new blank worksheet into the active workbook?',
      options: ['Shift + F11', 'Ctrl + N', 'Alt + F1', 'Ctrl + F11'],
      answer: 'Shift + F11',
      explanation: 'Shift + F11 inserts a new worksheet in MS Excel, whereas Alt + F1 creates an embedded chart of the selected data range.',
    },
    {
      question: 'Which component of the Central Processing Unit (CPU) holds the memory address of the NEXT instruction to be fetched and executed?',
      options: ['Accumulator (AC)', 'Instruction Register (IR)', 'Program Counter (PC)', 'Memory Buffer Register (MBR)'],
      answer: 'Program Counter (PC)',
      explanation: 'The Program Counter (PC), also called the Instruction Pointer (IP), stores the memory address of the next instruction to be fetched from main memory.',
    },
    {
      question: 'Which input technology is predominantly used by banks to read the iron-oxide printed routing and cheque numbers at the bottom of cheques?',
      options: ['OMR (Optical Mark Reader)', 'OCR (Optical Character Recognition)', 'MICR (Magnetic Ink Character Recognition)', 'Barcode Reader'],
      answer: 'MICR (Magnetic Ink Character Recognition)',
      explanation: 'MICR reads characters printed with magnetic ink (containing iron oxide) at the bottom of bank cheques using E-13B or CMC-7 fonts.',
    },
    {
      question: 'Which generation of computers replaced bulky vacuum tubes with Transistors invented at Bell Laboratories?',
      options: ['First Generation (1940–1956)', 'Second Generation (1956–1963)', 'Third Generation (1964–1971)', 'Fourth Generation (1971–Present)'],
      answer: 'Second Generation (1956–1963)',
      explanation: 'Second Generation computers replaced First Generation vacuum tubes with transistors, while Third Generation introduced Integrated Circuits (ICs) and Fourth Generation introduced VLSI Microprocessors.',
    },
    {
      question: 'Which protocol is used to send outgoing emails from a mail client to a mail server (or between mail servers) over TCP port 25/587?',
      options: ['POP3', 'IMAP', 'SMTP (Simple Mail Transfer Protocol)', 'SNMP'],
      answer: 'SMTP (Simple Mail Transfer Protocol)',
      explanation: 'SMTP is a push protocol used for sending outgoing email messages, while POP3 and IMAP are pull protocols used to retrieve emails from a mail server.',
    },
    {
      question: 'In MS Excel, what does the cell reference "$A$1" represent when copying a formula across rows and columns?',
      options: ['Relative Reference', 'Absolute Reference', 'Mixed Reference', 'Circular Reference'],
      answer: 'Absolute Reference',
      explanation: 'Placing a dollar sign ($) before both the column letter and row number ($A$1) locks both coordinates, creating an Absolute Cell Reference.',
    },
    {
      question: 'Which type of malware disguises itself as legitimate, useful software to trick users into installing it, without self-replicating?',
      options: ['Computer Worm', 'Trojan Horse', 'Polymorphic Virus', 'Boot Sector Virus'],
      answer: 'Trojan Horse',
      explanation: 'A Trojan Horse masquerades as a benign program to gain unauthorized backdoor access, unlike worms and viruses which self-replicate.',
    },
    {
      question: 'What is the binary equivalent of the decimal number 45?',
      options: ['101101', '110101', '101011', '100111'],
      answer: '101101',
      explanation: '45 = 32 + 8 + 4 + 1 = (1 × 2⁵) + (0 × 2⁴) + (1 × 2³) + (1 × 2²) + (0 × 2¹) + (1 × 2⁰) = 101101₂.',
    },
    {
      question: 'In an Operating System, a situation where two or more processes are blocked indefinitely waiting for resources held by each other is called:',
      options: ['Thrashing', 'Paging', 'Deadlock', 'Spooling'],
      answer: 'Deadlock',
      explanation: 'A Deadlock occurs when four Coffman conditions hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.',
    },
    {
      question: 'Which keyboard shortcut is used in MS Word to insert a Hyperlink on selected text?',
      options: ['Ctrl + H', 'Ctrl + K', 'Ctrl + L', 'Ctrl + J'],
      answer: 'Ctrl + K',
      explanation: 'Ctrl + K opens the Insert Hyperlink dialog box in MS Word, Excel, and PowerPoint (Ctrl + H opens Find & Replace; Ctrl + J justifies text).',
    },
    {
      question: 'During the computer booting process, which diagnostic routine stored in ROM/BIOS checks whether hardware components (RAM, keyboard, disk drives) are functioning properly?',
      options: ['CMOS Setup', 'POST (Power-On Self-Test)', 'MBR Loader', 'Defragmentation'],
      answer: 'POST (Power-On Self-Test)',
      explanation: 'Immediately upon powering on, the BIOS firmware executes POST (Power-On Self-Test) to verify hardware integrity before loading the bootloader.',
    },
    {
      question: 'In a Relational Database Management System (RDBMS) like MS Access, a key that uniquely identifies each record (row/tuple) in a table and cannot contain NULL values is called:',
      options: ['Foreign Key', 'Candidate Key', 'Primary Key', 'Composite Key'],
      answer: 'Primary Key',
      explanation: 'A Primary Key enforces entity integrity by uniquely identifying every tuple in a relation and prohibiting duplicate or NULL values.',
    },
    {
      question: 'What was the name of the world’s first known computer virus that infected ARPANET PDP-10 mainframes in 1971 displaying "I’m the creeper, catch me if you can"?',
      options: ['Brain', 'Creeper', 'Elk Cloner', 'ILOVEYOU'],
      answer: 'Creeper',
      explanation: 'Creeper (written by Bob Thomas at BBN in 1971) was the first experimental self-replicating worm/virus on ARPANET, while "Brain" (1986) was the first MS-DOS PC virus.',
    },
    {
      question: 'Which open-source operating system kernel was created by Linus Torvalds in 1991?',
      options: ['FreeBSD', 'Linux', 'Solaris', 'Minix'],
      answer: 'Linux',
      explanation: 'Linus Torvalds released the open-source Linux kernel in 1991 under the GNU General Public License (GPL).',
    },
    {
      question: 'In MS Word, which feature allows you to send a personalized letter or certificate to hundreds of recipients by linking a main document with an Excel data source?',
      options: ['Track Changes', 'Mail Merge', 'Macro Recorder', 'AutoText'],
      answer: 'Mail Merge',
      explanation: 'Mail Merge (under the Mailings tab) combines a template document with a structured recipient list to generate batch letters, labels, or envelopes.',
    },
    {
      question: 'How many bits make up an IPv4 address versus an IPv6 address?',
      options: ['32 bits and 64 bits', '32 bits and 128 bits', '64 bits and 128 bits', '16 bits and 64 bits'],
      answer: '32 bits and 128 bits',
      explanation: 'IPv4 uses 32-bit addresses written in dotted-decimal notation (4 octets), whereas IPv6 uses 128-bit addresses written in 8 hexadecimal groups.',
    },
    {
      question: 'Which Government of India cloud-based platform allows citizens to store, share, and verify official digital documents and certificates legally at par with physical originals under the IT Act?',
      options: ['SWAYAM', 'DigiLocker', 'e-NAM', 'PRAGATI'],
      answer: 'DigiLocker',
      explanation: 'DigiLocker is a flagship Digital India initiative under MeitY providing authentic digital document wallets recognized under Rule 9A of the IT Rules.',
    },
  ],
  science: [
    {
      question: 'Deficiency of which vitamin leads to defective blood clotting (hemorrhage) in humans?',
      options: ['Vitamin A (Retinol)', 'Vitamin C (Ascorbic Acid)', 'Vitamin K (Phylloquinone)', 'Vitamin D (Calciferol)'],
      answer: 'Vitamin K (Phylloquinone)',
      explanation: 'Vitamin K is essential for hepatic synthesis of prothrombin (Factor II) and clotting factors VII, IX, and X. Its deficiency causes prolonged bleeding.',
    },
    {
      question: 'Which optical phenomenon is responsible for the twinkling of stars in the night sky?',
      options: ['Total Internal Reflection', 'Atmospheric Refraction', 'Dispersion of Light', 'Tyndall Effect'],
      answer: 'Atmospheric Refraction',
      explanation: 'Starlight undergoes continuous refraction through atmospheric layers of fluctuating refractive indices, causing apparent shifts in position and brightness.',
    },
    {
      question: 'Which international treaty was adopted in 1987 to phase out Ozone Depleting Substances (ODS) such as Chlorofluorocarbons (CFCs)?',
      options: ['Kyoto Protocol', 'Montreal Protocol', 'Paris Agreement', 'Basel Convention'],
      answer: 'Montreal Protocol',
      explanation: 'The Montreal Protocol on Substances that Deplete the Ozone Layer (signed 16 September 1987) successfully phased out CFCs and halons.',
    },
    {
      question: 'According to Lindeman’s 10% Law of Energy Flow in an ecosystem, if producers fix 10,000 Joules of solar energy, how much energy reaches the Secondary Consumers?',
      options: ['1,000 Joules', '100 Joules', '10 Joules', '1 Joule'],
      answer: '100 Joules',
      explanation: 'Producers (10,000 J) → Primary Consumers/Herbivores (10% = 1,000 J) → Secondary Consumers/Carnivores (10% of 1,000 J = 100 J).',
    },
    {
      question: 'Which vascular tissue in plants is responsible for the upward transport of water and dissolved minerals from roots to leaves?',
      options: ['Phloem', 'Xylem', 'Cambium', 'Parenchyma'],
      answer: 'Xylem',
      explanation: 'Xylem vessels and tracheids conduct water and mineral salts unidirectionally upward, whereas Phloem translocates photosynthetic food bidirectionally.',
    },
    {
      question: 'What is the SI unit of Electric Power, and how many Joules are equal to 1 kilowatt-hour (1 kWh) of commercial electrical energy?',
      options: ['Watt; 3.6 × 10⁵ J', 'Watt; 3.6 × 10⁶ J', 'Joule; 3.6 × 10⁶ J', 'Volt-Ampere; 1000 J'],
      answer: 'Watt; 3.6 × 10⁶ J',
      explanation: 'Electric power is measured in Watts (P = VI). 1 kWh = 1000 W × 3600 seconds = 3.6 × 10⁶ Joules (3.6 Megajoules).',
    },
    {
      question: 'Which non-metal exists as a reddish-brown liquid at room temperature (25°C)?',
      options: ['Mercury', 'Bromine', 'Gallium', 'Iodine'],
      answer: 'Bromine',
      explanation: 'Bromine (atomic number 35, halogen group) is the only non-metal that is liquid at room temperature, whereas Mercury is the only liquid metal.',
    },
    {
      question: 'Newton’s First Law of Motion is also known as the Law of:',
      options: ['Conservation of Momentum', 'Action and Reaction', 'Inertia (Galileo’s Law)', 'Universal Gravitation'],
      answer: 'Inertia (Galileo’s Law)',
      explanation: 'Newton’s First Law defines Inertia—the inherent property of a body to resist any change in its state of rest or uniform rectilinear motion.',
    },
    {
      question: 'Which metal is coated onto iron and steel articles in the process of "Galvanization" to prevent rusting?',
      options: ['Copper', 'Tin', 'Zinc', 'Chromium'],
      answer: 'Zinc',
      explanation: 'Galvanization applies a protective sacrificial coating of Zinc over iron/steel because Zinc is more electropositive and oxidizes preferentially.',
    },
    {
      question: 'Which communicable disease is caused by the protozoan parasite Plasmodium transmitted by the bite of an infected female Anopheles mosquito?',
      options: ['Dengue Fever', 'Malaria', 'Filariasis', 'Kala-azar'],
      answer: 'Malaria',
      explanation: 'Malaria is caused by Plasmodium species (P. vivax, P. falciparum) transmitted via female Anopheles mosquitoes; Dengue is a viral disease spread by Aedes aegypti.',
    },
    {
      question: 'If three resistors of 2 Ω, 3 Ω, and 6 Ω are connected in parallel across a battery, what is their equivalent resistance?',
      options: ['11 Ω', '1 Ω', '0.5 Ω', '3 Ω'],
      answer: '1 Ω',
      explanation: '1/R_eq = 1/2 + 1/3 + 1/6 = (3 + 2 + 1)/6 = 6/6 = 1 Ω.',
    },
    {
      question: 'Which gas is the primary constituent of Biogas (Gobar Gas) and Compressed Natural Gas (CNG)?',
      options: ['Butane', 'Propane', 'Methane (CH₄)', 'Ethane'],
      answer: 'Methane (CH₄)',
      explanation: 'Methane (CH₄) constitutes 55%–75% of biogas and over 85% of CNG, whereas LPG consists mainly of Propane and Butane.',
    },
    {
      question: 'What is the chemical name of Baking Soda, and which gas is evolved when it is heated or reacted with an acid?',
      options: ['Sodium Carbonate; Oxygen', 'Sodium Hydrogen Carbonate (NaHCO₃); Carbon Dioxide', 'Calcium Oxychloride; Chlorine', 'Sodium Hydroxide; Hydrogen'],
      answer: 'Sodium Hydrogen Carbonate (NaHCO₃); Carbon Dioxide',
      explanation: 'Baking soda is Sodium Bicarbonate (NaHCO₃), which releases CO₂ gas on heating, making baked goods light and spongy.',
    },
    {
      question: 'Which organelle is known as the "Powerhouse of the Cell" because it synthesizes ATP via aerobic cellular respiration (Krebs cycle)?',
      options: ['Ribosome', 'Lysosome', 'Mitochondria', 'Golgi Apparatus'],
      answer: 'Mitochondria',
      explanation: 'Mitochondria generate Adenosine Triphosphate (ATP), the energy currency of the cell, through oxidative phosphorylation.',
    },
    {
      question: 'Which defect of vision occurs when a person can see nearby objects clearly but cannot see distant objects distinctly, and how is it corrected?',
      options: ['Hypermetropia; Convex Lens', 'Myopia (Near-sightedness); Concave Lens', 'Presbyopia; Cylindrical Lens', 'Astigmatism; Convex Mirror'],
      answer: 'Myopia (Near-sightedness); Concave Lens',
      explanation: 'In Myopia, the image of a distant object forms in front of the retina; a diverging (Concave) lens of suitable focal length restores focus onto the retina.',
    },
    {
      question: 'What is the pH of pure water at 25°C, and how does the pH change when an acid is added?',
      options: ['7.0; pH increases above 7', '7.0; pH decreases below 7', '0; pH becomes 7', '14.0; pH decreases'],
      answer: '7.0; pH decreases below 7',
      explanation: 'Pure neutral water has a pH of 7.0 at 25°C. Adding an acid increases H⁺ ion concentration, lowering pH below 7.',
    },
    {
      question: 'Scurvy (bleeding gums and delayed wound healing) is caused by the deficiency of which water-soluble vitamin?',
      options: ['Vitamin B1 (Thiamine)', 'Vitamin B12 (Cyanocobalamin)', 'Vitamin C (Ascorbic Acid)', 'Vitamin D (Calciferol)'],
      answer: 'Vitamin C (Ascorbic Acid)',
      explanation: 'Vitamin C (Ascorbic Acid), abundant in citrus fruits and amla, is required for collagen synthesis; its deficiency causes Scurvy.',
    },
    {
      question: 'In a chemical reaction, a substance that gains oxygen or loses hydrogen (or loses electrons) is said to be:',
      options: ['Reduced', 'Oxidized', 'Neutralized', 'Hydrolyzed'],
      answer: 'Oxidized',
      explanation: 'Oxidation is the addition of oxygen, removal of hydrogen, or loss of electrons (OIL RIG: Oxidation Is Loss, Reduction Is Gain).',
    },
    {
      question: 'Excessive enrichment of water bodies with nutrients (nitrates and phosphates from agricultural runoff) leading to dense algal blooms and oxygen depletion is called:',
      options: ['Biomagnification', 'Eutrophication', 'Nitrification', 'Putrefaction'],
      answer: 'Eutrophication',
      explanation: 'Eutrophication causes algal blooms that increase Biochemical Oxygen Demand (BOD) and suffocate aquatic life.',
    },
    {
      question: 'If the mass of an object on Earth is 60 kg, what will be its mass and weight on the Moon (where acceleration due to gravity is 1/6th of Earth’s)?',
      options: ['Mass = 10 kg, Weight = 98 N', 'Mass = 60 kg, Weight = 1/6th of weight on Earth (~98 N)', 'Mass = 10 kg, Weight = 10 N', 'Mass = 60 kg, Weight = 588 N'],
      answer: 'Mass = 60 kg, Weight = 1/6th of weight on Earth (~98 N)',
      explanation: 'Mass (60 kg) is an intrinsic scalar quantity and remains constant everywhere, whereas Weight (W = mg) becomes 1/6th on the Moon (~98 N vs ~588 N on Earth).',
    },
  ],
  grammar: [
    {
      question: 'Choose the correct Passive Voice form of: "The committee has approved the new financial proposal."',
      options: [
        'The new financial proposal was approved by the committee.',
        'The new financial proposal has been approved by the committee.',
        'The new financial proposal had been approved by the committee.',
        'The new financial proposal is being approved by the committee.',
      ],
      answer: 'The new financial proposal has been approved by the committee.',
      explanation: 'Present Perfect Active (has/have + V3) transforms into Present Perfect Passive (has/have + been + V3).',
    },
    {
      question: 'Fill in the blank with the correct preposition: "He is senior _____ me by five years in the department."',
      options: ['than', 'to', 'from', 'over'],
      answer: 'to',
      explanation: 'Latin comparative adjectives ending in -ior (senior, junior, superior, inferior, prior, anterior) always take the preposition "to" instead of "than".',
    },
    {
      question: 'What is the meaning of the idiom "To burn the midnight oil"?',
      options: ['To waste expensive fuel', 'To work or study late into the night', 'To instigate a quarrel', 'To destroy old records'],
      answer: 'To work or study late into the night',
      explanation: '"To burn the midnight oil" means to read, study, or work diligently late into the night.',
    },
    {
      question: 'Convert into Indirect Speech: The teacher said to the students, "The Earth revolves around the Sun."',
      options: [
        'The teacher told the students that the Earth revolved around the Sun.',
        'The teacher told the students that the Earth revolves around the Sun.',
        'The teacher asked the students if the Earth revolves around the Sun.',
        'The teacher said that the Earth had revolved around the Sun.',
      ],
      answer: 'The teacher told the students that the Earth revolves around the Sun.',
      explanation: 'When the reported speech expresses a universal truth, scientific fact, or proverb, the tense inside the reported clause remains unchanged (Present Simple).',
    },
    {
      question: 'Fill in the blank with the correct article: "He is _____ honest officer who holds _____ M.A. degree in Economics."',
      options: ['a, a', 'an, an', 'an, a', 'the, a'],
      answer: 'an, an',
      explanation: '"Honest" begins with a silent "h" (vowel sound /ɒ/), and "M.A." begins with the vowel sound /ɛm/, so both take the indefinite article "an".',
    },
    {
      question: 'Choose the correct verb form: "Neither the director nor the accountants _____ present at the audit meeting yesterday."',
      options: ['was', 'were', 'is', 'has been'],
      answer: 'were',
      explanation: 'When two subjects are joined by "Neither...nor" or "Either...or", the verb agrees in number and person with the nearer subject ("accountants" = plural → "were").',
    },
    {
      question: 'Complete the Type-3 Conditional sentence: "If she had prepared the ledger carefully, the trial balance _____."',
      options: ['will tally', 'would tally', 'would have tallied', 'tallied'],
      answer: 'would have tallied',
      explanation: 'In a Type-3 Conditional (unfulfilled past condition), the "If" clause uses Past Perfect (had + V3) and the main clause uses "would have + V3".',
    },
    {
      question: 'Identify the type of subordinate clause in the sentence: "I know the village WHERE HE WAS BORN."',
      options: ['Noun Clause', 'Adjective (Relative) Clause', 'Adverb Clause of Place', 'Principal Clause'],
      answer: 'Adjective (Relative) Clause',
      explanation: '"Where he was born" qualifies the antecedent noun "the village", functioning as an Adjective (Relative) Clause.',
    },
    {
      question: 'Choose the word that is nearest in meaning (Synonym) to "EPHEMERAL":',
      options: ['Eternal', 'Short-lived / Transient', 'Arrogant', 'Mysterious'],
      answer: 'Short-lived / Transient',
      explanation: '"Ephemeral" means lasting for a very short time (synonyms: transient, fleeting, evanescent; antonym: permanent/eternal).',
    },
    {
      question: 'Choose the word that is opposite in meaning (Antonym) to "BENEVOLENT":',
      options: ['Generous', 'Malevolent', 'Compassionate', 'Affluent'],
      answer: 'Malevolent',
      explanation: '"Benevolent" means well-meaning and kindly, whereas "Malevolent" means having or showing a wish to do evil to others.',
    },
    {
      question: 'Fill in the blank with the correct pair of homophones: "The _____ of the college refused to compromise on his moral _____."',
      options: ['Principle, Principal', 'Principal, Principle', 'Principal, Principal', 'Principle, Principle'],
      answer: 'Principal, Principle',
      explanation: '"Principal" means the head of an institution (or main sum of money), whereas "Principle" means a fundamental truth, rule, or moral standard.',
    },
    {
      question: 'Which tense is correctly used with "since" or "for" to denote an action that began in the past and is still continuing in the present?',
      options: ['Simple Present Tense', 'Simple Past Tense', 'Present Perfect Continuous Tense', 'Past Continuous Tense'],
      answer: 'Present Perfect Continuous Tense',
      explanation: 'Present Perfect Continuous (has/have been + V-ing) is used for actions starting in the past and continuing up to the present moment (e.g., "It has been raining since morning").',
    },
    {
      question: 'Choose the correct modal auxiliary: "Candidates _____ carry their admit card to the examination hall; it is mandatory."',
      options: ['might', 'must', 'could', 'may'],
      answer: 'must',
      explanation: '"Must" expresses strong obligation, compulsion, or official necessity.',
    },
    {
      question: 'What does the idiom "A white elephant" signify?',
      options: ['A rare and sacred achievement', 'A costly possession that is burdensome and useless to maintain', 'An honest and impartial judge', 'A sudden unexpected windfall'],
      answer: 'A costly possession that is burdensome and useless to maintain',
      explanation: '"A white elephant" refers to an expensive asset whose upkeep cost far outweighs its practical utility.',
    },
    {
      question: 'Choose the correct preposition: "The accused was acquitted _____ all charges by the High Court."',
      options: ['from', 'of', 'by', 'with'],
      answer: 'of',
      explanation: 'The verb "acquit" (as well as "accuse", "convict", "guilty", and "fond") takes the fixed preposition "of" (acquitted of charges).',
    },
    {
      question: 'Rearrange the jumbled parts (P, Q, R, S) to form a coherent sentence: P: in the examination / Q: hard work and consistency / R: are the true keys / S: to achieving top merit',
      options: ['Q R S P', 'P Q R S', 'R S Q P', 'Q S R P'],
      answer: 'Q R S P',
      explanation: 'Subject (Q: Hard work and consistency) + Verb (R: are the true keys) + Complement (S: to achieving top merit) + Modifier (P: in the examination).',
    },
    {
      question: 'Spot the grammatical error: "One of the candidate (A) / who applied for the post (B) / has been selected (C) / No error (D)."',
      options: ['Part A ("One of the candidate" should be "One of the candidates")', 'Part B', 'Part C', 'No error'],
      answer: 'Part A ("One of the candidate" should be "One of the candidates")',
      explanation: 'The phrase "One of the..." is always followed by a PLURAL noun/pronoun ("candidates") and a SINGULAR verb ("has").',
    },
    {
      question: 'Change into Passive Voice: "Who wrote the Rajatarangini?"',
      options: ['By whom the Rajatarangini was written?', 'By whom was the Rajatarangini written?', 'Who was written the Rajatarangini by?', 'Whom wrote the Rajatarangini?'],
      answer: 'By whom was the Rajatarangini written?',
      explanation: 'Interrogative sentences starting with "Who" in Past Simple Active change to "By whom + was/were + Object + V3?" in Passive Voice.',
    },
    {
      question: 'Choose the correct homophone: "The stationery shop sells fine writing _____."',
      options: ['stationary', 'stationery', 'statuary', 'stature'],
      answer: 'stationery',
      explanation: '"Stationery" (with an "e" for envelope/pen) means writing and office materials, whereas "Stationary" (with an "a") means not moving.',
    },
    {
      question: 'Fill in the blank: "No sooner had the bell rung _____ the students entered the classroom."',
      options: ['when', 'than', 'then', 'before'],
      answer: 'than',
      explanation: 'The correlative conjunction "No sooner..." is always paired with "than" (whereas "Hardly/Scarcely..." is paired with "when").',
    },
  ],
  statistics: [
    {
      question: 'In a moderately skewed distribution, if the Arithmetic Mean is 25 and the Median is 23, what is the value of the Mode?',
      options: ['19', '21', '24', '17'],
      answer: '19',
      explanation: 'Using Karl Pearson’s empirical formula: Mode = 3(Median) − 2(Mean) = 3(23) − 2(25) = 69 − 50 = 19.',
    },
    {
      question: 'Which price index number satisfies both the Time Reversal Test and the Factor Reversal Test?',
      options: ['Laspeyres Index Number', 'Paasche Index Number', 'Fisher’s Ideal Index Number', 'Marshall-Edgeworth Index Number'],
      answer: 'Fisher’s Ideal Index Number',
      explanation: 'Fisher’s Ideal Index is the geometric mean of Laspeyres and Paasche indices (F = √(L × P)) and satisfies both Time Reversal and Factor Reversal tests.',
    },
    {
      question: 'If the Net Reproduction Rate (NRR) of a population is exactly 1.0, what demographic trend does it indicate?',
      options: ['Rapid population decline', 'Exact replacement level (stationary population trend)', 'Population doubling every decade', 'Zero birth rate'],
      answer: 'Exact replacement level (stationary population trend)',
      explanation: 'An NRR of 1.0 means each generation of mothers produces exactly enough surviving daughters to replace themselves in the population.',
    },
    {
      question: 'For any set of positive distinct observations, what is the correct algebraic relationship among Arithmetic Mean (AM), Geometric Mean (GM), and Harmonic Mean (HM)?',
      options: ['AM < GM < HM', 'AM ≥ GM ≥ HM', 'GM ≥ AM ≥ HM', 'HM ≥ GM ≥ AM'],
      answer: 'AM ≥ GM ≥ HM',
      explanation: 'For positive observations, AM ≥ GM ≥ HM (with equality holding only when all observations are identical), and for two numbers, GM² = AM × HM.',
    },
    {
      question: 'Data collected for the very first time directly from the field by an investigator or enumerator for a specific inquiry is called:',
      options: ['Secondary Data', 'Primary Data', 'Published Administrative Data', 'Time Series Data'],
      answer: 'Primary Data',
      explanation: 'Primary data is original, first-hand information collected afresh for the investigation at hand, whereas Secondary data has already been collected by others.',
    },
    {
      question: 'In a statistical table, what are the headings given to the vertical columns and horizontal rows respectively called?',
      options: ['Stubs and Captions', 'Captions and Stubs', 'Headnote and Footnote', 'Title and Body'],
      answer: 'Captions and Stubs',
      explanation: 'In tabulation, column headings (top of vertical columns) are called Captions (or Box Heads), while row headings (leftmost column) are called Stubs.',
    },
    {
      question: 'Which graphical curve is used to determine the Median and Quartiles of a frequency distribution from cumulative frequencies?',
      options: ['Histogram', 'Frequency Polygon', 'Ogive (Cumulative Frequency Curve)', 'Pie Chart'],
      answer: 'Ogive (Cumulative Frequency Curve)',
      explanation: 'The intersection of the "Less Than" and "More Than" Ogives gives the Median on the horizontal axis (Histogram is used to locate the Mode graphically).',
    },
    {
      question: 'Which index number uses Base Year quantities (q₀) as weights and generally exhibits an upward bias?',
      options: ['Paasche’s Index', 'Laspeyres’ Index', 'Fisher’s Index', 'Dorbish-Bowley Index'],
      answer: 'Laspeyres’ Index',
      explanation: 'Laspeyres Price Index = [∑(p₁q₀) / ∑(p₀q₀)] × 100 weights prices by base-period quantities (q₀), whereas Paasche uses current-period quantities (q₁).',
    },
    {
      question: 'In the Theory of Attributes, if there are n dichotomous attributes, what is the total number of ultimate class frequencies (of order n)?',
      options: ['n²', '2ⁿ', '3ⁿ', '2n'],
      answer: '2ⁿ',
      explanation: 'For n dichotomous attributes, there are 2ⁿ ultimate class frequencies and 3ⁿ total class frequencies of all orders.',
    },
    {
      question: 'If Yule’s Coefficient of Association (Q) between two attributes A and B is equal to 0, then the attributes A and B are:',
      options: ['Completely positively associated', 'Completely dissociated', 'Statistically independent', 'Inconsistent'],
      answer: 'Statistically independent',
      explanation: 'When (AB)(αβ) = (Aβ)(αB), Yule’s Q = 0, indicating that attributes A and B are independent.',
    },
    {
      question: 'How is Crude Birth Rate (CBR) defined in Vital Statistics?',
      options: [
        'Number of live births per 100 women of reproductive age',
        'Number of live births in a year per 1,000 mid-year population',
        'Number of live births minus deaths per 1,000 population',
        'Number of female live births per 1,000 male births',
      ],
      answer: 'Number of live births in a year per 1,000 mid-year population',
      explanation: 'CBR = (Total live births during the year / Mid-year total population) × 1,000.',
    },
    {
      question: 'What is the algebraic sum of deviations of a set of observations taken from their Arithmetic Mean [∑(xᵢ − x̄)]?',
      options: ['Minimum but positive', 'Always equal to Zero', 'Equal to Standard Deviation', 'Equal to 1'],
      answer: 'Always equal to Zero',
      explanation: 'A fundamental mathematical property of the Arithmetic Mean is that the sum of deviations of observations from their mean is always zero: ∑(xᵢ − x̄) = 0.',
    },
    {
      question: 'Which measure of central tendency is positional, unaffected by extreme outliers, and best suited for open-end class intervals?',
      options: ['Arithmetic Mean', 'Geometric Mean', 'Median', 'Harmonic Mean'],
      answer: 'Median',
      explanation: 'The Median depends only on the middle position of ordered observations, making it robust against extreme outliers and computable even when end classes are open.',
    },
    {
      question: 'If two events A and B are independent with P(A) = 0.4 and P(B) = 0.5, what is the probability of P(A ∪ B)?',
      options: ['0.90', '0.70', '0.20', '0.50'],
      answer: '0.70',
      explanation: 'For independent events, P(A ∩ B) = P(A) × P(B) = 0.4 × 0.5 = 0.20. Thus P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0.4 + 0.5 − 0.2 = 0.70.',
    },
    {
      question: 'According to the 2011 Census of India, which year is known as the "Year of the Great Divide" in India’s demographic history?',
      options: ['1901', '1921', '1951', '1981'],
      answer: '1921',
      explanation: '1921 is called the Year of the Great Divide because the 1911–1921 decade was the only census decade in modern Indian history to record a negative population growth (-0.31%), after which population grew steadily.',
    },
    {
      question: 'Which sampling method divides a heterogeneous population into homogeneous subgroups (strata) and then draws a random sample from each subgroup?',
      options: ['Quota Sampling', 'Snowball Sampling', 'Stratified Random Sampling', 'Convenience Sampling'],
      answer: 'Stratified Random Sampling',
      explanation: 'Stratified Random Sampling partitions a heterogeneous population into non-overlapping homogeneous strata and samples randomly within each stratum.',
    },
    {
      question: 'In designing a good statistical questionnaire, questions arranged in a logical flow from general/simple to specific/sensitive topics follow which approach?',
      options: ['Random Sequence', 'Funnel Approach', 'Circular Approach', 'Inverted Pyramid'],
      answer: 'Funnel Approach',
      explanation: 'The Funnel Approach starts with broad, easy, non-threatening questions to build rapport before narrowing down to specific questions.',
    },
    {
      question: 'Which index number is officially used by the Reserve Bank of India (RBI) as the nominal anchor for flexible inflation targeting (4% ± 2%)?',
      options: ['Wholesale Price Index (WPI)', 'CPI-Combined (Consumer Price Index - Combined)', 'CPI-Industrial Workers', 'GDP Deflator'],
      answer: 'CPI-Combined (Consumer Price Index - Combined)',
      explanation: 'Following the Urjit Patel Committee recommendations, the RBI uses headline CPI-Combined (published by NSO, MoSPI) as the nominal anchor for monetary policy.',
    },
    {
      question: 'Why can the Gross Reproduction Rate (GRR) never be smaller than the Net Reproduction Rate (NRR)?',
      options: ['Because NRR ignores male births', 'Because NRR accounts for female mortality before completing reproductive age (GRR ≥ NRR)', 'Because GRR includes migration', 'Because NRR is multiplied by 1,000'],
      answer: 'Because NRR accounts for female mortality before completing reproductive age (GRR ≥ NRR)',
      explanation: 'NRR incorporates age-specific survival probabilities (mortality) of females from birth through childbearing years; hence NRR ≤ GRR, with equality only if mortality is zero.',
    },
    {
      question: 'Under which Ministry does the Office of the Registrar General and Census Commissioner of India conduct the decennial Population Census?',
      options: ['Ministry of Statistics and Programme Implementation', 'Ministry of Home Affairs', 'Ministry of Finance', 'NITI Aayog'],
      answer: 'Ministry of Home Affairs',
      explanation: 'The decennial Census of India is conducted under the Census Act, 1948 by the Office of the Registrar General & Census Commissioner under the Ministry of Home Affairs.',
    },
  ],
  math: [
    {
      question: 'What is the difference between Compound Interest and Simple Interest on ₹10,000 for 2 years at 10% per annum compounded annually?',
      options: ['₹50', '₹100', '₹200', '₹150'],
      answer: '₹100',
      explanation: 'For 2 years, CI − SI = P(R/100)² = 10,000 × (10/100)² = 10,000 × (1/100) = ₹100.',
    },
    {
      question: 'If a finite set A contains 5 elements, how many elements are there in its Power Set P(A) and how many proper subsets does A have?',
      options: ['25 and 24', '32 and 31', '32 and 30', '64 and 63'],
      answer: '32 and 31',
      explanation: 'For a set with n = 5 elements, Power Set P(A) has 2⁵ = 32 subsets, and the number of proper subsets is 2⁵ − 1 = 31.',
    },
    {
      question: 'In how many distinct ways can the letters of the word "LEADER" be arranged?',
      options: ['720', '360', '180', '120'],
      answer: '360',
      explanation: '"LEADER" has 6 letters in total with the letter "E" repeated twice. Distinct permutations = 6! / 2! = 720 / 2 = 360.',
    },
    {
      question: 'For what value of k will the system of linear equations 2x + 3y = 7 and 4x + ky = 14 have infinitely many solutions (coincident lines)?',
      options: ['k = 3', 'k = 6', 'k = −6', 'k = 9'],
      answer: 'k = 6',
      explanation: 'For infinitely many solutions, a₁/a₂ = b₁/b₂ = c₁/c₂ → 2/4 = 3/k = 7/14 → 1/2 = 3/k → k = 6.',
    },
    {
      question: 'What is the value of the limit: lim (x → 0) [sin(5x) / x]?',
      options: ['0', '1', '5', '1/5'],
      answer: '5',
      explanation: 'Using the standard limit lim (θ → 0) [sin(θ)/θ] = 1, we rewrite lim (x → 0) [5 × sin(5x)/(5x)] = 5 × 1 = 5.',
    },
    {
      question: 'If A is a square matrix of order 3 × 3 and its determinant |A| = 4, what is the value of the determinant of its adjoint |adj(A)|?',
      options: ['4', '12', '16', '64'],
      answer: '16',
      explanation: 'For a square matrix A of order n, |adj(A)| = |A|^(n−1). Since n = 3 and |A| = 4, |adj(A)| = 4^(3−1) = 4² = 16.',
    },
    {
      question: 'A relation R on a non-empty set A is called an "Equivalence Relation" if and only if R is:',
      options: [
        'Reflexive and Symmetric only',
        'Symmetric and Transitive only',
        'Reflexive, Symmetric, and Transitive',
        'Reflexive, Anti-symmetric, and Transitive',
      ],
      answer: 'Reflexive, Symmetric, and Transitive',
      explanation: 'A binary relation is an Equivalence Relation iff it is simultaneously Reflexive, Symmetric, and Transitive (Reflexive + Anti-symmetric + Transitive defines a Partial Order).',
    },
    {
      question: 'If Set A has 3 elements and Set B has 4 elements, what is the total number of functions from Set A to Set B?',
      options: ['12', '64', '81', '4096'],
      answer: '64',
      explanation: 'If |A| = m and |B| = n, the number of functions f: A → B is n^m = 4³ = 64 (while the number of relations from A to B is 2^(mn) = 2¹² = 4096).',
    },
    {
      question: 'Find the derivative dy/dx of the function y = x³ − 4x² + 7x − 9 at x = 2.',
      options: ['1', '3', '7', '−1'],
      answer: '3',
      explanation: 'dy/dx = 3x² − 8x + 7. Substituting x = 2: dy/dx = 3(4) − 8(2) + 7 = 12 − 16 + 7 = 3.',
    },
    {
      question: 'What is the Euclidean distance between the points P(1, 2, 3) and Q(4, 6, 3) in three-dimensional space?',
      options: ['3 units', '4 units', '5 units', '7 units'],
      answer: '5 units',
      explanation: 'Distance d = √[(4−1)² + (6−2)² + (3−3)²] = √[3² + 4² + 0] = √(9 + 16) = √25 = 5 units.',
    },
    {
      question: 'For what value of λ are the two vectors a = 2i + 3j − k and b = 4i − 2j + λk mutually perpendicular (orthogonal)?',
      options: ['λ = 2', 'λ = −2', 'λ = 4', 'λ = 0'],
      answer: 'λ = 2',
      explanation: 'Two vectors are perpendicular when their dot product a · b = 0 → (2)(4) + (3)(−2) + (−1)(λ) = 0 → 8 − 6 − λ = 0 → λ = 2.',
    },
    {
      question: 'In the binomial expansion of (x + a)¹⁰, how many total terms are there and which term is the middle term?',
      options: ['10 terms; 5th term', '11 terms; 6th term', '11 terms; 5th term', '10 terms; 6th term'],
      answer: '11 terms; 6th term',
      explanation: 'The expansion of (x + a)ⁿ has (n + 1) = 11 terms. For even n = 10, the single middle term is the (n/2 + 1)th = (10/2 + 1)th = 6th term.',
    },
    {
      question: 'Two fair dice are rolled simultaneously. What is the probability of getting a sum of 8?',
      options: ['1/6', '5/36', '1/9', '7/36'],
      answer: '5/36',
      explanation: 'Total outcomes = 36. Favorable pairs summing to 8 are {(2,6), (3,5), (4,4), (5,3), (6,2)} = 5 outcomes. Probability = 5/36.',
    },
    {
      question: 'According to De Morgan’s Law of Sets, the complement of the union of two sets (A ∪ B)\' is equal to:',
      options: ['A\' ∪ B\'', 'A\' ∩ B\'', 'A ∩ B', 'A − B'],
      answer: 'A\' ∩ B\'',
      explanation: 'De Morgan’s First Law states that the complement of the union equals the intersection of the complements: (A ∪ B)\' = A\' ∩ B\'.',
    },
    {
      question: 'For what value of x is the matrix M = [[x, 4], [3, 6]] a singular matrix?',
      options: ['x = 1', 'x = 2', 'x = 3', 'x = −2'],
      answer: 'x = 2',
      explanation: 'A square matrix is singular when its determinant is zero: |M| = 6x − (4)(3) = 0 → 6x = 12 → x = 2.',
    },
    {
      question: 'If l, m, and n are the Direction Cosines of a line in 3D space, what is the value of l² + m² + n²?',
      options: ['0', '1', '2', '3'],
      answer: '1',
      explanation: 'The sum of the squares of the direction cosines (cos²α + cos²β + cos²γ = l² + m² + n²) of any line in 3D space is always equal to 1.',
    },
    {
      question: 'A sum of money doubles itself in 8 years at Simple Interest. What is the annual rate of interest?',
      options: ['10%', '12.5%', '15%', '8%'],
      answer: '12.5%',
      explanation: 'For a principal P to double, Simple Interest SI = P. Using SI = PRT/100 → P = P × R × 8 / 100 → R = 100 / 8 = 12.5% p.a.',
    },
    {
      question: 'If nC8 = nC2, what is the value of n and nC3?',
      options: ['n = 10; 10C3 = 120', 'n = 6; 6C3 = 20', 'n = 10; 10C3 = 720', 'n = 16; 16C3 = 560'],
      answer: 'n = 10; 10C3 = 120',
      explanation: 'Since nCx = nCy implies n = x + y (when x ≠ y), n = 8 + 2 = 10. Then 10C3 = (10 × 9 × 8) / (3 × 2 × 1) = 120.',
    },
    {
      question: 'What is the magnitude of the vector v = 3i − 4j + 12k?',
      options: ['5', '13', '17', '19'],
      answer: '13',
      explanation: '|v| = √(3² + (−4)² + 12²) = √(9 + 16 + 144) = √169 = 13.',
    },
    {
      question: 'If P(A) = 0.6, P(B) = 0.3, and P(A ∩ B) = 0.18, what is the conditional probability P(A | B)?',
      options: ['0.30', '0.50', '0.60', '0.18'],
      answer: '0.60',
      explanation: 'By definition of conditional probability, P(A | B) = P(A ∩ B) / P(B) = 0.18 / 0.30 = 0.60.',
    },
  ],
  economics: [
    {
      question: 'Which macroeconomic aggregate is officially defined as the "National Income" of a country?',
      options: ['GDP at Market Price', 'GNP at Market Price', 'NNP at Factor Cost', 'NDP at Factor Cost'],
      answer: 'NNP at Factor Cost',
      explanation: 'Net National Product at Factor Cost (NNP_FC) measures the sum of factor incomes earned by normal residents during an accounting year.',
    },
    {
      question: 'How is "Primary Deficit" calculated in the Union Budget of India?',
      options: [
        'Revenue Expenditure minus Revenue Receipts',
        'Fiscal Deficit minus Interest Payments',
        'Total Expenditure minus Total Receipts',
        'Capital Expenditure minus Capital Receipts',
      ],
      answer: 'Fiscal Deficit minus Interest Payments',
      explanation: 'Primary Deficit = Fiscal Deficit − Interest Payments on past debt, showing current fiscal imbalance excluding inherited interest obligations.',
    },
    {
      question: 'In which market structure is there a single seller producing a unique product with no close substitutes and high barriers to entry?',
      options: ['Perfect Competition', 'Monopolistic Competition', 'Pure Monopoly', 'Oligopoly'],
      answer: 'Pure Monopoly',
      explanation: 'Pure Monopoly features a single producer/seller, no close substitutes, blocked entry, and price-maker power.',
    },
    {
      question: 'At the point of Consumer’s Equilibrium using Indifference Curve analysis, the slope of the Indifference Curve (MRS_xy) is equal to:',
      options: ['Zero', 'The ratio of prices of the two goods (Px / Py)', 'Total Utility', 'Income of the consumer'],
      answer: 'The ratio of prices of the two goods (Px / Py)',
      explanation: 'Consumer equilibrium is reached where the Budget Line is tangent to the highest attainable Indifference Curve (MRS_xy = Px / Py) and the IC is convex to the origin.',
    },
    {
      question: 'To combat high inflation in the economy, which contractionary monetary policy action will the Reserve Bank of India (RBI) undertake?',
      options: [
        'Decrease the Repo Rate and CRR',
        'Buy government securities in Open Market Operations',
        'Increase the Repo Rate and Cash Reserve Ratio (CRR)',
        'Lower the Statutory Liquidity Ratio (SLR)',
      ],
      answer: 'Increase the Repo Rate and Cash Reserve Ratio (CRR)',
      explanation: 'Raising the Repo Rate and CRR increases the cost of borrowing and drains excess liquidity from commercial banks, curbing credit expansion and inflation.',
    },
    {
      question: 'According to the Ricardian Theory of Rent, economic rent arises primarily because of:',
      options: [
        'Monopoly power of landlords',
        'Differential fertility and scarcity of land ("original and indestructible powers of the soil")',
        'Capital investment by the state',
        'High wages of agricultural labour',
      ],
      answer: 'Differential fertility and scarcity of land ("original and indestructible powers of the soil")',
      explanation: 'David Ricardo defined rent as a differential surplus earned by superior (intra-marginal) land over marginal (no-rent) land.',
    },
    {
      question: 'Which curve illustrates the "kinked demand curve" model explaining price rigidity in an Oligopoly market?',
      options: ['Chamberlin’s Curve', 'Paul Sweezy’s Kinked Demand Curve', 'Phillips Curve', 'Laffer Curve'],
      answer: 'Paul Sweezy’s Kinked Demand Curve',
      explanation: 'Paul Sweezy (1939) introduced the Kinked Demand Curve model to explain why oligopolistic firms match rivals’ price cuts but ignore price increases.',
    },
    {
      question: 'In a Giffen Good (an exception to the Law of Demand), what is the slope of the demand curve and the nature of the income effect?',
      options: [
        'Downward sloping; positive income effect',
        'Upward sloping; strong negative income effect outweighing the substitution effect',
        'Horizontal; zero income effect',
        'Vertical; unitary elasticity',
      ],
      answer: 'Upward sloping; strong negative income effect outweighing the substitution effect',
      explanation: 'All Giffen goods are inferior goods where the negative income effect is stronger than the substitution effect, resulting in an upward-sloping demand curve.',
    },
    {
      question: 'Which Five-Year Plan of India (1956–1961) was based on the P.C. Mahalanobis two-sector growth model emphasizing rapid heavy industrialization?',
      options: ['First Five-Year Plan', 'Second Five-Year Plan', 'Third Five-Year Plan', 'Fourth Five-Year Plan'],
      answer: 'Second Five-Year Plan',
      explanation: 'The Second Five-Year Plan (1956–61) followed the Nehru-Mahalanobis model focusing on heavy industries (Bhilai, Durgapur, Rourkela steel plants), while the First Plan followed Harrod-Domar.',
    },
    {
      question: 'In agricultural sectors of developing economies, a situation where more workers are employed than actually needed such that the Marginal Physical Productivity of additional labour is zero is called:',
      options: ['Frictional Unemployment', 'Cyclical Unemployment', 'Disguised Unemployment', 'Structural Unemployment'],
      answer: 'Disguised Unemployment',
      explanation: 'Disguised unemployment exists when surplus workers contribute zero marginal output (MP_L = 0), so removing them does not reduce total production.',
    },
    {
      question: 'What were the three pillars of the New Economic Policy (NEP) introduced in India in July 1991 during the balance-of-payments crisis?',
      options: [
        'Nationalisation, Collectivisation, Regulation',
        'Liberalisation, Privatisation, and Globalisation (LPG)',
        'Subsidisation, Licensing, Import Substitution',
        'Demonetisation, Digitisation, Decentralisation',
      ],
      answer: 'Liberalisation, Privatisation, and Globalisation (LPG)',
      explanation: 'In July 1991, Prime Minister P.V. Narasimha Rao and Finance Minister Dr. Manmohan Singh launched the LPG (Liberalisation, Privatisation, Globalisation) reforms.',
    },
    {
      question: 'Under the Marginal Productivity Theory of Distribution (under perfect competition), each factor of production is paid a reward equal to its:',
      options: ['Average Revenue Product', 'Value of Marginal Product (VMP / MRP)', 'Total Physical Product', 'Fixed Cost'],
      answer: 'Value of Marginal Product (VMP / MRP)',
      explanation: 'Profit-maximizing firms hire a factor of production up to the point where its price (wage/rent) equals its Marginal Revenue Product (MRP = VMP under perfect competition).',
    },
    {
      question: 'Which composite index published annually by the United Nations Development Programme (UNDP) measures development using Life Expectancy, Education, and Per Capita GNI?',
      options: ['Gini Coefficient', 'Human Development Index (HDI)', 'Wholesale Price Index', 'Consumer Confidence Index'],
      answer: 'Human Development Index (HDI)',
      explanation: 'Devised by Mahbub ul Haq and Amartya Sen in 1990, the UNDP Human Development Index (HDI) combines longevity, educational attainment, and standard of living.',
    },
    {
      question: 'In the Short-Run Law of Variable Proportions, a rational producer always operates in which stage of production?',
      options: [
        'Stage I (Increasing Returns to a Factor)',
        'Stage II (Diminishing Returns to a Factor, where MP is positive but declining)',
        'Stage III (Negative Returns, where MP is negative)',
        'Both Stage I and Stage III',
      ],
      answer: 'Stage II (Diminishing Returns to a Factor, where MP is positive but declining)',
      explanation: 'Stage II begins where AP is maximum (MP = AP) and ends where MP = 0 (TP is maximum). A rational firm always operates in Stage II.',
    },
    {
      question: 'If the Cross Elasticity of Demand between Good X and Good Y is positive (Ec > 0), then Good X and Good Y are:',
      options: ['Complementary Goods', 'Substitute Goods', 'Unrelated Goods', 'Giffen Goods'],
      answer: 'Substitute Goods',
      explanation: 'For substitute goods (e.g., Tea and Coffee), an increase in the price of Good Y increases the quantity demanded of Good X, making Cross Elasticity positive.',
    },
    {
      question: 'Which curve graphically represents the degree of income inequality in an economy, from which the Gini Coefficient is derived?',
      options: ['Engel Curve', 'Lorenz Curve', 'Laffer Curve', 'Phillips Curve'],
      answer: 'Lorenz Curve',
      explanation: 'Max O. Lorenz developed the Lorenz Curve in 1905 to plot cumulative income share against cumulative population share; the further it bows from the 45° line of equality, the higher the Gini coefficient.',
    },
    {
      question: 'How many members constitute the Monetary Policy Committee (MPC) of the Reserve Bank of India under the amended RBI Act, 1934?',
      options: ['4 Members', '6 Members (3 from RBI + 3 Government nominees)', '8 Members', '10 Members'],
      answer: '6 Members (3 from RBI + 3 Government nominees)',
      explanation: 'Under Section 45ZB of the RBI Act, 1934, the MPC consists of 6 members: 3 internal RBI officials (chaired by the RBI Governor with a casting vote) and 3 external members appointed by the Central Government.',
    },
    {
      question: 'To convert Gross Domestic Product at Market Price (GDP_MP) into Gross Domestic Product at Factor Cost (GDP_FC), we subtract:',
      options: ['Depreciation', 'Net Factor Income from Abroad (NFIA)', 'Net Indirect Taxes (Indirect Taxes minus Subsidies)', 'Corporate Tax'],
      answer: 'Net Indirect Taxes (Indirect Taxes minus Subsidies)',
      explanation: 'GDP_FC = GDP_MP − Net Indirect Taxes (NIT), where NIT = Indirect Taxes − Subsidies.',
    },
    {
      question: 'Product differentiation (through branding, packaging, and advertising) among a large number of sellers is the hallmark feature of:',
      options: ['Perfect Competition', 'Pure Monopoly', 'Monopolistic Competition', 'Bilateral Monopoly'],
      answer: 'Monopolistic Competition',
      explanation: 'E.H. Chamberlin defined Monopolistic Competition as a market with many sellers offering differentiated but close-substitute products.',
    },
    {
      question: 'When was the Reserve Bank of India (RBI) established on the recommendation of the Hilton Young Commission, and when was it nationalized?',
      options: [
        'Established 1 April 1935; Nationalized 1 January 1949',
        'Established 15 August 1947; Nationalized 19 July 1969',
        'Established 1 April 1934; Nationalized 26 January 1950',
        'Established 1 July 1955; Nationalized 1 April 1949',
      ],
      answer: 'Established 1 April 1935; Nationalized 1 January 1949',
      explanation: 'The RBI commenced operations on 1 April 1935 under the RBI Act, 1934 and was nationalized on 1 January 1949.',
    },
  ],
  history: [
    {
      question: 'In which historic session did the Indian National Congress pass the "Purna Swaraj" (Complete Independence) resolution?',
      options: ['Calcutta Session, 1928', 'Lahore Session, 1929', 'Karachi Session, 1931', 'Tripuri Session, 1939'],
      answer: 'Lahore Session, 1929',
      explanation: 'Presided over by Pt. Jawaharlal Nehru in December 1929 on the banks of the Ravi River, the Lahore Session passed the Purna Swaraj resolution and proclaimed 26 January 1930 as Independence Day.',
    },
    {
      question: 'Who founded the "Satya Shodhak Samaj" (Truth-Seekers’ Society) in 1873 in Pune to champion social equality and women’s education?',
      options: ['Raja Ram Mohan Roy', 'Swami Dayananda Saraswati', 'Mahatma Jyotirao Phule', 'Atmaram Pandurang'],
      answer: 'Mahatma Jyotirao Phule',
      explanation: 'Jyotirao Phule founded the Satya Shodhak Samaj in 1873 in Maharashtra and authored the seminal book "Gulamgiri" (Slavery).',
    },
    {
      question: 'Which mass movement was launched by Mahatma Gandhi on 8 August 1942 at Gowalia Tank Maidan in Bombay with the call "Do or Die"?',
      options: ['Non-Cooperation Movement', 'Civil Disobedience Movement', 'Quit India Movement', 'Individual Satyagraha'],
      answer: 'Quit India Movement',
      explanation: 'The Quit India Movement (Bharat Chodo Andolan) was ratified on 8 August 1942 at Gowalia Tank Maidan (August Kranti Maidan), where Gandhi gave the mantra "Do or Die".',
    },
    {
      question: 'Who led the Revolt of 1857 in Bihar (Jagdishpur) at the age of 80 against the British East India Company?',
      options: ['Nana Saheb', 'Kunwar Singh', 'Khan Bahadur Khan', 'Maulvi Ahmadullah'],
      answer: 'Kunwar Singh',
      explanation: 'Babu Kunwar Singh, the zamindar of Jagdishpur (Arrah, Bihar), heroically led the 1857 uprising in Bihar.',
    },
    {
      question: 'Which Governor-General of India introduced the "Doctrine of Lapse" and annexed Satara (1848), Jhansi (1853), and Nagpur (1854)?',
      options: ['Lord Wellesley', 'Lord William Bentinck', 'Lord Dalhousie', 'Lord Canning'],
      answer: 'Lord Dalhousie',
      explanation: 'Lord Dalhousie (1848–1856) enforced the Doctrine of Lapse, started the first railway line (Bombay to Thane, 1853), and passed the Widow Remarriage Act (1856).',
    },
    {
      question: 'In which year and under which Viceroy was the Partition of Bengal enforced, sparking the Swadeshi and Boycott Movement?',
      options: ['1905; Lord Curzon', '1907; Lord Minto', '1911; Lord Hardinge', '1899; Lord Elgin'],
      answer: '1905; Lord Curzon',
      explanation: 'Viceroy Lord Curzon partitioned Bengal on 16 October 1905; the partition was later annulled in 1911 by Lord Hardinge at the Delhi Durbar.',
    },
    {
      question: 'At which single session of the Indian National Congress did Mahatma Gandhi serve as the Congress President?',
      options: ['Ahmedabad Session, 1921', 'Belgaum Session, 1924', 'Kanpur Session, 1925', 'Haripura Session, 1938'],
      answer: 'Belgaum Session, 1924',
      explanation: 'Mahatma Gandhi presided over the INC only once—at the 39th Session held at Belgaum (Karnataka) in December 1924.',
    },
    {
      question: 'Who founded the Brahmo Samaj in 1828 and played a pivotal role in the abolition of Sati under Regulation XVII of 1829?',
      options: ['Debendranath Tagore', 'Raja Ram Mohan Roy', 'Ishwar Chandra Vidyasagar', 'Keshab Chandra Sen'],
      answer: 'Raja Ram Mohan Roy',
      explanation: 'Raja Ram Mohan Roy, the "Father of the Indian Renaissance", founded the Brahmo Sabha (Brahmo Samaj) in 1828 and campaigned with Lord William Bentinck to ban Sati in 1829.',
    },
    {
      question: 'The historic Dandi March (Salt Satyagraha) launched by Mahatma Gandhi on 12 March 1930 started from Sabarmati Ashram and reached Dandi on:',
      options: ['26 January 1930', '6 April 1930', '13 April 1930', '5 March 1931'],
      answer: '6 April 1930',
      explanation: 'Mahatma Gandhi and 78 followers marched 240 miles over 24 days from Sabarmati Ashram (12 March 1930) to Dandi coast, breaking the salt law on 6 April 1930.',
    },
    {
      question: 'Which incident in Gorakhpur district of Uttar Pradesh on 4/5 February 1922 led Mahatma Gandhi to abruptly suspend the Non-Cooperation Movement?',
      options: ['Jallianwala Bagh Massacre', 'Kakori Train Action', 'Chauri Chaura Incident', 'Bardoli Satyagraha'],
      answer: 'Chauri Chaura Incident',
      explanation: 'Following violent clashes at Chauri Chaura in Gorakhpur where a police station was set ablaze, Mahatma Gandhi called off the Non-Cooperation Movement in February 1922.',
    },
    {
      question: 'Who was the first woman President of the Indian National Congress (1917 Calcutta) and who was the first INDIAN woman President (1925 Kanpur)?',
      options: [
        'Sarojini Naidu and Indira Gandhi',
        'Annie Besant (1917) and Sarojini Naidu (1925)',
        'Nellie Sengupta and Aruna Asaf Ali',
        'Madam Bhikaji Cama and Kasturba Gandhi',
      ],
      answer: 'Annie Besant (1917) and Sarojini Naidu (1925)',
      explanation: 'Dr. Annie Besant became the first woman INC President at Calcutta (1917), and Sarojini Naidu became the first Indian woman INC President at Kanpur (1925).',
    },
    {
      question: 'Who founded the Arya Samaj in 1875 in Bombay and gave the call "Go Back to the Vedas"?',
      options: ['Swami Vivekananda', 'Swami Dayananda Saraswati', 'Ramakrishna Paramahamsa', 'MG Ranade'],
      answer: 'Swami Dayananda Saraswati',
      explanation: 'Swami Dayananda Saraswati (Mool Shankar) founded the Arya Samaj in 1875, authored "Satyarth Prakash", and gave the call "Back to the Vedas".',
    },
    {
      question: 'Which three British Cabinet ministers constituted the 1946 Cabinet Mission sent to India to frame the Constituent Assembly plan?',
      options: [
        'Lord Mountbatten, Clement Attlee, and Stafford Cripps',
        'Lord Pethick-Lawrence, Sir Stafford Cripps, and A.V. Alexander',
        'John Simon, Ramsay MacDonald, and Lord Irwin',
        'Lord Wavell, Stafford Cripps, and Cyril Radcliffe',
      ],
      answer: 'Lord Pethick-Lawrence, Sir Stafford Cripps, and A.V. Alexander',
      explanation: 'The 1946 Cabinet Mission comprised Lord Pethick-Lawrence (Secretary of State for India), Sir Stafford Cripps, and A.V. Alexander.',
    },
    {
      question: 'In which session of the INC (1907) did the party split into the Moderates (led by Gokhale) and the Extremists (Lal-Bal-Pal)?',
      options: ['Benares Session, 1905', 'Calcutta Session, 1906', 'Surat Session, 1907', 'Lucknow Session, 1916'],
      answer: 'Surat Session, 1907',
      explanation: 'The Surat Split occurred in 1907 under the presidency of Rash Behari Ghosh; the two wings reunited at the 1916 Lucknow Session.',
    },
    {
      question: 'Who founded the "Forward Bloc" in May 1939 after resigning from the presidency of the Indian National Congress at Tripuri?',
      options: ['Chittaranjan Das', 'Motilal Nehru', 'Subhas Chandra Bose', 'Sardar Vallabhbhai Patel'],
      answer: 'Subhas Chandra Bose',
      explanation: 'Netaji Subhas Chandra Bose formed the Forward Bloc within the Congress in May 1939 following the Tripuri crisis.',
    },
    {
      question: 'The Swaraj Party was formed in January 1923 to contest legislative council elections by which two nationalist leaders?',
      options: [
        'C.R. Das and Motilal Nehru',
        'Lala Lajpat Rai and Bal Gangadhar Tilak',
        'Jawaharlal Nehru and Vallabhbhai Patel',
        'Rajendra Prasad and C. Rajagopalachari',
      ],
      answer: 'C.R. Das and Motilal Nehru',
      explanation: 'Deshbandhu Chittaranjan Das (President) and Motilal Nehru (Secretary) founded the Congress-Khilafat Swaraj Party in January 1923.',
    },
    {
      question: 'Which Act passed by the British Parliament after the Revolt of 1857 transferred the governance of India from the East India Company to the British Crown?',
      options: ['Charter Act of 1853', 'Government of India Act, 1858', 'Indian Councils Act, 1861', 'Regulating Act of 1773'],
      answer: 'Government of India Act, 1858',
      explanation: 'The Government of India Act, 1858 ("Act for the Good Government of India") ended Company rule, created the Secretary of State for India, and made Lord Canning the first Viceroy.',
    },
    {
      question: 'Where did Mahatma Gandhi launch his first Satyagraha experiment on Indian soil in 1917 to address the grievances of Indigo farmers (Tinkathia system)?',
      options: ['Kheda (Gujarat)', 'Ahmedabad Mill Strike', 'Champaran (Bihar)', 'Bardoli (Gujarat)'],
      answer: 'Champaran (Bihar)',
      explanation: 'Invited by Rajkumar Shukla, Mahatma Gandhi launched his first Civil Disobedience / Satyagraha in India at Champaran, Bihar in April 1917 against the Tinkathia indigo system.',
    },
    {
      question: 'Who renounced his British Knighthood in protest against the Jallianwala Bagh Massacre of 13 April 1919?',
      options: ['Mahatma Gandhi', 'Rabindranath Tagore', 'Tej Bahadur Sapru', 'S. Subramania Iyer'],
      answer: 'Rabindranath Tagore',
      explanation: 'Nobel Laureate Rabindranath Tagore renounced his Knighthood in May 1919 in protest against the Jallianwala Bagh massacre in Amritsar (while Gandhi returned his Kaiser-i-Hind medal).',
    },
    {
      question: 'Who launched the "Quit Kashmir" movement in May 1946 challenging the autocratic Dogra rule and the Treaty of Amritsar?',
      options: ['Prem Nath Dogra', 'Sheikh Mohammad Abdullah (National Conference)', 'Chaudhary Ghulam Abbas', 'Mirwaiz Yusuf Shah'],
      answer: 'Sheikh Mohammad Abdullah (National Conference)',
      explanation: 'Sheikh Mohammad Abdullah and the Jammu & Kashmir National Conference launched the "Quit Kashmir" agitation in May 1946 demanding popular sovereignty.',
    },
  ],
  current_affairs: [
    {
      question: 'The famous "Mushqbudji Rice", which received the Geographical Indication (GI) tag in Jammu & Kashmir, is predominantly cultivated in which district?',
      options: ['Kathua', 'Anantnag', 'Poonch', 'Samba'],
      answer: 'Anantnag',
      explanation: 'Mushqbudji is a short, bold, aromatic heritage rice variety cultivated in the higher reaches of Anantnag district (especially Sagam area) in South Kashmir.',
    },
    {
      question: 'What is the height of the world’s highest railway arch bridge constructed over the Chenab River in Reasi district of Jammu & Kashmir?',
      options: ['285 meters', '324 meters', '359 meters', '410 meters'],
      answer: '359 meters',
      explanation: 'The Chenab Rail Bridge stands 359 meters (1,178 feet) above the riverbed between Bakkal and Kauri in Reasi district (35m taller than the Eiffel Tower).',
    },
    {
      question: 'Famous "Basohli Paintings" and "Basohli Pashmina", which earned Geographical Indication (GI) tags from the Jammu division, belong to which district of J&K?',
      options: ['Doda', 'Udhampur', 'Kathua', 'Rajouri'],
      answer: 'Kathua',
      explanation: 'Both Basohli Painting and Basohli Pashmina hail from the historic town of Basohli in Kathua district of Jammu and Kashmir.',
    },
    {
      question: 'Which flagship J&K UT initiative consists of 29 projects aimed at transforming agricultural and allied sectors with an outlay of ₹5,013 crore?',
      options: [
        'Holistic Agriculture Development Programme (HADP)',
        'Mission Youth Parvaaz Scheme',
        'PM-PRANAM Initiative',
        'Operation Sadbhavana',
      ],
      answer: 'Holistic Agriculture Development Programme (HADP)',
      explanation: 'The Holistic Agriculture Development Programme (HADP) is a landmark ₹5,013 crore J&K UT Government initiative comprising 29 projects across horticulture, agriculture, and livestock.',
    },
    {
      question: 'The 6.5-km long Z-Morh Tunnel (Sonamarg Tunnel) on NH-1 in Ganderbal district provides all-weather connectivity to which tourist destination in J&K?',
      options: ['Gulmarg', 'Sonamarg', 'Pahalgam', 'Bungus Valley'],
      answer: 'Sonamarg',
      explanation: 'The Z-Morh Tunnel between Gagangir and Sonamarg in Ganderbal district ensures all-weather connectivity to Sonamarg along the Srinagar-Leh Highway.',
    },
    {
      question: 'Which two wetlands of Jammu and Kashmir were designated as Ramsar Sites of International Importance, taking the total number of Ramsar Sites in J&K UT to 5?',
      options: [
        'Hygam Wetland and Shallabugh Wetland',
        'Nigeen Lake and Manasbal Lake',
        'Gharana Wetland and Mirgund Wetland',
        'Chatlam Wetland and Kranchu Wetland',
      ],
      answer: 'Hygam Wetland and Shallabugh Wetland',
      explanation: 'With Hygam Wetland (Baramulla) and Shallabugh Wetland (Ganderbal), J&K UT has 5 Ramsar Sites alongside Wular Lake, Hokersar Wetland, and Surinsar-Mansar Lakes.',
    },
    {
      question: 'India’s first cable-stayed railway bridge, the "Anji Khad Bridge", has been constructed under the USBRL project in which district of Jammu and Kashmir?',
      options: ['Ramban', 'Reasi', 'Udhampur', 'Baramulla'],
      answer: 'Reasi',
      explanation: 'The Anji Khad Bridge is India’s first cable-stayed Indian Railways bridge, spanning the Anji River (a tributary of the Chenab) between Katra and Reasi.',
    },
    {
      question: '"Bhaderwah Rajmash" (Red Kidney Beans) and "Ramban Sulai Honey", which were granted Geographical Indication (GI) tags, belong respectively to which districts of J&K?',
      options: ['Kishtwar and Doda', 'Doda and Ramban', 'Udhampur and Kathua', 'Rajouri and Poonch'],
      answer: 'Doda and Ramban',
      explanation: 'Bhaderwah Rajmash hails from the Bhaderwah valley in Doda district, and Sulai Honey is organically produced in Ramban district.',
    },
    {
      question: 'What is the installed generation capacity of the Pakal Dul Hydroelectric Project being constructed on the Marusudar River (main tributary of Chenab) in Kishtwar?',
      options: ['624 MW', '850 MW', '1,000 MW', '540 MW'],
      answer: '1,000 MW',
      explanation: 'Pakal Dul is a 1,000 MW (4 × 250 MW) hydroelectric project on the Marusudar River in Kishtwar, while Kiru is 624 MW, Ratle is 850 MW, and Kwar is 540 MW.',
    },
    {
      question: 'Which traditional dairy product of Udhampur district in Jammu and Kashmir was awarded the Geographical Indication (GI) tag?',
      options: ['Udhampur Kaladi (Kalari)', 'Gurez Habba Cheese', 'Pahalgam Paneer', 'Samba Ghee'],
      answer: 'Udhampur Kaladi (Kalari)',
      explanation: 'Kaladi (Kalari) is a traditional ripened Dogra mozzarella-like cheese native to Ramnagar/Udhampur district that earned the GI tag.',
    },
    {
      question: 'Which universal health insurance scheme in Jammu and Kashmir provides free cashless health cover of up to ₹5 lakh per family per year to ALL residents of J&K UT?',
      options: ['PM-JAY SEHAT Scheme', 'Mission Indradhanush', 'Janani Suraksha Yojana', 'e-Sanjeevani JK'],
      answer: 'PM-JAY SEHAT Scheme',
      explanation: 'Ayushman Bharat PM-JAY SEHAT (Social Endeavour for Health and Telemedicine) extends ₹5 lakh universal health insurance coverage to every resident family of J&K UT.',
    },
    {
      question: 'Under Mission Youth J&K, which livelihood scheme assists unemployed youth in purchasing light commercial vehicles with a 20% upfront subsidy?',
      options: ['Tejaswini Scheme', 'Mumkin Scheme', 'Spurring Entrepreneurship Initiative', 'Super-75 Scholarship'],
      answer: 'Mumkin Scheme',
      explanation: 'The "Mumkin" Customized Livelihood Generation Scheme enables youth in J&K to acquire small commercial vehicles for self-employment, while "Tejaswini" supports young women entrepreneurs.',
    },
    {
      question: 'Where did ISRO’s Chandrayaan-3 Vikram lander successfully touch down on the lunar south polar region on 23 August (celebrated as National Space Day)?',
      options: ['Tiranga Point', 'Shiv Shakti Point', 'Jawahar Point', 'Sarabhai Crater'],
      answer: 'Shiv Shakti Point',
      explanation: 'The Chandrayaan-3 landing site at 69.37°S on the Moon was officially named "Shiv Shakti Point", and 23 August was declared National Space Day.',
    },
    {
      question: 'India’s first solar observatory spacecraft "Aditya-L1" was placed into a halo orbit around which Sun-Earth Lagrangian point located 1.5 million km from Earth?',
      options: ['Lagrange Point L1', 'Lagrange Point L2', 'Lagrange Point L3', 'Lagrange Point L4'],
      answer: 'Lagrange Point L1',
      explanation: 'Aditya-L1 operates in a halo orbit around the Sun-Earth Lagrange Point 1 (L1), providing continuous unobstructed observation of the solar corona and photosphere.',
    },
    {
      question: 'What is the length of India’s longest high-altitude road tunnel, the "Zojila Tunnel", connecting Baltal (Sonamarg) with Minamarg (Drass/Kargil)?',
      options: ['9.02 km', '10.8 km', '14.15 km', '6.5 km'],
      answer: '14.15 km',
      explanation: 'The horse-shoe shaped Zojila Tunnel is 14.15 km long, providing all-weather connectivity between the Kashmir Valley and Ladakh across the Zojila Pass.',
    },
    {
      question: 'Which digital portal launched by the J&K UT Government enables citizens to rate public services and links officer performance directly to citizen feedback?',
      options: ['Aapki Zameen Aapki Nigrani', 'e-UNNAT & RAS (Rapid Assessment System) / Janbhagidari', 'JK Samadhan', 'All of the above'],
      answer: 'All of the above',
      explanation: 'J&K’s e-governance suite includes e-UNNAT (1,100+ online services), Janbhagidari (project transparency), Aapki Zameen Aapki Nigrani (land records), and JK Samadhan grievance portal.',
    },
    {
      question: 'Which wood carving craft from the Kashmir Valley received the Geographical Indication (GI) tag for its intricate floral and chinar motifs?',
      options: ['Kashmir Walnut Wood Carving', 'Pine Wood Craft', 'Deodar Wood Carving', 'Willow Wood Craft'],
      answer: 'Kashmir Walnut Wood Carving',
      explanation: 'Kashmir Walnut Wood Carving (alongside Khatamband, Papier-Mâché, Kani Shawl, and Sozni Embroidery) holds an official GI tag.',
    },
    {
      question: 'Which tunnel on the Jammu-Srinagar National Highway (NH-44) is an 8.45-km twin-tube all-weather road tunnel bypassing the Banihal Pass between Qazigund and Banihal?',
      options: ['Dr. Syama Prasad Mookherjee Tunnel (Chenani-Nashri)', 'Banihal-Qazigund Road Tunnel (Navyug Tunnel)', 'Nandni Tunnel', 'Peerah Tunnel'],
      answer: 'Banihal-Qazigund Road Tunnel (Navyug Tunnel)',
      explanation: 'The 8.45 km Banihal-Qazigund twin-tube road tunnel reduces the distance between Jammu and Srinagar by 16 km and bypasses avalanche-prone Jawahar Tunnel/Banihal Pass.',
    },
    {
      question: 'Which portal launched by the Revenue Department of Jammu and Kashmir allows citizens to view digitized Jamabandis, Girdawaris, and Mutation records online without visiting a Patwari?',
      options: ['Bhoomi Rashi', 'Aapki Zameen Aapki Nigrani (AZAN)', 'SVAMITVA Portal', 'PM-KISAN'],
      answer: 'Aapki Zameen Aapki Nigrani (AZAN)',
      explanation: 'Launched in October 2021 under the Digital India Land Records Modernization Programme (DILRMP), "Aapki Zameen Aapki Nigrani" provides public access to J&K land records.',
    },
    {
      question: 'Which district of Jammu and Kashmir became known as the epicentre of India’s "Purple Revolution" (Aroma Mission) through widespread Lavender cultivation?',
      options: ['Shopian', 'Doda (Bhaderwah)', 'Baramulla', 'Samba'],
      answer: 'Doda (Bhaderwah)',
      explanation: 'Bhaderwah in Doda district spearheaded India’s Purple Revolution (Lavender cultivation) under the CSIR-IIIM Aroma Mission.',
    },
  ],
  jkpsi: [
    {
      question: 'In the JKSSB Sub-Inspector (J&K Police, Home Department) written examination (Notification 02 of 2024), what is the total number of questions, maximum marks, and negative marking per wrong answer?',
      options: [
        '120 Questions, 120 Marks, -0.25 Negative Marking',
        '100 Questions, 200 Marks, -0.50 Negative Marking',
        '120 Questions, 150 Marks, -0.3125 Negative Marking',
        '100 Questions, 100 Marks, -0.25 Negative Marking',
      ],
      answer: '100 Questions, 200 Marks, -0.50 Negative Marking',
      explanation: 'As per JKSSB Notice No. JKSSB-COE0EXAM(UT)/47/2023-03 dated 26-12-2024, the JKPSI exam consists of 100 MCQs carrying 2 marks each (200 marks total) with -0.50 negative marking.',
    },
    {
      question: 'In a circle of radius 10 cm, what is the length of a chord that is at a perpendicular distance of 6 cm from the centre?',
      options: ['8 cm', '12 cm', '16 cm', '18 cm'],
      answer: '16 cm',
      explanation: 'By Pythagoras theorem, half-chord = √(10² − 6²) = √(100 − 36) = 8 cm. Since the perpendicular from the centre bisects the chord, total chord length = 2 × 8 = 16 cm.',
    },
    {
      question: 'Find the missing number in the reasoning series: 7, 15, 31, 63, 127, ?',
      options: ['253', '254', '255', '256'],
      answer: '255',
      explanation: 'Each term follows the pattern (×2 + 1): 7×2+1=15, 15×2+1=31, 31×2+1=63, 63×2+1=127, and 127×2+1=255.',
    },
    {
      question: 'In a certain code language, if "POLICE" is coded as "RQNKEG", how is "CADET" coded in that same language?',
      options: ['ECFGV', 'EBFGV', 'ECFGW', 'DBEFU'],
      answer: 'ECFGV',
      explanation: 'Each letter is shifted forward by +2 positions in the English alphabet: C(+2)=E, A(+2)=C, D(+2)=F, E(+2)=G, T(+2)=V → ECFGV.',
    },
    {
      question: 'Pointing to a photograph, a man said, "She is the daughter of the only son of my grandfather." How is the woman in the photograph related to the man?',
      options: ['Mother', 'Sister', 'Cousin', 'Aunt'],
      answer: 'Sister',
      explanation: '"The only son of my grandfather" is the man’s father. The daughter of his father is his Sister.',
    },
    {
      question: 'A train 150 meters long is running at a speed of 54 km/hr. In how many seconds will it cross an electric pole?',
      options: ['8 seconds', '10 seconds', '12 seconds', '15 seconds'],
      answer: '10 seconds',
      explanation: 'Speed in m/s = 54 × (5/18) = 15 m/s. Time to cross a pole = Length of train / Speed = 150 m / 15 m/s = 10 seconds.',
    },
    {
      question: 'A can complete a piece of work in 12 days and B can complete the same work in 15 days. If they work together, in how many days will they finish the work?',
      options: ['6 days', '6⅔ days (20/3 days)', '7½ days', '8 days'],
      answer: '6⅔ days (20/3 days)',
      explanation: 'Combined 1-day work = 1/12 + 1/15 = (5 + 4)/60 = 9/60 = 3/20. Total days = 20/3 = 6⅔ days.',
    },
    {
      question: 'If the angle of elevation of the top of a tower from a point on the ground 30 meters away from the foot of the tower is 30°, what is the height of the tower?',
      options: ['10√3 meters', '15√3 meters', '30√3 meters', '30 meters'],
      answer: '10√3 meters',
      explanation: 'tan(30°) = Height / Base → 1/√3 = h / 30 → h = 30 / √3 = 10√3 meters.',
    },
    {
      question: 'If a shopkeeper marks his goods 25% above the Cost Price and allows a discount of 10% on the Marked Price, what is his net profit percentage?',
      options: ['10.5%', '12.5%', '15%', '14%'],
      answer: '12.5%',
      explanation: 'Let CP = 100. Marked Price = 125. Selling Price = 125 × (1 − 0.10) = 112.5. Net Profit = 12.5%.',
    },
    {
      question: 'What is the total volume of a right circular cylinder whose base radius is 7 cm and height is 10 cm? (Use π = 22/7)',
      options: ['440 cm³', '1,540 cm³', '770 cm³', '2,200 cm³'],
      answer: '1,540 cm³',
      explanation: 'Volume of cylinder = πr²h = (22/7) × 7 × 7 × 10 = 22 × 7 × 10 = 1,540 cm³.',
    },
    {
      question: 'Statements: All Officers are Honest. Some Honest persons are Athletes. Conclusions: I. Some Officers are Athletes. II. Some Athletes are Honest.',
      options: ['Only Conclusion I follows', 'Only Conclusion II follows', 'Both I and II follow', 'Neither I nor II follows'],
      answer: 'Only Conclusion II follows',
      explanation: 'From "Some Honest persons are Athletes", its converse "Some Athletes are Honest" (II) definitely follows, whereas there is no definite overlap between Officers and Athletes.',
    },
    {
      question: 'A person walks 4 km North, turns right and walks 3 km East. What is the shortest straight-line distance from his starting point?',
      options: ['7 km', '5 km', '6 km', '4.5 km'],
      answer: '5 km',
      explanation: 'By Pythagoras theorem on the right-angled path: Displacement = √(4² + 3²) = √(16 + 9) = √25 = 5 km North-East.',
    },
    {
      question: 'In the JKPSI syllabus (Notification 02 of 2024), which two sections carry the highest individual weightage of 40 marks (20 questions) each?',
      options: [
        'Part C (Quant) and Part D (English)',
        'Part A (General Intelligence & Reasoning) and Part B (General Awareness)',
        'Part E (Mathematical Abilities) and Part F (Computer Proficiency)',
        'Part B (General Awareness) and Part F (Computer Proficiency)',
      ],
      answer: 'Part A (General Intelligence & Reasoning) and Part B (General Awareness)',
      explanation: 'Part A (Reasoning) and Part B (General Awareness) carry 20 questions / 40 marks each (80 marks combined), while Parts C, D, E, and F carry 15 questions / 30 marks each.',
    },
    {
      question: 'If x + (1/x) = 4, what is the value of x² + (1/x²)?',
      options: ['12', '14', '16', '18'],
      answer: '14',
      explanation: 'Squaring both sides: [x + (1/x)]² = 4² → x² + 1/x² + 2 = 16 → x² + 1/x² = 14.',
    },
    {
      question: 'Choose the correct One-Word Substitution for: "A person who is indifferent to pleasure or pain and endures hardship without complaint."',
      options: ['Epicurean', 'Stoic', 'Altruist', 'Cynic'],
      answer: 'Stoic',
      explanation: 'A "Stoic" is a person who can endure pain or hardship without showing their feelings or complaining.',
    },
    {
      question: 'Which port on a computer motherboard is used to transmit both uncompressed high-definition video and digital audio over a single cable?',
      options: ['VGA Port', 'PS/2 Port', 'HDMI (High-Definition Multimedia Interface)', 'RS-232 Serial Port'],
      answer: 'HDMI (High-Definition Multimedia Interface)',
      explanation: 'HDMI transmits both uncompressed digital video and multi-channel digital audio through a single connector, unlike VGA which carries analog video only.',
    },
    {
      question: 'The average age of 10 students in a squad is 22 years. When the instructor’s age is included, the average increases by 1 year. What is the instructor’s age?',
      options: ['31 years', '32 years', '33 years', '34 years'],
      answer: '33 years',
      explanation: 'Total age of 10 students = 10 × 22 = 220. New total of 11 persons = 11 × 23 = 253. Instructor’s age = 253 − 220 = 33 years.',
    },
    {
      question: 'Which Article of the Indian Constitution guarantees "Equality of Opportunity in matters of public employment"?',
      options: ['Article 14', 'Article 15', 'Article 16', 'Article 19'],
      answer: 'Article 16',
      explanation: 'Article 16 guarantees equality of opportunity for all citizens in matters relating to employment or appointment to any office under the State.',
    },
    {
      question: 'In a mixture of 60 litres, the ratio of milk and water is 2 : 1. How much water must be added to make the ratio 1 : 2?',
      options: ['30 litres', '40 litres', '60 litres', '20 litres'],
      answer: '60 litres',
      explanation: 'Initially, Milk = 40 L and Water = 20 L. To make Milk : Water = 1 : 2 with 40 L of milk, total water needed = 80 L. Water to add = 80 − 20 = 60 litres.',
    },
    {
      question: 'What is the Physical Efficiency Test (PET) running requirement for male candidates (non-ex-servicemen) in JKPSI recruitment?',
      options: [
        '1600 meters in 6 minutes 30 seconds',
        '1000 meters in 5 minutes',
        '5 km in 24 minutes',
        '800 meters in 4 minutes',
      ],
      answer: '1600 meters in 6 minutes 30 seconds',
      explanation: 'For JKPSI PET, male candidates must complete a 1,600-meter race in 6½ minutes (and 20 push-ups), while female candidates complete a 1,000-meter race in 6½ minutes.',
    },
  ],
  all: [],
};

// Populate 'all' with a balanced 20-question cross-section across all JKSSB subjects
CATEGORY_QUESTIONS_POOL.all = [
  CATEGORY_QUESTIONS_POOL.general[0],
  CATEGORY_QUESTIONS_POOL.general[1],
  CATEGORY_QUESTIONS_POOL.general[2],
  CATEGORY_QUESTIONS_POOL.accounting[0],
  CATEGORY_QUESTIONS_POOL.accounting[1],
  CATEGORY_QUESTIONS_POOL.accounting[2],
  CATEGORY_QUESTIONS_POOL.cs[0],
  CATEGORY_QUESTIONS_POOL.cs[1],
  CATEGORY_QUESTIONS_POOL.cs[2],
  CATEGORY_QUESTIONS_POOL.science[0],
  CATEGORY_QUESTIONS_POOL.science[1],
  CATEGORY_QUESTIONS_POOL.grammar[0],
  CATEGORY_QUESTIONS_POOL.grammar[1],
  CATEGORY_QUESTIONS_POOL.statistics[0],
  CATEGORY_QUESTIONS_POOL.statistics[1],
  CATEGORY_QUESTIONS_POOL.math[0],
  CATEGORY_QUESTIONS_POOL.math[1],
  CATEGORY_QUESTIONS_POOL.economics[0],
  CATEGORY_QUESTIONS_POOL.history[0],
  CATEGORY_QUESTIONS_POOL.current_affairs[0],
];

const FAA_EXAM_PATTERN_TABLE: ExamPatternRow[] = [
  { section: 'General Knowledge with Special Reference to J&K UT', questions: 30, marks: 30, time: 'Composite 120 Mins' },
  { section: 'Accountancy and Book Keeping', questions: 30, marks: 30, time: 'Composite 120 Mins' },
  { section: 'General English', questions: 10, marks: 10, time: 'Composite 120 Mins' },
  { section: 'Statistics', questions: 10, marks: 10, time: 'Composite 120 Mins' },
  { section: 'Mathematics', questions: 10, marks: 10, time: 'Composite 120 Mins' },
  { section: 'General Economics', questions: 10, marks: 10, time: 'Composite 120 Mins' },
  { section: 'General Science', questions: 10, marks: 10, time: 'Composite 120 Mins' },
  { section: 'Knowledge of Computers', questions: 10, marks: 10, time: 'Composite 120 Mins' },
  { section: 'Total (JKSSB FAA / Graduate CBT Pattern)', questions: 120, marks: 120, time: '120 Minutes (-0.25 Penalty)' },
];

const JKPSI_EXAM_PATTERN_TABLE: ExamPatternRow[] = [
  { section: 'Part A: General Intelligence & Reasoning (Graduation Level)', questions: 20, marks: 40, time: 'Composite 120 Mins' },
  { section: 'Part B: General Awareness & J&K Special GK (Graduation Level)', questions: 20, marks: 40, time: 'Composite 120 Mins' },
  { section: 'Part C: Quantitative Aptitude (10th Standard Level)', questions: 15, marks: 30, time: 'Composite 120 Mins' },
  { section: 'Part D: English Comprehension (Graduation Level)', questions: 15, marks: 30, time: 'Composite 120 Mins' },
  { section: 'Part E: Mathematical Abilities (10th Standard Level)', questions: 15, marks: 30, time: 'Composite 120 Mins' },
  { section: 'Part F: Computer Proficiency (10th Standard Level)', questions: 15, marks: 30, time: 'Composite 120 Mins' },
  { section: 'Total (Notification 02 of 2024 — Home Department)', questions: 100, marks: 200, time: '120 Minutes (-0.50 Penalty)' },
];

const AHTO_EXAM_PATTERN_TABLE: ExamPatternRow[] = [
  { section: 'Basic Knowledge of Computers (Hardware, MS Office, e-Governance, Cyber Security)', questions: 30, marks: 30, time: 'Composite 120 Mins' },
  { section: 'General Awareness with Special Reference to UT of J&K (Reorg Act 2019, GK, CA)', questions: 24, marks: 24, time: 'Composite 120 Mins' },
  { section: 'General English & Comprehension (Tenses, Voice, Idioms, Reading)', questions: 24, marks: 24, time: 'Composite 120 Mins' },
  { section: 'General Intelligence & Reasoning (Verbal & Non-Verbal Reasoning)', questions: 24, marks: 24, time: 'Composite 120 Mins' },
  { section: 'Quantitative Aptitude (Percentage, Ratio, Time & Work, SI/CI, Mensuration)', questions: 18, marks: 18, time: 'Composite 120 Mins' },
  { section: 'Total (JKSSB AHTO — Notification 13 of 2025 | OMR-Based)', questions: 120, marks: 120, time: '120 Minutes (-0.25 Penalty)' },
];

const STOCK_ASSISTANT_EXAM_PATTERN_TABLE: ExamPatternRow[] = [
  { section: 'General Awareness & General Science (10+2 Matric Science & India/J&K GK)', questions: 50, marks: 50, time: 'Composite 120 Mins' },
  { section: 'General English & Grammar Comprehension', questions: 30, marks: 30, time: 'Composite 120 Mins' },
  { section: 'Quantitative Aptitude / Mathematics', questions: 20, marks: 20, time: 'Composite 120 Mins' },
  { section: 'General Intelligence & Reasoning (Verbal & Non-Verbal)', questions: 20, marks: 20, time: 'Composite 120 Mins' },
  { section: 'Total (JKSSB Stock Assistant — Animal/Sheep Husbandry | OMR)', questions: 120, marks: 120, time: '120 Minutes (-0.25 Penalty)' },
];

export interface ExamComparisonRow {
  examName: string;
  notification: string;
  department: string;
  marksAndTime: string;
  negativeMarking: string;
  highestWeightageSections: string;
  practicePath: string;
}

export const EXAM_COMPARISON_MATRIX: ExamComparisonRow[] = [
  {
    examName: 'Finance Accounts Assistant (FAA)',
    notification: 'JKSSB Graduate CBT',
    department: 'Finance Department, J&K',
    marksAndTime: '120 Qs · 120 Marks · 2 Hrs',
    negativeMarking: '−0.25 per wrong',
    highestWeightageSections: 'J&K GK (30M), Accountancy (30M), Science/Eng/Stat/Math/Econ/CS (10M each)',
    practicePath: '/jkssb-faa-mock-test',
  },
  {
    examName: 'Assistant Handloom / Handicrafts Training Officer (AHTO)',
    notification: 'Advt No. 13 of 2025 (Tentative 2026)',
    department: 'Industries & Commerce, J&K',
    marksAndTime: '120 Qs · 120 Marks · 2 Hrs OMR',
    negativeMarking: '−0.25 per wrong',
    highestWeightageSections: 'Computers (30M), J&K GK (24M), English (24M), Reasoning (24M), Quant (18M)',
    practicePath: '/jkssb-ahto-mock-test',
  },
  {
    examName: 'Stock Assistant',
    notification: 'Advt 13 of 2025 / Recurring Cadres',
    department: 'Animal / Sheep Husbandry & Fisheries',
    marksAndTime: '120 Qs · 120 Marks · 2 Hrs OMR',
    negativeMarking: '−0.25 per wrong',
    highestWeightageSections: 'GA & General Science (50M), English (30M), Math (20M), Reasoning (20M)',
    practicePath: '/jkssb-stock-assistant-mock-test',
  },
  {
    examName: 'J&K Police Sub-Inspector (JKPSI)',
    notification: 'Notification No. 02 of 2024',
    department: 'Home Department, J&K',
    marksAndTime: '100 Qs · 200 Marks · 2 Hrs',
    negativeMarking: '−0.50 per wrong',
    highestWeightageSections: 'Reasoning (40M), General Awareness (40M), Quant/Eng/Math/CS (30M each)',
    practicePath: '/jkpsi-sub-inspector-mock-test',
  },
];

export interface AeoDirectAnswer {
  question: string;
  answer: string;
  citationLabel: string;
}

export const AEO_DIRECT_ANSWERS: AeoDirectAnswer[] = [
  {
    question: 'What is the JKSSB AHTO Exam Pattern under Notification 13 of 2025?',
    answer:
      'The JKSSB Assistant Handloom/Handicrafts Training Officer (AHTO) exam under Advt No. 13 of 2025 (Industries & Commerce Department) carries 120 marks over 2 hours (OMR-based, −0.25 negative marking): Computers (30 marks), J&K GK (24 marks), General English (24 marks), Verbal & Non-Verbal Reasoning (24 marks), and Quantitative Aptitude (18 marks).',
    citationLabel: 'Advt No. 13/2025 Official Syllabus',
  },
  {
    question: 'What is the JKSSB Stock Assistant Syllabus & Marks Distribution?',
    answer:
      'The JKSSB Stock Assistant written examination (Animal & Sheep Husbandry / Fisheries Department) is a 120-mark, 2-hour OMR paper tailored for 10+2 Science candidates with −0.25 negative marking: General Awareness & General Science (50 marks), General English (30 marks), Quantitative Aptitude/Math (20 marks), and Reasoning (20 marks).',
    citationLabel: 'Animal & Sheep Husbandry Pattern',
  },
  {
    question: 'How is Negative Marking Calculated in JKSSB FAA, AHTO, and JKPSI Exams?',
    answer:
      'In 120-mark JKSSB exams (FAA, VLW, AHTO, Stock Assistant, Patwari), each right answer awards +1.00 mark and each wrong option deducts 0.25 mark: Net Score = Correct − (Wrong × 0.25). In JKPSI (200 marks), each right answer gives +2.00 marks and each wrong option deducts 0.50 mark.',
    citationLabel: 'JKSSB CBT Marking Rule',
  },
  {
    question: 'What are the Official JKSSB Photograph & Signature Upload Requirements?',
    answer:
      'JKSSB online exam application forms require a recent color Photograph in JPG/JPEG format (20 KB to 50 KB, 3.5 cm width × 4.5 cm height, plain white background) and a Signature in JPG/JPEG format (10 KB to 20 KB, 3.5 cm width × 1.5 cm height, black or blue ink on white paper).',
    citationLabel: 'JKSSB Form Upload Standard',
  },
];

const SUBJECT_WEIGHTAGE_MASTER: SubjectWeightageItem[] = [
  {
    subject: 'J&K Special General Knowledge & Current Affairs',
    marks: '30 Marks (25% Weightage)',
    highYieldTopics:
      'J&K Reorganisation Act 2019 (14 Parts, 103 Sections, 5 Schedules), Rivers & Hydroelectric Projects (Ratle, Pakal Dul, Kiru, Baglihar), Ramsar Wetlands (Wular, Hokersar, Surinsar-Mansar, Hygam, Shallabugh), Karkota/Utpala/Dogra Dynasties, GI Tags (Basohli Pashmina, Mushqbudji Rice, Bhaderwah Rajmash, Kaladi), Chenab Rail Bridge & HADP.',
  },
  {
    subject: 'Accountancy and Book Keeping',
    marks: '30 Marks (25% Weightage)',
    highYieldTopics:
      'Golden Rules of Double Entry, Accounting Equation (A = L + C), Journal & Ledger Posting, Cash Book & Contra Entries, Bank Reconciliation Statement (BRS), Trial Balance Errors, Trading/P&L/Balance Sheet, Partnership Admission & Sacrificing Ratio, GST (101st Amendment), PFMS, Cost Sheet & Break-Even Analysis.',
  },
  {
    subject: 'Knowledge of Computers & IT Applications',
    marks: '10–30 Marks (Exam-Dependent)',
    highYieldTopics:
      'Generations of Computers (1st–5th), CPU Registers (PC, IR, MAR, MBR, Accumulator), Memory Hierarchy (SRAM Cache vs DRAM vs SSD), Input/Output Scanners (MICR, OMR, OCR), MS Word/Excel/PowerPoint Shortcuts, OSI 7-Layer Model, TCP/IP Protocols, Malware & Digital India e-Governance.',
  },
  {
    subject: 'General Science & Environmental Ecology',
    marks: '10–15 Marks',
    highYieldTopics:
      'Newton’s Laws of Motion, Ohm’s Law & Resistor Networks, Mirror & Lens Formulas, Chemical Reactions (Redox), Metals & Non-Metals, Vitamins & Deficiency Diseases, Plant Xylem/Phloem Transport, Lindeman’s 10% Energy Law, Food Webs, Ozone Depletion & Montreal/Kyoto Protocols.',
  },
  {
    subject: 'General Economics & Indian Fiscal/Monetary Policy',
    marks: '10 Marks',
    highYieldTopics:
      'Indifference Curve & Consumer Equilibrium (MRS = Px/Py), Law of Variable Proportions, Market Structures (Perfect Competition, Monopoly, Sweezy’s Kinked Oligopoly), National Income Identities (GDP, GNP, NNP_FC), RBI Monetary Policy Tools (Repo, CRR, SLR), Fiscal & Primary Deficit, LPG Reforms 1991.',
  },
  {
    subject: 'Statistics, Demography & Vital Statistics',
    marks: '10 Marks',
    highYieldTopics:
      'Primary vs Secondary Data, Tabulation (Captions & Stubs), Mean/Median/Mode (Mode = 3 Median − 2 Mean), Probability & Bayes’ Theorem, Theory of Attributes (Yule’s Q), Laspeyres, Paasche & Fisher’s Ideal Index Number, Census 2011 & Vital Statistics (CBR, CDR, IMR, GRR, NRR).',
  },
  {
    subject: 'Mathematics & Quantitative Aptitude',
    marks: '10–15 Marks',
    highYieldTopics:
      'Simple & Compound Interest (2-Year CI − SI Formula), Linear Equations Consistency Conditions, Permutations & Combinations, Binomial Theorem Middle Term, Set Theory & Power Sets, Relations & Functions, Matrices & Determinants (|adj A| = |A|^(n−1)), Limits & Derivatives, 3D Geometry & Vectors.',
  },
  {
    subject: 'General English & Comprehension',
    marks: '10–15 Marks',
    highYieldTopics:
      'Tenses & Conditional Clauses (Types 1, 2, 3), Active & Passive Voice Transformation, Direct & Indirect Narration, Articles (A, An, The), Fixed Prepositions (senior to, acquitted of), Subject-Verb Agreement, Subordinate Clauses, Synonyms/Antonyms, Homophones, Idioms & Para-Jumbles.',
  },
];

function buildPreparationStrategyParagraphs(routeTitle: string, primaryKeyword: string, subjectFocus: string): string[] {
  return [
    `1. Decode the Official JKSSB Syllabus & Clause-Wise Weightage for ${routeTitle}: Every high-scoring aspirant targeting "${primaryKeyword}" begins by mapping the exact syllabus clauses issued by the Jammu and Kashmir Services Selection Board (JKSSB). Unlike generic national competitive exams, JKSSB Computer-Based Tests (CBT) and OMR papers allocate heavy, predictable weightage to specific syllabus lines—such as the 14 Parts and 103 Sections of the J&K Reorganisation Act 2019, Bank Reconciliation Statement (BRS) adjustments, Public Financial Management System (PFMS), MS Office keyboard shortcuts, and J&K UT geographical/hydroelectric landmarks. By aligning your daily study blocks with the official syllabus taxonomy on FlashMind across ${subjectFocus}, you eliminate low-yield distractions and concentrate 100% of your energy on questions that repeatedly appear in Finance Accounts Assistant (FAA), JKPSI Sub-Inspector, Patwari, Naib Tehsildar, and Junior Assistant papers.`,
    `2. Master the -0.25 / -0.50 Negative Marking Discipline Through 3-Round Attempt Strategy: In a 120-question JKSSB FAA paper (+1.00 mark for correct, -0.25 penalty for wrong) or a 100-question JKPSI Sub-Inspector paper (+2.00 marks for correct, -0.50 penalty for wrong), uncalibrated guessing is the #1 reason candidates miss the Open Merit (OM) and reserved category cutoffs by 1.5 to 3 marks. Toppers execute a strict three-round paper attempt strategy. In Round 1 (Minutes 1–55), solve all 100% sure-shot factual questions in J&K GK, Computer Applications, Science, and English without lingering over lengthy calculations. In Round 2 (Minutes 56–95), tackle numerical problems in Accountancy, Statistics, Mathematics, and Reasoning where you can eliminate at least two options (giving a positive mathematical expectation of +0.375 marks per 50/50 educated attempt). In Round 3 (Minutes 96–120), review bookmarked questions and leave blind 4-option guesses strictly unattempted.`,
    `3. Combine Topic-Wise Active Recall Drills with 5-Box Leitner Spaced Repetition: Passive reading of PDFs or highlighting bulky guidebooks creates an illusion of competence that collapses under exam-hall pressure. Scientific memory research confirms that active retrieval practice—testing yourself on "${primaryKeyword}" before re-reading notes—boosts 30-day retention from 22% to over 88%. On FlashMind, every time you answer an MCQ and inspect its step-by-step explanation, your performance updates our 5-Box Leitner Spaced Repetition engine. Questions you miss are automatically demoted to Box 1 for immediate next-day review, while mastered concepts advance toward Box 5. Spending just 30 minutes daily clearing your Box 1 and Box 2 error queue guarantees that tricky articles, accounting equations, statistical index tests, and computer protocols stay locked in long-term memory.`,
    `4. Analyze Previous Year Question (PYQ) Trends & Eliminator Options: A granular audit of JKSSB papers conducted between 2020 and 2026 reveals that nearly 65% of questions test core conceptual distinctions and classic examiner traps—for example, confusing Laspeyres (base-year weights) with Paasche (current-year weights) index numbers, mixing up Section 13 (Article 239A) with Section 57 (abolition of Legislative Council) of the J&K Reorganisation Act, or misapplying "than" instead of "to" after Latin comparatives like senior/junior. When practicing the solved sample questions and full-length mock tests on this page, do not merely memorize the correct letter (A/B/C/D); study why the three distractor options are incorrect. Understanding the distractor anatomy allows you to solve novel twisted questions in under 25 seconds.`,
    `5. Simulate Weekly Full-Length 120-Minute CBT Mock Exams & Track Section-Wise Accuracy: In the final 6 weeks of preparation, transition from untimed topic practice to timed full-length mock tests every Wednesday and Sunday at the exact time slot of the official JKSSB examination. After each mock test, audit three critical metrics in your FlashMind scorecard: (a) Net Score vs. Safe Category Cutoff (aiming for 92+ out of 120 in FAA and 145+ out of 200 in JKPSI), (b) Negative Marking Leakage (keeping wrong attempts under 10% of total attempts), and (c) Average Time per Question across quantitative vs. non-quantitative sections. Immediately follow each mock analysis by drilling 20 targeted sub-topic questions from your weakest two modules using our dynamic 2-tier syllabus filter.`,
  ];
}

function buildRouteFAQs(
  routePath: string,
  primaryKeyword: string,
  examTitle: string,
  questionCount: number
): RouteFAQItem[] {
  return [
    {
      q: `Where can I practice ${primaryKeyword} online for free with answers and explanations?`,
      a: `You can practice ${questionCount.toLocaleString()}+ syllabus-aligned MCQs for ${primaryKeyword} completely free on FlashMind (${routePath}). Every question includes four exam-grade options, instant answer validation, a detailed conceptual explanation, and 2-tier sub-topic filtering without mandatory sign-up.`,
    },
    {
      q: `What is the official exam pattern and negative marking scheme for ${examTitle}?`,
      a: `Standard JKSSB Graduate and Finance Accounts Assistant (FAA) CBT exams consist of 120 multiple-choice questions carrying 120 marks (120 minutes duration) with +1.00 mark for each correct answer and -0.25 negative marking (1/4th penalty) for each wrong answer. For the JKPSI Sub-Inspector (Home Department) exam under Notification 02 of 2024, the paper comprises 100 questions carrying 200 marks (+2.00 per correct response and -0.50 negative marking per wrong response).`,
    },
    {
      q: `Are the questions on this ${examTitle} page updated as per the latest 2026 JKSSB syllabus?`,
      a: `Yes. All ${questionCount.toLocaleString()}+ questions on this page are mapped clause-by-clause to the latest official JKSSB syllabus, incorporating 2026 Jammu & Kashmir UT current affairs, J&K GI tags, USBRL infrastructure milestones (Chenab & Anji Khad bridges, Z-Morh & Zojila tunnels), J&K Reorganisation Act amendments, and NCERT/standard textbook concepts.`,
    },
    {
      q: `How many questions should I attempt in a 120-mark JKSSB exam to clear the Open Merit (OM) cutoff safely?`,
      a: `Based on recent JKSSB normalization and merit trends, a safe net score for Open Merit (OM) in a 120-mark paper is 92 to 98+ marks. To achieve this safely with -0.25 negative marking, candidates should aim to attempt 102–108 questions with at least 90% accuracy, avoiding blind guesses on unfamiliar questions.`,
    },
    {
      q: `Can I filter ${primaryKeyword} questions by specific syllabus sub-topics?`,
      a: `Yes! FlashMind features a dynamic 2-tier linked syllabus selector (Subject → Sub-topic) and 120+ dedicated programmatic sub-topic pages (/questions/[category]-[subcategory]), allowing you to drill specific clauses like J&K Reorganisation Act 2019, Bank Reconciliation Statement, MS Office Shortcuts, Fisher's Ideal Index Number, or Vitamins & Diseases.`,
    },
    {
      q: `Can I download solved Previous Year Question Papers (PYQs) and study notes in PDF format?`,
      a: `Yes, this page provides direct, one-click free PDF downloads for the solved JKSSB Accounts Assistant (Finance) 120-Question Official Exam Paper (Series A), the Official JKPSI Sub-Inspector (Home Department) Syllabus Notification PDF, and the Computer Applications Practice Session PDF.`,
    },
    {
      q: `How does the FlashMind question shuffle and CBT simulator work on page refresh?`,
      a: `Every time you open or refresh any quiz page on FlashMind, our unbiased Fisher-Yates randomization algorithm shuffles the entire question pool and resets the active timer, score, and question index—ensuring you face a fresh, non-repetitive test sequence on every single session.`,
    },
    {
      q: `Does this JKSSB practice portal work offline on mobile devices?`,
      a: `Yes, FlashMind is an offline-ready Progressive Web App (PWA). Once loaded in your mobile or desktop browser, you can install it to your home screen and continue practicing MCQs, reviewing Leitner flashcards, and calculating negative marking scores even with intermittent internet connectivity in remote areas of J&K.`,
    },
  ];
}

export function getPageContentConfig(routePath: string): PageContentConfig {
  const cleanPath = routePath.replace(/\/+$/, '') || '/';

  // Check if programmatic /questions/:slug route
  if (cleanPath.startsWith('/questions/')) {
    const slug = cleanPath.replace('/questions/', '').trim();
    const prog = PROGRAMMATIC_QUESTION_ROUTES[slug];
    if (prog) {
      const catQuestions = CATEGORY_QUESTIONS_POOL[prog.categoryId] || CATEGORY_QUESTIONS_POOL.all;
      return {
        path: prog.path,
        examTitle: `${prog.subTopic} (${prog.subjectName})`,
        lastUpdated: prog.lastmod,
        questionCount: 65,
        keyTakeaway: `Master "${prog.subTopic}" under ${prog.subjectName} for JKSSB FAA, Patwari, JKPSI & Graduate Level exams. Practice 20+ solved MCQs with step-by-step explanations, review the official marking scheme (+1.00 / -0.25), and download free PYQ PDFs.`,
        examPatternTable: prog.categoryId === 'jkpsi' ? JKPSI_EXAM_PATTERN_TABLE : FAA_EXAM_PATTERN_TABLE,
        markingSchemeSummary:
          prog.categoryId === 'jkpsi'
            ? 'JKPSI Official Marking Scheme: +2.00 marks per correct answer | -0.50 marks per wrong answer | 0 for unattempted.'
            : 'JKSSB Official Marking Scheme: +1.00 mark per correct answer | -0.25 marks per wrong answer | 0 for unattempted.',
        sampleQuestions: catQuestions.slice(0, 20),
        pyqLinks: OFFICIAL_PDF_LINKS,
        preparationStrategy: buildPreparationStrategyParagraphs(prog.subTopic, prog.primary, prog.subjectName),
        subjectWeightage: SUBJECT_WEIGHTAGE_MASTER,
        faqs: buildRouteFAQs(prog.path, prog.primary, `${prog.subTopic} (${prog.subjectName})`, 65),
        leadMagnet: {
          title: `Download Free "${prog.subTopic}" Solved MCQ Bank & Revision Sheet (PDF)`,
          subtitle: `Includes 120-Question Official JKSSB FAA Exam Paper (Series A) & high-yield revision notes for ${prog.subjectName}.`,
          badge: '100% Free PDF • No Login Required',
          pdfUrl: '/assets/aistudio/JKSSB_Accounts_Assistant_Finance_120Q_Exam_Paper_de195f91.pdf',
          ctaLabel: 'Download Solved Exam Paper PDF',
        },
      };
    }
  }

  const kw = KEYWORD_MAP[cleanPath] || KEYWORD_MAP['/'];
  let categoryKey: CategoryId | 'all' = 'all';
  if (cleanPath === '/jkssb-general-knowledge-quiz') categoryKey = 'general';
  else if (cleanPath === '/jkssb-accountancy-mock-test') categoryKey = 'accounting';
  else if (cleanPath === '/jkssb-computer-applications-mcq' || cleanPath === '/jkssb-ahto-mock-test') categoryKey = 'cs';
  else if (cleanPath === '/jkssb-general-science-quiz' || cleanPath === '/jkssb-stock-assistant-mock-test') categoryKey = 'science';
  else if (cleanPath === '/jkssb-general-english-quiz') categoryKey = 'grammar';
  else if (cleanPath === '/jkssb-statistics-quiz') categoryKey = 'statistics';
  else if (cleanPath === '/jkssb-mathematics-quiz' || cleanPath === '/jkssb-reasoning-aptitude-di-mcq') categoryKey = 'math';
  else if (cleanPath === '/jkssb-economics-quiz') categoryKey = 'economics';
  else if (cleanPath === '/jkssb-modern-history-quiz') categoryKey = 'history';
  else if (cleanPath === '/current-affairs' || cleanPath === '/jkssb-current-affairs-quiz') categoryKey = 'current_affairs';
  else if (cleanPath === '/jkpsi-sub-inspector-mock-test') categoryKey = 'jkpsi';

  const questions = CATEGORY_QUESTIONS_POOL[categoryKey] || CATEGORY_QUESTIONS_POOL.all;
  const isJkpsi = cleanPath === '/jkpsi-sub-inspector-mock-test';
  const isAhto = cleanPath === '/jkssb-ahto-mock-test';
  const isStockAssistant = cleanPath === '/jkssb-stock-assistant-mock-test';

  const examPatternTable = isJkpsi
    ? JKPSI_EXAM_PATTERN_TABLE
    : isAhto
    ? AHTO_EXAM_PATTERN_TABLE
    : isStockAssistant
    ? STOCK_ASSISTANT_EXAM_PATTERN_TABLE
    : FAA_EXAM_PATTERN_TABLE;

  const markingSchemeSummary = isJkpsi
    ? 'JKPSI Official Marking Scheme: +2.00 marks per correct answer | -0.50 marks per wrong answer | 100 Questions (200 Marks) in 120 Minutes.'
    : isAhto
    ? 'JKSSB AHTO (Advt 13/2025) Marking Scheme: +1.00 mark per correct answer | -0.25 marks per wrong answer | 120 Questions (Computers 30, J&K GK 24, English 24, Reasoning 24, Quant 18) in 2 Hours.'
    : isStockAssistant
    ? 'JKSSB Stock Assistant Marking Scheme: +1.00 mark per correct answer | -0.25 marks per wrong answer | 120 Questions (GA & Science 50, English 30, Math 20, Reasoning 20) in 2 Hours.'
    : 'JKSSB Official CBT Marking Scheme: +1.00 mark per correct answer | -0.25 marks (1/4th penalty) per wrong answer | 120 Questions (120 Marks) in 120 Minutes.';

  return {
    path: cleanPath,
    examTitle: kw.h1,
    lastUpdated: kw.lastmod || TODAY_ISO_DATE,
    questionCount: kw.questionCount,
    keyTakeaway: `${kw.h1}: Practice ${kw.questionCount.toLocaleString()}+ syllabus-mapped MCQs for "${kw.primary}" on Flashmind Pro with instant answer verification, step-by-step conceptual explanations, and real ${isJkpsi ? '-0.50 (200-Mark JKPSI)' : '-0.25 (120-Mark JKSSB CBT)'} negative marking analytics.`,
    examPatternTable,
    markingSchemeSummary,
    sampleQuestions: questions.slice(0, 20),
    pyqLinks: OFFICIAL_PDF_LINKS,
    preparationStrategy: buildPreparationStrategyParagraphs(kw.h1, kw.primary, kw.secondary.join(', ')),
    subjectWeightage: SUBJECT_WEIGHTAGE_MASTER,
    faqs: buildRouteFAQs(cleanPath, kw.primary, kw.h1, kw.questionCount),
    leadMagnet: {
      title: `Download Official JKSSB Syllabi, 120-Q Solved Paper & "${kw.primary}" PDF Guide`,
      subtitle:
        'Includes Notification 13/2025 Official Syllabus PDF (AHTO & Annexures A–H), 120-Question JKSSB Accounts Assistant (Finance) Series-A Exam Paper PDF, and JKPSI Notification PDF.',
      badge: 'Updated for 2026 • Instant Direct Download',
      pdfUrl: isJkpsi
        ? '/assets/aistudio/Syllabus_SI_Home_Department_26122024_0a0b733b.pdf'
        : isAhto || cleanPath === '/jkssb-notification-13-2025-mock-test'
        ? '/assets/aistudio/Syllabus_13OF2025_10082026_b8948992.pdf'
        : cleanPath === '/jkssb-computer-applications-mcq'
        ? '/assets/aistudio/1._Practice_Session_Introduction_to_Computer_22166149.pdf'
        : '/assets/aistudio/JKSSB_Accounts_Assistant_Finance_120Q_Exam_Paper_de195f91.pdf',
      ctaLabel: isJkpsi
        ? 'Download Official JKPSI Syllabus PDF'
        : isAhto || cleanPath === '/jkssb-notification-13-2025-mock-test'
        ? 'Download Notification 13/2025 Syllabus PDF'
        : cleanPath === '/jkssb-computer-applications-mcq'
        ? 'Download Computer Practice Session PDF'
        : 'Download 120Q JKSSB FAA Solved Paper PDF',
    },
  };
}
