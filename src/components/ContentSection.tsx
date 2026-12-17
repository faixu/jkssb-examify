import React, { useEffect, useState } from 'react';
import { CategoryId, StudyMode } from '../types';
import { CanonicalSEOResult, getActiveOrigin } from '../utils/seo';
import { TOPIC_SEO_DETAILS } from '../utils/seoDetails';
import {
  AEO_DIRECT_ANSWERS,
  EXAM_COMPARISON_MATRIX,
  getPageContentConfig,
} from '../data/contentConfig';
import {
  KEYWORD_MAP,
  PROGRAMMATIC_QUESTION_ROUTES,
  getProgrammaticRoutesByCategory,
} from '../data/keywordMap';
import { LeadMagnet } from './LeadMagnet';
import { Button } from './Button';

interface ContentSectionProps {
  currentMode: StudyMode;
  selectedCategory: CategoryId | 'all';
  currentSEO: CanonicalSEOResult;
  totalUniqueMcqs?: number;
  onTopicLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, catId: CategoryId | 'all') => void;
  onMockLinkClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onModeLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>, mode: StudyMode) => void;
  onProgrammaticLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => void;
  onLandingPathClick?: (e: React.MouseEvent<HTMLAnchorElement>, path: string) => void;
}

interface CoreSubjectItem {
  title: string;
  catId: CategoryId;
  href: string;
  weightage: string;
  summary: string;
}

const CORE_SUBJECTS_GRID: CoreSubjectItem[] = [
  {
    title: 'General English',
    catId: 'grammar',
    href: '/jkssb-general-english-quiz',
    weightage: '10 – 20 Marks',
    summary: 'Tenses, narration, active/passive voice, articles, prepositions, clauses, idioms, and comprehension.',
  },
  {
    title: 'General Awareness (Special Ref. to J&K UT)',
    catId: 'general',
    href: '/jkssb-general-knowledge-quiz',
    weightage: '30 – 40 Marks',
    summary: 'J&K Reorganisation Act 2019, rivers, lakes, hydropower, history, culture, GI tags, and UT welfare schemes.',
  },
  {
    title: 'Computer Applications',
    catId: 'cs',
    href: '/jkssb-computer-applications-mcq',
    weightage: '10 – 20 Marks',
    summary: 'Hardware, operating systems, MS Word & Excel shortcuts, networking, cybersecurity, and e-governance.',
  },
  {
    title: 'Accountancy & Bookkeeping',
    catId: 'accounting',
    href: '/jkssb-accountancy-mock-test',
    weightage: '30 Marks (FAA)',
    summary: 'Golden rules, double-entry bookkeeping, BRS, trial balance, partnership, GST, and PFMS public accounting.',
  },
  {
    title: 'General Intelligence & Reasoning',
    catId: 'jkpsi',
    href: '/jkpsi-sub-inspector-mock-test',
    weightage: '20 – 25 Marks',
    summary: 'Coding-decoding, number & letter series, syllogisms, blood relations, seating arrangement, and directions.',
  },
  {
    title: 'Quantitative Aptitude',
    catId: 'math',
    href: '/jkssb-mathematics-quiz',
    weightage: '10 – 20 Marks',
    summary: 'Percentages, ratio & proportion, profit & loss, SI/CI, time & work, mensuration, and probability.',
  },
];

const CORE_JKSSB_2026_FAQS: Array<{ q: string; a: string }> = [
  {
    q: 'Are all JKSSB practice MCQs and CBT mock tests on Flashmind Pro free?',
    a: 'Yes. All 6,290+ solved MCQs, subject quizzes, spaced-repetition flashcards, J&K Current Affairs 2026, Cutoff Calculator, Typing Test, and Photo & Signature Resizer are 100% free with no login needed. Timed 120-Q CBT Mock Tests (FAA, Notification 13/2025, AHTO, Stock Assistant) are completely free with quick 1-click Gmail verification.',
  },
  {
    q: 'How is the -0.25 negative marking calculated in JKSSB CBT exams?',
    a: 'In standard 120-mark JKSSB objective examinations, each correct answer awards +1.00 mark, each wrong response deducts 0.25 mark (1/4th penalty), and unattempted questions carry 0 marks. Net Score = (Correct × 1.00) − (Wrong × 0.25). You can also test JKPSI (+2.00 / −0.50) scenarios using our built-in Cutoff Calculator.',
  },
  {
    q: 'Which exams are covered under JKSSB Notification No. 13 of 2025 & Stock Assistant Mocks?',
    a: 'Flashmind Pro includes full 120-question CBT/OMR mock tests for all Notification 13/2025 Annexures (A–H) including Assistant Handloom/Handicrafts Training Officer (AHTO — official syllabus issued, tentative exam date on upcoming JKSSB calendar, 30M Computers, 24M J&K GK, 24M English, 24M Reasoning incl. Non-Verbal, 18M Quant), Supervisor, MVTA, Fitter, Greaser Washer, Mechanic, Stores Officer, Upholster, and the dedicated Stock Assistant (Animal & Sheep Husbandry / Fisheries — 50M GA & Science, 30M English, 20M Math, 20M Reasoning) mock test.',
  },
  {
    q: 'What are the official JKSSB Photograph and Signature upload size guidelines?',
    a: 'For JKSSB online application forms, your Photograph must be JPG/JPEG between 20 KB and 50 KB measuring 3.5 cm (W) × 4.5 cm (H) on a plain white background. Your Signature must be JPG/JPEG between 10 KB and 20 KB measuring 3.5 cm (W) × 1.5 cm (H) in black or blue ink on white paper. Use the Photo & Signature Resizer link in the top navigation bar to resize files instantly.',
  },
  {
    q: 'Does the question bank include J&K UT Special GK and 2026 Current Affairs?',
    a: 'Yes. The question bank features dedicated J&K UT General Awareness modules covering the J&K Reorganisation Act 2019, rivers, lakes, hydropower projects, GI-tagged products, welfare schemes, and regularly updated J&K, National, and International Current Affairs MCQs for 2026.',
  },
  {
    q: 'Can I practice Competitive Aptitude, Verbal/Non-Verbal Reasoning, DI & Computer MCQs on mobile?',
    a: 'Yes. Flashmind Pro includes dedicated Competitive Exams tracks (Aptitude, Verbal Reasoning, Non-Verbal Reasoning, Data Interpretation, Banking Awareness), Subject-Wise GK (State GK, History, Geography, Physics, Chemistry, Biology, Environmental Science), and Computer Fundamentals (Word, Excel, PowerPoint, OS) optimized for mobile and desktop.',
  },
];

export const ContentSection: React.FC<ContentSectionProps> = ({
  currentSEO,
  totalUniqueMcqs,
  onTopicLinkClick,
  onMockLinkClick,
  onModeLinkClick,
  onProgrammaticLinkClick,
  onLandingPathClick,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const activeTopicSEO = currentSEO.topic;
  const activeDetails = TOPIC_SEO_DETAILS[activeTopicSEO.categoryId] || TOPIC_SEO_DETAILS.all;
  const contentConfig = getPageContentConfig(currentSEO.path);
  const programmaticChildren = getProgrammaticRoutesByCategory(activeTopicSEO.categoryId);
  const activeProgrammatic = currentSEO.programmaticRoute;

  const syncedMcqCount =
    totalUniqueMcqs && totalUniqueMcqs > 0 ? totalUniqueMcqs : contentConfig.questionCount;

  const displayedFaqs =
    currentSEO.path === '/'
      ? CORE_JKSSB_2026_FAQS
      : contentConfig.faqs.length >= 6
      ? contentConfig.faqs
      : [
          ...contentConfig.faqs,
          ...CORE_JKSSB_2026_FAQS.filter(
            (core) => !contentConfig.faqs.some((existing) => existing.q === core.q)
          ),
        ].slice(0, 6);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    let targetSchemaEl = document.getElementById('server-seo-schema') as HTMLScriptElement | null;
    if (!targetSchemaEl) {
      targetSchemaEl = document.getElementById('dynamic-quiz-schema') as HTMLScriptElement | null;
    }
    if (!targetSchemaEl) {
      targetSchemaEl = document.createElement('script');
      targetSchemaEl.id = 'dynamic-quiz-schema';
      targetSchemaEl.type = 'application/ld+json';
      document.head.appendChild(targetSchemaEl);
    }

    const origin = getActiveOrigin();

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${origin}/`,
      },
    ];

    if (activeProgrammatic) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: activeProgrammatic.parentTitle,
        item: `${origin}${activeProgrammatic.parentPath}`,
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: activeProgrammatic.subTopic,
        item: currentSEO.canonicalUrl,
      });
    } else if (currentSEO.path !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: currentSEO.h1,
        item: currentSEO.canonicalUrl,
      });
    }

    const structuredSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${origin}/#website`,
          url: `${origin}/`,
          name: 'Flashmind Pro',
          alternateName: ['FlashMind ExamPrep', 'flashmindpro.in'],
          inLanguage: 'en-IN',
          description:
            'Practice free JKSSB CBT mock tests with 6,290+ solved MCQs, -0.25 negative marking analytics, AHTO Notification 13/2025 & Stock Assistant papers, J&K Current Affairs, and photo resizer.',
          potentialAction: {
            '@type': 'SearchAction',
            target: `${origin}/?topic={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
          publisher: {
            '@id': `${origin}/#organization`,
          },
        },
        {
          '@type': 'EducationalOrganization',
          '@id': `${origin}/#organization`,
          name: 'Flashmind Pro',
          url: `${origin}/`,
          logo: `${origin}/assets/aistudio/logo_flashmind_77da4392.png`,
          areaServed: {
            '@type': 'AdministrativeArea',
            name: 'Jammu and Kashmir, India',
          },
          sameAs: [
            'https://t.me/flshmnd',
            'https://t.me/FlashMindQuizBot',
            'https://github.com/faixu/flashmind-quiz-bot',
          ],
        },
        {
          '@type': 'WebApplication',
          '@id': `${origin}/#webapp`,
          name: 'Flashmind Pro JKSSB CBT Simulator',
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'All',
          browserRequirements: 'Requires JavaScript',
          url: currentSEO.canonicalUrl,
          featureList: [
            '120-Question Timed JKSSB CBT Mock Simulator (-0.25 Negative Marking)',
            'Notification No. 13 of 2025 Annexures A–H (AHTO & Stock Assistant) Mock Tests',
            '6,290+ Solved MCQs across 10 Syllabus Subjects & Competitive Tracks',
            '5-Box Leitner Spaced Repetition Flashcards',
            'JKSSB Negative Marking Calculator & 35 WPM Typing Test',
            'JKSSB Photo (20-50 KB) & Signature (10-20 KB) Resizer Utility',
          ],
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
          },
        },
        {
          '@type': 'WebPage',
          '@id': `${currentSEO.canonicalUrl}#webpage`,
          url: currentSEO.canonicalUrl,
          name: currentSEO.title,
          description: currentSEO.description,
          inLanguage: 'en-IN',
          dateModified: contentConfig.lastUpdated,
          isPartOf: { '@id': `${origin}/#website` },
          about: { '@type': 'Thing', name: activeTopicSEO.shortName },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', 'h2', '.key-takeaway', '.aeo-direct-answer'],
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${currentSEO.canonicalUrl}#breadcrumb`,
          itemListElement: breadcrumbItems,
        },
        {
          '@type': 'Course',
          '@id': `${currentSEO.canonicalUrl}#course`,
          name: currentSEO.h1,
          description: activeTopicSEO.intro,
          dateModified: contentConfig.lastUpdated,
          inLanguage: 'en-IN',
          isAccessibleForFree: true,
          provider: {
            '@type': 'EducationalOrganization',
            name: 'Flashmind Pro',
            sameAs: `${origin}/`,
          },
        },
        {
          '@type': 'HowTo',
          '@id': `${origin}/#howto-jkssb-score`,
          name: 'How to Calculate JKSSB Net Score & Prepare Form Uploads (2026)',
          description:
            'Step-by-step method to compute exact net score with -0.25 negative marking and prepare JPG photo/signature uploads for JKSSB CBT & OMR examinations.',
          step: [
            {
              '@type': 'HowToStep',
              position: 1,
              name: 'Count Correct Answers',
              text: 'Multiply total correct responses by +1.00 mark for 120-Q JKSSB exams (FAA, AHTO, Stock Assistant) or by +2.00 marks for 100-Q JKPSI.',
            },
            {
              '@type': 'HowToStep',
              position: 2,
              name: 'Deduct Negative Marking Penalty',
              text: 'Multiply incorrect responses by 0.25 (or 0.50 for JKPSI) and subtract from gross marks. Unattempted questions carry zero penalty.',
            },
            {
              '@type': 'HowToStep',
              position: 3,
              name: 'Resize Exam Form Photo & Signature',
              text: 'Prepare a 20–50 KB JPG Photograph (3.5 × 4.5 cm, white background) and a 10–20 KB JPG Signature (3.5 × 1.5 cm, black/blue ink) before portal upload.',
            },
          ],
        },
        {
          '@type': 'Quiz',
          '@id': `${currentSEO.canonicalUrl}#quiz`,
          name: currentSEO.h1,
          description: currentSEO.description,
          url: currentSEO.canonicalUrl,
          dateModified: contentConfig.lastUpdated,
          learningResourceType: 'Practice problem',
          about: {
            '@type': 'Thing',
            name: activeTopicSEO.shortName,
          },
          assesses: activeTopicSEO.shortName,
          educationalAlignment: [
            {
              '@type': 'AlignmentObject',
              alignmentType: 'educationalSubject',
              targetName: activeTopicSEO.shortName,
            },
            {
              '@type': 'AlignmentObject',
              alignmentType: 'educationalLevel',
              targetName: 'Competitive Examination (Graduate & 12th Standard — J&K)',
            },
          ],
          hasPart: contentConfig.sampleQuestions.slice(0, 20).map((sq, qIdx) => {
            const suggestedAnswers = sq.options
              .filter((opt) => opt !== sq.answer)
              .map((opt) => ({
                '@type': 'Answer',
                text: opt,
              }));

            return {
              '@type': 'Question',
              name: `Question ${qIdx + 1}`,
              eduQuestionType: 'Multiple choice',
              text: sq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: sq.answer,
                answerExplanation: {
                  '@type': 'Comment',
                  text: sq.explanation,
                },
              },
              suggestedAnswer: suggestedAnswers,
            };
          }),
        },
        {
          '@type': 'FAQPage',
          '@id': `${currentSEO.canonicalUrl}#faq`,
          mainEntity: displayedFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        },
      ],
    };

    targetSchemaEl.textContent = JSON.stringify(structuredSchema);
  }, [currentSEO, activeTopicSEO, contentConfig, activeProgrammatic, displayedFaqs]);

  const handleCopyLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(currentSEO.canonicalUrl).catch(() => {});
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    }
  };

  return (
    <div className="container-layout mt-12 border-t border-[#E2E8F0] pt-10">
      <article className="max-w-4xl mx-auto space-y-12">
        {/* About / Overview & Freshness */}
        <section id="about-flashmind" className="ui-card-muted space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] font-mono tabular-nums">
            <span>
              Last updated: <time dateTime={contentConfig.lastUpdated}>{contentConfig.lastUpdated}</time> ·{' '}
              {syncedMcqCount.toLocaleString()} Verified Solved MCQs
            </span>
            <Button variant="ghost" onClick={handleCopyLink} className="py-1 px-2.5 text-xs">
              {copiedUrl ? 'Link Copied' : 'Copy Page Link'}
            </Button>
          </div>
          <p className="key-takeaway text-sm text-[#0F172A] leading-relaxed m-0">
            {contentConfig.keyTakeaway}
          </p>

          {activeProgrammatic && (
            <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center gap-3 text-xs">
              <span className="text-[#475569] font-medium">Parent Subject:</span>
              <a
                href={activeProgrammatic.parentPath}
                onClick={(e) => onTopicLinkClick(e, activeProgrammatic.categoryId)}
                className="ui-link font-semibold"
              >
                {activeProgrammatic.parentTitle}
              </a>
              <span className="text-[#94A3B8]">·</span>
              <span className="text-[#475569] font-medium">Related Sub-Topics:</span>
              {activeProgrammatic.relatedSlugs.map((relSlug) => {
                const rel = PROGRAMMATIC_QUESTION_ROUTES[relSlug];
                if (!rel) return null;
                return (
                  <a
                    key={rel.slug}
                    href={rel.path}
                    onClick={(e) => onProgrammaticLinkClick && onProgrammaticLinkClick(e, rel.slug)}
                    className="ui-link"
                  >
                    {rel.subTopic}
                  </a>
                );
              })}
            </div>
          )}
        </section>

        {/* 1. JKSSB 2026 Exam Pattern & Marking Scheme */}
        <section id="syllabus-section" className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
              JKSSB 2026 Exam Pattern &amp; Marking Scheme
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {contentConfig.markingSchemeSummary}
            </p>
          </div>

          {/* Core CBT Marking Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                Total Questions
              </div>
              <div className="text-lg font-bold text-[#0F172A] mt-0.5 tabular-nums">
                120 MCQs
              </div>
            </div>
            <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                Exam Duration
              </div>
              <div className="text-lg font-bold text-[#0F172A] mt-0.5 tabular-nums">
                120 Minutes
              </div>
            </div>
            <div className="rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                Correct Answer
              </div>
              <div className="text-lg font-bold text-[#15803D] mt-0.5 tabular-nums">
                +1.00 Mark
              </div>
            </div>
            <div className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#B91C1C]">
                Negative Marking
              </div>
              <div className="text-lg font-bold text-[#B91C1C] mt-0.5 tabular-nums">
                −0.25 Mark
              </div>
            </div>
          </div>

          {/* Detailed Section-Wise Exam Table */}
          <div className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] overflow-x-auto">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>Exam Section</th>
                  <th>Questions</th>
                  <th>Maximum Marks</th>
                  <th>Time Allocation</th>
                </tr>
              </thead>
              <tbody>
                {contentConfig.examPatternTable.map((row, idx) => (
                  <tr key={idx}>
                    <td className="font-medium text-[#0F172A]">{row.section}</td>
                    <td className="font-mono tabular-nums text-[#0F172A]">{row.questions}</td>
                    <td className="font-mono tabular-nums text-[#0F172A]">{row.marks}</td>
                    <td className="text-[#475569]">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* AEO Direct Answer Capsules & Multi-Exam Pattern Matrix */}
        <section aria-labelledby="aeo-heading" className="space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] m-0">
              Quick Reference · Advt No. 13/2025, FAA, Stock Assistant &amp; JKPSI
            </p>
            <h2 id="aeo-heading" className="text-xl font-bold text-[#0F172A] tracking-tight m-0">
              JKSSB Exam Facts &amp; Official Syllabus Comparison (2026)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {AEO_DIRECT_ANSWERS.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#F9FAFB] border border-[#E2E8F0] rounded-xl p-4 space-y-2"
              >
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#059669]">
                  {item.citationLabel}
                </span>
                <h3 className="text-sm font-bold text-[#0F172A] leading-snug m-0">
                  {item.question}
                </h3>
                <p className="aeo-direct-answer text-xs text-[#334155] leading-relaxed m-0">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] overflow-x-auto">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>JKSSB Exam</th>
                  <th>Notification / Dept.</th>
                  <th>Pattern &amp; Penalty</th>
                  <th>High-Weightage Sections</th>
                  <th>Mock Series</th>
                </tr>
              </thead>
              <tbody>
                {EXAM_COMPARISON_MATRIX.map((row) => (
                  <tr key={row.examName}>
                    <td className="font-semibold text-[#0F172A]">{row.examName}</td>
                    <td className="text-xs text-[#475569]">
                      <div className="font-medium text-[#0F172A]">{row.notification}</div>
                      <div>{row.department}</div>
                    </td>
                    <td className="font-mono text-xs text-[#0F172A]">
                      <div>{row.marksAndTime}</div>
                      <div className="text-[#64748B]">{row.negativeMarking}</div>
                    </td>
                    <td className="text-xs text-[#334155]">{row.highestWeightageSections}</td>
                    <td>
                      <a
                        href={row.practicePath}
                        onClick={(e) => {
                          if (row.practicePath === '/jkssb-faa-mock-test') {
                            onMockLinkClick(e);
                          } else if (row.practicePath === '/jkpsi-sub-inspector-mock-test') {
                            onTopicLinkClick(e, 'jkpsi');
                          } else if (onLandingPathClick) {
                            onLandingPathClick(e, row.practicePath);
                          }
                        }}
                        className="ui-link text-xs whitespace-nowrap font-semibold"
                      >
                        Practice CBT →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. Subjects Covered in Our Free JKSSB Question Bank */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
              Subjects Covered in Our Free JKSSB Question Bank
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Every question in our {syncedMcqCount.toLocaleString()}-MCQ bank is mapped directly to official JKSSB CBT and OMR syllabi across all six core exam subjects:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_SUBJECTS_GRID.map((subj) => (
              <a
                key={subj.catId}
                href={subj.href}
                onClick={(e) => {
                  onTopicLinkClick(e, subj.catId);
                  if (typeof window !== 'undefined') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="group rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0F172A] p-4 flex flex-col justify-between gap-3 transition no-underline"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#0F172A] transition-colors">
                      {subj.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed m-0">
                    {subj.summary}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-mono text-[#475569] tabular-nums">{subj.weightage}</span>
                  <span className="font-semibold text-[#0F172A] group-hover:underline">
                    Practice MCQs →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 3. Frequently Asked Questions (JKSSB 2026) — 6 Collapsible Native Details/Summary Items */}
        <section id="jkssb-faq" className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
              Frequently Asked Questions (JKSSB 2026)
            </h2>
            <p className="text-sm text-[#475569]">
              Quick answers on free mock tests, −0.25 negative marking, Notification 13/2025, and form photo upload rules.
            </p>
          </div>

          <div className="space-y-2.5">
            {displayedFaqs.map((faq, idx) => (
              <details key={idx} className="faq-item" open={idx === 0}>
                <summary>{faq.q}</summary>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed m-0">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* 4. Sample Questions (SSR'd Solved Practice Bank) */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
              Solved Sample Questions ({activeTopicSEO.shortName})
            </h2>
            <p className="text-sm text-[#475569]">
              Review {contentConfig.sampleQuestions.length} verified JKSSB multiple-choice questions with step-by-step explanations:
            </p>
          </div>
          <div className="space-y-3">
            {contentConfig.sampleQuestions.slice(0, 3).map((sq, idx) => (
              <div key={idx} className="ui-card space-y-3">
                <h3 className="text-sm font-semibold text-[#0F172A] leading-relaxed">
                  Q{idx + 1}. {sq.question}
                </h3>
                <ol className="space-y-1.5 text-sm list-none p-0 m-0">
                  {sq.options.map((opt, oIdx) => {
                    const isAnswer = opt === sq.answer;
                    return (
                      <li
                        key={oIdx}
                        className={`px-3 py-2 rounded-lg border text-xs ${
                          isAnswer
                            ? 'border-[#15803D] bg-[#F0FDF4] text-[#14532D] font-semibold'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                        }`}
                      >
                        <span className="font-mono mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                        {opt}
                        {isAnswer && (
                          <span className="ml-2 text-[11px] font-semibold text-[#15803D]">
                            (Correct)
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>
                <details className="pt-2 border-t border-[#E2E8F0] text-xs text-[#475569]" open={idx < 2}>
                  <summary className="cursor-pointer font-semibold text-[#0F172A] hover:underline">
                    View Explanation (Answer: {sq.answer})
                  </summary>
                  <p className="mt-2 leading-relaxed text-[#0F172A]">{sq.explanation}</p>
                </details>
              </div>
            ))}

            {contentConfig.sampleQuestions.length > 3 && (
              <details className="faq-item">
                <summary>
                  Show Remaining {contentConfig.sampleQuestions.length - 3} Solved Sample Questions (Q4–Q{contentConfig.sampleQuestions.length})
                </summary>
                <div className="mt-4 space-y-3">
                  {contentConfig.sampleQuestions.slice(3).map((sq, offsetIdx) => {
                    const idx = offsetIdx + 3;
                    return (
                      <div key={idx} className="ui-card space-y-3">
                        <h3 className="text-sm font-semibold text-[#0F172A] leading-relaxed">
                          Q{idx + 1}. {sq.question}
                        </h3>
                        <ol className="space-y-1.5 text-sm list-none p-0 m-0">
                          {sq.options.map((opt, oIdx) => {
                            const isAnswer = opt === sq.answer;
                            return (
                              <li
                                key={oIdx}
                                className={`px-3 py-2 rounded-lg border text-xs ${
                                  isAnswer
                                    ? 'border-[#15803D] bg-[#F0FDF4] text-[#14532D] font-semibold'
                                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                                }`}
                              >
                                <span className="font-mono mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                                {opt}
                                {isAnswer && (
                                  <span className="ml-2 text-[11px] font-semibold text-[#15803D]">
                                    (Correct)
                                  </span>
                                )}
                              </li>
                            );
                          })}
                        </ol>
                        <details className="pt-2 border-t border-[#E2E8F0] text-xs text-[#475569]">
                          <summary className="cursor-pointer font-semibold text-[#0F172A] hover:underline">
                            View Explanation (Answer: {sq.answer})
                          </summary>
                          <p className="mt-2 leading-relaxed text-[#0F172A]">{sq.explanation}</p>
                        </details>
                      </div>
                    );
                  })}
                </div>
              </details>
            )}
          </div>
        </section>

        {/* 5. Previous Year Papers */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
            Previous Year Papers &amp; Official Syllabi
          </h2>
          <p className="text-sm text-[#475569]">
            Download official JKSSB question papers and syllabus notifications in PDF format:
          </p>
          <div className="space-y-3">
            {contentConfig.pyqLinks.map((pdf, idx) => (
              <div
                key={idx}
                className="ui-card flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#475569] tabular-nums">
                    {pdf.exam} · {pdf.year} · {pdf.fileSize}
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">{pdf.title}</h3>
                </div>
                <a
                  href={pdf.pdfUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost shrink-0 text-xs"
                >
                  Download PDF
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Preparation Strategy & Subject Weightage */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
            Preparation Strategy &amp; Syllabus Weightage
          </h2>
          <div className="space-y-3 text-sm text-[#0F172A] leading-relaxed">
            {contentConfig.preparationStrategy.map((para, idx) => (
              <p key={idx} className="ui-card-muted m-0">
                {para}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {contentConfig.subjectWeightage.map((sw, idx) => (
              <div key={idx} className="ui-card space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#0F172A]">{sw.subject}</h3>
                  <span className="text-xs font-semibold text-[#0F172A] font-mono tabular-nums">
                    {sw.marks}
                  </span>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed m-0">{sw.highYieldTopics}</p>
              </div>
            ))}
          </div>

          <div className="ui-card-muted space-y-2">
            <h3 className="text-sm font-semibold text-[#0F172A]">
              Key Syllabus Clauses ({activeTopicSEO.shortName})
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#475569]">
              {activeDetails.syllabusTopics.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Sub-Topic Practice Pages & All Modules Directory */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="ui-card space-y-3">
            <h2 className="text-base font-bold text-[#0F172A]">
              Sub-Topic Practice Pages ({activeTopicSEO.shortName})
            </h2>
            <ul className="space-y-1.5 list-none p-0 m-0 text-xs">
              {programmaticChildren.map((prog) => (
                <li key={prog.slug}>
                  <a
                    href={prog.path}
                    onClick={(e) => onProgrammaticLinkClick && onProgrammaticLinkClick(e, prog.slug)}
                    className="ui-link block py-0.5"
                  >
                    {prog.subTopic}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="ui-card space-y-3">
            <h2 className="text-base font-bold text-[#0F172A]">All JKSSB Practice Modules</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 list-none p-0 m-0 text-xs">
              {Object.values(KEYWORD_MAP).map((entry) => (
                <li key={entry.path}>
                  <a
                    href={entry.path}
                    onClick={(e) => {
                      if (
                        (entry.path === '/jkssb-ahto-mock-test' ||
                          entry.path === '/jkssb-stock-assistant-mock-test' ||
                          entry.path === '/jkssb-notification-13-2025-mock-test' ||
                          entry.path === '/jkssb-reasoning-aptitude-di-mcq') &&
                        onLandingPathClick
                      ) {
                        onLandingPathClick(e, entry.path);
                      } else if (entry.path === '/jkssb-faa-mock-test') {
                        onMockLinkClick(e);
                      } else if (entry.path === '/current-affairs' && onModeLinkClick) {
                        onModeLinkClick(e, 'current_affairs');
                      } else if (entry.path === '/flashcards' && onModeLinkClick) {
                        onModeLinkClick(e, 'flip');
                      } else if (entry.path === '/jkssb-negative-marking-calculator' && onModeLinkClick) {
                        onModeLinkClick(e, 'calculator');
                      } else if (entry.path === '/jkssb-typing-test' && onModeLinkClick) {
                        onModeLinkClick(e, 'typing');
                      } else if (entry.path === '/jkssb-photo-signature-resizer' && onModeLinkClick) {
                        onModeLinkClick(e, 'photo_resizer');
                      } else if (entry.path === '/') {
                        onTopicLinkClick(e, 'all');
                      } else if (entry.path === '/jkssb-general-knowledge-quiz') {
                        onTopicLinkClick(e, 'general');
                      } else if (entry.path === '/jkssb-accountancy-mock-test') {
                        onTopicLinkClick(e, 'accounting');
                      } else if (entry.path === '/jkssb-computer-applications-mcq') {
                        onTopicLinkClick(e, 'cs');
                      } else if (entry.path === '/jkssb-general-science-quiz') {
                        onTopicLinkClick(e, 'science');
                      } else if (entry.path === '/jkssb-general-english-quiz') {
                        onTopicLinkClick(e, 'grammar');
                      } else if (entry.path === '/jkssb-statistics-quiz') {
                        onTopicLinkClick(e, 'statistics');
                      } else if (entry.path === '/jkssb-mathematics-quiz') {
                        onTopicLinkClick(e, 'math');
                      } else if (entry.path === '/jkssb-economics-quiz') {
                        onTopicLinkClick(e, 'economics');
                      } else if (entry.path === '/jkssb-modern-history-quiz') {
                        onTopicLinkClick(e, 'history');
                      } else if (entry.path === '/jkssb-current-affairs-quiz') {
                        onTopicLinkClick(e, 'current_affairs');
                      } else if (entry.path === '/jkpsi-sub-inspector-mock-test') {
                        onTopicLinkClick(e, 'jkpsi');
                      }
                    }}
                    className="ui-link block py-0.5"
                  >
                    {entry.primary}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Lead Magnet Aside */}
        <LeadMagnet leadMagnet={contentConfig.leadMagnet} />
      </article>
    </div>
  );
};
