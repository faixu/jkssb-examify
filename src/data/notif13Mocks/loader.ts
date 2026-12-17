import { Flashcard } from '../../types';
import {
  deduplicateFlashcards,
  fisherYatesShuffle,
  isValidFlashcard,
  loadCategoryQuestions,
} from '../initialDecks';
import { NOTIF_13_EXAMS, Notif13AnnexureCode, Notif13ExamBlueprint } from './blueprints';

export type Notif13MockMode = 'full' | 'sprint';

function tagSection(cards: Flashcard[], sectionLabel: string): Flashcard[] {
  return cards.map((card) => ({
    ...card,
    sectionLabel,
  }));
}

function pickUniqueShuffled(
  pool: Flashcard[],
  count: number,
  usedIds: Set<string>,
  sectionLabel?: string
): Flashcard[] {
  const valid = deduplicateFlashcards(pool.filter(isValidFlashcard)).filter(
    (c) => !usedIds.has(c.id)
  );
  const shuffled = fisherYatesShuffle(valid).slice(0, count);
  shuffled.forEach((c) => usedIds.add(c.id));
  return sectionLabel ? tagSection(shuffled, sectionLabel) : shuffled;
}

function takeProportionalSprint(questions: Flashcard[], targetCount = 30): Flashcard[] {
  if (questions.length <= targetCount) {
    return fisherYatesShuffle(questions);
  }
  const bySection = new Map<string, Flashcard[]>();
  questions.forEach((q) => {
    const key = q.sectionLabel || q.categoryId;
    const list = bySection.get(key) || [];
    list.push(q);
    bySection.set(key, list);
  });

  const sections = Array.from(bySection.entries());
  const picked: Flashcard[] = [];
  const usedIds = new Set<string>();

  // Proportional allocation per section
  sections.forEach(([_, items]) => {
    const share = Math.max(1, Math.round((items.length / questions.length) * targetCount));
    const slice = fisherYatesShuffle(items).slice(0, share);
    slice.forEach((c) => {
      if (!usedIds.has(c.id) && picked.length < targetCount) {
        usedIds.add(c.id);
        picked.push(c);
      }
    });
  });

  // Top up or trim to exact targetCount
  if (picked.length < targetCount) {
    const spares = fisherYatesShuffle(questions.filter((q) => !usedIds.has(q.id)));
    for (const q of spares) {
      if (picked.length >= targetCount) break;
      usedIds.add(q.id);
      picked.push(q);
    }
  }

  return picked.slice(0, targetCount);
}

export function getNotif13Blueprint(annexure: Notif13AnnexureCode): Notif13ExamBlueprint {
  return NOTIF_13_EXAMS.find((e) => e.annexure === annexure) || NOTIF_13_EXAMS[0];
}

/**
 * Dynamically loads and builds a randomized, syllabus-accurate CBT question set
 * for any JKSSB Notification No. 13 of 2025 Annexure (A through H).
 */
export async function loadQuestionsForNotif13Exam(
  annexure: Notif13AnnexureCode,
  mode: Notif13MockMode = 'full'
): Promise<Flashcard[]> {
  const usedIds = new Set<string>();
  let fullExam: Flashcard[] = [];

  switch (annexure) {
    case 'A': {
      // Annexure A — AHTO (120 Qs: 30 Computers + 24 GK + 24 English + 24 Reasoning + 18 Quant)
      const [gkPool, engPool, mathPool, csPool, ahtoMod, compMod] = await Promise.all([
        loadCategoryQuestions('general'),
        loadCategoryQuestions('grammar'),
        loadCategoryQuestions('math'),
        loadCategoryQuestions('cs'),
        import('./ahtoReasoningSupplement'),
        import('../questions/competitiveAndSubjectBank'),
      ]);

      const ahtoReasoning = [
        ...compMod.COMPETITIVE_AND_SUBJECT_QUESTIONS.filter(
          (q) => q.sectionLabel === 'Non Verbal Reasoning'
        ),
        ...ahtoMod.AHTO_REASONING_QUANT_QUESTIONS.filter(
          (q) => q.sectionLabel === 'General Intelligence & Reasoning'
        ),
      ];
      const ahtoQuant = ahtoMod.AHTO_REASONING_QUANT_QUESTIONS.filter(
        (q) => q.sectionLabel === 'Quantitative Aptitude'
      );

      const s1 = pickUniqueShuffled(csPool, 30, usedIds, 'Basic Knowledge of Computers');
      const s2 = pickUniqueShuffled(
        gkPool,
        24,
        usedIds,
        'General Awareness with Special Reference to UT of J&K'
      );
      const s3 = pickUniqueShuffled(engPool, 24, usedIds, 'General English & Comprehension');
      const s4 = pickUniqueShuffled(ahtoReasoning, 24, usedIds, 'General Intelligence & Reasoning');
      const s5a = pickUniqueShuffled(ahtoQuant, 8, usedIds, 'Quantitative Aptitude');
      const s5b = pickUniqueShuffled(mathPool, 18 - s5a.length, usedIds, 'Quantitative Aptitude');

      fullExam = [...s1, ...s2, ...s3, ...s4, ...fisherYatesShuffle([...s5a, ...s5b])];
      break;
    }

    case 'B': {
      // Annexure B — Supervisor (Mission Poshan)
      // 120 Qs: 20 GK + 10 English + 10 Reasoning/Arithmetic + 10 Science + 10 Computer + 60 Specialization (Units 1–6)
      const [gkPool, engPool, sciPool, csPool, ahtoMod, poshanMod] = await Promise.all([
        loadCategoryQuestions('general'),
        loadCategoryQuestions('grammar'),
        loadCategoryQuestions('science'),
        loadCategoryQuestions('cs'),
        import('./ahtoReasoningSupplement'),
        import('./poshanSpecialization'),
      ]);

      const s1 = pickUniqueShuffled(gkPool, 20, usedIds, 'General Awareness (UT of J&K Special)');
      const s2 = pickUniqueShuffled(engPool, 10, usedIds, 'General English & Comprehension');
      const s3 = pickUniqueShuffled(
        ahtoMod.AHTO_REASONING_QUANT_QUESTIONS,
        10,
        usedIds,
        'General Intelligence & Reasoning'
      );
      const s4 = pickUniqueShuffled(sciPool, 10, usedIds, 'General Science');
      const s5 = pickUniqueShuffled(csPool, 10, usedIds, 'Computer (Application Based)');

      // Preserve Unit 1–6 grouping while shuffling within each unit
      const units = [
        'Unit 1: Sociology & Social Change',
        'Unit 2: Gender, Development & Mental Health',
        'Unit 3: Human Rights & Social Evils',
        'Unit 4: Social Issues & Development Indicators',
        'Unit 5: Food, Nutrition & Hygiene',
        'Unit 6: Mission Poshan & Welfare Schemes',
      ];
      const specQuestions: Flashcard[] = [];
      for (const unit of units) {
        const unitPool = poshanMod.POSHAN_SPECIALIZATION_QUESTIONS.filter(
          (q) => q.sectionLabel === unit
        );
        specQuestions.push(...pickUniqueShuffled(unitPool, 10, usedIds, unit));
      }

      fullExam = [...s1, ...s2, ...s3, ...s4, ...s5, ...specQuestions];
      break;
    }

    case 'C': {
      // Annexure C — Motor Vehicle Traffic Assistant (60 Qs across 4 module groups)
      const mvtaMod = await import('./mvtaTrafficQuestions');
      const modules = [
        'Motor Vehicles Act (MVA) & Offences',
        'CMVR & Digital Enforcement',
        'Traffic Control, Signs & Road Safety',
        'Vehicle Awareness, Transport Authorities & Fleet',
      ];
      for (const modName of modules) {
        const subset = mvtaMod.MVTA_TRAFFIC_QUESTIONS.filter((q) => q.sectionLabel === modName);
        fullExam.push(...pickUniqueShuffled(subset, subset.length, usedIds, modName));
      }
      break;
    }

    case 'D': {
      // Annexure D — Fitter (90 Qs: 30 Fitter Specialty + 60 Automotive Core)
      const [coreMod, specMod] = await Promise.all([
        import('./automotiveCoreQuestions'),
        import('./transportSpecialties'),
      ]);

      const s1 = pickUniqueShuffled(
        specMod.FITTER_SPECIALTY_QUESTIONS,
        30,
        usedIds,
        'Vehicle Maintenance & Workshop Tools'
      );
      const engines = coreMod.AUTOMOTIVE_CORE_QUESTIONS.filter(
        (q) => q.sectionLabel === 'Automotive Engine Systems'
      );
      const trans = coreMod.AUTOMOTIVE_CORE_QUESTIONS.filter(
        (q) => q.sectionLabel === 'Transmission & Driveline'
      );
      const brakesElec = coreMod.AUTOMOTIVE_CORE_QUESTIONS.filter(
        (q) =>
          q.sectionLabel === 'Brakes, Steering, Suspension & Tyres' ||
          q.sectionLabel === 'Automotive Electrical Systems'
      );

      fullExam = [
        ...s1,
        ...pickUniqueShuffled(engines, engines.length, usedIds, 'Automotive Engine Systems'),
        ...pickUniqueShuffled(trans, trans.length, usedIds, 'Transmission & Driveline'),
        ...pickUniqueShuffled(
          brakesElec,
          brakesElec.length,
          usedIds,
          'Brakes, Steering, Suspension & Electricals'
        ),
      ];
      break;
    }

    case 'E': {
      // Annexure E — Greaser Washer (90 Qs: 35 Greaser Washer Specialty + 55 Automotive Core)
      const [coreMod, specMod] = await Promise.all([
        import('./automotiveCoreQuestions'),
        import('./transportSpecialties'),
      ]);

      const specSections = [
        'Automobile Service, Safety & Engineering Basics',
        'Lubrication Fundamentals & Filters',
        'Driveline Greasing, Fluids, Battery & Tyres',
        'Car Washing & Detailing',
      ];
      for (const sec of specSections) {
        const subset = specMod.GREASER_WASHER_SPECIALTY_QUESTIONS.filter(
          (q) => q.sectionLabel === sec
        );
        fullExam.push(...pickUniqueShuffled(subset, subset.length, usedIds, sec));
      }

      const coreAddon = pickUniqueShuffled(
        coreMod.AUTOMOTIVE_CORE_QUESTIONS,
        55,
        usedIds,
        'Automobile Service, Safety & Engineering Basics'
      );
      fullExam = [...fullExam, ...coreAddon];
      break;
    }

    case 'F': {
      // Annexure F — Mechanic (90 Qs: 35 Mechanic Specialty + 55 Automotive Core)
      const [coreMod, specMod] = await Promise.all([
        import('./automotiveCoreQuestions'),
        import('./transportSpecialties'),
      ]);

      const coreAddon = pickUniqueShuffled(
        coreMod.AUTOMOTIVE_CORE_QUESTIONS,
        55,
        usedIds,
        'Vehicle Maintenance, Driveline & Running Gear'
      );
      const engineSpec = specMod.MECHANIC_SPECIALTY_QUESTIONS.filter(
        (q) => q.sectionLabel === 'Engine Servicing, BS-VI, CRDI & EV Safety'
      );
      const diagSpec = specMod.MECHANIC_SPECIALTY_QUESTIONS.filter(
        (q) => q.sectionLabel === 'Advanced Vehicle Diagnostics & OBD-II'
      );

      fullExam = [
        ...coreAddon,
        ...pickUniqueShuffled(
          engineSpec,
          engineSpec.length,
          usedIds,
          'Engine Servicing, BS-VI, CRDI & EV Safety'
        ),
        ...pickUniqueShuffled(
          diagSpec,
          diagSpec.length,
          usedIds,
          'Advanced Vehicle Diagnostics & OBD-II'
        ),
      ];
      break;
    }

    case 'G': {
      // Annexure G — Stores Officer (90 Qs: 15 Sec A + 53 Sec B + 22 Sec C)
      const [coreMod, specMod] = await Promise.all([
        import('./automotiveCoreQuestions'),
        import('./transportSpecialties'),
      ]);

      const secA = specMod.STORES_OFFICER_SPECIALTY_QUESTIONS.filter(
        (q) => q.sectionLabel === 'Section A: Mechanical & Electrical Engineering Basics'
      );
      const secBSpec = specMod.STORES_OFFICER_SPECIALTY_QUESTIONS.filter(
        (q) => q.sectionLabel === 'Section B: Automotive & New Vehicle Technologies'
      );
      const secC = specMod.STORES_OFFICER_SPECIALTY_QUESTIONS.filter(
        (q) => q.sectionLabel === 'Section C: Store Management, Procurement & Safety'
      );

      const sA = pickUniqueShuffled(
        secA,
        secA.length,
        usedIds,
        'Section A: Mechanical & Electrical Engineering Basics'
      );
      const sB1 = pickUniqueShuffled(
        secBSpec,
        secBSpec.length,
        usedIds,
        'Section B: Automotive & New Vehicle Technologies'
      );
      const sB2 = pickUniqueShuffled(
        coreMod.AUTOMOTIVE_CORE_QUESTIONS,
        45,
        usedIds,
        'Section B: Automotive & New Vehicle Technologies'
      );
      const sC = pickUniqueShuffled(
        secC,
        secC.length,
        usedIds,
        'Section C: Store Management, Procurement & Safety'
      );

      fullExam = [...sA, ...fisherYatesShuffle([...sB1, ...sB2]), ...sC];
      break;
    }

    case 'H': {
      // Annexure H — Upholster (60 Qs across 4 module groups)
      const uphMod = await import('./upholsterQuestions');
      const modules = [
        'Sewing Technology & Industrial Machines',
        'Needles, Threads & Upholstery Materials',
        'Stitches, Seams & Upholstery Fabrication',
        'Automotive Interiors & Upholstery Maintenance',
      ];
      for (const modName of modules) {
        const subset = uphMod.UPHOLSTER_QUESTIONS.filter((q) => q.sectionLabel === modName);
        fullExam.push(...pickUniqueShuffled(subset, subset.length, usedIds, modName));
      }
      break;
    }

    case 'SA': {
      // Stock Assistant (120 Qs: 50 GA & Science + 30 Basic English + 20 Basic Math + 20 Basic Reasoning)
      const [gkPool, sciPool, histPool, caPool, engPool, mathPool, ahtoMod, compMod] =
        await Promise.all([
          loadCategoryQuestions('general'),
          loadCategoryQuestions('science'),
          loadCategoryQuestions('history'),
          loadCategoryQuestions('current_affairs'),
          loadCategoryQuestions('grammar'),
          loadCategoryQuestions('math'),
          import('./ahtoReasoningSupplement'),
          import('../questions/competitiveAndSubjectBank'),
        ]);

      const gaPart = pickUniqueShuffled(
        [...gkPool, ...histPool, ...caPool],
        25,
        usedIds,
        'General Awareness & Science'
      );
      const sciPart = pickUniqueShuffled(sciPool, 25, usedIds, 'General Awareness & Science');
      const s1 = fisherYatesShuffle([...gaPart, ...sciPart]);
      const s2 = pickUniqueShuffled(engPool, 30, usedIds, 'Basic English');

      const stockAptitude = compMod.COMPETITIVE_AND_SUBJECT_QUESTIONS.filter(
        (q) => q.sectionLabel === 'Aptitude'
      );
      const s3a = pickUniqueShuffled(stockAptitude, 6, usedIds, 'Basic Mathematics');
      const s3b = pickUniqueShuffled(mathPool, 20 - s3a.length, usedIds, 'Basic Mathematics');
      const s3 = fisherYatesShuffle([...s3a, ...s3b]);

      const reasoningPool = [
        ...ahtoMod.AHTO_REASONING_QUANT_QUESTIONS.filter(
          (q) => q.sectionLabel === 'General Intelligence & Reasoning'
        ),
        ...compMod.COMPETITIVE_AND_SUBJECT_QUESTIONS.filter(
          (q) => q.sectionLabel === 'Non Verbal Reasoning'
        ),
      ];
      const s4 = pickUniqueShuffled(reasoningPool, 20, usedIds, 'Basic Reasoning');

      fullExam = [...s1, ...s2, ...s3, ...s4];
      break;
    }
  }

  const sanitized = deduplicateFlashcards(fullExam.filter(isValidFlashcard));
  return mode === 'sprint' ? takeProportionalSprint(sanitized, 30) : sanitized;
}
