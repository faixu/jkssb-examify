import { Flashcard } from '../../types';

/**
 * GOVERNMENT OF JAMMU & KASHMIR SERVICES SELECTION BOARD (JKSSB)
 * ACCOUNTS ASSISTANT (FINANCE) EXAMINATION — Question Booklet Series A (120 Questions)
 * Source PDF: /assets/aistudio/JKSSB_Accounts_Assistant_Finance_120Q_Exam_Paper_de195f91.pdf
 * Total Marks: 120 | Total Questions: 120 | Time Allowed: 120 Minutes | Negative Marking: -0.25 Mark
 */
export const JKSSB_FAA_SERIES_A_EXAM_PDF_PATH =
  '/assets/aistudio/JKSSB_Accounts_Assistant_Finance_120Q_Exam_Paper_de195f91.pdf';

export const JKSSB_FAA_SERIES_A_120_EXAM_QUESTIONS: Flashcard[] = [
  // =========================================================================
  // SECTION A: GENERAL KNOWLEDGE WITH SPECIAL REFERENCE TO J&K UT (Q1 – Q30)
  // =========================================================================
  {
    id: 'faa-series-a-q1',
    categoryId: 'general',
    question:
      'Consider the following statements regarding the Pradhan Mantri Jan Dhan Yojana (PMJDY) as monitored under Public Financial Management System (PFMS) frameworks:\n1. It provides an accidental insurance cover of ₹2,00,000 for RuPay cardholders issued after 28.08.2018.\n2. An overdraft (OD) facility up to ₹10,000 is available to eligible account holders with no conditions attached for the first ₹2,000.\n3. The upper age limit for availing the overdraft facility was revised from 60 years to 65 years.\nWhich of the statements given above are correct?',
    answer: '1, 2, and 3',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'All three statements are correct. Under PMJDY revisions (post-28.08.2018), RuPay accidental insurance cover was doubled from ₹1 lakh to ₹2 lakh, the overdraft limit was doubled from ₹5,000 to ₹10,000 (with up to ₹2,000 without conditions), and the eligible age limit was extended from 18–60 years to 18–65 years.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q1)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q2',
    categoryId: 'general',
    question:
      "India's sovereign green bond framework issued under the Union Budget guidelines is anchored to which of the following global benchmark taxonomies for public sector debt tracking?",
    answer: 'International Capital Market Association (ICMA) Green Bond Principles',
    options: [
      'International Capital Market Association (ICMA) Green Bond Principles',
      'Basel Committee Macroprudential Environmental Disclosure Framework',
      'Financial Stability Board Task Force on Climate-Related Financial Disclosures (TCFD) only',
      'International Monetary Fund Sovereign Resilience Architecture',
    ],
    explanation:
      "India's Sovereign Green Bond Framework has been formulated in alignment with the International Capital Market Association (ICMA) Green Bond Principles (2021) covering use of proceeds, project evaluation, management of proceeds, and reporting.",
    tip: 'JKSSB FAA Exam Paper (Series A - Q2)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q3',
    categoryId: 'general',
    question:
      "Match the following multilateral initiatives involving India (List I) with their primary operational mandate (List II):\n(a) International Solar Alliance (ISA) — 1. Global biofuel standards and deployment\n(b) Coalition for Disaster Resilient Infrastructure (CDRI) — 2. Implementation of 'One Sun One World One Grid'\n(c) Global Biofuels Alliance (GBA) — 3. Infrastructure risk management against extreme climate events\n(d) Mission LiFE — 4. Individual-led behavioural nudges for environmental sustainability\nSelect the correct code:",
    answer: '(a)-2, (b)-3, (c)-1, (d)-4',
    options: [
      '(a)-2, (b)-3, (c)-1, (d)-4',
      '(a)-3, (b)-2, (c)-1, (d)-4',
      '(a)-2, (b)-1, (c)-3, (d)-4',
      '(a)-4, (b)-3, (c)-1, (d)-2',
    ],
    explanation:
      'ISA spearheads One Sun One World One Grid (OSOWOG) [(a)-2]; CDRI promotes disaster-resilient infrastructure [(b)-3]; GBA advances global biofuel adoption [(c)-1]; Mission LiFE focuses on individual pro-planet behavioural actions [(d)-4].',
    tip: 'JKSSB FAA Exam Paper (Series A - Q3)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q4',
    categoryId: 'general',
    question:
      'Which of the following geographical lines passes through the maximum number of North-Eastern States of India?',
    answer: '26° N Latitude',
    options: [
      "Tropic of Cancer (23°30' N)",
      "Standard Meridian of India (82°30' E)",
      '26° N Latitude',
      '90° E Longitude',
    ],
    explanation:
      'The 26° N parallel passes across Assam, Meghalaya, and Nagaland (whereas Tropic of Cancer passes through only Tripura and Mizoram in the North-East, and 82°30′ E does not pass through any NE state).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q4)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q5',
    categoryId: 'general',
    question:
      'Consider the following Himalayan mountain ranges arranged from South to North: 1. Zanskar Range, 2. Pir Panjal Range, 3. Ladakh Range, 4. Karakoram Range. What is the strictly correct sequential order from South to North?',
    answer: '2 — 1 — 3 — 4',
    options: ['2 — 1 — 3 — 4', '1 — 2 — 3 — 4', '2 — 3 — 1 — 4', '1 — 3 — 2 — 4'],
    explanation:
      'Moving from South to North across Jammu, Kashmir, and Ladakh: Pir Panjal Range (2) -> Great Himalayas -> Zanskar Range (1) -> Ladakh Range (3) -> Karakoram Range (4).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q5)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q6',
    categoryId: 'general',
    question: "The 'Ten Degree Channel' separates which of the following pairs of island territories?",
    answer: 'Little Andaman and Car Nicobar',
    options: [
      'South Andaman and Little Andaman',
      'Little Andaman and Car Nicobar',
      'Car Nicobar and Great Nicobar',
      'Minicoy and Maldives',
    ],
    explanation:
      'The Ten Degree Channel (along the 10° N latitude) separates the Andaman Islands (specifically Little Andaman) from the Nicobar Islands (Car Nicobar).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q6)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q7',
    categoryId: 'general',
    question:
      'With reference to the Government of India Act, 1935, consider the following statements:\n1. It provided for the establishment of an All-India Federation consisting of Provinces and Princely States as units.\n2. Dyarchy was abolished in the Provinces and introduced at the Centre.\n3. The Act established a Federal Court which commenced functioning in 1937.\nWhich of the statements given above are correct?',
    answer: '1, 2, and 3',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'The Government of India Act, 1935 proposed an All-India Federation (1), replaced provincial dyarchy with provincial autonomy while introducing dyarchy at the Centre (2), and established the Federal Court in 1937 (3).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q7)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q8',
    categoryId: 'general',
    question:
      'Which session of the Indian National Congress passed the historic resolution on Fundamental Rights and the National Economic Programme?',
    answer: 'Karachi Session, 1931',
    options: [
      'Lahore Session, 1929',
      'Karachi Session, 1931',
      'Faizpur Session, 1936',
      'Haripura Session, 1938',
    ],
    explanation:
      'Presided over by Sardar Vallabhbhai Patel in March 1931, the Karachi Session of the INC adopted the landmark resolutions on Fundamental Rights and the National Economic Programme.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q8)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q9',
    categoryId: 'general',
    question:
      'Match the monuments (List I) with their architectural feature/dynastic attribution (List II):\n(a) Kailashanatha Temple, Ellora — 1. Monolithic rock-cut excavated top to bottom (Rashtrakuta)\n(b) Brihadisvara Temple, Thanjavur — 2. Granite Vimana crowned by monolithic cupola (Chola)\n(c) Kandariya Mahadeva Temple — 3. Panchayatan style with high plinth and carvings (Chandela)\n(d) Sun Temple, Modhera — 4. Solanki style with intricately carved detached Surya Kund\nSelect the correct code:',
    answer: '(a)-1, (b)-2, (c)-3, (d)-4',
    options: [
      '(a)-1, (b)-2, (c)-3, (d)-4',
      '(a)-2, (b)-1, (c)-3, (d)-4',
      '(a)-1, (b)-3, (c)-2, (d)-4',
      '(a)-4, (b)-2, (c)-3, (d)-1',
    ],
    explanation:
      'Kailashanatha Temple (Cave 16, Ellora) was built by Rashtrakuta king Krishna I (1); Brihadisvara Temple by Rajaraja Chola I (2); Kandariya Mahadeva at Khajuraho by the Chandelas (3); Modhera Sun Temple by Bhima I of the Solanki dynasty (4).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q9)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q10',
    categoryId: 'general',
    question:
      'Consider the following statements regarding the National Waterways (NW) of India:\n1. NW-1 traverses the Ganga-Bhagirathi-Hooghly river system between Prayagraj and Haldia.\n2. NW-2 is located on the Brahmaputra River stretching from Sadiya to Dhubri.\n3. NW-3 comprises the West Coast Canal along with Champakara and Udyogmandal canals in Kerala.\nWhich of the statements given above are correct?',
    answer: '1, 2, and 3',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'All three statements accurately describe NW-1 (Ganga-Bhagirathi-Hooghly, 1620 km), NW-2 (Brahmaputra from Sadiya to Dhubri, 891 km), and NW-3 (West Coast Canal from Kottapuram to Kollam with Champakara & Udyogmandal canals in Kerala).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q10)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q11',
    categoryId: 'general',
    question:
      "The Chenab Rail Bridge, the world's highest railway arch bridge constructed under the USBRL Project, exhibits which of the following engineering parameters?",
    answer:
      'Total height of 359 metres above the river bed, which is 35 metres higher than the Eiffel Tower',
    options: [
      'Total height of 359 metres above the river bed, which is 35 metres higher than the Eiffel Tower',
      'Total height of 324 metres above the river bed, equal to the tip of the Eiffel Tower',
      'A cable-stayed main span built over the Anji Khad gorge with a single central pylon',
      'A continuous steel truss bridge without an arch designed for narrow-gauge freight traffic only',
    ],
    explanation:
      'Built between Bakkal and Kauri in Reasi district of J&K, the Chenab Rail Bridge is a steel and concrete arch bridge standing 359 m above the Chenab riverbed (35 m taller than the Eiffel Tower). Note: Anji Khad is India’s first cable-stayed rail bridge.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q11)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q12',
    categoryId: 'general',
    question:
      "What is the primary technical objective of implementing the Automatic Train Protection (ATP) system named 'KAVACH' by Indian Railways?",
    answer:
      'To prevent Signal Passing at Danger (SPAD) and enforce automatic braking to avert train-to-train collisions',
    options: [
      'To replace train loco-pilots with fully autonomous artificial intelligence operations',
      'To prevent Signal Passing at Danger (SPAD) and enforce automatic braking to avert train-to-train collisions',
      'To monitor real-time railway track ballast settlement via satellite radar',
      'To enable dynamic pricing algorithms for passenger ticketing',
    ],
    explanation:
      'KAVACH is an indigenously developed SIL-4 certified Automatic Train Protection (ATP) system by RDSO that automatically applies brakes if the loco-pilot fails to control speed or passes a signal at danger (SPAD).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q12)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q13',
    categoryId: 'general',
    question:
      'According to the Census of India 2011, what is the officially recorded Sex Ratio (females per 1,000 males) and Child Sex Ratio (0–6 years) for the erstwhile State of Jammu & Kashmir?',
    answer: 'Overall: 889; Child (0–6): 862',
    options: [
      'Overall: 889; Child (0–6): 862',
      'Overall: 940; Child (0–6): 919',
      'Overall: 862; Child (0–6): 889',
      'Overall: 889; Child (0–6): 914',
    ],
    explanation:
      'As per Census 2011, the overall sex ratio of J&K was 889 females per 1,000 males (compared to the national average of 943/940), and the Child Sex Ratio (0–6 years) was 862.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q13)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q14',
    categoryId: 'general',
    question:
      'In demographic statistical analysis, which of the following measures correctly represents the difference between the Crude Birth Rate (CBR) and the Crude Death Rate (CDR) of a closed population?',
    answer: 'Rate of Natural Increase',
    options: [
      'Total Fertility Rate',
      'Rate of Natural Increase',
      'Gross Reproduction Rate',
      'Net Dependency Ratio',
    ],
    explanation:
      'The Rate of Natural Increase (RNI) is the difference between the Crude Birth Rate (CBR) and the Crude Death Rate (CDR), excluding net migration.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q14)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q15',
    categoryId: 'general',
    question:
      'As per Census 2011 data, which district of Jammu and Kashmir recorded the highest overall literacy rate?',
    answer: 'Jammu',
    options: ['Srinagar', 'Jammu', 'Samba', 'Budgam'],
    explanation:
      'According to the 2011 Census, Jammu district recorded the highest literacy rate in J&K at 83.45%, followed closely by Samba (81.41%).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q15)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q16',
    categoryId: 'general',
    question:
      "Consider the following statements regarding the Indus River System:\n1. River Jhelum emerges from the Verinag spring situated at the foothill of the Pir Panjal range in Jammu and Kashmir.\n2. River Chenab is formed near Tandi in the Lahaul valley by the confluence of the Chandra and the Bhaga.\n3. Under the Indus Waters Treaty (1960), the waters of the three 'Eastern Rivers' (Sutlej, Beas, Ravi) are allocated to India for unrestricted use.\nWhich of the statements given above are correct?",
    answer: '1, 2, and 3',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'All three statements are factually accurate regarding the origin of Jhelum (Verinag), formation of Chenab (Chandra + Bhaga at Tandi), and allocation of Eastern Rivers under the 1960 Indus Waters Treaty.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q16)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q17',
    categoryId: 'general',
    question:
      'Match the following Lakes of India (List I) with their respective Geomorphological Origin / Category (List II):\n(a) Wular Lake (J&K) — 1. Tectonic lake formed due to earth movement\n(b) Lonar Lake (Maharashtra) — 2. Meteorite impact crater lake\n(c) Loktak Lake (Manipur) — 3. Freshwater lake with floating islands (phumdis)\n(d) Chilika Lake (Odisha) — 4. Coastal brackish water lagoon (spits and bars)\nSelect the correct code:',
    answer: '(a)-1, (b)-2, (c)-3, (d)-4',
    options: [
      '(a)-1, (b)-2, (c)-3, (d)-4',
      '(a)-2, (b)-1, (c)-3, (d)-4',
      '(a)-1, (b)-2, (c)-4, (d)-3',
      '(a)-4, (b)-3, (c)-2, (d)-1',
    ],
    explanation:
      'Wular Lake is of tectonic origin (1); Lonar Lake is a meteorite impact crater lake in basaltic rock (2); Loktak Lake features phumdis and Keibul Lamjao National Park (3); Chilika Lake is India’s largest coastal brackish water lagoon (4).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q17)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q18',
    categoryId: 'general',
    question: 'The Kishanganga Hydroelectric Project is located on a major tributary of which river?',
    answer: 'Jhelum',
    options: ['Chenab', 'Jhelum', 'Ravi', 'Indus'],
    explanation:
      'The 330 MW Kishanganga Hydroelectric Project in Bandipora district is built on the Kishanganga River (known as Neelum in PoJK), a major right-bank tributary of the Jhelum River.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q18)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q19',
    categoryId: 'general',
    question:
      'Consider the following statements regarding the Karewa formations of the Kashmir Valley:\n1. They are lacustrine deposits of the Pleistocene period consisting of clays, sands, and conglomerates.\n2. They are renowned for the cultivation of Zafran (saffron), which requires well-drained loamy soils.\n3. Karewas are extensively spread across both the outer foothills of Jammu and the plains of Kathua.\nWhich of the statements given above is/are correct?',
    answer: '1 and 2 only',
    options: ['1 and 2 only', '2 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'Statements 1 and 2 are correct. Statement 3 is incorrect because Karewas (Wudars) are unique glacio-fluvio-lacustrine plateau deposits confined to the Kashmir Valley (especially Pampore, Pulwama, Budgam), not the Jammu plains.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q19)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q20',
    categoryId: 'general',
    question:
      "Under Koeppen's climatic classifications, the climate of the Jammu plains and the Kashmir Valley are respectively designated as:",
    answer:
      'Humid subtropical with dry winter (Cwa) and Continental / Mediterranean dry summer variant (Dfb/Csb)',
    options: [
      'Tropical Savannah (Aw) and Tundra (ET)',
      'Humid subtropical with dry winter (Cwa) and Continental / Mediterranean dry summer variant (Dfb/Csb)',
      'Semi-arid Steppe (BSh) and Cold Arid (BWk)',
      'Hot desert (BWh) and Polar ice-cap (EF)',
    ],
    explanation:
      'The Jammu plains experience a humid subtropical climate with dry winters (Cwa), while the temperate Kashmir Valley exhibits a Dfb/Csb highland temperate climate.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q20)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q21',
    categoryId: 'general',
    question:
      'Which of the following agricultural phenomena is associated with the pre-monsoon showers that assist in the ripening of mangoes in coastal Karnataka and Kerala?',
    answer: 'Mango Showers',
    options: ['Kalbaisakhi', 'Mango Showers', 'Bardoli Chheerha', 'Blossom Showers'],
    explanation:
      'Towards the close of summer, pre-monsoon showers in Kerala and coastal Karnataka are locally known as Mango Showers as they help in the early ripening of mangoes.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q21)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q22',
    categoryId: 'general',
    question:
      'Consider the following statements regarding the Pradhan Mantri Fasal Bima Yojana (PMFBY):\n1. Farmers pay a uniform maximum premium of 2.0% of the sum insured for all Kharif food and oilseed crops.\n2. For all Rabi food and oilseed crops, the maximum premium payable by the farmer is 1.5%.\n3. For annual commercial and horticultural crops, the maximum farmer premium is capped at 5.0%.\nWhich of the statements given above are correct?',
    answer: '1, 2, and 3',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'All three statements are correct. Under PMFBY, the uniform farmer premium rates are 2% for Kharif crops, 1.5% for Rabi crops, and 5% for annual commercial/horticultural crops.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q22)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q23',
    categoryId: 'general',
    question:
      'The Index of Eight Core Industries (ICI) carries significant weight in IIP. Which of the following core industries carries the highest individual weight in the index?',
    answer: 'Refinery Products',
    options: [
      'Electricity generation',
      'Refinery Products',
      'Steel manufacturing',
      'Crude Oil extraction',
    ],
    explanation:
      'In the Index of Eight Core Industries (40.27% weight in IIP), Refinery Products carries the highest weight (28.04%), followed by Electricity (19.85%) and Steel (17.92%).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q23)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q24',
    categoryId: 'general',
    question:
      'Consider the following statements regarding Kalhana’s Rajatarangini:\n1. It is composed in Sanskrit verse and comprises eight cantos or books known as Tarangas.\n2. The chronicle concludes its historical narrative during the reign of King Jayasimha in the 12th century.\n3. It was translated into English with comprehensive critical notes by Sir M. Aurel Stein.\nWhich of the statements given above are correct?',
    answer: '1, 2, and 3',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'Kalhana’s Rajatarangini (1148–50 CE) consists of 8 Tarangas in Sanskrit verse ending during Lohara king Jayasimha’s reign, and was famously translated into English by Sir Marc Aurel Stein in 1900.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q24)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q25',
    categoryId: 'general',
    question:
      'The historic Treaty of Amritsar, which marked the formation of the modern princely State of Jammu and Kashmir under Maharaja Gulab Singh, was executed on which date and for what sum of money?',
    answer: '16 March 1846; 75 Lakh Nanakshahee Rupees',
    options: [
      '16 March 1846; 75 Lakh Nanakshahee Rupees',
      '09 March 1846; 1 Crore Nanakshahee Rupees',
      '15 August 1857; 50 Lakh British Sovereign Coins',
      '26 October 1947; No financial consideration',
    ],
    explanation:
      'The Treaty of Amritsar was signed on 16 March 1846 between the British East India Company and Raja Gulab Singh of Jammu for a consideration of 75 Lakh Nanakshahee Rupees (Article 3).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q25)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q26',
    categoryId: 'general',
    question:
      'Match the famous historical monuments of J&K (List I) with their respective builder / ruler (List II):\n(a) Martand Sun Temple — 1. Lalitaditya Muktapida\n(b) Shalimar Bagh, Srinagar — 2. Mughal Emperor Jahangir\n(c) Hari Parbat Fort (Outer wall) — 3. Mughal Emperor Akbar\n(d) Bahu Fort (Renovated structure) — 4. Raja Bahu Lochan / Dogra rulers\nSelect the correct code:',
    answer: '(a)-1, (b)-2, (c)-3, (d)-4',
    options: [
      '(a)-1, (b)-2, (c)-3, (d)-4',
      '(a)-2, (b)-1, (c)-3, (d)-4',
      '(a)-1, (b)-3, (c)-2, (d)-4',
      '(a)-4, (b)-2, (c)-1, (d)-3',
    ],
    explanation:
      'Martand Sun Temple was built by Karkota ruler Lalitaditya Muktapida (1); Shalimar Bagh by Jahangir in 1619 (2); Hari Parbat outer fort wall (Nagar Nagari) by Akbar in 1590 (3); Bahu Fort by Raja Bahu Lochan and later renovated by Dogra rulers (4).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q26)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q27',
    categoryId: 'general',
    question:
      'Under Section 13 of the Jammu and Kashmir Reorganisation Act, 2019, the provisions of which Article of the Constitution of India apply to the Union Territory of Jammu and Kashmir?',
    answer: 'Article 239A',
    options: ['Article 239', 'Article 239A', 'Article 239AA', 'Article 244'],
    explanation:
      'Section 13 of the J&K Reorganisation Act, 2019 explicitly states that the provisions contained in Article 239A of the Constitution (as applicable to Puducherry) shall also apply to the Union Territory of Jammu and Kashmir.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q27)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q28',
    categoryId: 'general',
    question:
      "With reference to the Legislative Assembly of the Union Territory of Jammu and Kashmir under the J&K Reorganisation Act, 2019, consider the following statements:\n1. Under Section 32, the Legislative Assembly may make laws on State and Concurrent Lists, except 'Public Order' and 'Police'.\n2. Under Section 53, the Council of Ministers shall not exceed 10% of the total number of members in the Legislative Assembly.\n3. Under Section 57, the Legislative Council was abolished, and all pending bills before it lapsed upon abolition.\nWhich of the statements given above are correct?",
    answer: '1, 2, and 3',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'All three statements accurately state Sections 32, 53, and 57 of the J&K Reorganisation Act, 2019.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q28)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q29',
    categoryId: 'general',
    question:
      'Assertion (A): Under the Jammu and Kashmir Reorganisation Act, 2019, the High Court of Jammu and Kashmir is established as a Common High Court for both UT of J&K and UT of Ladakh.\nReason (R): Section 75 provides for the jurisdiction of a single Common High Court over both Union Territories with judges appointed by the President.',
    answer: 'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
    options: [
      'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)',
      '(A) is true, but (R) is false',
      '(A) is false, but (R) is true',
    ],
    explanation:
      'Section 75 of the J&K Reorganisation Act, 2019 mandates that the High Court of Jammu and Kashmir and Ladakh shall be the common High Court for both Union Territories.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q29)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q30',
    categoryId: 'general',
    question:
      'According to the First and Second Schedules of the J&K Reorganisation Act, 2019, what is the statutory allocation of seats to the Union Territory of Jammu and Kashmir in the Council of States (Rajya Sabha) and the House of the People (Lok Sabha) respectively?',
    answer: 'Rajya Sabha: 4 seats; Lok Sabha: 5 seats',
    options: [
      'Rajya Sabha: 4 seats; Lok Sabha: 5 seats',
      'Rajya Sabha: 4 seats; Lok Sabha: 6 seats',
      'Rajya Sabha: 2 seats; Lok Sabha: 5 seats',
      'Rajya Sabha: 3 seats; Lok Sabha: 4 seats',
    ],
    explanation:
      'Under Sections 8 and 9 (First and Second Schedules) of the J&K Reorganisation Act, 2019, UT of J&K is allocated 4 seats in the Rajya Sabha and 5 seats in the Lok Sabha (with 1 Lok Sabha seat for UT of Ladakh).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q30)',
    difficulty: 'intermediate',
  },

  // =========================================================================
  // SECTION B: ACCOUNTANCY AND BOOK KEEPING (Q31 – Q60)
  // =========================================================================
  {
    id: 'faa-series-a-q31',
    categoryId: 'accounting',
    question:
      'Which of the following expenditures must be classified as Capital Expenditure in the books of an enterprise?',
    answer:
      '₹2,50,000 incurred on the complete overhaul of a second-hand aircraft engine prior to commercial service, extending its life by 6 years',
    options: [
      '₹35,000 spent on dismantling, transporting, and reinstalling existing plant machinery to a new site in the same factory',
      '₹1,20,000 paid as legal fees to defend a title suit claiming that the firm’s factory site belonged to the plaintiff',
      '₹2,50,000 incurred on the complete overhaul of a second-hand aircraft engine prior to commercial service, extending its life by 6 years',
      '₹45,000 spent on an annual maintenance contract and routine replacement of worn-out machine belts',
    ],
    explanation:
      'Any expenditure incurred to bring a newly acquired second-hand asset into working condition prior to putting it to use (and extending its useful life) is capitalized as part of the asset cost (Capital Expenditure). Shifting existing machinery, defending existing title, and routine maintenance are Revenue Expenditures.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q31)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q32',
    categoryId: 'accounting',
    question:
      'On 1st April 2022, a trader commenced business with a capital of ₹5,00,000 and creditors of ₹1,80,000. During the year, he introduced fresh capital of ₹80,000, withdrew ₹40,000 cash and ₹10,000 goods for personal use, earned revenues of ₹3,20,000 and incurred expenses of ₹2,10,000. Creditors at year-end were ₹1,50,000 and outstanding expenses were ₹20,000. What are the Total Assets of the business as on 31st March 2023?',
    answer: '₹8,10,000',
    options: ['₹8,10,000', '₹8,20,000', '₹7,70,000', '₹8,60,000'],
    explanation:
      'Closing Capital = Opening Capital (₹5,00,000) + Fresh Capital (₹80,000) - Drawings (₹40,000 + ₹10,000 = ₹50,000) + Net Profit (₹3,20,000 - ₹2,10,000 = ₹1,10,000) = ₹6,40,000. Closing Liabilities = Creditors (₹1,50,000) + Outstanding Expenses (₹20,000) = ₹1,70,000. Total Assets = Capital + Liabilities = ₹6,40,000 + ₹1,70,000 = ₹8,10,000.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q32)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q33',
    categoryId: 'accounting',
    question:
      'Consider the following statements regarding fundamental accounting assumptions and conventions:\n1. The Prudence (Conservatism) Convention requires that all anticipated losses be provided for, but unrealised gains must be ignored.\n2. Under the Accrual Concept, revenue is recognized when legal title to goods passes or services are rendered, regardless of cash receipt.\n3. The Going Concern Assumption implies that financial statements are prepared under the presumption that the firm will be liquidated within the next accounting period.\nWhich of the statements given above are correct?',
    answer: '1 and 2 only',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'Statements 1 and 2 are correct. Statement 3 is incorrect because Going Concern assumes the enterprise will continue operations for the foreseeable future with neither the intention nor the necessity of liquidation.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q33)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q34',
    categoryId: 'accounting',
    question:
      'In modern documentary audit and accounting workflow, a Transfer Voucher (or Non-Cash Voucher) is prepared specifically for:',
    answer:
      'Recording non-cash transactions such as depreciation, credit sales returns, bad debts, and rectification entries',
    options: [
      'Recording cash withdrawn from bank for office petty cash disbursements',
      'Recording non-cash transactions such as depreciation, credit sales returns, bad debts, and rectification entries',
      'Authorising electronic fund transfers through Real Time Gross Settlement (RTGS) or NEFT',
      'Acknowledging payment received from sundry debtors across the counter',
    ],
    explanation:
      'A Transfer Voucher (Non-Cash Voucher) is a documentary source voucher prepared for transactions not involving cash or bank movement, such as credit purchases/sales, depreciation, bad debts, and journal adjustments.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q34)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q35',
    categoryId: 'accounting',
    question:
      'On 31st March 2023, the Cash Book of a trader showed an Overdraft balance of ₹48,000. On comparing with the Bank Pass Book: (i) Cheques issued amounting to ₹15,000 were presented in April 2023; (ii) Cheques paid in of ₹22,000 were credited on 4th April; (iii) Customer directly deposited ₹9,000 in bank; (iv) Bank charges ₹1,200 and overdraft interest ₹3,800 debited in Pass Book only; (v) Discounted bill receivable of ₹6,000 was dishonoured without intimation. What is the balance as per Bank Pass Book?',
    answer: 'Overdraft (Debit) balance of ₹57,000',
    options: [
      'Overdraft (Debit) balance of ₹57,000',
      'Overdraft (Debit) balance of ₹39,000',
      'Favourable (Credit) balance of ₹57,000',
      'Overdraft (Debit) balance of ₹69,000',
    ],
    explanation:
      'Starting with Cash Book Overdraft = -₹48,000: (+1) Unpresented cheques +₹15,000; (-2) Uncredited deposits -₹22,000; (+3) Direct deposit by customer +₹9,000; (-4) Bank charges & OD interest -(₹1,200 + ₹3,800) = -₹5,000; (-5) Dishonoured discounted bill -₹6,000. Net Pass Book Balance = -48,000 + 15,000 - 22,000 + 9,000 - 5,000 - 6,000 = -₹57,000 (Overdraft / Debit balance of ₹57,000).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q35)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q36',
    categoryId: 'accounting',
    question:
      'When a Balance Sheet is prepared under the Order of Permanence, in which order should the following assets be arranged? 1. Cash in Hand, 2. Land and Buildings, 3. Sundry Debtors, 4. Plant and Machinery, 5. Stock-in-Trade.',
    answer: '2 — 4 — 5 — 3 — 1',
    options: [
      '1 — 3 — 5 — 4 — 2',
      '2 — 4 — 5 — 3 — 1',
      '2 — 4 — 3 — 5 — 1',
      '1 — 5 — 3 — 4 — 2',
    ],
    explanation:
      'Under the Order of Permanence (least liquid / most permanent first to most liquid last): Land and Buildings (2) -> Plant and Machinery (4) -> Stock-in-Trade (5) -> Sundry Debtors (3) -> Cash in Hand (1).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q36)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q37',
    categoryId: 'accounting',
    question:
      'From the following data: Opening Stock ₹75,000; Purchases ₹5,80,000; Carriage Inwards ₹24,000; Carriage Outwards ₹18,000; Factory Wages ₹45,000; Office Salaries ₹60,000; Goods costing ₹30,000 destroyed by fire (insurance claim admitted ₹22,000); Closing Stock physically verified ₹90,000. What is the Cost of Goods Sold (COGS)?',
    answer: '₹6,04,000',
    options: ['₹6,04,000', '₹6,22,000', '₹6,34,000', '₹6,12,000'],
    explanation:
      'COGS = Opening Stock (₹75,000) + Net Purchases less abnormal loss of goods (₹5,80,000 - ₹30,000 = ₹5,50,000) + Direct Expenses [Carriage Inwards ₹24,000 + Factory Wages ₹45,000 = ₹69,000] - Closing Stock (₹90,000) = 75,000 + 5,50,000 + 69,000 - 90,000 = ₹6,04,000. (Carriage Outwards and Office Salaries are indirect P&L expenses).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q37)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q38',
    categoryId: 'accounting',
    question:
      'A merchant operates on a uniform pricing policy generating a Gross Profit of 25% on Sales (Margin). His Cost of Goods Sold for the quarter was ₹4,50,000. He allowed a trade discount of 10% and a cash discount of 2%. What was the Gross Profit and Net Sales?',
    answer: 'Gross Profit = ₹1,50,000; Net Sales = ₹6,00,000',
    options: [
      'Gross Profit = ₹1,12,500; Net Sales = ₹5,62,500',
      'Gross Profit = ₹1,50,000; Net Sales = ₹6,00,000',
      'Gross Profit = ₹1,50,000; Net Sales = ₹6,66,667',
      'Gross Profit = ₹90,000; Net Sales = ₹5,40,000',
    ],
    explanation:
      '25% Margin on Sales = 1/4 on Sales = 1/3 (33.33%) on Cost. Gross Profit = 4,50,000 × (1/3) = ₹1,50,000. Net Sales = COGS + Gross Profit = 4,50,000 + 1,50,000 = ₹6,00,000. (Trade discount is already deducted before recording Sales, and Cash discount is a finance expense in P&L).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q38)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q39',
    categoryId: 'accounting',
    question:
      'Consider the following statements regarding the Imprest System of Petty Cash:\n1. The petty cashier is reimbursed at the end of a fixed period the exact amount spent to restore the float.\n2. The petty cashier enters petty expenses directly into the general ledger without recording them in the Petty Cash Book.\n3. Recording transactions in an Analytical Petty Cash Book reduces repetitive minor entries in the Main Cash Book.\nWhich of the statements given above are correct?',
    answer: '1 and 3 only',
    options: ['1 and 2 only', '1 and 3 only', '2 and 3 only', '1, 2, and 3'],
    explanation:
      'Statements 1 and 3 are correct. Statement 2 is false because the petty cashier records all small disbursements in the Analytical Petty Cash Book first, and periodical column totals are then posted to the General Ledger.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q39)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q40',
    categoryId: 'accounting',
    question:
      "The Trial Balance of an accountant showed a difference where the debit side exceeded the credit side by ₹100, placed in Suspense Account. Rectifications: (i) Sales Day Book was undercast by ₹4,000; (ii) Purchases returns of ₹2,500 to a supplier omitted to be posted to supplier's account; (iii) Credit purchase of furniture ₹8,000 entered in Purchases Book; (iv) Discount allowed ₹700 posted to credit of Discount Received. After rectification, what is the closing balance of the Suspense Account?",
    answer: 'Nil (Fully closed)',
    options: [
      'Nil (Fully closed)',
      'Debit balance of ₹1,700',
      'Credit balance of ₹2,300',
      'Debit balance of ₹2,500',
    ],
    explanation:
      'Initially Debit > Credit by ₹100, so Suspense A/c has an opening Credit balance of ₹100. Rectifications affecting Suspense A/c: (i) Sales undercast: Suspense A/c Dr. ₹4,000 To Sales A/c ₹4,000; (ii) Omission of posting to Supplier Dr. ₹2,500: Supplier A/c Dr. ₹2,500 To Suspense A/c ₹2,500; (iii) Error of principle (no effect on Suspense); (iv) Discount Allowed posted to credit of Discount Received: Discount Allowed Dr. ₹700, Discount Received Dr. ₹700 To Suspense A/c ₹1,400. Total Credits to Suspense = 100 + 2,500 + 1,400 = ₹4,000; Total Debits to Suspense = ₹4,000. Closing balance = Nil!',
    tip: 'JKSSB FAA Exam Paper (Series A - Q40)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q41',
    categoryId: 'accounting',
    question:
      'In financial audit practice, which of the following correctly distinguishes Vouching from Verification?',
    answer:
      'Vouching examines documentary evidence supporting recorded transactions, whereas verification confirms the physical existence, ownership, valuation, and freedom from encumbrance of assets and liabilities',
    options: [
      'Vouching is conducted at year-end for balance sheet items, while verification is continuous during the year for nominal accounts',
      'Vouching examines documentary evidence supporting recorded transactions, whereas verification confirms the physical existence, ownership, valuation, and freedom from encumbrance of assets and liabilities',
      'Vouching is an external audit function only, whereas verification is carried out exclusively by internal auditors',
      'Vouching validates arithmetic ledger balances, whereas verification tests internal control mechanisms',
    ],
    explanation:
      'Vouching substantiates entries in the books of original entry with documentary vouchers throughout the year, whereas Verification confirms existence, title/ownership, possession, valuation, and charge-free status of Balance Sheet assets and liabilities.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q41)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q42',
    categoryId: 'accounting',
    question:
      'On 1st April 2020, a firm bought plant for ₹6,00,000 and spent ₹40,000 on installation. On 1st October 2021, another machine was added for ₹2,00,000. Depreciation is 10% p.a. on WDV. On 1st October 2022, 1/4th of the original plant was sold for ₹1,25,520. What was the Profit/Loss on sale and Total Depreciation for 2022–23?',
    answer: 'Profit on sale = ₹2,400; Total Depreciation for 2022–23 = ₹64,360',
    options: [
      'Profit on sale = ₹2,400; Total Depreciation for 2022–23 = ₹64,360',
      'Loss on sale = ₹2,400; Total Depreciation for 2022–23 = ₹64,360',
      'Profit on sale = ₹2,400; Total Depreciation for 2022–23 = ₹68,400',
      'Loss on sale = ₹6,800; Total Depreciation for 2022–23 = ₹72,000',
    ],
    explanation:
      'Original Plant Cost = ₹6,40,000. 1/4th sold part cost on 1.4.2020 = ₹1,60,000 -> WDV on 1.4.2021 = ₹1,44,000 -> WDV on 1.4.2022 = ₹1,29,600. Dep for 6 months till 1.10.2022 = ₹6,480 -> WDV on sale = ₹1,23,120. Sold for ₹1,25,520 => Profit = ₹2,400. Remaining 3/4th plant WDV on 1.4.2022 = ₹3,88,800 (Dep = ₹38,880). Second machine WDV on 1.4.2022 = 2,00,000 - 10,000 = ₹1,90,000 (Dep = ₹19,000). Total Dep for 2022–23 = 6,480 + 38,880 + 19,000 = ₹64,360.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q42)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q43',
    categoryId: 'accounting',
    question:
      'Which of the following errors is NOT disclosed by a Trial Balance (i.e. the Trial Balance will still tally)?',
    answer:
      'Posting an amount to the correct side of a wrong account belonging to the same class (Error of Commission)',
    options: [
      'Posting an amount to the correct side of a wrong account belonging to the same class (Error of Commission)',
      'Omitting to post the total of the Sales Day Book to the Sales Account in the General Ledger',
      "Entering an amount on the debit side of Cash Book but posting it to the debit side of the supplier's personal account",
      "Posting ₹4,500 to a customer's debit side instead of ₹5,400",
    ],
    explanation:
      'Posting the right amount to the right side (debit/credit) of the wrong personal account leaves total debits and total credits equal, so the Trial Balance still tallies.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q43)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q44',
    categoryId: 'accounting',
    question:
      'X and Y are partners sharing profits in the ratio of 3:2. They admit Z. X surrenders 1/5th of his share, and Y surrenders 2/5th of his share in favour of Z. What is the Sacrificing Ratio of X and Y, and the New Ratio of X, Y, and Z?',
    answer: 'Sacrificing = 3:4; New Ratio = 12:6:7',
    options: [
      'Sacrificing = 3:4; New Ratio = 12:6:7',
      'Sacrificing = 1:2; New Ratio = 12:8:5',
      'Sacrificing = 3:4; New Ratio = 12:8:5',
      'Sacrificing = 3:2; New Ratio = 9:6:10',
    ],
    explanation:
      'X sacrifices = (1/5) × (3/5) = 3/25. Y sacrifices = (2/5) × (2/5) = 4/25. Sacrificing Ratio = 3:4. New Shares: X = 3/5 - 3/25 = 12/25; Y = 2/5 - 4/25 = 6/25; Z = 3/25 + 4/25 = 7/25. New Profit-Sharing Ratio = 12:6:7.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q44)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q45',
    categoryId: 'accounting',
    question:
      "Capital employed by a firm is ₹6,00,000. Normal rate of return is 12%. Profits for last 4 years: Yr 1: ₹85,000 (abnormal profit ₹10,000); Yr 2: ₹70,000 (abnormal loss ₹12,000); Yr 3: ₹95,000; Yr 4: ₹1,04,000. Fair management remuneration is ₹7,000 p.a. Value of Goodwill at 3 years' purchase of Super Profits is:",
    answer: '₹30,000',
    options: ['₹30,000', '₹48,000', '₹90,000', '₹72,000'],
    explanation:
      'Adjusted Profits: Yr 1 = 85,000 - 10,000 = 75,000; Yr 2 = 70,000 + 12,000 = 82,000; Yr 3 = 95,000; Yr 4 = 1,04,000. Average Profit = (75,000 + 82,000 + 95,000 + 1,04,000) / 4 = ₹89,000. Less management remuneration ₹7,000 => Future Maintainable Profit = ₹82,000. Normal Profit = 12% of ₹6,00,000 = ₹72,000. Super Profit = 82,000 - 72,000 = ₹10,000. Goodwill = 10,000 × 3 = ₹30,000.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q45)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q46',
    categoryId: 'accounting',
    question:
      "Under Section 48 of the Indian Partnership Act, 1932, when settling accounts upon dissolution, in what order of priority must the firm's assets be applied?",
    answer:
      'Debts of the firm to third parties → Advances made by partners rateably → Capital contributed by partners rateably → Surplus in profit sharing ratio',
    options: [
      "Partners' Capital → Advances/Loans by partners → Debts to third parties → Surplus in profit ratio",
      'Debts of the firm to third parties → Advances made by partners rateably → Capital contributed by partners rateably → Surplus in profit sharing ratio',
      "Debts to third parties → Partners' Capital → Partners' Advances → Equal distribution",
      'Equal distribution among all creditors and partners concurrently',
    ],
    explanation:
      'Section 48(b) of the Indian Partnership Act, 1932 prescribes the strict order of application of assets: (i) Third-party debts, (ii) Partners’ loans/advances rateably, (iii) Partners’ capitals rateably, and (iv) Residue divided among partners in their profit-sharing ratio.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q46)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q47',
    categoryId: 'accounting',
    question:
      'A trader maintains incomplete records. Opening capital on 1.4.2022 was ₹2,20,000. Position on 31.3.2023: Cash ₹15,000; Bank Overdraft ₹25,000; Debtors ₹1,20,000; Stock ₹1,40,000; Plant ₹90,000; Creditors ₹70,000. He introduced ₹40,000 fresh capital and drew ₹5,000 per month. Adjustments: Provision for doubtful debts @ 5% on debtors; Depreciate plant @ 10%. What was his Net Profit?',
    answer: 'Net Profit of ₹55,000',
    options: [
      'Net Profit of ₹75,000',
      'Net Profit of ₹55,000',
      'Net Profit of ₹40,000',
      'Net Loss of ₹15,000',
    ],
    explanation:
      'Closing Assets (adjusted) = Cash 15,000 + Debtors (1,20,000 - 6,000 = 1,14,000) + Stock 1,40,000 + Plant (90,000 - 9,000 = 81,000) = ₹3,50,000. Closing Liabilities = Bank OD 25,000 + Creditors 70,000 = ₹95,000. Adjusted Closing Capital = 3,50,000 - 95,000 = ₹2,55,000. Net Profit = Closing Capital (2,55,000) + Drawings (5,000 × 12 = 60,000) - Fresh Capital (40,000) - Opening Capital (2,20,000) = ₹55,000.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q47)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q48',
    categoryId: 'accounting',
    question:
      'Under Section 135 of the Companies Act, 2013, an enterprise must spend at least 2% of average net profits on CSR if it fulfills which financial thresholds in the preceding financial year?',
    answer: 'Net Worth of ₹500 Crore OR Turnover of ₹1,000 Crore OR Net Profit of ₹5 Crore',
    options: [
      'Net Worth of ₹250 Crore OR Turnover of ₹500 Crore OR Net Profit of ₹2.5 Crore',
      'Net Worth of ₹500 Crore OR Turnover of ₹1,000 Crore OR Net Profit of ₹5 Crore',
      'Net Worth of ₹1,000 Crore OR Turnover of ₹2,500 Crore OR Net Profit of ₹10 Crore',
      'Paid-up Capital of ₹100 Crore with mandatory export turnover of ₹500 Crore',
    ],
    explanation:
      'Under Section 135(1) of the Companies Act, 2013, Corporate Social Responsibility (CSR) provisions apply to every company having Net Worth ≥ ₹500 Crore, OR Turnover ≥ ₹1,000 Crore, OR Net Profit ≥ ₹5 Crore during the immediately preceding financial year.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q48)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q49',
    categoryId: 'accounting',
    question:
      'Under the revised architecture for release of funds for Centrally Sponsored Schemes (CSS) through PFMS, what does the Single Nodal Account (SNA) model require?',
    answer:
      'Each State designates an SNA for each CSS and opens a unique SNA in a designated commercial bank, ensuring just-in-time funding and unspent balance tracking',
    options: [
      'Each implementing agency maintains multiple commercial bank accounts without central monitoring',
      'Each State designates an SNA for each CSS and opens a unique SNA in a designated commercial bank, ensuring just-in-time funding and unspent balance tracking',
      'All funds are disbursed as unmonitored physical cheques through local treasuries',
      'The State Finance Department disburses funds only at the end of the 5-year plan period without intermediate tracking',
    ],
    explanation:
      'Under the PFMS Single Nodal Agency (SNA) framework, each State notifies a Single Nodal Agency for each CSS with a single nodal bank account mapped in PFMS, and sub-agencies operate zero-balance subsidiary accounts / drawing limits for real-time tracking.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q49)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q50',
    categoryId: 'accounting',
    question:
      'Production data for 5,000 units: Direct Materials ₹3,00,000; Direct Wages ₹1,80,000; Chargeable Expenses ₹20,000; Factory Overheads 50% of Direct Wages; Opening WIP ₹35,000; Closing WIP ₹15,000; Admin Overheads 20% of Works Cost; Selling Overheads ₹4 per unit sold. Units sold: 4,000. What is the Works Cost and Total Cost of Sales?',
    answer: 'Works Cost = ₹6,10,000; Cost of Sales = ₹6,01,600',
    options: [
      'Works Cost = ₹5,90,000; Cost of Sales = ₹5,82,400',
      'Works Cost = ₹6,10,000; Cost of Sales = ₹6,01,600',
      'Works Cost = ₹6,10,000; Cost of Sales = ₹7,24,000',
      'Works Cost = ₹5,70,000; Cost of Sales = ₹5,63,200',
    ],
    explanation:
      'Prime Cost = 3,00,000 + 1,80,000 + 20,000 = ₹5,00,000. Factory Overheads = 50% of 1,80,000 = ₹90,000. Works Cost = 5,00,000 + 90,000 + Opening WIP (35,000) - Closing WIP (15,000) = ₹6,10,000. Cost of Production (for 5,000 units) = Works Cost (6,10,000) + Admin Overheads (20% of 6,10,000 = 1,22,000) = ₹7,32,000. COGS for 4,000 units sold = 7,32,000 × (4,000 / 5,000) = ₹5,85,600. Cost of Sales = 5,85,600 + Selling Overheads (4,000 × ₹4 = 16,000) = ₹6,01,600.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q50)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q51',
    categoryId: 'accounting',
    question:
      'Consider the following statements regarding Marginal Costing:\n1. Fixed costs are treated as period costs and charged directly against Contribution in the Profit & Loss Account.\n2. Profit-Volume (P/V) Ratio is mathematically expressed as [(Sales - Variable Cost) / Sales] × 100.\n3. At the Break-Even Point (BEP), Total Contribution equals Total Fixed Cost, resulting in zero net profit or loss.\nWhich of the statements given above are correct?',
    answer: '1, 2, and 3',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'All three statements are fundamental principles of Marginal Costing and Cost-Volume-Profit (CVP) analysis.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q51)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q52',
    categoryId: 'accounting',
    question:
      'Stores ledger details: 1 Jan: Opening 300 units @ ₹30; 10 Jan: Purchase 400 units @ ₹35; 15 Jan: Issue 500 units; 20 Jan: Purchase 300 units @ ₹40; 25 Jan: Issue 250 units; 30 Jan: Return from 15 Jan issue to store 50 units. If physical ending inventory is 350 units, what is its value under Periodic FIFO?',
    answer: '₹13,500',
    options: ['₹13,000', '₹13,500', '₹14,000', '₹11,500'],
    explanation:
      'Under Periodic FIFO, ending inventory of 350 units consists of the latest purchases: 300 units from the 20 Jan purchase @ ₹40 (= ₹12,000) + 50 units from the 10 Jan purchase @ ₹35 (= ₹1,750), or with the 50 returned units valued at their issue cost of ₹35: 200 remaining from 10 Jan/20 Jan + 50 returned @ ₹30/₹35 = 300 × ₹40 (₹12,000) + 50 × ₹30 (₹1,500) = ₹13,500.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q52)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q53',
    categoryId: 'accounting',
    question:
      'Match the Accounting Standards (List I) with their subject matter (List II):\n(a) AS-2 — 1. Property, Plant and Equipment\n(b) AS-3 — 2. Valuation of Inventories\n(c) AS-9 — 3. Cash Flow Statements\n(d) AS-10 — 4. Revenue Recognition\nSelect the correct code:',
    answer: '(a)-2, (b)-3, (c)-4, (d)-1',
    options: [
      '(a)-2, (b)-3, (c)-4, (d)-1',
      '(a)-1, (b)-3, (c)-4, (d)-2',
      '(a)-2, (b)-4, (c)-3, (d)-1',
      '(a)-3, (b)-2, (c)-1, (d)-4',
    ],
    explanation:
      'AS-2 deals with Valuation of Inventories (2); AS-3 deals with Cash Flow Statements (3); AS-9 deals with Revenue Recognition (4); AS-10 deals with Property, Plant and Equipment (1).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q53)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q54',
    categoryId: 'accounting',
    question:
      'Under Modern Classification of Accounts, which of the following accounts follows the rule: "Debit when Increased, Credit when Decreased"?',
    answer: 'Prepaid Rent and Machinery Account',
    options: [
      'Accrued Income and Capital Account',
      'Prepaid Rent and Machinery Account',
      'Outstanding Wages and Sales Account',
      'Bank Overdraft and Creditors Account',
    ],
    explanation:
      'Under the Modern (American) approach, Asset and Expense accounts are debited when increased and credited when decreased. Both Prepaid Rent (current asset) and Machinery (fixed asset) are Asset accounts.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q54)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q55',
    categoryId: 'accounting',
    question:
      'Why is the Single Entry System referred to by accountants as "Accounts from Incomplete Records"?',
    answer:
      'Because it is not a scientific system; personal accounts and cash book are maintained while real and nominal accounts are mostly omitted',
    options: [
      'Because transactions are recorded exclusively in digital formats without paper trails',
      'Because it is not a scientific system; personal accounts and cash book are maintained while real and nominal accounts are mostly omitted',
      'Because it violates local criminal statutes and cannot be admitted as judicial evidence',
      'Because it accounts only for liabilities while completely disregarding corporate assets',
    ],
    explanation:
      'Under the Single Entry System, only the Cash Book and Personal Accounts of debtors/creditors are typically maintained, while Real and Nominal accounts are ignored, leaving the dual aspect incomplete.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q55)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q56',
    categoryId: 'accounting',
    question:
      'Output Tax Liability: IGST ₹60,000; CGST ₹50,000; SGST ₹50,000. Input Tax Credit Available: IGST ₹95,000; CGST ₹35,000; SGST ₹30,000. In accordance with Rule 88A of CGST Rules, what is the minimum net cash liability payable and unutilized ITC carried forward?',
    answer: 'Net Cash Tax Payable: ₹0; Unutilized ITC carried forward: Nil',
    options: [
      'Net Cash Tax Payable: ₹0; Unutilized ITC carried forward: Nil',
      'Net Cash Tax Payable: ₹15,000; Unutilized ITC carried forward: Nil',
      'Net Cash Tax Payable: ₹0; Unutilized ITC carried forward: ₹10,000 (IGST Credit)',
      'Net Cash Tax Payable: ₹10,000; Unutilized ITC carried forward: ₹5,000 (CGST Credit)',
    ],
    explanation:
      'Under Section 49B read with Rule 88A: First, IGST ITC of ₹95,000 sets off IGST liability of ₹60,000, leaving ₹35,000 IGST credit. This remaining ₹35,000 IGST credit can be apportioned in any order/ratio between CGST and SGST: allocate ₹15,000 to CGST (50,000 - 15,000 - 35,000 CGST ITC = ₹0) and ₹20,000 to SGST (50,000 - 20,000 - 30,000 SGST ITC = ₹0). Thus, Net Cash Tax Payable = ₹0 and Unutilized ITC = Nil.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q56)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q57',
    categoryId: 'accounting',
    question:
      'Assertion (A): Capital Reserve cannot be utilized for the distribution of normal dividends to equity shareholders, except subject to strict statutory conditions.\nReason (R): Capital Reserves are created out of capital profits and do not represent free operational earnings.',
    answer: 'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
    options: [
      'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)',
      '(A) is true, but (R) is false',
      '(A) is false, but (R) is true',
    ],
    explanation:
      'Capital Reserves arise from non-operating capital profits (e.g., securities premium, profit on forfeiture/reissue of shares, profit prior to incorporation) and therefore are not free reserves available for normal dividend distribution.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q57)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q58',
    categoryId: 'accounting',
    question:
      'Consider the following statements comparing Financial Audit and Social Audit:\n1. Financial Audit evaluates whether financial statements present a true and fair view of financial position.\n2. Social Audit assesses social performance, accountability, and environmental impact against community benefits.\n3. Financial Audit is conducted exclusively by village assemblies, while Social Audit can only be performed by Chartered Accountants.\nWhich of the statements given above is/are correct?',
    answer: '1 and 2 only',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'Statements 1 and 2 are correct. Statement 3 reverses the roles: statutory financial audit is conducted by qualified Chartered Accountants (or CAG in government), whereas Social Audit (e.g. under MGNREGA) is conducted with active participation of the Gram Sabha / community stakeholders.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q58)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q59',
    categoryId: 'accounting',
    question: 'In the operational framework of PFMS, what does the EAT Module stand for?',
    answer: 'Expenditure, Advance, and Transfer',
    options: [
      'Electronic Accounting and Taxation',
      'Expenditure, Advance, and Transfer',
      'Entity Allocation and Treasury',
      'Estimated Appropriation Tracking',
    ],
    explanation:
      'In the Public Financial Management System (PFMS), the EAT module stands for Expenditure, Advance, and Transfer—used by Implementing Agencies to track fund utilization right up to the end beneficiary.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q59)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q60',
    categoryId: 'accounting',
    question:
      'Which of the following accounting treatments correctly characterizes a Provision in corporate accounts?',
    answer:
      'It is a charge against profit, provided for a known liability the amount of which cannot be determined with substantial accuracy, and must be created even if there is a net loss',
    options: [
      'It is an appropriation of profit, created only when there are sufficient operational profits',
      'It is a charge against profit, provided for a known liability the amount of which cannot be determined with substantial accuracy, and must be created even if there is a net loss',
      'It is shown under the heading "Reserves and Surplus" on the liabilities side of Balance Sheet',
      'It can be invested in external interest-earning securities and designated as a reserve fund',
    ],
    explanation:
      'A Provision (e.g., provision for taxation, depreciation, doubtful debts) is a charge against profit debited to the P&L Account for a known liability or diminution in asset value whose exact amount is uncertain.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q60)',
    difficulty: 'intermediate',
  },

  // =========================================================================
  // SECTION C: GENERAL ENGLISH (Q61 – Q70)
  // =========================================================================
  {
    id: 'faa-series-a-q61',
    categoryId: 'grammar',
    question:
      'Convert the following sentence from Direct into Indirect Speech:\nThe economics lecturer said to the students, "The earth revolves around the sun, and inflation erodes the purchasing power of money."',
    answer:
      'The economics lecturer told the students that the earth revolves around the sun, and inflation erodes the purchasing power of money.',
    options: [
      'The economics lecturer told the students that the earth revolved around the sun and inflation eroded the purchasing power of money.',
      'The economics lecturer told the students that the earth revolves around the sun, and inflation erodes the purchasing power of money.',
      'The economics lecturer said the students that the earth had revolved around the sun and inflation had eroded the purchasing power of money.',
      'The economics lecturer asked the students if the earth revolves around the sun and inflation erodes the purchasing power of money.',
    ],
    explanation:
      'When the reported speech expresses a universal truth or permanent scientific/economic law, the present tense inside the reported clause remains unchanged even if the reporting verb ("said to" -> "told") is in the past tense.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q61)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q62',
    categoryId: 'grammar',
    question:
      'Identify the correct Passive Voice transformation of the following sentence:\nThe statutory auditor must inspect all physical purchase vouchers before certifying the financial ledger.',
    answer:
      'All physical purchase vouchers must be inspected by the statutory auditor before the financial ledger is certified.',
    options: [
      'All physical purchase vouchers must have been inspected by the statutory auditor before certifying the financial ledger.',
      'All physical purchase vouchers must be inspected by the statutory auditor before the financial ledger is certified.',
      'All physical purchase vouchers should inspect the statutory auditor before certifying the financial ledger.',
      'The financial ledger is being certified before all physical purchase vouchers must inspect.',
    ],
    explanation:
      'Modal verb + base verb ("must inspect") transforms into "must + be + past participle" ("must be inspected") in the passive voice.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q62)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q63',
    categoryId: 'grammar',
    question: 'Choose the grammatically correct sentence from the options below:',
    answer:
      'Every one of the expenditure vouchers submitted by the field divisions was scrutinized by the finance wing.',
    options: [
      'Neither of the two treasury officers were present to authorize the electronic clearing.',
      'The Director of Accounts, along with his senior audit assistants, have finalized the annual balance sheet.',
      'Every one of the expenditure vouchers submitted by the field divisions was scrutinized by the finance wing.',
      'If the Chief Accounts Officer was here, he will sign the payment sanction order immediately.',
    ],
    explanation:
      '"Every one of + plural noun" takes a singular verb ("was scrutinized"). In (A), "Neither of" requires "was"; in (B), "The Director, along with..." requires "has"; in (D), unreal present subjunctive requires "were here, he would sign".',
    tip: 'JKSSB FAA Exam Paper (Series A - Q63)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q64',
    categoryId: 'grammar',
    question:
      'In the sentence: "The treasury officer insisted that the drawing and disbursing officer verify the bank scroll before releasing the treasury bill," the clause "that the drawing and disbursing officer verify the bank scroll" functions as:',
    answer: 'A Noun clause functioning as the direct object of the transitive verb insisted',
    options: [
      'An Adjective clause qualifying treasury officer',
      'A Noun clause functioning as the direct object of the transitive verb insisted',
      'An Adverbial clause of purpose modifying releasing',
      'A Relative clause indicating temporal sequence',
    ],
    explanation:
      'The dependent clause answers the question "insisted what?", acting as a Noun Clause in the object position after the reporting/mandative verb "insisted".',
    tip: 'JKSSB FAA Exam Paper (Series A - Q64)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q65',
    categoryId: 'grammar',
    question:
      'Fill in the blanks with appropriate prepositions:\nThe internal auditor is proficient ______ forensic accounting, but he failed to cope ______ the heavy workload and was eventually abstained ______ voting on the board resolution.',
    answer: 'in; with; from',
    options: ['at; up with; to', 'in; with; from', 'with; up with; from', 'in; with; against'],
    explanation:
      'Standard prepositional collocations: "proficient in" a field/subject, "cope with" (never "cope up with") a situation, and "abstain from" an action.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q65)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q66',
    categoryId: 'grammar',
    question:
      'Select the correct verb forms to complete the Third Conditional sentence:\nIf the finance department ______ the revised GST notifications in time, the enterprise ______ penalized by the tax enforcement directorate.',
    answer: 'had incorporated; would not have been',
    options: [
      'incorporated; will not be',
      'had incorporated; would not have been',
      'would incorporate; had not been',
      'has incorporated; would not be',
    ],
    explanation:
      'The Third Conditional (unfulfilled past condition) follows the structure: "If + past perfect (had + V3), ... would/could/might + have + past participle (would not have been penalized)".',
    tip: 'JKSSB FAA Exam Paper (Series A - Q66)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q67',
    categoryId: 'grammar',
    question:
      'Match the Idioms (List I) with their exact contextual figurative meanings (List II):\n(a) To cook the books — 1. To fraudulently alter accounting records to deceive auditors\n(b) To balance the ledger — 2. To settle an outstanding grievance or restore strict parity\n(c) To face the music — 3. To face an inevitable reckoning or financial consequence\n(d) In the red — 4. Operating with a net financial deficit or unliquidated debt\nSelect the correct code:',
    answer: '(a)-1, (b)-2, (c)-3, (d)-4',
    options: [
      '(a)-1, (b)-2, (c)-3, (d)-4',
      '(a)-2, (b)-1, (c)-3, (d)-4',
      '(a)-1, (b)-4, (c)-3, (d)-2',
      '(a)-3, (b)-2, (c)-4, (d)-1',
    ],
    explanation:
      'All four idioms match 1-to-1: "cook the books" = falsify financial accounts (1); "balance the ledger" = settle accounts/restore parity (2); "face the music" = accept unpleasant consequences (3); "in the red" = operating at a loss/overdraft (4).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q67)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q68',
    categoryId: 'grammar',
    question:
      'Fill in the blanks using the appropriate homophonic word-pair:\nThe fundamental ______ of accounting ethics dictates that the ______ school administrator must maintain absolute transparency in the procurement of ______ for the examination center.',
    answer: 'principle; principal; stationery',
    options: [
      'principal; principle; stationary',
      'principle; principal; stationery',
      'principle; principle; stationery',
      'principal; principal; stationery',
    ],
    explanation:
      '"Principle" = a fundamental truth, rule, or doctrine; "Principal" = chief head/administrator of an institution; "Stationery" (with "e") = writing and office materials (whereas "stationary" with "a" means not moving).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q68)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q69',
    categoryId: 'grammar',
    question:
      'Identify the word that is most nearly opposite (Antonym) in meaning to the highlighted word:\nThe controller praised the junior accountant for his meticulous auditing of the government store inventory.',
    answer: 'Perfunctory',
    options: ['Scrupulous', 'Punctilious', 'Perfunctory', 'Fastidious'],
    explanation:
      '"Meticulous" means showing great attention to detail (synonyms: scrupulous, punctilious, fastidious). Its antonym is "Perfunctory" (carried out with a minimum of effort or reflection; superficial/careless).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q69)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q70',
    categoryId: 'grammar',
    question:
      'Rearrange the parts to form a coherent paragraph:\nP: which subsequently results in severe fiscal slippages and audit disallowances;\nQ: due to failure of line departments to adhere to PFMS guidelines;\nR: unspent balances often accumulate in decentralized bank accounts;\nS: when scheme funds are disbursed without real-time tracking.',
    answer: 'S — Q — R — P',
    options: ['S — R — Q — P', 'Q — P — S — R', 'S — Q — R — P', 'R — P — S — Q'],
    explanation:
      'Logical sequence: "When scheme funds are disbursed without real-time tracking (S), due to failure of line departments to adhere to PFMS guidelines (Q), unspent balances often accumulate in decentralized bank accounts (R), which subsequently results in severe fiscal slippages and audit disallowances (P)."',
    tip: 'JKSSB FAA Exam Paper (Series A - Q70)',
    difficulty: 'intermediate',
  },

  // =========================================================================
  // SECTION D: STATISTICS (Q71 – Q80)
  // =========================================================================
  {
    id: 'faa-series-a-q71',
    categoryId: 'statistics',
    question:
      'Consider the following statements regarding statistical data collection methods:\n1. Direct Personal Investigation is most suitable where the scope is narrow, confidentiality is required, and maximum precision is mandatory.\n2. In the Mailed Questionnaire Method, the non-response error is typically the lowest compared to all other techniques.\n3. Secondary data collected from NSSO or Census reports must be scrutinized for reliability, suitability, and adequacy.\nWhich of the statements given above are correct?',
    answer: '1 and 3 only',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'Statements 1 and 3 are correct. Statement 2 is false because the Mailed Questionnaire method suffers from the highest rate of non-response error.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q71)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q72',
    categoryId: 'statistics',
    question:
      'The Arithmetic Mean (AM) of two positive observations is 25, and their Harmonic Mean (HM) is 9. What is their Geometric Mean (GM), and what are the two underlying numbers?',
    answer: 'GM = 15; Numbers are 45 and 5',
    options: [
      'GM = 15; Numbers are 45 and 5',
      'GM = 17; Numbers are 40 and 10',
      'GM = 15; Numbers are 30 and 20',
      'GM = 225; Numbers are 45 and 5',
    ],
    explanation:
      'For two positive numbers a and b, GM² = AM × HM = 25 × 9 = 225 => GM = √225 = 15. Also (a + b)/2 = 25 => a + b = 50, and ab = 225. Solving gives a = 45 and b = 5.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q72)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q73',
    categoryId: 'statistics',
    question:
      'An auditing firm uses two voucher-scanning systems: System A processes 60% of all vouchers, while System B processes 40%. The defect rate of System A is 2%, while for System B it is 5%. A randomly audited voucher contains a scanning defect. What is the probability that it was processed by System B?',
    answer: '5/8 = 0.625',
    options: ['3/8 = 0.375', '5/8 = 0.625', '5/7 ≈ 0.714', '1/5 = 0.200'],
    explanation:
      'By Bayes’ Theorem: P(B | Defect) = [P(B) × P(D|B)] / [P(A)P(D|A) + P(B)P(D|B)] = (0.40 × 0.05) / (0.60 × 0.02 + 0.40 × 0.05) = 0.020 / (0.012 + 0.020) = 0.020 / 0.032 = 20/32 = 5/8 = 0.625.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q73)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q74',
    categoryId: 'statistics',
    question:
      "In an inspection of 1,000 corporate records to test association between Lack of Internal Controls (A) and Financial Misstatement (B), frequencies were: (AB) = 300, (Aβ) = 100, (αB) = 150, (αβ) = 450. What is Yule's Coefficient of Association (Q)?",
    answer: '+0.80',
    options: ['+0.80', '-0.80', '+0.64', '+1.00'],
    explanation:
      "Yule's Coefficient of Association Q = [(AB)(αβ) - (Aβ)(αB)] / [(AB)(αβ) + (Aβ)(αB)] = [(300 × 450) - (100 × 150)] / [(300 × 450) + (100 × 150)] = (1,35,000 - 15,000) / (1,35,000 + 15,000) = 1,20,000 / 1,50,000 = +0.80.",
    tip: 'JKSSB FAA Exam Paper (Series A - Q74)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q75',
    categoryId: 'statistics',
    question:
      "Consider the following statements regarding tests of adequacy for Index Numbers:\n1. The Time Reversal Test requires that P01 × P10 = 1, where base year and current year are interchanged.\n2. The Factor Reversal Test requires that P01 × Q01 = (∑p1 q1) / (∑p0 q0), yielding the true value ratio.\n3. Fisher's Ideal Index satisfies both Time Reversal and Factor Reversal tests, while Laspeyres' and Paasche's indices fail both.\nWhich of the statements given above are correct?",
    answer: '1, 2, and 3',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'All three statements are correct definitions and properties of Irving Fisher’s adequacy tests for Index Numbers.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q75)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q76',
    categoryId: 'statistics',
    question:
      "Given aggregates: ∑p1 q0 = 720; ∑p0 q0 = 500; ∑p1 q1 = 600; ∑p0 q1 = 600. What is Laspeyres' Price Index (L), Paasche's Price Index (P), and Fisher's Ideal Price Index (F)?",
    answer: 'L = 144.0; P = 100.0; F = 120.0',
    options: [
      'L = 144.0; P = 100.0; F = 120.0',
      'L = 120.0; P = 120.0; F = 120.0',
      'L = 144.0; P = 100.0; F = 122.0',
      'L = 100.0; P = 144.0; F = 120.0',
    ],
    explanation:
      'Laspeyres (L) = (∑p1q0 / ∑p0q0) × 100 = (720 / 500) × 100 = 144.0. Paasche (P) = (∑p1q1 / ∑p0q1) × 100 = (600 / 600) × 100 = 100.0. Fisher (F) = √(L × P) = √(144 × 100) = 12 × 10 = 120.0.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q76)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q77',
    categoryId: 'statistics',
    question:
      'Assertion (A): The Net Reproduction Rate (NRR) of a population can never exceed its Gross Reproduction Rate (GRR).\nReason (R): GRR assumes zero female mortality until end of childbearing, while NRR adjusts for prevailing female mortality rates.',
    answer: 'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
    options: [
      'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)',
      '(A) is true, but (R) is false',
      '(A) is false, but (R) is true',
    ],
    explanation:
      'Because NRR accounts for the probability of survival of newborn girls up to childbearing ages (0 < survival probability ≤ 1), NRR ≤ GRR always.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q77)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q78',
    categoryId: 'statistics',
    question:
      'Division X reports Mean salary = ₹8,000, Variance = 640,000. Division Y reports Mean salary = ₹12,000, Variance = 1,440,000. Which division displays greater relative dispersion (variability)?',
    answer: 'Both divisions exhibit exactly equal relative dispersion (CV = 10.0%)',
    options: [
      'Division X (Coefficient of Variation = 10.0%)',
      'Division Y (Coefficient of Variation = 12.0%)',
      'Both divisions exhibit exactly equal relative dispersion (CV = 10.0%)',
      'Division X (Coefficient of Variation = 80.0%)',
    ],
    explanation:
      'For Division X: SD = √6,40,000 = 800; CV(X) = (800 / 8,000) × 100 = 10.0%. For Division Y: SD = √14,40,000 = 1,200; CV(Y) = (1,200 / 12,000) × 100 = 10.0%. Thus both divisions have identical relative dispersion.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q78)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q79',
    categoryId: 'statistics',
    question:
      'In an audit sample, reconciliation errors follow a Binomial Distribution with Mean (μ) = 6 and Variance (σ²) = 4. What is the total number of audit trials (n) and probability of error in a single trial (p)?',
    answer: 'n = 18; p = 1/3',
    options: ['n = 18; p = 1/3', 'n = 12; p = 1/2', 'n = 9; p = 2/3', 'n = 36; p = 1/6'],
    explanation:
      'In a Binomial Distribution, Mean (np) = 6 and Variance (npq) = 4. Dividing gives q = npq / np = 4 / 6 = 2/3. Therefore p = 1 - q = 1/3, and n = 6 / (1/3) = 18.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q79)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q80',
    categoryId: 'statistics',
    question:
      'Match the components of a Statistical Table (List I) with their definitive description (List II):\n(a) Stub — 1. Left part of table containing descriptions of horizontal rows\n(b) Caption — 2. Systematic heading and designations given to vertical columns\n(c) Headnote — 3. Statement below title explaining the unit of measurement\n(d) Footnote — 4. Statement at bottom indicating specific source qualifications\nSelect the correct code:',
    answer: '(a)-1, (b)-2, (c)-3, (d)-4',
    options: [
      '(a)-1, (b)-2, (c)-3, (d)-4',
      '(a)-2, (b)-1, (c)-3, (d)-4',
      '(a)-1, (b)-3, (c)-2, (d)-4',
      '(a)-3, (b)-1, (c)-2, (d)-4',
    ],
    explanation:
      'Stubs are row headings on the left (1); Captions (boxheads) are column headings at the top (2); Headnotes specify units like "(in ₹ Crore)" below the title (3); Footnotes clarify exceptions/qualifications at the bottom (4).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q80)',
    difficulty: 'beginner',
  },

  // =========================================================================
  // SECTION E: MATHEMATICS (Q81 – Q90)
  // =========================================================================
  {
    id: 'faa-series-a-q81',
    categoryId: 'math',
    question:
      'The difference between Compound Interest (compounded annually) and Simple Interest on a principal sum of ₹25,000 for 2 years is ₹160. What is the annual rate of interest (r)?',
    answer: '8.0% per annum',
    options: ['6.4% per annum', '8.0% per annum', '10.0% per annum', '12.5% per annum'],
    explanation:
      'For 2 years, CI - SI = P × (r / 100)² => 160 = 25,000 × (r / 100)² => (r / 100)² = 160 / 25,000 = 16 / 2,500 => r / 100 = 4 / 50 = 8 / 100 => r = 8.0% per annum.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q81)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q82',
    categoryId: 'math',
    question:
      'For what value(s) of the parameter k does the system of equations kx + 3y = k - 3 and 12x + ky = k have infinitely many solutions?',
    answer: 'k = 6 only',
    options: ['k = 6 only', 'k = -6 only', 'k = ±6', 'k = 0'],
    explanation:
      'For infinitely many solutions: a1/a2 = b1/b2 = c1/c2 => k/12 = 3/k = (k - 3)/k. From k/12 = 3/k => k² = 36 => k = ±6. Checking 3/k = (k - 3)/k: for k = 6, 3/6 = 3/6 (holds); for k = -6, 3/(-6) = -1/2 whereas (-6 - 3)/(-6) = 3/2 (fails). Thus k = 6 only.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q82)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q83',
    categoryId: 'math',
    question:
      'If the square matrix A = [[2, k, 3], [1, 2, 1], [4, 1, 5]] is singular, what is the exact value of k?',
    answer: 'k = -3',
    options: ['k = 3', 'k = -3', 'k = 1', 'k = -1'],
    explanation:
      'A matrix is singular when det(A) = 0. Expanding along the first row: 2(2×5 - 1×1) - k(1×5 - 1×4) + 3(1×1 - 2×4) = 0 => 2(9) - k(1) + 3(-7) = 0 => 18 - k - 21 = 0 => -k - 3 = 0 => k = -3.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q83)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q84',
    categoryId: 'math',
    question: 'Evaluate the limit: lim (x → 0) [√(1 + 2x) - √(1 - 2x)] / sin x.',
    answer: '2',
    options: ['0', '1', '2', '4'],
    explanation:
      'Rationalizing the numerator: [(1 + 2x) - (1 - 2x)] / [sin x · (√(1 + 2x) + √(1 - 2x))] = 4x / [sin x · (√(1 + 2x) + √(1 - 2x))]. As x → 0, (x / sin x) → 1 and the radical sum approaches 1 + 1 = 2. Value = 4 / 2 = 2.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q84)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q85',
    categoryId: 'math',
    question:
      "In how many distinct ways can the letters of the word 'ACCOUNTANT' be arranged such that all vowels always appear together?",
    answer: '7,560',
    options: ['7,560', '15,120', '3,780', '45,360'],
    explanation:
      "'ACCOUNTANT' has 10 letters: 4 vowels (A, O, U, A) and 6 consonants (C, C, N, T, N, T). Treating the 4 vowels as 1 single block gives 6 + 1 = 7 units (with C repeated twice, N twice, T twice): 7! / (2! × 2! × 2!) = 5040 / 8 = 630. Internal arrangements of the 4 vowels (A, O, U, A with A repeated twice) = 4! / 2! = 12. Total ways = 630 × 12 = 7,560.",
    tip: 'JKSSB FAA Exam Paper (Series A - Q85)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q86',
    categoryId: 'math',
    question: 'What is the term independent of x in the binomial expansion of (2x² - 1/x)⁹?',
    answer: '+672',
    options: ['-672', '+672', '+336', '-336'],
    explanation:
      'General term T_(r+1) = C(9, r) · (2x²)^(9-r) · (-1/x)^r = C(9, r) · 2^(9-r) · (-1)^r · x^(18 - 3r). For the term independent of x: 18 - 3r = 0 => r = 6. Value = C(9, 6) × 2³ × (-1)⁶ = 84 × 8 × 1 = +672.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q86)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q87',
    categoryId: 'math',
    question:
      'In a cohort of 250 trainees: 120 passed Accountancy (A), 100 passed Mathematics (M), 80 passed Statistics (S); 50 passed A & M, 40 passed A & S, 30 passed M & S, 20 passed all three. How many passed in EXACTLY TWO subjects, and how many failed in ALL three?',
    answer: 'Exactly two subjects = 60; Failed in all three = 50',
    options: [
      'Exactly two subjects = 60; Failed in all three = 50',
      'Exactly two subjects = 120; Failed in all three = 50',
      'Exactly two subjects = 60; Failed in all three = 30',
      'Exactly two subjects = 80; Failed in all three = 70',
    ],
    explanation:
      'Passed in EXACTLY TWO subjects = (50 - 20) + (40 - 20) + (30 - 20) = 30 + 20 + 10 = 60. By inclusion-exclusion, n(A ∪ M ∪ S) = 120 + 100 + 80 - (50 + 40 + 30) + 20 = 300 - 120 + 20 = 200. Failed in ALL three = 250 - 200 = 50.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q87)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q88',
    categoryId: 'math',
    question:
      'Let Z denote the set of integers. A relation R is defined on Z by: a R b ⟺ (a - b) is completely divisible by 5. Which of the following correctly classifies R?',
    answer: 'R is an Equivalence Relation',
    options: [
      'R is reflexive and symmetric, but not transitive',
      'R is an Equivalence Relation',
      'R is transitive and reflexive, but not symmetric',
      'R is an anti-symmetric partial order relation',
    ],
    explanation:
      'Congruence modulo 5 on Z is reflexive (a - a = 0 is divisible by 5), symmetric (if 5 divides a - b, it divides b - a), and transitive (if 5 divides a - b and b - c, it divides their sum a - c). Hence R is an Equivalence Relation.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q88)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q89',
    categoryId: 'math',
    question:
      'Let A be a non-singular square matrix of order 3 × 3 such that det(A) = 4. What is the exact numerical value of det(2 · adj(A))?',
    answer: '128',
    options: ['32', '64', '128', '256'],
    explanation:
      'For an n × n matrix (here n = 3): det(k · B) = k^n · det(B) and det(adj(A)) = (det(A))^(n-1). Thus det(2 · adj(A)) = 2³ × (det(A))^(3-1) = 8 × 4² = 8 × 16 = 128.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q89)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q90',
    categoryId: 'math',
    question:
      'If y = ln[√((1 - cos x)/(1 + cos x))] for 0 < x < π, what is the derivative dy/dx?',
    answer: 'csc x',
    options: ['sec x', 'csc x', '-csc x', 'tan x'],
    explanation:
      'Using half-angle identities: (1 - cos x)/(1 + cos x) = (2 sin²(x/2)) / (2 cos²(x/2)) = tan²(x/2). For 0 < x < π, √(tan²(x/2)) = tan(x/2), so y = ln(tan(x/2)). Differentiating: dy/dx = [1 / tan(x/2)] · sec²(x/2) · (1/2) = 1 / [2 sin(x/2) cos(x/2)] = 1 / sin x = csc x.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q90)',
    difficulty: 'advanced',
  },

  // =========================================================================
  // SECTION F: GENERAL ECONOMICS (Q91 – Q100)
  // =========================================================================
  {
    id: 'faa-series-a-q91',
    categoryId: 'economics',
    question:
      'Consider the following statements regarding the properties of Indifference Curves (IC):\n1. An indifference curve is convex to the origin due to the diminishing Marginal Rate of Substitution (MRSxy).\n2. Two indifference curves can intersect each other if the consumer has non-monotonic preferences.\n3. At consumer equilibrium, the slope of indifference curve (MRSxy) equals slope of budget line (Px / Py).\nWhich of the statements given above are correct?',
    answer: '1 and 3 only',
    options: ['1 and 2 only', '1 and 3 only', '2 and 3 only', '1, 2, and 3'],
    explanation:
      'Statements 1 and 3 are fundamental properties of Hicksian indifference curve analysis. Statement 2 is false because two indifference curves can never intersect under the transitivity and consistency axioms of consumer preference.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q91)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q92',
    categoryId: 'economics',
    question:
      'In the short-run theory of production under the Law of Variable Proportions, an economically rational firm will always choose to operate in:',
    answer:
      'Stage II (Diminishing Returns), where both AP and MP are declining but positive, ending where MP = 0',
    options: [
      'Stage I (Increasing Returns), where Marginal Product (MP) exceeds Average Product (AP)',
      'Stage II (Diminishing Returns), where both AP and MP are declining but positive, ending where MP = 0',
      'Stage III (Negative Returns), where Total Product is declining and MP becomes negative',
      'The boundary between Stage I and Stage III, bypassing Stage II entirely',
    ],
    explanation:
      'A rational producer always operates in Stage II (Stage of Diminishing Positive Returns), which begins where AP is maximum (MP = AP) and ends where Total Product is maximum (MP = 0).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q92)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q93',
    categoryId: 'economics',
    question:
      'When the price of an essential commodity rises from ₹40 per kg to ₹50 per kg, quantity demanded contracts from 100 kg to 70 kg. What is the Price Elasticity of Demand (Ep) computed using the percentage method, and how is demand classified?',
    answer: 'Ep = -1.20 (Price Elastic)',
    options: [
      'Ep = -1.00 (Unitary Elastic)',
      'Ep = -1.20 (Price Elastic)',
      'Ep = -0.83 (Price Inelastic)',
      'Ep = -1.50 (Highly Elastic)',
    ],
    explanation:
      'Percentage change in Price = [(50 - 40) / 40] × 100 = +25%. Percentage change in Quantity = [(70 - 100) / 100] × 100 = -30%. Ep = (%ΔQ) / (%ΔP) = -30% / 25% = -1.20 (|Ep| = 1.20 > 1, so demand is Price Elastic).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q93)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q94',
    categoryId: 'economics',
    question:
      'Match the Market Structure (List I) with its definitive demand curve / revenue feature (List II):\n(a) Perfect Competition — 1. Perfectly elastic horizontal demand curve (AR = MR = Price)\n(b) Monopoly — 2. Downward sloping inelastic demand curve with no close substitutes\n(c) Monopolistic Competition — 3. Downward sloping highly elastic demand curve due to differentiation\n(d) Oligopoly — 4. Kinked demand curve with price rigidity (Paul Sweezy model)\nSelect the correct code:',
    answer: '(a)-1, (b)-2, (c)-3, (d)-4',
    options: [
      '(a)-1, (b)-2, (c)-3, (d)-4',
      '(a)-4, (b)-2, (c)-3, (d)-1',
      '(a)-1, (b)-3, (c)-2, (d)-4',
      '(a)-2, (b)-1, (c)-4, (d)-3',
    ],
    explanation:
      'Perfect competition has a horizontal perfectly elastic AR=MR curve (1); Monopoly has an inelastic downward-sloping demand curve (2); Monopolistic competition has a relatively elastic downward-sloping demand curve (3); Oligopoly exhibits Paul Sweezy’s kinked demand curve (4).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q94)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q95',
    categoryId: 'economics',
    question:
      'Which of the following monetary policy measures is classified as a Qualitative (Selective) Credit Control tool of the Reserve Bank of India?',
    answer: 'Fixing Margin Requirements on collateral loans',
    options: [
      'Cash Reserve Ratio (CRR)',
      'Open Market Operations (OMO)',
      'Fixing Margin Requirements on collateral loans',
      'Statutory Liquidity Ratio (SLR)',
    ],
    explanation:
      'CRR, SLR, Repo Rate, Bank Rate, and Open Market Operations are Quantitative (General) credit control tools, whereas Fixing Margin Requirements, Credit Rationing, Moral Suasion, and Direct Action are Qualitative (Selective) credit control tools.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q95)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q96',
    categoryId: 'economics',
    question:
      'Consider the following statements regarding national accounting identities:\n1. Nominal GDP values output at base year constant prices, whereas Real GDP values output at current prices.\n2. The GDP Deflator is computed as the ratio of Nominal GDP to Real GDP multiplied by 100.\n3. Transfer payments (old-age pensions, scholarships) are excluded from National Income estimation.\nWhich of the statements given above are correct?',
    answer: '2 and 3 only',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'Statements 2 and 3 are correct. Statement 1 is reversed: Nominal GDP is measured at current market prices, whereas Real GDP is measured at base-year constant prices.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q96)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q97',
    categoryId: 'economics',
    question:
      'Given macroeconomic aggregates (in ₹ Crore): GDP at Market Price = 12,000; Depreciation = 1,200; Net Factor Income from Abroad (NFIA) = -300; Indirect Taxes = 1,500; Subsidies = 500. What is the National Income (NNP at Factor Cost — NNPFC)?',
    answer: '₹9,500 Crore',
    options: ['₹9,500 Crore', '₹10,100 Crore', '₹8,900 Crore', '₹11,500 Crore'],
    explanation:
      'NNP at Factor Cost = GDP_MP - Depreciation + NFIA - Net Indirect Taxes (Indirect Taxes - Subsidies) = 12,000 - 1,200 + (-300) - (1,500 - 500) = 10,800 - 300 - 1,000 = ₹9,500 Crore.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q97)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q98',
    categoryId: 'economics',
    question:
      'In an economy, the Marginal Propensity to Consume (MPC) is 0.75. If autonomous capital investment increases by ₹2,000 Crore, what will be the Total Increase in National Income (ΔY) and Change in Induced Consumption (ΔC)?',
    answer: 'ΔY = ₹8,000 Crore; ΔC = ₹6,000 Crore',
    options: [
      'ΔY = ₹8,000 Crore; ΔC = ₹6,000 Crore',
      'ΔY = ₹6,000 Crore; ΔC = ₹4,500 Crore',
      'ΔY = ₹8,000 Crore; ΔC = ₹8,000 Crore',
      'ΔY = ₹2,667 Crore; ΔC = ₹2,000 Crore',
    ],
    explanation:
      'Investment Multiplier k = 1 / (1 - MPC) = 1 / (1 - 0.75) = 1 / 0.25 = 4. Total Increase in Income ΔY = k × ΔI = 4 × ₹2,000 Crore = ₹8,000 Crore. Induced Consumption ΔC = MPC × ΔY = 0.75 × ₹8,000 Crore = ₹6,000 Crore.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q98)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q99',
    categoryId: 'economics',
    question: 'According to Alfred Marshall, Quasi-Rent refers to:',
    answer:
      'The short-run surplus earnings of man-made capital equipment over variable costs when supply is inelastic',
    options: [
      'The economic surplus earned by permanent natural endowments like land in the long run',
      'The short-run surplus earnings of man-made capital equipment over variable costs when supply is inelastic',
      'The statutory minimum wage rate guaranteed by labor legislation',
      'The differential rent arising solely from differences in soil fertility',
    ],
    explanation:
      'Alfred Marshall introduced the concept of Quasi-Rent to denote the short-run surplus earned by man-made factors of production (machines, buildings) whose supply is fixed in the short run but elastic in the long run (Quasi-Rent = Total Revenue - Total Variable Cost).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q99)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q100',
    categoryId: 'economics',
    question:
      'Assertion (A): The replacement of the Planning Commission by NITI Aayog in 2015 marked a shift from centralised planning to a cooperative federalism model.\nReason (R): Unlike the Planning Commission, NITI Aayog does not possess executive power to allocate financial resources to States.',
    answer: 'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
    options: [
      'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)',
      '(A) is true, but (R) is false',
      '(A) is false, but (R) is true',
    ],
    explanation:
      'Established on 1 January 2015, NITI Aayog functions as a bottom-up policy think tank promoting cooperative federalism rather than a top-down fund-allocating body like the erstwhile Planning Commission.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q100)',
    difficulty: 'intermediate',
  },

  // =========================================================================
  // SECTION G: GENERAL SCIENCE (Q101 – Q110)
  // =========================================================================
  {
    id: 'faa-series-a-q101',
    categoryId: 'science',
    question:
      'Two resistors of 6 Ω and 12 Ω are connected in parallel, and this combination is connected in series with a 4 Ω resistor across a 24 V DC battery. What is the equivalent resistance of the entire circuit and the power dissipated in the 4 Ω resistor?',
    answer: 'Equivalent Resistance = 8 Ω; Power in 4 Ω resistor = 36 W',
    options: [
      'Equivalent Resistance = 8 Ω; Power in 4 Ω resistor = 36 W',
      'Equivalent Resistance = 22 Ω; Power in 4 Ω resistor = 48 W',
      'Equivalent Resistance = 8 Ω; Power in 4 Ω resistor = 144 W',
      'Equivalent Resistance = 4 Ω; Power in 4 Ω resistor = 18 W',
    ],
    explanation:
      'Parallel combination of 6 Ω and 12 Ω: R_p = (6 × 12) / (6 + 12) = 72 / 18 = 4 Ω. Total Equivalent Resistance R_eq = R_p + 4 Ω = 4 + 4 = 8 Ω. Total circuit current I = V / R_eq = 24 V / 8 Ω = 3 A. Power dissipated in the 4 Ω series resistor: P = I²R = 3² × 4 = 9 × 4 = 36 W.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q101)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q102',
    categoryId: 'science',
    question:
      'In the chemical reaction: MnO₂ + 4HCl ⟶ MnCl₂ + 2H₂O + Cl₂, which substance is oxidized and which substance acts as the oxidizing agent?',
    answer: 'HCl is oxidized; MnO₂ is the oxidizing agent',
    options: [
      'MnO₂ is oxidized; HCl is the oxidizing agent',
      'HCl is oxidized; MnO₂ is the oxidizing agent',
      'HCl is reduced; Cl₂ is the oxidizing agent',
      'MnCl₂ is oxidized; H₂O is the reducing agent',
    ],
    explanation:
      'In HCl, chlorine goes from oxidation state -1 to 0 in Cl₂ (loss of electrons / loss of hydrogen = Oxidation), so HCl is oxidized. In MnO₂, manganese goes from +4 to +2 in MnCl₂ (reduction), so MnO₂ acts as the oxidizing agent.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q102)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q103',
    categoryId: 'science',
    question:
      'According to the Cohesion-Tension Theory (Dixon and Joly), what is the primary driving physical force responsible for the upward conduction of water through xylem vessels in tall trees?',
    answer:
      'Transpirational pull generating negative hydrostatic tension in xylem sap, sustained by water cohesion',
    options: [
      'Active osmotic pumping generated by root cortical cells (Root Pressure)',
      'Transpirational pull generating negative hydrostatic tension in xylem sap, sustained by water cohesion',
      'Phloem capillary action assisted by ATP-driven sieve plate peristalsis',
      'Atmospheric barometric compression pushing ground moisture into stem lenticels',
    ],
    explanation:
      'Dixon and Joly’s Cohesion-Tension Theory explains that evaporation of water from leaf stomata creates a strong negative hydrostatic tension (transpirational pull), pulling a continuous column of water upward held together by hydrogen-bond cohesion and adhesion.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q103)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q104',
    categoryId: 'science',
    question:
      'Match the Vitamins (List I) with their respective deficiency diseases / clinical disorders (List II):\n(a) Vitamin B1 (Thiamine) — 1. Beriberi (neurological and cardiovascular impairment)\n(b) Vitamin C (Ascorbic Acid) — 2. Scurvy and delayed wound healing\n(c) Vitamin D (Calciferol) — 3. Rickets in children and Osteomalacia in adults\n(d) Vitamin K (Phylloquinone) — 4. Defective blood coagulation and prolonged prothrombin time\nSelect the correct code:',
    answer: '(a)-1, (b)-2, (c)-3, (d)-4',
    options: [
      '(a)-1, (b)-2, (c)-3, (d)-4',
      '(a)-2, (b)-1, (c)-3, (d)-4',
      '(a)-1, (b)-2, (c)-4, (d)-3',
      '(a)-4, (b)-3, (c)-1, (d)-2',
    ],
    explanation:
      'Vitamin B1 deficiency causes Beriberi (1); Vitamin C deficiency causes Scurvy (2); Vitamin D deficiency causes Rickets/Osteomalacia (3); Vitamin K deficiency impairs prothrombin synthesis and blood clotting (4).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q104)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q105',
    categoryId: 'science',
    question:
      'What is the primary chemical constituent of Biogas produced by anaerobic digestion of biomass slurry?',
    answer: 'Methane (CH4) — 55% to 75%',
    options: [
      'Propane (C3H8) — 85%',
      'Methane (CH4) — 55% to 75%',
      'Carbon Monoxide (CO) — 60%',
      'Hydrogen Sulphide (H2S) — 90%',
    ],
    explanation:
      'Biogas (Gobar gas) produced by methanogenic bacteria under anaerobic conditions consists primarily of Methane (CH₄, 55%–75%) and Carbon Dioxide (CO₂, 25%–45%), with traces of H₂S and H₂.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q105)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q106',
    categoryId: 'science',
    question:
      'In a grassland ecosystem, primary producers (T1) synthesize 40,000 Joules of net organic energy. According to Lindeman’s 10% Law of Energy Transfer, what is the exact amount of energy available to Tertiary Consumers (T4)?',
    answer: '40 J',
    options: ['4,000 J', '400 J', '40 J', '4 J'],
    explanation:
      'By Lindeman’s 10% Law: Primary Producers (T1) = 40,000 J -> Primary Consumers / Herbivores (T2) = 4,000 J -> Secondary Consumers (T3) = 400 J -> Tertiary Consumers (T4) = 40 J.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q106)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q107',
    categoryId: 'science',
    question:
      'Consider the following statements regarding the Ozone Layer and its depletion:\n1. Stratospheric ozone acts as a biological shield by absorbing harmful Solar UV-B radiation.\n2. CFCs release free Chlorine radicals in the stratosphere, catalytically destroying ozone molecules.\n3. Ground-level (tropospheric) ozone is an eco-friendly shielding gas that purifies municipal ambient air.\nWhich of the statements given above are correct?',
    answer: '1 and 2 only',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'Statements 1 and 2 are correct. Statement 3 is false because ground-level (tropospheric) ozone is a toxic secondary air pollutant and a key component of photochemical smog.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q107)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q108',
    categoryId: 'science',
    question:
      'Which of the following synthetic industrial chemical gases exhibits the highest Global Warming Potential (GWP) over a 100-year time horizon compared to Carbon Dioxide?',
    answer: 'Sulphur Hexafluoride (SF6)',
    options: [
      'Methane (CH4)',
      'Nitrous Oxide (N2O)',
      'Sulphur Hexafluoride (SF6)',
      'Carbon Monoxide (CO)',
    ],
    explanation:
      'Sulphur Hexafluoride (SF₆), used as an electrical insulator in high-voltage switchgear, is the most potent greenhouse gas regulated under the Kyoto Protocol, with a 100-year GWP of ~23,500–25,200 times that of CO₂.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q108)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q109',
    categoryId: 'science',
    question:
      'The process of protecting structural steel and iron from atmospheric corrosion by applying a protective coating of metallic Zinc is known as:',
    answer: 'Galvanization',
    options: ['Anodizing', 'Galvanization', 'Vulcanization', 'Smelting'],
    explanation:
      'Galvanization coats iron or steel with a thin layer of Zinc, which acts as a sacrificial anode to prevent rusting even if the coating is scratched.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q109)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q110',
    categoryId: 'science',
    question:
      'Assertion (A): Human blood maintains a tightly regulated physiological pH buffer range between 7.35 and 7.45.\nReason (R): The primary physiological buffering mechanism in blood plasma is maintained by the carbonic acid–bicarbonate buffer system.',
    answer: 'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
    options: [
      'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)',
      '(A) is true, but (R) is false',
      '(A) is false, but (R) is true',
    ],
    explanation:
      'Human arterial blood pH is strictly maintained between 7.35 and 7.45 primarily by the H₂CO₃ / HCO₃⁻ (carbonic acid–bicarbonate) conjugate acid-base buffer system regulated by the lungs and kidneys.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q110)',
    difficulty: 'intermediate',
  },

  // =========================================================================
  // SECTION H: KNOWLEDGE OF COMPUTERS (Q111 – Q120)
  // =========================================================================
  {
    id: 'faa-series-a-q111',
    categoryId: 'cs',
    question:
      'Consider the following memory types arranged in order of increasing access time (from fastest to slowest): 1. SRAM (Cache), 2. CPU Internal Registers, 3. DRAM (Main Memory), 4. Solid State Drive (SSD). What is the strictly correct sequential order?',
    answer: '2 — 1 — 3 — 4',
    options: ['2 — 1 — 3 — 4', '1 — 2 — 3 — 4', '2 — 3 — 1 — 4', '3 — 1 — 2 — 4'],
    explanation:
      'In the computer memory hierarchy from fastest (lowest access latency) to slowest: CPU Internal Registers (2) -> SRAM Cache Memory (1) -> DRAM Main Memory (3) -> Solid State Drive Secondary Storage (4).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q111)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q112',
    categoryId: 'cs',
    question:
      'In an operating system executing preemptive multitasking, when a running process has consumed its allotted CPU time slice (quantum), to which state is it transitioned by the process scheduler?',
    answer: 'Ready State',
    options: [
      'Blocked / Waiting State',
      'Ready State',
      'Terminated State',
      'Suspended I/O State',
    ],
    explanation:
      'When a process’s time quantum expires in Round-Robin / preemptive scheduling (a timer interrupt), the OS preempts the process from the Running state and places it back into the Ready queue (Ready State) as it is still ready to execute.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q112)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q113',
    categoryId: 'cs',
    question:
      'The diagnostic routine stored in the non-volatile motherboard firmware (ROM/UEFI) that validates keyboard, RAM, and hardware integrity immediately upon power-up is designated as:',
    answer: 'Power-On Self-Test (POST)',
    options: [
      'CMOS Configuration Registry',
      'Power-On Self-Test (POST)',
      'Direct Memory Access (DMA) Channel Check',
      'Interrupt Service Routine (ISR)',
    ],
    explanation:
      'Power-On Self-Test (POST) is a diagnostic testing sequence run by a computer’s BIOS/UEFI firmware immediately after power-on to verify that RAM, keyboard, disk drives, and other hardware components are functioning properly before loading the bootloader.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q113)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q114',
    categoryId: 'cs',
    question:
      'In Microsoft Excel, cell C1 contains the formula: =$A$1 + B$2. If this cell is copied and pasted directly into cell E3, what exact formula will appear in cell E3?',
    answer: '=$A$1 + D$2',
    options: ['=$A$1 + D$2', '=$A$1 + B$2', '=$C$3 + D$4', '=$A$1 + D$4'],
    explanation:
      'Moving from C1 to E3 shifts +2 columns right (C -> E) and +2 rows down (1 -> 3). $A$1 is a fully absolute reference and remains $A$1. In B$2, column B is relative (shifts +2 columns to D) while row $2 is absolute (stays $2), giving =$A$1 + D$2.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q114)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q115',
    categoryId: 'cs',
    question:
      'Match the Internet Protocols (List I) with their specific functional networking role (List II):\n(a) SMTP — 1. Used by mail clients to send outgoing email to mail servers\n(b) POP3 — 2. Downloads incoming emails from server and typically deletes from host\n(c) DNS — 3. Resolves human-readable domain names into numerical IP addresses\n(d) DHCP — 4. Automatically assigns dynamic IP configuration to client hosts\nSelect the correct code:',
    answer: '(a)-1, (b)-2, (c)-3, (d)-4',
    options: [
      '(a)-1, (b)-2, (c)-3, (d)-4',
      '(a)-2, (b)-1, (c)-3, (d)-4',
      '(a)-1, (b)-4, (c)-3, (d)-2',
      '(a)-3, (b)-2, (c)-1, (d)-4',
    ],
    explanation:
      'SMTP sends outgoing emails (1); POP3 downloads incoming emails from a mail server (2); DNS translates domain names to IP addresses (3); DHCP dynamically assigns IP addresses and subnet masks to hosts (4).',
    tip: 'JKSSB FAA Exam Paper (Series A - Q115)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q116',
    categoryId: 'cs',
    question:
      'A standalone malicious software program that actively replicates itself across networks without requiring user intervention or attaching itself to an existing host executable file is termed a:',
    answer: 'Computer Worm',
    options: ['Trojan Horse', 'Computer Worm', 'Macro Virus', 'Spyware Payload'],
    explanation:
      'Unlike a virus (which requires a host file and user activation), a Computer Worm is a standalone self-replicating malware program that propagates autonomously across network vulnerabilities.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q116)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q117',
    categoryId: 'cs',
    question:
      'Which of the following software applications is licensed under an Open Source license (such as GNU General Public License / Apache / MPL)?',
    answer: 'LibreOffice Calc',
    options: [
      'Microsoft Windows 11',
      'LibreOffice Calc',
      'Adobe Acrobat Pro',
      'Oracle Database Enterprise',
    ],
    explanation:
      'LibreOffice Calc (developed by The Document Foundation) is free and open-source software licensed under the Mozilla Public License (MPL v2.0), whereas Windows 11, Adobe Acrobat Pro, and Oracle Enterprise are proprietary software.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q117)',
    difficulty: 'beginner',
  },
  {
    id: 'faa-series-a-q118',
    categoryId: 'cs',
    question:
      'In Microsoft Word, which feature must be inserted if a document creator desires to have different header/footer formatting or different page orientation (Portrait to Landscape) within the same document?',
    answer: 'Section Break (Next Page)',
    options: ['Page Break', 'Section Break (Next Page)', 'Line Wrap Break', 'Column Break'],
    explanation:
      'In MS Word, page-level layout attributes such as Page Orientation (Portrait/Landscape), margins, and independent Headers/Footers are stored at the section level and require inserting a Section Break.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q118)',
    difficulty: 'intermediate',
  },
  {
    id: 'faa-series-a-q119',
    categoryId: 'cs',
    question:
      'Consider the following statements regarding Relational Database Management Systems (RDBMS):\n1. A Primary Key must contain unique values for every record and can never accept a NULL value.\n2. A Foreign Key is a field in one table that uniquely identifies a row of another table, enforcing referential integrity.\n3. A table in a database may contain multiple primary keys, but only one candidate key.\nWhich of the statements given above are correct?',
    answer: '1 and 2 only',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2, and 3'],
    explanation:
      'Statements 1 (Entity Integrity) and 2 (Referential Integrity) are correct. Statement 3 is false because a table can have multiple candidate keys, out of which strictly ONE is chosen as the Primary Key.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q119)',
    difficulty: 'advanced',
  },
  {
    id: 'faa-series-a-q120',
    categoryId: 'cs',
    question:
      'Which of the following National e-Governance platforms functions as a dedicated digital repository under Digital India, allowing citizens to access authentic digital documents directly from issuers without physical copies?',
    answer: 'DigiLocker',
    options: [
      'Government e-Marketplace (GeM)',
      'DigiLocker',
      'Unified Mobile Application for New-age Governance (UMANG)',
      'PRAGATI',
    ],
    explanation:
      'DigiLocker is a flagship initiative of MeitY under Digital India providing citizens a secure cloud-based document wallet to access authentic digital certificates/documents (driving license, Aadhaar, marksheets) legally at par with physical originals under the IT Act, 2000.',
    tip: 'JKSSB FAA Exam Paper (Series A - Q120)',
    difficulty: 'beginner',
  },
];
