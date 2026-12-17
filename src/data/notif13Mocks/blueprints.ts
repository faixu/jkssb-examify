export type Notif13AnnexureCode = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'SA';

export interface Notif13SectionMeta {
  name: string;
  marks?: number;
  topics: string;
}

export interface Notif13ExamBlueprint {
  annexure: Notif13AnnexureCode;
  examKey: string;
  postTitle: string;
  shortTitle: string;
  department: string;
  itemNumbers: string;
  statusNote?: string;
  officialMarks: number;
  officialDurationMins: number;
  mockQuestionCount: number;
  mockDurationMins: number;
  negativeMark: number;
  summary: string;
  sections: Notif13SectionMeta[];
}

export const NOTIF_13_SYLLABUS_PDF =
  '/assets/aistudio/Syllabus_13OF2025_10082026_b8948992.pdf';

export const NOTIF_13_NOTICE_REF =
  'Advt. Notification No. 13 of 2025 (Dated 26.12.2025) · Notice Dated 10.08.2026';

export const NOTIF_13_EXAMS: Notif13ExamBlueprint[] = [
  {
    annexure: 'A',
    examKey: 'notif13-annexure-A',
    postTitle: 'Assistant Handicrafts & Assistant Handlooms Training Officer (AHTO)',
    shortTitle: 'AHTO (Handicrafts & Handlooms)',
    department: 'Industries & Commerce',
    itemNumbers: 'Item Nos. 300, 301 & 302',
    statusNote: 'Tentative — Expected on upcoming JKSSB academic calendar (Official Syllabus Issued)',
    officialMarks: 120,
    officialDurationMins: 120,
    mockQuestionCount: 120,
    mockDurationMins: 120,
    negativeMark: 0.25,
    summary:
      'Full 120-question OMR/CBT exam matching the exact official weightage: 30 Computers, 24 General Awareness (J&K UT), 24 English, 24 Reasoning (incl. Non-Verbal), and 18 Quantitative Aptitude.',
    sections: [
      {
        name: 'Basic Knowledge of Computers',
        marks: 30,
        topics:
          'Hardware, Software, MS Office (Word, Excel, PowerPoint), Internet & Email, Cyber Security, and J&K e-Governance initiatives.',
      },
      {
        name: 'General Awareness with Special Reference to UT of J&K',
        marks: 24,
        topics:
          'J&K History, Geography, Culture, Economy, J&K Reorganisation Act 2019, Flora & Fauna, Tourism, and Current Affairs (National & UT).',
      },
      {
        name: 'General English & Comprehension',
        marks: 24,
        topics:
          'Tenses, Articles, Prepositions, Active/Passive Voice, Synonyms/Antonyms, Idioms & Phrases, Reading Comprehension, and Sentence Correction.',
      },
      {
        name: 'General Intelligence & Reasoning',
        marks: 24,
        topics:
          'Analogies, Number/Letter Series, Coding-Decoding, Blood Relations, Venn Diagrams, Direction Sense, and Non-Verbal Reasoning.',
      },
      {
        name: 'Quantitative Aptitude',
        marks: 18,
        topics:
          'Percentage, Average, Ratio & Proportion, Time & Work, Time & Distance, Profit & Loss, Simple/Compound Interest, and Basic Mensuration.',
      },
    ],
  },
  {
    annexure: 'B',
    examKey: 'notif13-annexure-B',
    postTitle: 'Supervisor (Mission Poshan)',
    shortTitle: 'Supervisor (Mission Poshan)',
    department: 'Social Welfare',
    itemNumbers: 'Item Nos. 307 to 314',
    officialMarks: 120,
    officialDurationMins: 120,
    mockQuestionCount: 120,
    mockDurationMins: 120,
    negativeMark: 0.25,
    summary:
      'Complete 120-question CBT paper with 60 General section MCQs (GK, English, Reasoning, Science, Computers) plus 60 curated Mission Poshan Specialization MCQs across Units 1–6.',
    sections: [
      {
        name: 'General Awareness (UT of J&K Special)',
        marks: 20,
        topics:
          'Current Events, Indian History & Freedom Struggle, Constitution, Physical Divisions, Census, Ecology, J&K UT History/Geography/Economy/Reorganisation Act 2019.',
      },
      {
        name: 'General English & Comprehension',
        marks: 10,
        topics:
          'Tenses, Jumbled Sentences, Narration, Modals, Articles, Clauses, Synonyms/Antonyms, Pairs of Words, Idioms & Phrases, Prepositions, Active & Passive Voice.',
      },
      {
        name: 'General Intelligence & Reasoning',
        marks: 10,
        topics:
          'Number System, Percentage, Average, Profit & Loss, Ratio, Time & Work, Coding-Decoding, Direction Sense, Blood Relations, Speed/Distance/Time, Statements & Conclusions.',
      },
      {
        name: 'General Science',
        marks: 10,
        topics:
          'Sources of Energy, Nutrition & Respiration, Communicable & Non-Communicable Diseases, Vitamins & Deficiencies, Ecosystem & Food Webs, Pollution/Ozone/Greenhouse, Vaccines.',
      },
      {
        name: 'Computer (Application Based)',
        marks: 10,
        topics:
          'Computer Fundamentals, I/O Devices, MS Word/Excel/Access/PowerPoint/PDF, Internet & Email, Virus/Anti-Virus, CPU/Storage/Firmware/Human-ware, IT in Governance.',
      },
      {
        name: 'Specialization (Units 1–6: Sociology, Human Dev, Rights, Nutrition & Mission Poshan)',
        marks: 60,
        topics:
          'Society/Stratification/Marriage/Social Change; Gender Law, Freud/Erikson, Anxiety Disorders (OCD/GAD/PTSD); UDHR, Women & Child Rights; Poverty & Climate; Food/Nutrition/Hygiene; Poshan Abhiyan/Tracker/Vatikas, PMMVY, SAG, JSY, NHM, Paalna, Ladli Beti, SMAS.',
      },
    ],
  },
  {
    annexure: 'C',
    examKey: 'notif13-annexure-C',
    postTitle: 'Motor Vehicle Traffic Assistant (MVTA)',
    shortTitle: 'Motor Vehicle Traffic Assistant',
    department: 'Transport',
    itemNumbers: 'Item No. 317',
    officialMarks: 120,
    officialDurationMins: 120,
    mockQuestionCount: 60,
    mockDurationMins: 60,
    negativeMark: 0.25,
    summary:
      'Focused 60-MCQ CBT simulation covering all 9 official MVTA modules: Motor Vehicles Act, CMVR, VAHAN/SARATHI/E-Challan, Traffic Signals & Signs, Vehicle Awareness, and Fleet/Goods Management.',
    sections: [
      {
        name: 'Motor Vehicles Act (MVA) & Offences',
        topics:
          'Driving Licence age limits, Registration, Fitness Certificate, Permits, Overloading limits, Power to demand documents, Speeding & Drunken Driving (Sec. 185).',
      },
      {
        name: 'CMVR & Digital Enforcement',
        topics:
          'DL categories, Safety devices (Helmet/Seatbelt/Child restraints), Breath Analyser, E-Challan, DigiLocker, mParivahan, VAHAN, SARATHI, ANPR & Speed Cameras.',
      },
      {
        name: 'Traffic Control, Signs & Road Safety',
        topics:
          'Intersection management, Manual signals, VIP/Emergency control, Mandatory/Cautionary/Informatory signs, Road markings, Right of way, Accident site & First Aid.',
      },
      {
        name: 'Vehicle Awareness, Transport Authorities & Fleet',
        topics:
          'Number plate standards, Emission smoke colours, RTA/STA functions, Duty hours & Fatigue, School bus provisions, Goods loading, Hazardous goods & Documentation.',
      },
    ],
  },
  {
    annexure: 'D',
    examKey: 'notif13-annexure-D',
    postTitle: 'Fitter (Transport Department)',
    shortTitle: 'Fitter',
    department: 'Transport',
    itemNumbers: 'Item No. 318',
    officialMarks: 120,
    officialDurationMins: 120,
    mockQuestionCount: 90,
    mockDurationMins: 90,
    negativeMark: 0.25,
    summary:
      'Comprehensive 90-MCQ technical CBT mock covering Vehicle Maintenance, Petrol/Diesel Engines, Transmission/Clutch/Differential, Brakes/Steering/Suspension/Tyres, Electricals, and Workshop Tools.',
    sections: [
      {
        name: 'Vehicle Maintenance & Workshop Tools',
        topics:
          'Preventive & breakdown maintenance, Log books, Oil grades (10W-30/15W-40), Belts/hoses, Torque wrench, Sockets, Pullers, Impact wrench, Jacks, Stands & Tyre changer.',
      },
      {
        name: 'Automotive Engine Systems',
        topics:
          'Petrol vs Diesel cycles, Piston/Crankshaft/Camshaft/Valves, Carburetor & Fuel Injection, Cooling/Thermostat/Radiator, Spark/Glow plugs, Timing belt, AC & Catalytic Converter.',
      },
      {
        name: 'Transmission & Driveline',
        topics:
          'Clutch plate & pressure plate, Manual & Automatic gearboxes, Propeller shaft, U-joints & CV joints, Final drive, Differential & Transaxle.',
      },
      {
        name: 'Brakes, Steering, Suspension & Electricals',
        topics:
          'Hydraulic/Disc/Drum/ABS brakes, Manual & Power steering, Alignment & Balancing, Tyre markings/retreading, Battery, Alternator, Starter, Fuses, Relays & Multimeter.',
      },
    ],
  },
  {
    annexure: 'E',
    examKey: 'notif13-annexure-E',
    postTitle: 'Greaser Washer (Transport Department)',
    shortTitle: 'Greaser Washer',
    department: 'Transport',
    itemNumbers: 'Item No. 319',
    officialMarks: 120,
    officialDurationMins: 120,
    mockQuestionCount: 90,
    mockDurationMins: 90,
    negativeMark: 0.25,
    summary:
      'Complete 90-MCQ technical CBT mock spanning Automobile Service & Safety, Lubrication (SAE/API/Filters/Coolant), Driveline & DOT Brake Fluids, Battery & Tyres, and Car Washing & Detailing.',
    sections: [
      {
        name: 'Automobile Service, Safety & Engineering Basics',
        topics:
          'Lube technician duties, Job cards, PPE, Fire & spill control, Waste oil disposal, Oil extractors, Basic engine/clutch/transmission/braking layout.',
      },
      {
        name: 'Lubrication Fundamentals & Filters',
        topics:
          'Boundary vs Hydrodynamic lubrication, Viscosity Index, SAE & API grades, Synthetic vs Mineral oil, Spin-on vs Cartridge oil filters, Drain plug torque, Coolant flushing.',
      },
      {
        name: 'Driveline Greasing, Fluids, Battery & Tyres',
        topics:
          'Grease grades (NLGI), Manual/Pneumatic grease guns, U-joint & wheel bearing greasing, DOT 3/4/5 brake fluids & bleeding, EPS vs HPS, Battery terminals, Tyre tread & rotation.',
      },
      {
        name: 'Car Washing & Detailing',
        topics:
          'Pre-wash inspection, Covering electronics, Washing sequence, High-pressure washers, Detailing chemicals, Precautions for engine bay, electronics & hot brakes.',
      },
    ],
  },
  {
    annexure: 'F',
    examKey: 'notif13-annexure-F',
    postTitle: 'Mechanic (Transport Department)',
    shortTitle: 'Mechanic',
    department: 'Transport',
    itemNumbers: 'Item No. 320',
    officialMarks: 120,
    officialDurationMins: 120,
    mockQuestionCount: 90,
    mockDurationMins: 90,
    negativeMark: 0.25,
    summary:
      'Advanced 90-MCQ CBT test covering Maintenance, Driveline, Running Gear & ECU Electricals, BS-VI/CRDI/Hybrid-EV Engine Servicing, and OBD-II/Oscilloscope Diagnostics.',
    sections: [
      {
        name: 'Vehicle Maintenance, Driveline & Running Gear',
        topics:
          'Preventive schedules, Clutch/Gearbox/Differential/AT flush, Disc/Drum/ABS brakes, Steering, Suspension alignment, Tyre ratings, Battery/Alternator/Starter.',
      },
      {
        name: 'Engine Servicing, BS-VI, CRDI & EV Safety',
        topics:
          'IC engine parameters, CNG/LPG safety, BS-VI (EGR, DPF, SCR/AdBlue, PUC), Engine overhaul & valve clearances, CRDI injection, O2 sensors, Hybrid & EV high-voltage safety.',
      },
      {
        name: 'Advanced Vehicle Diagnostics & OBD-II',
        topics:
          'Diagnostic scanners, Digital Multimeter, Automotive Oscilloscope, Smoke machine, OBD-II DTC structure (P/B/C/U), Freeze frame & Live data, Misfire & Emission fault tracing.',
      },
    ],
  },
  {
    annexure: 'G',
    examKey: 'notif13-annexure-G',
    postTitle: 'Stores Officer (Transport Department)',
    shortTitle: 'Stores Officer',
    department: 'Transport',
    itemNumbers: 'Item No. 321',
    officialMarks: 120,
    officialDurationMins: 120,
    mockQuestionCount: 90,
    mockDurationMins: 90,
    negativeMark: 0.25,
    summary:
      'Balanced 90-MCQ CBT exam spanning Section A (Mechanics, Thermodynamics, Materials, Electricity), Section B (Powertrain, Running Gear, EV/Hybrid/ADAS), and Section C (Store Management, FIFO/LIFO, FSN, GeM, GRN & Safety).',
    sections: [
      {
        name: 'Section A: Mechanical & Electrical Engineering Basics',
        topics:
          'Mechanics & Hydraulics (Pascal law, Torque, Gear ratio), Thermodynamics (Otto/Diesel), Materials Science & Heat Treatment, Ohm law, Circuits, Displacement & CG.',
      },
      {
        name: 'Section B: Automotive & New Vehicle Technologies',
        topics:
          'FR/FF/AWD/4WD layouts, IC engine, BS norms, Clutch/Gearbox, Hydraulic & Air brakes, Monocoque vs Chassis body, ICE vs Hybrid vs EV architecture, ADAS Levels 0–5.',
      },
      {
        name: 'Section C: Store Management, Procurement & Safety',
        topics:
          'Bin Card, FIFO vs LIFO, Min/Max/Reorder levels, FSN analysis, GeM & e-Procurement, Rate contracts, Inspection & Warranty, GRN, Issue vouchers, Condemnation, Audit & Hazardous storage safety.',
      },
    ],
  },
  {
    annexure: 'H',
    examKey: 'notif13-annexure-H',
    postTitle: 'Upholster (Transport Department)',
    shortTitle: 'Upholster',
    department: 'Transport',
    itemNumbers: 'Item No. 322',
    officialMarks: 120,
    officialDurationMins: 120,
    mockQuestionCount: 60,
    mockDurationMins: 60,
    negativeMark: 0.25,
    summary:
      'Dedicated 60-MCQ CBT simulation covering all 7 official Upholster syllabus modules: Industrial Sewing Machines, Needles/Threads/Fabrics, Stitches & Seams, Fabrication (Hog Rings/Foam), Automotive Interiors & Patch Maintenance.',
    sections: [
      {
        name: 'Sewing Technology & Industrial Machines',
        topics:
          'Automotive seat/roof/door/armrest upholstery, Single/Double-needle, Walking-foot/Compound-feed, Overlock machines, Feed dog/Bobbin/Tension, Clutch vs Servo motors.',
      },
      {
        name: 'Needles, Threads & Upholstery Materials',
        topics:
          'Leather/Vinyl/Fabric needles & sizing, Bonded Polyester vs Nylon threads, Grain/Selvedge/Shrinkage, Genuine leather, Vinyl, Neoprene, Velour & Canvas.',
      },
      {
        name: 'Stitches, Seams & Upholstery Fabrication',
        topics:
          'Lock/Chain/Top stitches, Plain/French/Piping seams, Hems, Corners, Pattern alignment, Seam allowance, Cut-and-sew vs Foam-backed, Hog rings, Velcro & Quilting.',
      },
      {
        name: 'Automotive Interiors & Upholstery Maintenance',
        topics:
          'Seat contour measuring, Stretch allowance, Door trim, Headliner/Roof lining, Headrest/Armrest/Boot covers, Seam failure, Foam collapse, Fabric/Vinyl/Leather patch repair & Machine maintenance.',
      },
    ],
  },
  {
    annexure: 'SA',
    examKey: 'notif13-stock-assistant',
    postTitle: 'Stock Assistant (Animal / Sheep Husbandry & Fisheries)',
    shortTitle: 'Stock Assistant (120Q CBT)',
    department: 'Animal & Sheep Husbandry',
    itemNumbers: 'Advt No. 13/2025 & District/Divisional Cadres',
    statusNote: 'Tentative — Scheduled on upcoming JKSSB written test calendar (Matric / 10+2 Science Level)',
    officialMarks: 120,
    officialDurationMins: 120,
    mockQuestionCount: 120,
    mockDurationMins: 120,
    negativeMark: 0.25,
    summary:
      'Complete 120-question OMR/CBT simulation for Matric/10+2 Science candidates: 50 General Awareness & Science, 30 Basic English, 20 Basic Mathematics, and 20 Basic Reasoning.',
    sections: [
      {
        name: 'General Awareness & Science',
        marks: 50,
        topics:
          'History & Geography of India & J&K, J&K Culture & Heritage, Basic General Science (Physics, Chemistry, Biology up to Matric level), Environment & Ecology, and Current Affairs.',
      },
      {
        name: 'Basic English',
        marks: 30,
        topics:
          'Articles, Tenses, Prepositions, Verbs, Synonyms & Antonyms, Sentence Completion, Spellings, and Idioms.',
      },
      {
        name: 'Basic Mathematics',
        marks: 20,
        topics:
          'Percentage, Average, Ratio & Proportion, Time & Work, Speed & Distance, Age problems, LCM & HCF, and Mensuration.',
      },
      {
        name: 'Basic Reasoning',
        marks: 20,
        topics:
          'Number & Alphabet Series, Analogies, Coding-Decoding, Venn Diagrams, Direction Sense, and Blood Relations.',
      },
    ],
  },
];
