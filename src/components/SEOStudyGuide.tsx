import React, { useState, useEffect } from 'react';
import { CategoryId, StudyMode } from '../types';
import { CanonicalSEOResult, SITE_ORIGIN } from '../utils/seo';
import { TOPIC_SEO_DETAILS } from '../utils/seoDetails';
import { getPageContentConfig } from '../data/contentConfig';
import {
  KEYWORD_MAP,
  PROGRAMMATIC_QUESTION_ROUTES,
  getProgrammaticRoutesByCategory,
} from '../data/keywordMap';
import {
  BookOpen,
  CheckCircle2,
  ArrowRight,
  FileText,
  Share2,
  Copy,
  Check,
  Code2,
  ExternalLink,
  Download,
  HelpCircle,
  Calendar,
  Award,
  Layers,
  Target,
  Sparkles,
} from 'lucide-react';

interface SEOStudyGuideProps {
  currentMode: StudyMode;
  selectedCategory: CategoryId | 'all';
  currentSEO: CanonicalSEOResult;
  onTopicLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, catId: CategoryId | 'all') => void;
  onMockLinkClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onProgrammaticLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => void;
}

export const SEOStudyGuide: React.FC<SEOStudyGuideProps> = ({
  currentMode,
  selectedCategory,
  currentSEO,
  onTopicLinkClick,
  onMockLinkClick,
  onProgrammaticLinkClick,
}) => {
  const [copiedSnippetType, setCopiedSnippetType] = useState<'url' | 'embed' | 'backlink' | null>(null);
  const [showAllQuestions, setShowAllQuestions] = useState<boolean>(false);

  const activeTopicSEO = currentSEO.topic;
  const activeDetails = TOPIC_SEO_DETAILS[activeTopicSEO.categoryId] || TOPIC_SEO_DETAILS.all;
  const contentConfig = getPageContentConfig(currentSEO.path);
  const programmaticChildren = getProgrammaticRoutesByCategory(activeTopicSEO.categoryId);
  const activeProgrammatic = currentSEO.programmaticRoute;

  // Synchronize complete Schema.org @graph (WebPage+Speakable, BreadcrumbList, Course, Quiz [20 Qs], FAQPage [8 Qs])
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

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_ORIGIN}/`,
      },
    ];

    if (activeProgrammatic) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: activeProgrammatic.parentTitle,
        item: `${SITE_ORIGIN}${activeProgrammatic.parentPath}`,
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
          '@type': 'WebPage',
          '@id': `${currentSEO.canonicalUrl}#webpage`,
          url: currentSEO.canonicalUrl,
          name: currentSEO.title,
          description: currentSEO.description,
          dateModified: contentConfig.lastUpdated,
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', 'h2', '.key-takeaway'],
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
          provider: {
            '@type': 'Organization',
            name: 'FlashMind Quiz & Flashcards',
            sameAs: `${SITE_ORIGIN}/`,
          },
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
              targetName: 'Competitive Examination (Graduate & 12th Standard)',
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
          mainEntity: contentConfig.faqs.map((faq) => ({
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
  }, [currentSEO, activeTopicSEO, contentConfig, activeProgrammatic]);

  const shareUrlEncoded = encodeURIComponent(currentSEO.canonicalUrl);
  const shareTextEncoded = encodeURIComponent(
    `${currentSEO.h1} — Revise Smarter. Retain Longer. Score Higher. Practice free JKSSB mock test & 6,290+ solved MCQs:`
  );
  const embedIframeCode = `<iframe src="${currentSEO.canonicalUrl}" width="100%" height="680" style="border:1px solid #e2e8f0;border-radius:16px;" title="${currentSEO.title}" loading="lazy"></iframe>`;
  const backlinkHtmlCode = `<a href="${currentSEO.canonicalUrl}" target="_blank" rel="noopener">${currentSEO.h1} — Free JKSSB Practice Portal</a>`;

  const handleCopySnippet = (type: 'url' | 'embed' | 'backlink', text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
      setCopiedSnippetType(type);
      setTimeout(() => setCopiedSnippetType(null), 2500);
    }
  };

  const displayedQuestions = showAllQuestions
    ? contentConfig.sampleQuestions
    : contentConfig.sampleQuestions.slice(0, 10);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 mt-12 pt-8 border-t border-slate-200 space-y-8 text-slate-900">
      {/* 1. Visible Freshness Signal + Key Takeaway Summary (Speakable CSS Selector) */}
      <section className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 text-white border border-indigo-500/30 shadow-md space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 font-semibold">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              Last updated: <time dateTime={contentConfig.lastUpdated}>{contentConfig.lastUpdated}</time> |{' '}
              {contentConfig.questionCount.toLocaleString()}+ Verified Questions
            </span>
          </div>
          <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-lg">
            Primary Focus: {KEYWORD_MAP[currentSEO.path]?.primary || activeProgrammatic?.primary || 'JKSSB Mock Test Free'}
          </span>
        </div>
        <h2 className="text-base sm:text-lg font-extrabold text-white tracking-tight">
          {currentSEO.h1} — Complete 2026 Study Guide &amp; Solved Question Bank
        </h2>
        <p className="key-takeaway text-xs sm:text-sm text-slate-200 leading-relaxed">
          {contentConfig.keyTakeaway}
        </p>

        {/* Programmatic Parent + 3 Related Links Bar when on /questions/:slug */}
        {activeProgrammatic && (
          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold">Parent Hub:</span>
            <a
              href={activeProgrammatic.parentPath}
              onClick={(e) => onTopicLinkClick(e, activeProgrammatic.categoryId)}
              className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
            >
              ← {activeProgrammatic.parentTitle}
            </a>
            <span className="text-slate-400 font-semibold ml-2">Related Sub-Topics:</span>
            {activeProgrammatic.relatedSlugs.map((relSlug) => {
              const rel = PROGRAMMATIC_QUESTION_ROUTES[relSlug];
              if (!rel) return null;
              return (
                <a
                  key={rel.slug}
                  href={rel.path}
                  onClick={(e) => onProgrammaticLinkClick && onProgrammaticLinkClick(e, rel.slug)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-indigo-200 font-medium transition"
                >
                  {rel.subTopic}
                </a>
              );
            })}
          </div>
        )}
      </section>

      {/* 2. Official Exam Pattern & Marking Scheme Table */}
      <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2 text-indigo-600">
            <Award className="w-4 h-4" />
            <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
              Official JKSSB Exam Pattern &amp; Negative Marking Scheme (2026)
            </h2>
          </div>
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
            {contentConfig.markingSchemeSummary}
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="py-2.5 px-3 font-bold">Section / Subject Name</th>
                <th className="py-2.5 px-3 font-bold text-center">No. of Questions</th>
                <th className="py-2.5 px-3 font-bold text-center">Maximum Marks</th>
                <th className="py-2.5 px-3 font-bold text-right">Exam Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {contentConfig.examPatternTable.map((row, idx) => {
                const isTotalRow = idx === contentConfig.examPatternTable.length - 1;
                return (
                  <tr
                    key={idx}
                    className={
                      isTotalRow
                        ? 'bg-indigo-50/90 font-extrabold text-indigo-950'
                        : idx % 2 === 0
                        ? 'bg-white text-slate-800'
                        : 'bg-slate-50/70 text-slate-800'
                    }
                  >
                    <td className="py-2.5 px-3">{row.section}</td>
                    <td className="py-2.5 px-3 text-center font-mono">{row.questions}</td>
                    <td className="py-2.5 px-3 text-center font-mono">{row.marks}</td>
                    <td className="py-2.5 px-3 text-right">{row.time}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Syllabus Covered & Key Study Notes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-indigo-600">
            <BookOpen className="w-4 h-4" />
            <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
              Syllabus Covered: {activeTopicSEO.shortName}
            </h2>
          </div>
          <p className="text-xs text-[#475569]">
            Official JKSSB General Line, Graduate Level, FAA, JKPSI, Junior Assistant &amp; Patwari syllabus clauses tested in this module:
          </p>
          <ul className="space-y-2 text-xs text-[#1E293B]">
            {activeDetails.syllabusTopics.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-amber-600">
            <FileText className="w-4 h-4" />
            <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
              Key Study Notes &amp; Exam Revision Highlights
            </h2>
          </div>
          <ul className="space-y-2.5 text-xs text-[#1E293B]">
            {activeDetails.studyNotes.map((note, idx) => (
              <li key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed text-[#334155]">
                {note}
              </li>
            ))}
          </ul>
          <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-[11px] text-[#312E81]">
            <strong className="text-indigo-700">Negative Marking Alert:</strong> Every correct MCQ awards{' '}
            <span className="text-emerald-700 font-semibold">+1.00 mark</span> (+2.00 in JKPSI), while each incorrect answer deducts{' '}
            <span className="text-rose-700 font-semibold">-0.25 marks</span> (-0.50 in JKPSI). Unattempted questions carry zero penalty.
          </div>
        </section>
      </div>

      {/* 4. 10–20 Solved Sample Questions with <details> Explanations (SSR & Rich Snippet Aligned) */}
      <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
              Solved Sample Questions &amp; Answer Key ({activeTopicSEO.shortName})
            </h2>
            <p className="text-xs text-[#475569] mt-0.5">
              Practice {contentConfig.sampleQuestions.length} real JKSSB multiple-choice questions with options, verified answers, and detailed explanations:
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAllQuestions((prev) => !prev)}
            className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-bold transition cursor-pointer self-start sm:self-auto"
          >
            {showAllQuestions
              ? 'Show Top 10 Questions'
              : `View All ${contentConfig.sampleQuestions.length} Solved Questions`}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayedQuestions.map((sq, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3 shadow-xs"
            >
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#0F172A] leading-snug">
                  Q{idx + 1}. {sq.question}
                </h3>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] list-none pl-0">
                  {sq.options.map((opt, oIdx) => (
                    <li
                      key={oIdx}
                      className={`px-2.5 py-1.5 rounded-lg border ${
                        opt === sq.answer
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className="font-bold mr-1">{String.fromCharCode(65 + oIdx)}.</span>
                      {opt}
                    </li>
                  ))}
                </ol>
              </div>
              <details className="pt-2 border-t border-slate-200 text-[11px] text-[#334155] group" open={idx < 4}>
                <summary className="cursor-pointer font-bold text-indigo-700 hover:text-indigo-900 select-none flex items-center justify-between">
                  <span>View Answer &amp; Explanation</span>
                  <span className="text-[10px] font-semibold text-emerald-700">Correct: {sq.answer}</span>
                </summary>
                <div className="mt-2 p-2.5 rounded-lg bg-white border border-slate-200/80 leading-relaxed">
                  <p className="font-bold text-emerald-700 mb-1">Correct Answer: {sq.answer}</p>
                  <p>{sq.explanation}</p>
                </div>
              </details>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Previous Year Question Papers (PYQs) & Printable Lead Magnet PDF Download */}
      <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-5">
        <div className="flex items-center gap-2 text-emerald-700">
          <Download className="w-4 h-4" />
          <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
            Previous Year Question Papers (PYQs) &amp; Official Syllabus PDF Downloads
          </h2>
        </div>
        <p className="text-xs text-[#475569]">
          Download authentic JKSSB solved question papers, official exam notifications, and printable practice booklets in PDF format:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {contentConfig.pyqLinks.map((pdf, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                  <span>{pdf.exam}</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200">{pdf.year}</span>
                </div>
                <h3 className="text-xs font-extrabold text-slate-900 leading-snug">{pdf.title}</h3>
              </div>
              <div className="pt-2 flex items-center justify-between border-t border-slate-200">
                <span className="text-[11px] font-mono text-slate-500">{pdf.fileSize}</span>
                <a
                  href={pdf.pdfUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Lead Magnet Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 text-white border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              {contentConfig.leadMagnet.badge}
            </span>
            <h3 className="text-sm sm:text-base font-extrabold text-white">
              {contentConfig.leadMagnet.title}
            </h3>
            <p className="text-xs text-slate-300 max-w-2xl">{contentConfig.leadMagnet.subtitle}</p>
          </div>
          <a
            href={contentConfig.leadMagnet.pdfUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs inline-flex items-center gap-2 shrink-0 shadow-md transition"
          >
            <Download className="w-4 h-4" />
            <span>{contentConfig.leadMagnet.ctaLabel}</span>
          </a>
        </div>
      </section>

      {/* 6. Topper-Recommended 5-Paragraph Preparation Strategy */}
      <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-600">
          <Target className="w-4 h-4" />
          <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
            Topper-Recommended JKSSB Preparation Strategy &amp; Study Blueprint (2026)
          </h2>
        </div>
        <div className="space-y-3.5 text-xs sm:text-[13px] text-[#334155] leading-relaxed">
          {contentConfig.preparationStrategy.map((para, idx) => (
            <p key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90">
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* 7. Subject-Wise Weightage & High-Yield Topics */}
      <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-600">
          <Layers className="w-4 h-4" />
          <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
            Subject-Wise Weightage &amp; High-Yield Topics for JKSSB Exams
          </h2>
        </div>
        <p className="text-xs text-[#475569]">
          Prioritize these high-frequency chapters across all 8 official JKSSB syllabus pillars to maximize your net score:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {contentConfig.subjectWeightage.map((sw, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold text-[#0F172A]">{sw.subject}</h3>
                <span className="px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-[10px] font-bold text-indigo-700 shrink-0">
                  {sw.marks}
                </span>
              </div>
              <p className="text-[11px] text-[#475569] leading-relaxed">{sw.highYieldTopics}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. 8-Question FAQ Section with Schema.org Alignment */}
      <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-600">
          <HelpCircle className="w-4 h-4" />
          <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
            Frequently Asked Questions (FAQs) — {activeTopicSEO.shortName}
          </h2>
        </div>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {contentConfig.faqs.map((faq, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <dt className="text-xs font-extrabold text-[#0F172A] leading-snug">
                Q{idx + 1}. {faq.q}
              </dt>
              <dd className="text-[11px] text-[#334155] leading-relaxed">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 9. Programmatic SEO Sub-Topic Directory (/questions/[category]-[subcategory]) */}
      <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
            Topic-Wise &amp; Sub-Topic Practice Pages ({activeTopicSEO.shortName})
          </h2>
          <span className="text-[11px] font-semibold text-indigo-600">
            {programmaticChildren.length} Syllabus Sub-Topics
          </span>
        </div>
        <p className="text-xs text-[#475569]">
          Drill specificJKSSB syllabus clauses with 20+ solved questions per sub-topic:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {programmaticChildren.map((prog) => (
            <a
              key={prog.slug}
              href={prog.path}
              onClick={(e) => onProgrammaticLinkClick && onProgrammaticLinkClick(e, prog.slug)}
              className={`p-2.5 rounded-xl border text-left transition flex items-center justify-between gap-2 group ${
                activeProgrammatic?.slug === prog.slug
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40'
              }`}
            >
              <div className="min-w-0">
                <div
                  className={`text-[11px] font-bold truncate ${
                    activeProgrammatic?.slug === prog.slug ? 'text-white' : 'text-slate-900 group-hover:text-indigo-700'
                  }`}
                >
                  {prog.subTopic}
                </div>
                <div
                  className={`text-[10px] truncate ${
                    activeProgrammatic?.slug === prog.slug ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {prog.subjectName}
                </div>
              </div>
              <ArrowRight
                className={`w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform ${
                  activeProgrammatic?.slug === prog.slug ? 'text-white' : 'text-indigo-600'
                }`}
              />
            </a>
          ))}
        </div>
      </section>

      {/* 10. All 17 Main JKSSB Hub Pages (Internal Linking Architecture) */}
      <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
        <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
          Explore All 17 Official JKSSB Mock Tests, Subject Quizzes &amp; Exam Tools
        </h2>
        <p className="text-xs text-[#475569]">
          Navigate directly to any JKSSB subject hub, full-length CBT simulator, or exam utility below:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {Object.values(KEYWORD_MAP).map((entry) => {
            const isActive = currentSEO.path === entry.path;
            return (
              <a
                key={entry.path}
                href={entry.path}
                onClick={(e) => {
                  if (entry.path === '/jkssb-faa-mock-test') {
                    onMockLinkClick(e);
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
                className={`p-3 rounded-xl border text-left transition flex items-center justify-between gap-2 group ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-400 hover:bg-slate-100'
                }`}
              >
                <div className="min-w-0">
                  <div className={`text-xs font-bold truncate ${isActive ? 'text-white' : 'text-indigo-700'}`}>
                    {entry.primary}
                  </div>
                  <div className={`text-[10px] truncate mt-0.5 ${isActive ? 'text-indigo-100' : 'text-[#475569]'}`}>
                    {entry.h1}
                  </div>
                </div>
                <ArrowRight
                  className={`w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform ${
                    isActive ? 'text-white' : 'text-indigo-600'
                  }`}
                />
              </a>
            );
          })}
        </div>
      </section>

      {/* 11. Community Sharing & Educational Partner Embeds */}
      <section className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-indigo-600">
              <Share2 className="w-4 h-4" />
              <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                Share Free JKSSB Test Module &amp; Educator Embeds
              </h2>
            </div>
            <p className="text-xs text-[#475569] mt-0.5">
              Share this free {activeTopicSEO.shortName} practice module with JKSSB study groups on Telegram, WhatsApp &amp; Reddit, or embed it on your educational blog:
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={`https://api.whatsapp.com/send?text=${shareTextEncoded}%20${shareUrlEncoded}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold inline-flex items-center gap-1.5 transition min-h-[38px]"
            >
              <span>WhatsApp</span>
              <ExternalLink className="w-3 h-3 text-emerald-600" />
            </a>
            <a
              href={`https://t.me/share/url?url=${shareUrlEncoded}&text=${shareTextEncoded}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-300 text-sky-800 text-xs font-bold inline-flex items-center gap-1.5 transition min-h-[38px]"
            >
              <span>Telegram</span>
              <ExternalLink className="w-3 h-3 text-sky-600" />
            </a>
            <a
              href={`https://www.reddit.com/submit?url=${shareUrlEncoded}&title=${encodeURIComponent(currentSEO.h1)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-300 text-orange-800 text-xs font-bold inline-flex items-center gap-1.5 transition min-h-[38px]"
            >
              <span>Reddit</span>
              <ExternalLink className="w-3 h-3 text-orange-600" />
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${shareUrlEncoded}&text=${shareTextEncoded}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 transition min-h-[38px]"
            >
              <span>Post on X</span>
              <ExternalLink className="w-3 h-3 text-slate-600" />
            </a>
            <button
              type="button"
              onClick={() => handleCopySnippet('url', currentSEO.canonicalUrl)}
              className="px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer min-h-[38px]"
            >
              {copiedSnippetType === 'url' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Link Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Copy Direct URL</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-[#0F172A] flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-indigo-600" />
                Embed Interactive Quiz Widget (For Study Blogs)
              </span>
              <button
                type="button"
                onClick={() => handleCopySnippet('embed', embedIframeCode)}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold text-indigo-700 inline-flex items-center gap-1 cursor-pointer transition"
              >
                {copiedSnippetType === 'embed' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-indigo-600" />
                    <span>Copy Embed</span>
                  </>
                )}
              </button>
            </div>
            <code className="block text-[10px] font-mono text-[#475569] bg-white p-2 rounded-lg border border-slate-200 truncate">
              {embedIframeCode}
            </code>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-[#0F172A] flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-emerald-600" />
                HTML Resource Citation Link (For Educators &amp; Notes)
              </span>
              <button
                type="button"
                onClick={() => handleCopySnippet('backlink', backlinkHtmlCode)}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-1 cursor-pointer transition"
              >
                {copiedSnippetType === 'backlink' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-emerald-600" />
                    <span>Copy HTML Link</span>
                  </>
                )}
              </button>
            </div>
            <code className="block text-[10px] font-mono text-[#475569] bg-white p-2 rounded-lg border border-slate-200 truncate">
              {backlinkHtmlCode}
            </code>
          </div>
        </div>
      </section>
    </article>
  );
};
