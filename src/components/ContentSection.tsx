import React, { useEffect, useState } from 'react';
import { CategoryId, StudyMode } from '../types';
import { CanonicalSEOResult, SITE_ORIGIN } from '../utils/seo';
import { TOPIC_SEO_DETAILS } from '../utils/seoDetails';
import { getPageContentConfig } from '../data/contentConfig';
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
  onTopicLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, catId: CategoryId | 'all') => void;
  onMockLinkClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onModeLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>, mode: StudyMode) => void;
  onProgrammaticLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => void;
}

export const ContentSection: React.FC<ContentSectionProps> = ({
  currentSEO,
  onTopicLinkClick,
  onMockLinkClick,
  onModeLinkClick,
  onProgrammaticLinkClick,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const activeTopicSEO = currentSEO.topic;
  const activeDetails = TOPIC_SEO_DETAILS[activeTopicSEO.categoryId] || TOPIC_SEO_DETAILS.all;
  const contentConfig = getPageContentConfig(currentSEO.path);
  const programmaticChildren = getProgrammaticRoutesByCategory(activeTopicSEO.categoryId);
  const activeProgrammatic = currentSEO.programmaticRoute;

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

  const handleCopyLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(currentSEO.canonicalUrl).catch(() => {});
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    }
  };

  return (
    <div className="container-reading mt-12">
      <article className="space-y-10">
        {/* Freshness & Key Takeaway */}
        <section className="ui-card space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94a3b8] font-mono">
            <span>
              Last updated: <time dateTime={contentConfig.lastUpdated}>{contentConfig.lastUpdated}</time> ·{' '}
              {contentConfig.questionCount.toLocaleString()}+ Verified Questions
            </span>
            <Button variant="ghost" onClick={handleCopyLink} className="py-1 px-2.5 text-xs">
              {copiedUrl ? 'Link Copied' : 'Copy Page Link'}
            </Button>
          </div>
          <p className="key-takeaway text-sm text-[#f1f5f9] leading-relaxed m-0">
            {contentConfig.keyTakeaway}
          </p>

          {activeProgrammatic && (
            <div className="pt-3 border-t border-[#1e293b] flex flex-wrap items-center gap-3 text-xs">
              <span className="text-[#94a3b8]">Parent Subject:</span>
              <a
                href={activeProgrammatic.parentPath}
                onClick={(e) => onTopicLinkClick(e, activeProgrammatic.categoryId)}
                className="ui-link font-medium"
              >
                {activeProgrammatic.parentTitle}
              </a>
              <span className="text-[#94a3b8]">· Related Sub-Topics:</span>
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

        {/* 1. Exam Pattern */}
        <section id="syllabus-section" className="space-y-3">
          <h2 className="text-lg font-semibold text-[#f1f5f9]">Exam Pattern</h2>
          <p className="text-sm text-[#94a3b8]">{contentConfig.markingSchemeSummary}</p>
          <div className="ui-card overflow-x-auto">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>Section</th>
                  <th>Questions</th>
                  <th>Marks</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {contentConfig.examPatternTable.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.section}</td>
                    <td className="font-mono">{row.questions}</td>
                    <td className="font-mono">{row.marks}</td>
                    <td className="text-[#94a3b8]">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. Sample Questions (20 SSR'd Solved Questions) */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-[#f1f5f9]">
            Sample Questions ({activeTopicSEO.shortName})
          </h2>
          <p className="text-sm text-[#94a3b8]">
            Review {contentConfig.sampleQuestions.length} solved JKSSB multiple-choice questions with verified answers and explanations:
          </p>
          <div className="space-y-3">
            {contentConfig.sampleQuestions.map((sq, idx) => (
              <div key={idx} className="ui-card space-y-3">
                <h3 className="text-sm font-semibold text-[#f1f5f9] leading-relaxed">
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
                            ? 'border-[#22c55e] bg-[#22c55e]/10 text-[#f1f5f9] font-medium'
                            : 'border-[#1e293b] bg-[#030712] text-[#94a3b8]'
                        }`}
                      >
                        <span className="font-mono mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                        {opt}
                      </li>
                    );
                  })}
                </ol>
                <details className="pt-2 border-t border-[#1e293b] text-xs text-[#94a3b8]" open={idx < 3}>
                  <summary className="cursor-pointer font-medium text-[#6366f1] hover:underline">
                    View Explanation (Answer: {sq.answer})
                  </summary>
                  <p className="mt-2 leading-relaxed text-[#f1f5f9]">{sq.explanation}</p>
                </details>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Previous Year Papers */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#f1f5f9]">Previous Year Papers</h2>
          <p className="text-sm text-[#94a3b8]">
            Download official JKSSB question papers and syllabus notifications in PDF format:
          </p>
          <div className="space-y-3">
            {contentConfig.pyqLinks.map((pdf, idx) => (
              <div
                key={idx}
                className="ui-card flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#94a3b8]">
                    {pdf.exam} · {pdf.year} · {pdf.fileSize}
                  </div>
                  <h3 className="text-sm font-semibold text-[#f1f5f9]">{pdf.title}</h3>
                </div>
                <a
                  href={pdf.pdfUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost shrink-0"
                >
                  Download PDF
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Preparation Strategy */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#f1f5f9]">Preparation Strategy</h2>
          <div className="space-y-4 text-sm text-[#94a3b8] leading-relaxed">
            {contentConfig.preparationStrategy.map((para, idx) => (
              <p key={idx} className="ui-card m-0 text-[#f1f5f9]">
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* 5. Subject Weightage & Syllabus Highlights */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#f1f5f9]">Subject Weightage</h2>
          <div className="space-y-3">
            {contentConfig.subjectWeightage.map((sw, idx) => (
              <div key={idx} className="ui-card space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#f1f5f9]">{sw.subject}</h3>
                  <span className="ui-badge ui-badge-accent font-mono">{sw.marks}</span>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed m-0">{sw.highYieldTopics}</p>
              </div>
            ))}
          </div>

          <div className="ui-card space-y-2 mt-4">
            <h3 className="text-sm font-semibold text-[#f1f5f9]">
              Key Syllabus Clauses ({activeTopicSEO.shortName})
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#94a3b8]">
              {activeDetails.syllabusTopics.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. FAQ */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#f1f5f9]">FAQ</h2>
          <dl className="space-y-3">
            {contentConfig.faqs.map((faq, idx) => (
              <div key={idx} className="ui-card space-y-1.5">
                <dt className="text-sm font-semibold text-[#f1f5f9]">
                  Q{idx + 1}. {faq.q}
                </dt>
                <dd className="text-xs text-[#94a3b8] leading-relaxed m-0">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 7. Sub-Topic Question Banks (Programmatic SEO Internal Links) */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#f1f5f9]">
            Sub-Topic Practice Pages ({activeTopicSEO.shortName})
          </h2>
          <div className="ui-card">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0 m-0 text-xs">
              {programmaticChildren.map((prog) => (
                <li key={prog.slug}>
                  <a
                    href={prog.path}
                    onClick={(e) => onProgrammaticLinkClick && onProgrammaticLinkClick(e, prog.slug)}
                    className="ui-link block py-1"
                  >
                    {prog.subTopic}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. All 17 JKSSB Subject & Exam Pages */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#f1f5f9]">All JKSSB Practice Modules</h2>
          <div className="ui-card">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0 m-0 text-xs">
              {Object.values(KEYWORD_MAP).map((entry) => (
                <li key={entry.path}>
                  <a
                    href={entry.path}
                    onClick={(e) => {
                      if (entry.path === '/jkssb-faa-mock-test') {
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
                    className="ui-link block py-1"
                  >
                    {entry.primary}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>

      {/* Lead Magnet Aside */}
      <LeadMagnet leadMagnet={contentConfig.leadMagnet} />
    </div>
  );
};
