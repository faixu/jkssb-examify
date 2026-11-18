import { Flashcard } from '../../types';

/**
 * MCQ Session 1: Introduction to Computers (36 Questions)
 * Source: 1._Practice_Session_Introduction_to_Computer_22166149.pdf (By Tawqeer Ul Islam)
 * Subject: Knowledge of Computers (cs)
 * Sub-Topics:
 * - Basic Applications of Computer and its component
 * - Fundamentals of computer sciences
 * - Hardware & Software (Processing system, CPU, Peripherals, Storage Media)
 */
export const INTRO_TO_COMPUTERS_SESSION_1_QUESTIONS: Flashcard[] = [
  {
    id: 'intro-comp-s1-q1',
    categoryId: 'cs',
    question: 'Benefits of computers is/are:',
    answer: 'Very fast and can store huge amount of data',
    options: [
      'Very fast and can store huge amount of data',
      'Provide accurate output either input is correct or not',
      'Can perform every task better than humans',
      'All of the above',
    ],
    explanation:
      'Computers offer high processing speed and massive data storage capacity. However, they follow GIGO (Garbage In, Garbage Out)—if the input is incorrect, the output will not be accurate—and they cannot perform creative or emotional human tasks.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q1)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q2',
    categoryId: 'cs',
    question: 'What do we mean when we say that the computers are diligent?',
    answer:
      'They can perform millions of tasks or calculations with the same consistency and accuracy.',
    options: [
      'They stop working if we use too many softwares',
      'They are very fast',
      'They can perform millions of tasks or calculations with the same consistency and accuracy.',
      'They sometimes crash',
    ],
    explanation:
      'Diligence means freedom from tiredness, fatigue, or lack of concentration. A computer can execute millions of calculations with identical accuracy from the first operation to the last.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q2)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q3',
    categoryId: 'cs',
    question: 'Collecting the data and converting it into information is called:',
    answer: 'Processing',
    options: ['Processing', 'Compiling', 'Importing', 'Exporting'],
    explanation:
      'In the data processing cycle (Input -> Process -> Output -> Storage), raw input data is manipulated and converted into meaningful output information through processing.',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q3)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q4',
    categoryId: 'cs',
    question: 'A computer cannot perform which of the following functions?',
    answer: 'All of the above',
    options: [
      'Show Human Emotions',
      'Innovate and be creative',
      'Make their own decisions',
      'All of the above',
    ],
    explanation:
      'Computers have zero IQ of their own; they lack human emotions, original creativity/innovation, and independent moral or intuitive decision-making outside programmed instructions.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q4)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q5',
    categoryId: 'cs',
    question:
      'Which of the following is the correct order of operations involved in the working of a computer?',
    answer: 'Input, Process, Output, Storage',
    options: [
      'Process, Output, Input, Storage',
      'Input, Output, Process, Storage',
      'Process, Storage, Input, Output',
      'Input, Process, Output, Storage',
    ],
    explanation:
      'The standard IPOS (Information Processing Cycle) follows the order: Input Data -> Process -> Output Information -> Store Information.',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q5)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q6',
    categoryId: 'cs',
    question:
      'Input, output, storage and processing devices grouped together represent a(n):',
    answer: 'Computer system',
    options: [
      'CPU',
      'Information processing cycle',
      'Circuit board',
      'Computer system',
    ],
    explanation:
      'When input devices, the central processor, output devices, and storage devices are integrated together as a functional unit, they form a complete computer system.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q6)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q7',
    categoryId: 'cs',
    question:
      '……… is data that has been organized and presented in a meaningful fashion.',
    answer: 'Information',
    options: ['A process', 'Software', 'Storage', 'Information'],
    explanation:
      'Raw, unorganized facts and figures are called data, whereas processed, organized, and meaningful data is called information.',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q7)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q8',
    categoryId: 'cs',
    question:
      'The steps and tasks needed to process data, such as responses to questions or clicking an icon, are called:',
    answer: 'Instructions',
    options: [
      'Instructions',
      'The operating system',
      'Application software',
      'The system unit',
    ],
    explanation:
      'Instructions are step-by-step commands given to a computer that tell the processor how to process data and respond to user actions.',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q8)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q9',
    categoryId: 'cs',
    question: 'Which of the following is known as father of computer?',
    answer: 'Charles Babbage',
    options: ['Dennis Ritchie', 'Napier', 'Charles Babbage', 'Alan Turing'],
    explanation:
      'Charles Babbage designed the Difference Engine (1822) and the Analytical Engine (1837), introducing the core architectural concepts of modern general-purpose computers.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q9)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q10',
    categoryId: 'cs',
    question: 'Which of the following is known as father of modern computing?',
    answer: 'Alan Turing',
    options: ['Dennis Ritchie', 'Napier', 'Charles Babbage', 'Alan Turing'],
    explanation:
      'Alan Turing formalized the concepts of algorithm and computation with the Turing Machine (1936) and is widely regarded as the father of theoretical computer science and modern computing.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q10)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q11',
    categoryId: 'cs',
    question: 'Name the first general purpose electronic computer.',
    answer: 'UNIVAC',
    options: ['ADVAC', 'ADSAC', 'UNIVAC', 'EDVAC'],
    explanation:
      'UNIVAC I (Universal Automatic Computer, 1951), designed by J. Presper Eckert and John Mauchly, was the first commercial general-purpose electronic computer capable of handling both numerical and alphabetical data with large input/output.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q11)',
    difficulty: 'intermediate',
  },
  {
    id: 'intro-comp-s1-q12',
    categoryId: 'cs',
    question:
      '“The tubes which were made of sealed glass containers, the size of light bulbs” featured in ……………... generation of computers.',
    answer: '1st',
    options: ['1st', '2nd', '3rd', '4th'],
    explanation:
      'First Generation Computers (1940–1956) used vacuum tubes (sealed glass containers resembling light bulbs) as their switching devices and magnetic drums for memory.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q12)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q13',
    categoryId: 'cs',
    question: 'Chip is a common nickname for a(n):',
    answer: 'Integrated Circuit',
    options: ['Transistor', 'Resistor', 'Integrated Circuit', 'Semiconductor'],
    explanation:
      'A microchip or "chip" is the common name for an Integrated Circuit (IC), which fabricates thousands or millions of transistors and logic gates onto a small semiconductor wafer.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q13)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q14',
    categoryId: 'cs',
    question: 'The third generation computers were made with:',
    answer: 'Integrated circuits',
    options: ['Bio chips', 'Transistors', 'Integrated circuits', 'Vacuum tubes'],
    explanation:
      'Third Generation Computers (1964–1971) replaced individual transistors with Integrated Circuits (ICs) made of silicon, dramatically improving speed, efficiency, and reliability.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q14)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q15',
    categoryId: 'cs',
    question:
      'Which of the following elements forms the core of modern day computer industry?',
    answer: 'Silicon',
    options: ['Copper', 'Aluminium', 'Silicon', 'Silver'],
    explanation:
      'Silicon is the primary semiconductor material used to manufacture integrated circuits (microchips) and microprocessors that power the modern computer industry.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q15)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q16',
    categoryId: 'cs',
    question:
      'A complete electronic circuit with transistors and other electronic components on a small silicon chip is called a(n):',
    answer: 'Integrated circuit',
    options: [
      'Workstation',
      'CPU',
      'Magnetic disc',
      'Integrated circuit',
    ],
    explanation:
      'An Integrated Circuit (IC), invented by Jack Kilby and Robert Noyce, combines transistors, resistors, and capacitors onto a single small silicon substrate.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q16)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q17',
    categoryId: 'cs',
    question: 'First computer of India is:',
    answer: 'Siddhartha',
    options: ['PARAM', 'Siddhartha', 'Mahavir', 'Titan'],
    explanation:
      'Siddhartha was the first computer developed in India, manufactured by the Electronics Corporation of India Limited (ECIL) in 1986 and installed at the Main Post Office in Bengaluru. (PARAM 8000 was India’s first supercomputer).',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q17)',
    difficulty: 'intermediate',
  },
  {
    id: 'intro-comp-s1-q18',
    categoryId: 'cs',
    question:
      'Which of the following is a small microprocessor based computer designed to be used by one person at a time?',
    answer: 'Personal computer',
    options: ['Netbook', 'Supercomputer', 'All-in-one', 'Personal computer'],
    explanation:
      'A Personal Computer (PC) is a single-user, microprocessor-based microcomputer designed for individual use.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q18)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q19',
    categoryId: 'cs',
    question: 'Tablet PC is a type of:',
    answer: 'Microcomputer',
    options: [
      'Microcomputer',
      'Supercomputer',
      'Minicomputer',
      'Mainframe computer',
    ],
    explanation:
      'Microcomputers include desktops, laptops, notebooks, tablets, and smartphones—all powered by a microprocessor for personal use.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q19)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q20',
    categoryId: 'cs',
    question:
      'Which type of computer would you suggest to an employee who requires to prepare different reports and presentations and present them to different clients in different cities?',
    answer: 'Laptops',
    options: [
      'Supercomputers',
      'Minicomputers',
      'Mainframe computers',
      'Laptops',
    ],
    explanation:
      'Laptops are portable microcomputers with built-in batteries, screens, and keyboards, making them ideal for traveling employees preparing and delivering presentations across cities.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q20)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q21',
    categoryId: 'cs',
    question:
      'The user generally applies ......... to access mainframe or supercomputer.',
    answer: 'Terminal',
    options: ['Terminal', 'Node', 'Desktop', 'Handheld'],
    explanation:
      'Users typically connect to and interact with a centralized mainframe or supercomputer using a terminal (consisting of a monitor and keyboard).',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q21)',
    difficulty: 'intermediate',
  },
  {
    id: 'intro-comp-s1-q22',
    categoryId: 'cs',
    question: 'First supercomputer developed in India is:',
    answer: 'PARAM',
    options: ['PARAM', 'CRAY-1', 'PARAM ISHAN', 'EPRAM'],
    explanation:
      'PARAM 8000 (1991) was India’s first supercomputer, designed and assembled by the Centre for Development of Advanced Computing (C-DAC) in Pune. PARAM stands for "PARAllel Machine" (and means "supreme" in Sanskrit).',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q22)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q23',
    categoryId: 'cs',
    question: 'Analog computer works on the supply of:',
    answer: 'Continuous electrical pulses',
    options: [
      'Continuous electrical pulses',
      'Electrical pulses but not continuous',
      'Magnetic strength',
      'Physical strength',
    ],
    explanation:
      'Analog computers process continuous physical quantities or continuous electrical signals, whereas digital computers operate on discrete binary signals (0s and 1s).',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q23)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q24',
    categoryId: 'cs',
    question:
      'Choose the odd one out from the following computer types: Microcomputer, Minicomputer, Supercomputer, Digital computer, Notebook computer.',
    answer: 'Digital computer',
    options: [
      'Microcomputer',
      'Minicomputer',
      'Supercomputer',
      'Digital computer',
    ],
    explanation:
      'Microcomputer, Minicomputer, Supercomputer, and Notebook computer are classifications based on size, whereas Digital computer is a classification based on work/operating principle (Analog, Digital, Hybrid).',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q24)',
    difficulty: 'intermediate',
  },
  {
    id: 'intro-comp-s1-q25',
    categoryId: 'cs',
    question: 'A hybrid computer is the one having the combined properties of:',
    answer: 'Analog and digital computers',
    options: [
      'Super and microcomputers',
      'Mini and microcomputers',
      'Analog and digital computers',
      'Super and mini computers',
    ],
    explanation:
      'A Hybrid Computer (Analog + Digital = Hybrid) combines the continuous signal measurement speed of an analog computer with the logical accuracy and memory of a digital computer (e.g., ICU ECG/patient monitoring machines).',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q25)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q26',
    categoryId: 'cs',
    question: 'Which of the following is the fastest computer?',
    answer: 'Quantum computer',
    options: ['MicroComputer', 'Quantum computer', 'Param-10000', 'IBM chips'],
    explanation:
      'Quantum computers use quantum bits (qubits) capable of superposition and entanglement, making them exponentially faster than classical computers for complex computational tasks.',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q26)',
    difficulty: 'intermediate',
  },
  {
    id: 'intro-comp-s1-q27',
    categoryId: 'cs',
    question:
      'Which of the following type of computers would be most appropriate to use in your office space at the finance department?',
    answer: 'Microcomputer',
    options: [
      'Microcomputer',
      'Mainframe',
      'Supercomputer',
      'Quantum Computer',
    ],
    explanation:
      'Standard office and accounting tasks (spreadsheets, PFMS, documentation, emails) in a finance department office space are performed on desktop or laptop microcomputers.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q27)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q28',
    categoryId: 'cs',
    question:
      'Which one of the following is the first commercial Quantum Computer?',
    answer: 'IBM Q System One',
    options: [
      'Google Quantum System',
      'IBM Q System One',
      'CRAY – system Q',
      'None of the Above',
    ],
    explanation:
      'Unveiled by IBM in January 2019, the IBM Q System One (20-qubit system) was the world’s first circuit-based commercial quantum computer.',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q28)',
    difficulty: 'intermediate',
  },
  {
    id: 'intro-comp-s1-q29',
    categoryId: 'cs',
    question:
      '____ is the science that attempts to produce machines that display the same type of intelligence that humans do.',
    answer: 'Artificial intelligence (AI)',
    options: [
      'Nano science',
      'Nanotechnology',
      'Simulation',
      'Artificial intelligence (AI)',
    ],
    explanation:
      'Artificial Intelligence (AI), a hallmark of Fifth Generation computing, is the branch of computer science focused on building machines capable of human-like reasoning, learning, and problem solving.',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q29)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q30',
    categoryId: 'cs',
    question: '_________ computers are used in Banking, Railways, and Airlines.',
    answer: 'Mainframe Computer',
    options: [
      'Mini computer',
      'Micro Computer',
      'Super Computer',
      'Mainframe Computer',
    ],
    explanation:
      'Mainframe computers are designed for high-reliability bulk data processing and transaction processing (such as banking transactions, railway reservations, and airline ticketing).',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q30)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q31',
    categoryId: 'cs',
    question:
      'Which of the following is the most powerful type of the computer?',
    answer: 'Super computer',
    options: [
      'Mainframe',
      'Super conductor',
      'Micro computer',
      'Super computer',
    ],
    explanation:
      'In terms of computational power and speed (measured in FLOPS): Super Computers > Mainframe Computers > Mini Computers > Micro Computers.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q31)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q32',
    categoryId: 'cs',
    question: 'The digital computer accepts ____ data as input.',
    answer: 'Binary',
    options: ['Binary', 'Count', 'Numeric', 'Text'],
    explanation:
      'Digital computers operate on discrete two-state electronic signals represented in binary digits (0 and 1).',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q32)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q33',
    categoryId: 'cs',
    question: 'Which of the following is not a class based on size?',
    answer: 'Digital Computer',
    options: [
      'Mainframe Computer',
      'Micro Computer',
      'Mini Computer',
      'Digital Computer',
    ],
    explanation:
      'Based on size, computers are classified into Microcomputer, Minicomputer, Mainframe Computer, and Supercomputer. Digital Computer is a classification based on work/signal type.',
    tip: '[Fundamentals of computer sciences] Session 1: Introduction to Computers (Q33)',
    difficulty: 'beginner',
  },
  {
    id: 'intro-comp-s1-q34',
    categoryId: 'cs',
    question: 'Graphical User Interface (GUI) was introduced in?',
    answer: 'Fourth Generation Computers',
    options: [
      'First Generation Computers',
      'Second Generation Computers',
      'Third Generation Computers',
      'Fourth Generation Computers',
    ],
    explanation:
      'Fourth Generation Computers (1971–Present), built with LSI/VLSI microprocessors and semiconductor memory, introduced Graphical User Interfaces (GUI), handheld mouse devices, and personal operating systems.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q34)',
    difficulty: 'intermediate',
  },
  {
    id: 'intro-comp-s1-q35',
    categoryId: 'cs',
    question: 'What is Raspberry-pi?',
    answer: 'A Nano-Computer',
    options: [
      'A computer game',
      'A Nano-Computer',
      'A Smartphone brand',
      'A type of secondary storage',
    ],
    explanation:
      'Raspberry Pi is a credit-card-sized single-board nano-computer developed by the Raspberry Pi Foundation to promote computer science education and embedded projects.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q35)',
    difficulty: 'intermediate',
  },
  {
    id: 'intro-comp-s1-q36',
    categoryId: 'cs',
    question: 'A computer cannot be used for?',
    answer: 'Gathering Data',
    options: [
      'Gathering Data',
      'Calculating Data',
      'Comparing Data',
      'Arranging Data',
    ],
    explanation:
      'A computer can calculate, compare, and arrange (sort) data once it is entered, but gathering/collecting raw data from the real world requires human intervention or external sensors.',
    tip: '[Basic Applications of Computer and its component] Session 1: Introduction to Computers (Q36)',
    difficulty: 'intermediate',
  },
];
