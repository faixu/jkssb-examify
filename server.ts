import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { resolveRouteFromLocation, getCanonicalSEO, SITE_ORIGIN } from './src/utils/seo';
import { TOPIC_SEO_DETAILS } from './src/utils/seoDetails';
import {
  KEYWORD_MAP,
  PROGRAMMATIC_QUESTION_ROUTES,
  PROGRAMMATIC_ROUTES_LIST,
  getProgrammaticRoutesByCategory,
  TODAY_ISO_DATE,
} from './src/data/keywordMap';
import {
  AEO_DIRECT_ANSWERS,
  EXAM_COMPARISON_MATRIX,
  getPageContentConfig,
} from './src/data/contentConfig';

dotenv.config();

const app = express();
app.use(express.json({ limit: '10mb' }));

// Parse port from environment or CLI arguments (e.g. --port 3000)
let port = 3000;
const portArgIndex = process.argv.indexOf('--port');
if (portArgIndex !== -1 && process.argv[portArgIndex + 1]) {
  port = parseInt(process.argv[portArgIndex + 1], 10) || 3000;
} else if (process.env.PORT) {
  port = parseInt(process.env.PORT, 10) || 3000;
}

// Server-side GoogleGenAI initialization with required telemetry User-Agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildDynamicSitemapXml(baseUrl: string): string {
  const mainUrls = Object.values(KEYWORD_MAP).map((entry) => {
    const isDaily =
      entry.path === '/' ||
      entry.path === '/current-affairs' ||
      entry.path === '/jkssb-current-affairs-quiz';
    const lastmod = isDaily ? TODAY_ISO_DATE : entry.lastmod || TODAY_ISO_DATE;
    const changefreq = isDaily ? 'daily' : 'weekly';
    const priority =
      entry.path === '/'
        ? '1.0'
        : isDaily
        ? '0.98'
        : entry.path.includes('mock-test')
        ? '0.95'
        : '0.88';
    return `  <url>
    <loc>${escapeHtml(baseUrl)}${escapeHtml(entry.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  });

  const programmaticUrls = PROGRAMMATIC_ROUTES_LIST.map((prog) => {
    const lastmod = prog.categoryId === 'current_affairs' ? TODAY_ISO_DATE : prog.lastmod;
    return `  <url>
    <loc>${escapeHtml(baseUrl)}${escapeHtml(prog.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.78</priority>
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${mainUrls.join('\n')}
${programmaticUrls.join('\n')}
</urlset>`;
}

function getResolvedBaseUrl(req?: express.Request): string {
  if (process.env.APP_URL && /^https?:\/\//i.test(process.env.APP_URL)) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  if (req) {
    const rawHost = (req.get('x-forwarded-host') || req.get('host') || '').split(',')[0].trim();
    const cleanHost = rawHost.replace(/[^a-zA-Z0-9.:-]/g, '');
    if (cleanHost && !cleanHost.includes('localhost') && !cleanHost.startsWith('127.0.0.1')) {
      return `https://${cleanHost}`;
    }
  }
  return SITE_ORIGIN;
}

export function injectRouteSEOIntoHtml(
  rawHtml: string,
  reqUrl: string,
  resolvedOrigin?: string
): string {
  try {
    const origin =
      resolvedOrigin && /^https?:\/\//i.test(resolvedOrigin)
        ? resolvedOrigin.replace(/\/+$/, '')
        : getResolvedBaseUrl();
    const parsedUrl = new URL(reqUrl, origin);
    const { mode, category, programmaticSlug, landingPath } = resolveRouteFromLocation(
      parsedUrl.pathname,
      parsedUrl.search
    );
    const seo = getCanonicalSEO(mode, category, programmaticSlug, landingPath, origin);
    const topic = seo.topic;
    const details = TOPIC_SEO_DETAILS[topic.categoryId] || TOPIC_SEO_DETAILS.all;
    const contentConfig = getPageContentConfig(seo.path);
    const programmaticChildren = getProgrammaticRoutesByCategory(topic.categoryId);
    const activeProgrammatic = seo.programmaticRoute;

    const safeTitle = escapeHtml(seo.title);
    const safeDesc = escapeHtml(seo.description);
    const safeKeywords = escapeHtml(seo.keywords);
    const safeCanonical = escapeHtml(seo.canonicalUrl);
    const safeOgImage = escapeHtml(seo.ogImage);
    const safeLastmod = escapeHtml(contentConfig.lastUpdated);

    let html = rawHtml;

    // 1. Replace <title>
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);

    // 2. Replace <meta name="description">
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />\n    <meta name="lastmod" content="${safeLastmod}" />`
    );

    // 3. Replace <meta name="keywords">
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${safeKeywords}" />`
    );

    // 4. Replace <link rel="canonical"> & <link rel="alternate" hreflang="en-IN">
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${safeCanonical}" />`
    );
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="alternate" hreflang="en-IN" href="${safeCanonical}" />`
    );

    // 5. Replace OpenGraph & Twitter title/description/url/image
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${safeCanonical}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${safeOgImage}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:width" content="1200" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:height" content="630" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${safeOgImage}" />`
    );

    // 6. Build BreadcrumbList items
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
        item: seo.canonicalUrl,
      });
    } else if (seo.path !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: seo.h1,
        item: seo.canonicalUrl,
      });
    }

    // 7. Inject complete SEO + GEO + AEO JSON-LD @graph
    const routeJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${origin}/#website`,
          url: `${origin}/`,
          name: 'Flashmind Pro',
          alternateName: ['FlashMind ExamPrep', 'flashmindpro.in'],
          inLanguage: 'en-IN',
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
          '@type': 'WebPage',
          '@id': `${seo.canonicalUrl}#webpage`,
          url: seo.canonicalUrl,
          name: seo.title,
          description: seo.description,
          inLanguage: 'en-IN',
          dateModified: contentConfig.lastUpdated,
          isPartOf: { '@id': `${origin}/#website` },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', 'h2', '.key-takeaway', '.aeo-direct-answer'],
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${seo.canonicalUrl}#breadcrumb`,
          itemListElement: breadcrumbItems,
        },
        {
          '@type': 'Course',
          '@id': `${seo.canonicalUrl}#course`,
          name: seo.h1,
          description: topic.intro,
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
          '@id': `${seo.canonicalUrl}#quiz`,
          name: seo.h1,
          description: seo.description,
          url: seo.canonicalUrl,
          dateModified: contentConfig.lastUpdated,
          learningResourceType: 'Practice problem',
          about: {
            '@type': 'Thing',
            name: topic.shortName,
          },
          assesses: topic.shortName,
          educationalAlignment: [
            {
              '@type': 'AlignmentObject',
              alignmentType: 'educationalSubject',
              targetName: topic.shortName,
            },
            {
              '@type': 'AlignmentObject',
              alignmentType: 'educationalLevel',
              targetName: 'Competitive Examination (Graduate & 12th Standard — J&K)',
            },
          ],
          hasPart: contentConfig.sampleQuestions.slice(0, 20).map((sq, qIdx) => {
            const distractors = sq.options.filter((opt) => opt !== sq.answer);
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
              suggestedAnswer: distractors.map((opt) => ({
                '@type': 'Answer',
                text: opt,
              })),
            };
          }),
        },
        {
          '@type': 'FAQPage',
          '@id': `${seo.canonicalUrl}#faq`,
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

    html = html.replace(
      /<script id="server-seo-schema" type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script id="server-seo-schema" type="application/ld+json">${JSON.stringify(routeJsonLd)}</script>`
    );

    // 8. Build rich 2,000+ words pre-rendered semantic HTML inside <div id="root"> (20 real solved MCQs, Exam Pattern Table, 3 PYQ PDFs, 5-Para Strategy, Weightage, 8 FAQs, Internal Links)
    const syllabusItemsHtml = details.syllabusTopics
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('\n              ');

    const notesItemsHtml = details.studyNotes
      .map((note) => `<li>${escapeHtml(note)}</li>`)
      .join('\n              ');

    const examPatternRowsHtml = contentConfig.examPatternTable
      .map(
        (row) => `
                <tr>
                  <td class="py-2 px-3 border-b border-[#E2E8F0] text-[#0F172A]">${escapeHtml(row.section)}</td>
                  <td class="py-2 px-3 border-b border-[#E2E8F0] text-center font-mono">${escapeHtml(String(row.questions))}</td>
                  <td class="py-2 px-3 border-b border-[#E2E8F0] text-center font-mono">${escapeHtml(String(row.marks))}</td>
                  <td class="py-2 px-3 border-b border-[#E2E8F0] text-right text-[#475569]">${escapeHtml(row.time)}</td>
                </tr>`
      )
      .join('\n');

    const ssrQuizQuestionsHtml = contentConfig.sampleQuestions
      .slice(0, 20)
      .map((sq, idx) => {
        const optionsHtml = sq.options
          .map(
            (opt, oIdx) =>
              `<li class="py-1">${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}${
                opt === sq.answer ? ' <strong>(Correct Option)</strong>' : ''
              }</li>`
          )
          .join('\n                  ');
        return `
              <article class="p-4 rounded-xl bg-white border border-[#E2E8F0] space-y-2">
                <h3 class="font-bold text-[#0F172A] text-sm">Q${idx + 1}. ${escapeHtml(sq.question)}</h3>
                <ol type="A" class="pl-5 text-xs text-[#475569] space-y-1">
                  ${optionsHtml}
                </ol>
                <details open class="pt-2 border-t border-[#E2E8F0] text-xs text-[#475569]">
                  <summary class="font-semibold text-[#1D4ED8] cursor-pointer">View Answer &amp; Explanation</summary>
                  <p class="mt-1 text-[#15803D]"><strong>Correct Answer:</strong> ${escapeHtml(sq.answer)}</p>
                  <p class="mt-1 text-[#475569]"><strong>Explanation:</strong> ${escapeHtml(sq.explanation)}</p>
                </details>
              </article>`;
      })
      .join('\n');

    const pyqLinksHtml = contentConfig.pyqLinks
      .map(
        (pdf) =>
          `<li><a href="${escapeHtml(pdf.pdfUrl)}" download class="text-[#1D4ED8] underline">${escapeHtml(pdf.title)} (${escapeHtml(
            pdf.exam
          )} • ${escapeHtml(pdf.year)} • ${escapeHtml(pdf.fileSize)})</a></li>`
      )
      .join('\n              ');

    const prepStrategyHtml = contentConfig.preparationStrategy
      .map((para) => `<p class="text-xs text-[#475569] leading-relaxed mt-3">${escapeHtml(para)}</p>`)
      .join('\n              ');

    const weightageHtml = contentConfig.subjectWeightage
      .map(
        (sw) =>
          `<li><strong class="text-[#0F172A]">${escapeHtml(sw.subject)} (${escapeHtml(sw.marks)}):</strong> ${escapeHtml(
            sw.highYieldTopics
          )}</li>`
      )
      .join('\n              ');

    const faqsHtml = contentConfig.faqs
      .map(
        (faq, idx) => `
              <details class="p-4 rounded-lg bg-white border border-[#E2E8F0]">
                <summary class="font-semibold text-[#0F172A] text-xs cursor-pointer">Q${idx + 1}. ${escapeHtml(faq.q)}</summary>
                <p class="text-xs text-[#475569] mt-2 leading-relaxed">${escapeHtml(faq.a)}</p>
              </details>`
      )
      .join('\n');

    const mainHubLinksHtml = Object.values(KEYWORD_MAP)
      .map(
        (entry) =>
          `<li><a href="${escapeHtml(entry.path)}" class="text-[#1D4ED8] hover:underline">${escapeHtml(entry.primary)} — ${escapeHtml(
            entry.h1
          )}</a></li>`
      )
      .join('\n              ');

    const programmaticChildrenHtml = programmaticChildren
      .map(
        (prog) =>
          `<li><a href="${escapeHtml(prog.path)}" class="text-[#1D4ED8] hover:underline">${escapeHtml(prog.subTopic)} MCQs (${escapeHtml(
            prog.subjectName
          )})</a></li>`
      )
      .join('\n              ');

    const programmaticParentAndRelatedHtml = activeProgrammatic
      ? `<nav aria-label="Parent and Related Sub-Topics" class="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
          <h2 class="text-sm font-bold text-[#0F172A]">Parent Subject Hub &amp; Related Sub-Topic Quizzes</h2>
          <p class="text-xs text-[#475569]">Parent Subject: <a href="${escapeHtml(
            activeProgrammatic.parentPath
          )}" class="text-[#1D4ED8] underline">${escapeHtml(activeProgrammatic.parentTitle)}</a></p>
          <ul class="list-disc pl-5 text-xs text-[#1D4ED8] space-y-1">
            ${activeProgrammatic.relatedSlugs
              .map((rSlug) => {
                const rel = PROGRAMMATIC_QUESTION_ROUTES[rSlug];
                return rel
                  ? `<li><a href="${escapeHtml(rel.path)}">${escapeHtml(rel.subTopic)} — Solved JKSSB MCQs</a></li>`
                  : '';
              })
              .join('\n            ')}
          </ul>
        </nav>`
      : '';

    const aeoDirectHtml = AEO_DIRECT_ANSWERS.map(
      (item) => `
              <div class="p-4 rounded-xl bg-[#F9FAFB] border border-[#E2E8F0] space-y-1.5">
                <h3 class="text-sm font-bold text-[#0F172A]">${escapeHtml(item.question)}</h3>
                <p class="aeo-direct-answer text-xs text-[#334155]">${escapeHtml(item.answer)}</p>
              </div>`
    ).join('\n');

    const examComparisonRowsHtml = EXAM_COMPARISON_MATRIX.map(
      (row) => `
                <tr>
                  <td class="py-2 px-3 border-b border-[#E2E8F0] font-semibold text-[#0F172A]">${escapeHtml(row.examName)}</td>
                  <td class="py-2 px-3 border-b border-[#E2E8F0] text-[#475569]">${escapeHtml(row.notification)} — ${escapeHtml(row.department)}</td>
                  <td class="py-2 px-3 border-b border-[#E2E8F0] font-mono text-xs">${escapeHtml(row.marksAndTime)} (${escapeHtml(row.negativeMarking)})</td>
                  <td class="py-2 px-3 border-b border-[#E2E8F0] text-xs">${escapeHtml(row.highestWeightageSections)}</td>
                  <td class="py-2 px-3 border-b border-[#E2E8F0]"><a href="${escapeHtml(row.practicePath)}" class="text-[#0F172A] underline">Practice CBT →</a></td>
                </tr>`
    ).join('\n');

    const prerenderedRootContent = `<div id="root">
      <div class="min-h-screen bg-[#FFFFFF] text-[#0F172A] flex flex-col">
        <header class="sticky top-0 z-40 bg-[#FFFFFF]/95 border-b border-[#E2E8F0]">
          <div class="container-layout flex items-center justify-between py-3">
            <a href="/" class="font-extrabold text-lg text-[#0F172A]">Flashmind Pro</a>
            <nav aria-label="Main Navigation" class="flex items-center gap-6 text-sm text-[#475569]">
              <a href="/jkssb-faa-mock-test">Mock Tests</a>
              <a href="/jkssb-notification-13-2025-mock-test">Notif. 13/2025</a>
              <a href="/current-affairs">Current Affairs</a>
              <a href="/flashcards">Flashcards</a>
              <a href="/jkssb-negative-marking-calculator">Cutoff Calculator</a>
              <a href="/jkssb-typing-test">Typing Test</a>
            </nav>
            <a href="/jkssb-photo-signature-resizer" class="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#CBD5E1] text-[#0F172A]">Photo &amp; Signature Resizer</a>
          </div>
        </header>
        <main class="flex-1 w-full py-5 md:py-6">
          <div class="container-layout mb-6 pb-4 border-b border-[#E2E8F0]">
            <header class="space-y-2 max-w-2xl">
              <h1 class="text-xl sm:text-2xl font-extrabold text-[#0F172A]">${escapeHtml(seo.h1)}</h1>
              <p class="key-takeaway text-sm text-[#475569]">${escapeHtml(contentConfig.keyTakeaway)}</p>
              <div class="flex flex-wrap gap-2.5 pt-2">
                <a href="/jkssb-faa-mock-test" class="btn-primary">Start Free Mock Test</a>
                <a href="/jkssb-ahto-mock-test" class="btn-ghost">AHTO Advt 13/2025 Mocks</a>
                <a href="/jkssb-stock-assistant-mock-test" class="btn-ghost">Stock Assistant Mocks</a>
                <a href="#syllabus-section" class="btn-ghost">View Syllabus</a>
              </div>
            </header>
          </div>
          <section id="quiz-container" aria-labelledby="quiz-heading" class="container-layout mb-12 space-y-4">
            <h2 id="quiz-heading" class="text-lg font-semibold text-[#0F172A]">Interactive Practice Questions (${escapeHtml(
              topic.shortName
            )})</h2>
            <p class="text-sm text-[#475569]">${escapeHtml(topic.intro)}</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${ssrQuizQuestionsHtml}
            </div>
          </section>
          <article class="container-reading space-y-10 text-[#0F172A]">
            ${programmaticParentAndRelatedHtml}
            <section aria-labelledby="aeo-heading">
              <h2 id="aeo-heading" class="text-lg font-semibold text-[#0F172A]">JKSSB Exam Facts &amp; Official Syllabus Comparison (2026)</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                ${aeoDirectHtml}
              </div>
              <div class="overflow-x-auto mt-4">
                <table class="ui-table">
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
                    ${examComparisonRowsHtml}
                  </tbody>
                </table>
              </div>
            </section>
            <section id="syllabus-section">
              <h2 class="text-lg font-semibold text-[#0F172A]">JKSSB 2026 Exam Pattern &amp; Marking Scheme</h2>
              <p class="text-sm text-[#475569] mt-1">${escapeHtml(contentConfig.markingSchemeSummary)}</p>
              <div class="overflow-x-auto mt-3">
                <table class="ui-table">
                  <thead>
                    <tr>
                      <th>Section</th>
                      <th>Questions</th>
                      <th>Marks</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${examPatternRowsHtml}
                  </tbody>
                </table>
              </div>
            </section>
            <section>
              <h2 class="text-lg font-semibold text-[#0F172A]">Syllabus Covered (${escapeHtml(
                topic.marksWeightage
              )})</h2>
              <ul class="mt-2 list-disc pl-5 space-y-1 text-xs text-[#475569]">
                ${syllabusItemsHtml}
              </ul>
            </section>
            <section>
              <h2 class="text-lg font-semibold text-[#0F172A]">Key Study Notes &amp; Exam Revision Highlights</h2>
              <ul class="mt-2 list-disc pl-5 space-y-1 text-xs text-[#475569]">
                ${notesItemsHtml}
              </ul>
            </section>
            <section>
              <h2 class="text-lg font-semibold text-[#0F172A]">Previous Year Papers</h2>
              <ul class="mt-2 list-disc pl-5 space-y-1.5 text-xs text-[#1D4ED8]">
                ${pyqLinksHtml}
              </ul>
              <aside class="mt-4 ui-card">
                <h3 class="text-sm font-semibold text-[#0F172A]">${escapeHtml(contentConfig.leadMagnet.title)}</h3>
                <p class="text-xs text-[#475569] mt-1">${escapeHtml(contentConfig.leadMagnet.subtitle)}</p>
                <p class="mt-2"><a href="${escapeHtml(
                  contentConfig.leadMagnet.pdfUrl
                )}" download class="btn-primary">${escapeHtml(
      contentConfig.leadMagnet.ctaLabel
    )}</a></p>
              </aside>
            </section>
            <section>
              <h2 class="text-lg font-semibold text-[#0F172A]">Preparation Strategy</h2>
              ${prepStrategyHtml}
            </section>
            <section>
              <h2 class="text-lg font-semibold text-[#0F172A]">Subject Weightage</h2>
              <ul class="mt-2 list-disc pl-5 space-y-2 text-xs text-[#475569]">
                ${weightageHtml}
              </ul>
            </section>
            <section>
              <h2 class="text-lg font-semibold text-[#0F172A]">Frequently Asked Questions (JKSSB 2026)</h2>
              <div class="mt-2 space-y-2.5">
                ${faqsHtml}
              </div>
            </section>
            <nav aria-label="Sub-Topic Question Banks">
              <h2 class="text-lg font-semibold text-[#0F172A]">Sub-Topic Practice Pages (${escapeHtml(
                topic.shortName
              )})</h2>
              <ul class="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#1D4ED8]">
                ${programmaticChildrenHtml}
              </ul>
            </nav>
            <nav aria-label="JKSSB Subject Quizzes">
              <h2 class="text-lg font-semibold text-[#0F172A]">Subjects Covered in Our Free JKSSB Question Bank</h2>
              <ul class="mt-2 space-y-1 text-xs text-[#1D4ED8]">
                ${mainHubLinksHtml}
              </ul>
            </nav>
          </article>
        </main>
        <footer class="bg-[#F8FAFC] border-t border-[#E2E8F0] py-8 text-center text-sm text-[#475569]">
          <div class="container-reading">
            <p>© 2026 Flashmind Pro (flashmindpro.in). Free JKSSB &amp; J&amp;K exam preparation. Not affiliated with JKSSB.</p>
          </div>
        </footer>
      </div>
    </div>`;

    html = html.replace(/<div id="root">[\s\S]*?<\/main>\s*<\/div>\s*<\/div>/i, prerenderedRootContent);

    return html;
  } catch (_e) {
    return rawHtml;
  }
}

// Dynamic 1200x630 OpenGraph Social Card SVG generator for all 21 routes & programmatic pages
app.get('/assets/og/:slug', (req, res) => {
  const baseUrl = getResolvedBaseUrl(req);
  const hostDisplay = baseUrl.replace(/^https?:\/\//i, '');
  const rawSlug = (req.params.slug || 'home').replace(/\.(svg|png)$/i, '');
  const kwEntry =
    Object.values(KEYWORD_MAP).find((k) => k.slug === rawSlug) ||
    PROGRAMMATIC_QUESTION_ROUTES[rawSlug] ||
    KEYWORD_MAP['/'];

  const titleText = escapeHtml(kwEntry.h1 || kwEntry.title);
  const primaryBadge = escapeHtml(kwEntry.primary.toUpperCase());
  const subText = escapeHtml(kwEntry.description.slice(0, 115) + '...');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FFFFFF" />
  <rect x="44" y="44" width="1112" height="542" rx="20" fill="#F9FAFB" stroke="#E2E8F0" stroke-width="2" />
  <rect x="88" y="92" width="480" height="44" rx="8" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.5" />
  <text x="108" y="120" fill="#059669" font-family="monospace" font-size="17" font-weight="700">${primaryBadge}</text>
  <text x="88" y="218" fill="#0F172A" font-family="system-ui, -apple-system, sans-serif" font-size="38" font-weight="800">${titleText.slice(0, 52)}</text>
  <text x="88" y="268" fill="#334155" font-family="system-ui, -apple-system, sans-serif" font-size="32" font-weight="700">${titleText.slice(52, 104)}</text>
  <text x="88" y="340" fill="#475569" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="500">${subText}</text>
  <rect x="88" y="452" width="1024" height="84" rx="12" fill="#0F172A" />
  <text x="116" y="502" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="23" font-weight="700">Flashmind Pro · 6,290+ Solved MCQs · FAA, AHTO, Stock Assistant &amp; JKPSI</text>
  <text x="840" y="502" fill="#A7F3D0" font-family="monospace" font-size="18" font-weight="600">${escapeHtml(hostDisplay)}</text>
</svg>`;

  res
    .status(200)
    .set('Content-Type', 'image/svg+xml; charset=utf-8')
    .set('Cache-Control', 'public, max-age=86400')
    .send(svg);
});

// API health endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Google Search Console HTML verification file route
app.get('/google272431db41c0e72c.html', (_req, res) => {
  res
    .status(200)
    .set('Content-Type', 'text/html; charset=utf-8')
    .set('Cache-Control', 'public, max-age=3600')
    .send('google-site-verification: google272431db41c0e72c.html\n');
});

// Search Engine & AI Discovery Crawlers: robots.txt
app.get('/robots.txt', (req, res) => {
  const baseUrl = getResolvedBaseUrl(req);
  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    `# LLMs Discovery: ${baseUrl}/llms.txt`,
    '',
  ].join('\n');

  res
    .status(200)
    .set('Content-Type', 'text/plain; charset=utf-8')
    .set('X-Content-Type-Options', 'nosniff')
    .set('Cache-Control', 'public, max-age=3600')
    .send(robotsTxt);
});

// Search Engine Crawlers: dynamic sitemap.xml (21 main routes + 130+ programmatic /questions/* routes)
app.get(['/sitemap.xml', '/sitemap'], (req, res) => {
  const baseUrl = getResolvedBaseUrl(req);
  const xml = buildDynamicSitemapXml(baseUrl);
  res
    .status(200)
    .set('Content-Type', 'application/xml; charset=utf-8')
    .set('X-Content-Type-Options', 'nosniff')
    .set('Cache-Control', 'public, max-age=3600')
    .send(xml);
});

// LLM & Generative Engine Optimization (GEO): /llms.txt and /llms-full.txt
app.get(['/llms.txt', '/llms-full.txt'], (req, res) => {
  const baseUrl = getResolvedBaseUrl(req);
  const isFull = req.path === '/llms-full.txt';

  const coreMarkdown = `# Flashmind Pro — JKSSB FAA, AHTO, Stock Assistant & 6,290+ Solved MCQs (2026)

> Authoritative free JKSSB and J&K competitive exam preparation platform featuring 6,290+ solved MCQs across 10 subjects, full-length 120-question CBT mocks (-0.25 negative marking), JKSSB Notification No. 13 of 2025 (Annexures A–H, AHTO & Stock Assistant), daily J&K Current Affairs, and student utilities.

## Core Exam Breakdown & Authoritative Facts

- **Assistant Handloom / Handicrafts Training Officer (AHTO — Advt No. 13 of 2025, Industries & Commerce Dept, J&K)**: Official syllabus issued; written exam date tentative on upcoming JKSSB academic calendar. Pattern: 120 Marks | 2 Hours | OMR-Based | −0.25 Negative Marking. Section Marks: Basic Knowledge of Computers (30), General Awareness with Special Ref. to J&K UT (24), General English & Comprehension (24), General Intelligence & Reasoning — Verbal & Non-Verbal (24), Quantitative Aptitude (18).
- **Stock Assistant (Animal / Sheep Husbandry & Fisheries Dept, J&K — Advt 13 of 2025 / recurring cadres)**: Matric/10+2 Science standard. Pattern: 120 Marks | 2 Hours | OMR-Based | −0.25 Negative Marking. Section Marks: General Awareness & General Science (50), General English (30), Quantitative Aptitude / Mathematics (20), Reasoning (20).
- **Finance Accounts Assistant (FAA — Graduate CBT)**: 120 Marks | 120 Questions | 2 Hours | −0.25 Negative Marking. Section Marks: J&K GK (30), Accountancy & Book Keeping (30), General English (10), Statistics (10), Mathematics (10), General Economics (10), General Science (10), Computers (10).
- **JKPSI Sub-Inspector (Home Dept, Notification 02 of 2024)**: 100 Questions | 200 Marks (+2.00 / −0.50 Negative Marking) | 2 Hours. Reasoning (40M), General Awareness (40M), Quant/English/Math/Computers (30M each).
- **JKSSB Official Exam Form Photo & Signature Rules**: Photograph must be JPG/JPEG, 20 KB–50 KB, 3.5 cm (W) × 4.5 cm (H), plain white background. Signature must be JPG/JPEG, 10 KB–20 KB, 3.5 cm (W) × 1.5 cm (H), black/blue ink on white paper.

## Primary Exam Routes & Mock Test Simulators

- [Flashmind Pro Home — 6,290+ JKSSB MCQs & CBT Preview](${baseUrl}/): Instant interactive quiz simulator, 10-subject taxonomy directory, and Competitive/Subject-Wise GK/Computer tracks.
- [JKSSB AHTO Mock Test 2026 (Notification 13/2025)](${baseUrl}/jkssb-ahto-mock-test): Full 120-question mock mapped to the 30/24/24/24/18 AHTO marks distribution.
- [JKSSB Stock Assistant Mock Test 2026](${baseUrl}/jkssb-stock-assistant-mock-test): Full 120-question mock mapped to the 50/30/20/20 Animal & Sheep Husbandry marks distribution.
- [JKSSB Notification No. 13 of 2025 Mock Series (Annexures A–H)](${baseUrl}/jkssb-notification-13-2025-mock-test): CBT mocks for AHTO, Supervisor, MVTA, Fitter, Greaser Washer, Mechanic, Stores Officer & Upholster.
- [JKSSB FAA Mock Test 120 Questions](${baseUrl}/jkssb-faa-mock-test): Timed 120-minute CBT simulator with −0.25 negative marking scorecard (free 1-click Gmail verification for mock tests).
- [JKPSI Sub-Inspector Mock Test (200 Marks)](${baseUrl}/jkpsi-sub-inspector-mock-test): 1,450+ practice MCQs mapped to Notification 02 of 2024.

## Subject Quizzes & Specialized Competitive Tracks

- [JK Current Affairs 2026 Daily & Monthly Hub](${baseUrl}/current-affairs): J&K UT schemes, GI tags, Chenab Rail Bridge, Z-Morh Tunnel, HADP, and National updates.
- [JKSSB Current Affairs MCQ Quiz](${baseUrl}/jkssb-current-affairs-quiz): 420+ solved J&K & National current affairs MCQs.
- [JKSSB General Knowledge Quiz (J&K Special GK & State-Wise GK)](${baseUrl}/jkssb-general-knowledge-quiz): 1,284+ MCQs on J&K history, physiography, rivers, lakes, State-Wise GK, and J&K Reorganisation Act 2019.
- [JKSSB Accountancy Mock Test](${baseUrl}/jkssb-accountancy-mock-test): 815+ MCQs on bookkeeping, journal, ledger, trial balance, BRS, partnership, GST, and PFMS.
- [JKSSB Computer Applications & MS Office MCQs](${baseUrl}/jkssb-computer-applications-mcq): 1,210+ MCQs covering Computer Fundamentals, Microsoft Word, Microsoft Excel, MS PowerPoint, Operating System, DBMS & Cyber Security.
- [JKSSB General Science & Subject-Wise GK MCQs](${baseUrl}/jkssb-general-science-quiz): 1,004+ MCQs covering Physics GK, Chemistry GK, Biology GK, and Environmental Science GK.
- [JKSSB Reasoning, Verbal/Non-Verbal, Aptitude, DI & Banking Awareness](${baseUrl}/jkssb-reasoning-aptitude-di-mcq): Quantitative Aptitude, Verbal Reasoning, Non-Verbal Reasoning, Data Interpretation (DI), and Banking Awareness MCQs.
- [JKSSB General English Quiz](${baseUrl}/jkssb-general-english-quiz): 433+ MCQs on tenses, voice, narration, prepositions, idioms, and comprehension.
- [JKSSB Statistics Quiz](${baseUrl}/jkssb-statistics-quiz): 372+ MCQs on central tendency, dispersion, probability, Fisher index numbers, and demography.
- [JKSSB Mathematics Quiz](${baseUrl}/jkssb-mathematics-quiz): 305+ MCQs on quantitative aptitude, matrices, sets, limits, and calculus.
- [JKSSB Economics Quiz](${baseUrl}/jkssb-economics-quiz): 467+ MCQs on consumer demand, national income, RBI policy, and fiscal deficit.
- [JKSSB Modern History Quiz](${baseUrl}/jkssb-modern-history-quiz): 216+ MCQs on Indian freedom struggle, 1857 revolt, and Dogra rule.

## Exam Utilities & Community Channels

- [JKSSB Negative Marking & Cutoff Calculator (−0.25 / −0.50)](${baseUrl}/jkssb-negative-marking-calculator): Instant net score and category cutoff calculator.
- [JKSSB 35 WPM Typing Speed Test](${baseUrl}/jkssb-typing-test): Live Gross/Net WPM and 90% accuracy Junior Assistant qualifier.
- [JKSSB Photo & Signature Resizer Utility](${baseUrl}/jkssb-photo-signature-resizer): Quick reference specs (20–50 KB Photo, 10–20 KB Signature) and online resizer.
- [JKSSB 5-Box Leitner Flashcards](${baseUrl}/flashcards): Spaced-repetition active recall decks.
- Telegram Nightly Quiz Drop: [@FlashMindQuizBot](https://t.me/FlashMindQuizBot) & [@flshmnd](https://t.me/flshmnd)
- Open-Source Repository: [github.com/faixu/flashmind-quiz-bot](https://github.com/faixu/flashmind-quiz-bot)
- XML Sitemap: ${baseUrl}/sitemap.xml
- Agentic Resource Discovery: ${baseUrl}/.well-known/ard.json
`;

  const fullDossierAppendix = isFull
    ? `\n## Direct AEO Citation Answers\n\n${AEO_DIRECT_ANSWERS.map(
        (a) => `### ${a.question}\n${a.answer} *(Source: ${a.citationLabel})*\n`
      ).join('\n')}\n## Official Syllabus PDF Downloads\n\n- Notification 13 of 2025 Syllabus PDF: ${baseUrl}/assets/aistudio/Syllabus_13OF2025_10082026_b8948992.pdf\n- FAA 120-Q Official Exam Paper (Series A) PDF: ${baseUrl}/assets/aistudio/JKSSB_Accounts_Assistant_Finance_120Q_Exam_Paper_de195f91.pdf\n- JKPSI Home Department Notification 02 of 2024 PDF: ${baseUrl}/assets/aistudio/Syllabus_SI_Home_Department_26122024_0a0b733b.pdf\n`
    : '';

  res
    .status(200)
    .set('Content-Type', 'text/markdown; charset=utf-8')
    .set('Access-Control-Allow-Origin', '*')
    .set('X-Content-Type-Options', 'nosniff')
    .set('Cache-Control', 'public, max-age=3600')
    .send(coreMarkdown + fullDossierAppendix);
});

// Agentic Resource Discovery Manifest (/.well-known/ard.json) conforming to ARD specification
app.get('/.well-known/ard.json', (req, res) => {
  const baseUrl = getResolvedBaseUrl(req);
  const cleanHost = baseUrl.replace(/^https?:\/\//i, '');

  res
    .status(200)
    .set('Content-Type', 'application/json; charset=utf-8')
    .set('Access-Control-Allow-Origin', '*')
    .set('X-Content-Type-Options', 'nosniff')
    .set('Cache-Control', 'public, max-age=3600')
    .json({
      $schema: 'https://ard-spec.org/schemas/v1/ard-manifest.schema.json',
      version: '1.0.0',
      entries: [
        {
          identifier: `urn:air:${cleanHost}:education:flashmind-pro-jkssb-portal`,
          displayName: 'Flashmind Pro — Free JKSSB Mock Tests, AHTO, Stock Assistant & 6,290+ MCQs',
          type: 'text/html',
          description:
            'Free interactive JKSSB exam preparation platform with 6,290+ solved MCQs across 10 subjects, 120-Q CBT mocks with -0.25 negative marking, Notification 13/2025 (AHTO & Stock Assistant), Current Affairs, and student utilities.',
          url: `${baseUrl}/`,
          capabilities: [
            'mcq-quiz',
            'mock-tests',
            'flashcards',
            'instant-explanations',
            'negative-marking-calculator',
            'exam-preparation',
          ],
          tags: [
            'jkssb',
            'flashmind-pro',
            'jkssb-faa-mock-test',
            'jkssb-ahto',
            'jkssb-stock-assistant',
            'notification-13-2025',
            'general-knowledge',
            'accountancy',
            'computer-applications',
          ],
          representativeQueries: [
            'JKSSB mock test free',
            'JKSSB AHTO Advt 13 of 2025 syllabus and mock test',
            'JKSSB Stock Assistant 120 marks syllabus and practice questions',
            'JKSSB FAA mock test 120 questions with -0.25 negative marking',
          ],
          version: '2.0.0',
          updatedAt: `${TODAY_ISO_DATE}T00:00:00Z`,
          trustManifest: {
            identity: baseUrl,
            llmsTxt: `${baseUrl}/llms.txt`,
            llmsFullTxt: `${baseUrl}/llms-full.txt`,
            sitemap: `${baseUrl}/sitemap.xml`,
          },
        },
        {
          identifier: `urn:air:${cleanHost}:exam:notif-13-2025-ahto-stock-assistant`,
          displayName: 'JKSSB Notification 13/2025 (AHTO & Stock Assistant) CBT Series',
          type: 'text/html',
          description:
            'Dedicated 120-question CBT mock series covering AHTO (30M Computers, 24M J&K GK, 24M English, 24M Reasoning, 18M Quant) and Stock Assistant (50M GA & Science, 30M English, 20M Math, 20M Reasoning).',
          url: `${baseUrl}/jkssb-notification-13-2025-mock-test`,
          capabilities: ['mock-tests', 'timed-exam', 'negative-marking-analytics'],
          tags: ['jkssb-ahto', 'stock-assistant', 'notification-13-2025'],
          representativeQueries: [
            'What is the JKSSB AHTO exam pattern under Notification 13 of 2025?',
            'JKSSB Stock Assistant Animal Husbandry syllabus 120 marks',
          ],
          version: '1.0.0',
          updatedAt: `${TODAY_ISO_DATE}T00:00:00Z`,
        },
      ],
    });
});

app.get('/.well-known/*', (_req, res) => {
  res.status(404).set('Content-Type', 'application/json; charset=utf-8').json({ error: 'Not Found' });
});

// Multi-turn Gemini Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, systemInstruction, model } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required and must not be empty.' });
    }

    const allowedModels = ['gemini-4-argon', 'gemini-3.8-flash', 'gemini-3.1-flash-lite'];
    const chosenModel = allowedModels.includes(model) ? model : 'gemini-3.8-flash';

    const contents = messages.map((m: { role: string; text: string }) => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.text || '' }],
    }));

    const config: Record<string, any> = {};
    if (systemInstruction && typeof systemInstruction === 'string') {
      config.systemInstruction = systemInstruction.trim();
    }

    let responseText = '';
    let usedModel = chosenModel;
    let lastError: any = null;

    const candidateModels = [chosenModel];
    if (chosenModel !== 'gemini-3.8-flash') {
      candidateModels.push('gemini-3.8-flash');
    }
    if (chosenModel !== 'gemini-3.1-flash-lite') {
      candidateModels.push('gemini-3.1-flash-lite');
    }

    for (const modelToTry of candidateModels) {
      let attempts = 0;
      while (attempts < 2) {
        try {
          const response = await ai.models.generateContent({
            model: modelToTry,
            contents,
            config,
          });

          responseText = response.text || '';
          usedModel = modelToTry;
          break;
        } catch (err: any) {
          lastError = err;
          attempts++;
          if (attempts < 2) {
            await new Promise((r) => setTimeout(r, 800));
          }
        }
      }
      if (responseText) break;
    }

    if (!responseText) {
      const errorMsg = lastError?.message || 'Gemini model is temporarily busy. Please try again in a moment.';
      return res.status(503).json({ error: errorMsg, details: lastError?.status });
    }

    return res.json({
      reply: responseText,
      model: usedModel,
    });
  } catch (err: any) {
    console.error('Server error in /api/chat:', err);
    return res.status(500).json({ error: err.message || 'Internal server error while communicating with Gemini.' });
  }
});

// Mounting Vite in development or serving static build in production
async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const isHmrEnabled = process.env.ENABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: isHmrEnabled ? { server: httpServer } : false,
        watch: isHmrEnabled ? {} : null,
      },
      appType: 'custom',
    });

    // Intercept /@vite/client in development to neutralize HMR WebSocket transport
    app.use((req, res, next) => {
      if (req.url && req.url.startsWith('/@vite/client')) {
        const origEnd = res.end.bind(res);
        const chunks: Buffer[] = [];

        res.write = function (chunk: any) {
          if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          return true;
        } as any;

        res.end = function (chunk: any, ...args: any[]) {
          if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          let body = Buffer.concat(chunks).toString('utf-8');

          body = body.replace(
            'const createWebSocketModuleRunnerTransport = (options) => {',
            'const createWebSocketModuleRunnerTransport = (options) => ({ connect: async () => {}, disconnect: async () => {}, send: () => {} }); const _unused_wsTransport = (options) => {'
          );

          res.setHeader('content-length', Buffer.byteLength(body));
          return origEnd(body, ...args);
        } as any;
      }
      next();
    });

    app.use(vite.middlewares);

    // Pre-render route-specific SEO tags & semantic HTML for all page navigations in dev
    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl || '/';
        const indexPath = path.resolve(process.cwd(), 'index.html');
        let template = fs.readFileSync(indexPath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const finalHtml = injectRouteSEOIntoHtml(template, url, getResolvedBaseUrl(req));
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Vary', 'Accept-Encoding');
        const acceptEncoding = req.headers['accept-encoding'] || '';
        const buf = Buffer.from(finalHtml, 'utf-8');
        if (acceptEncoding.includes('br')) {
          res.setHeader('Content-Encoding', 'br');
          return res.status(200).end(
            zlib.brotliCompressSync(buf, {
              params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
            })
          );
        }
        if (acceptEncoding.includes('gzip')) {
          res.setHeader('Content-Encoding', 'gzip');
          return res.status(200).end(zlib.gzipSync(buf, { level: 6 }));
        }
        res.status(200).end(buf);
      } catch (e) {
        next(e);
      }
    });
  } else {
    const compressedAssetCache = new Map<string, { br?: Buffer; gzip?: Buffer; raw: Buffer; mime: string }>();

    app.get('/assets/*', (req, res, next) => {
      try {
        const relPath = req.path.replace(/^\/+/, '');
        if (relPath.includes('..')) return next();
        const fullPath = path.resolve(process.cwd(), 'dist', relPath);
        if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
          return next();
        }

        let entry = compressedAssetCache.get(fullPath);
        if (!entry) {
          const raw = fs.readFileSync(fullPath);
          const ext = path.extname(fullPath).toLowerCase();
          const mime =
            ext === '.js'
              ? 'application/javascript; charset=utf-8'
              : ext === '.css'
              ? 'text/css; charset=utf-8'
              : ext === '.svg'
              ? 'image/svg+xml'
              : ext === '.json'
              ? 'application/json; charset=utf-8'
              : 'application/octet-stream';

          const isCompressible = ext === '.js' || ext === '.css' || ext === '.svg' || ext === '.json';
          entry = {
            raw,
            mime,
            br: isCompressible
              ? zlib.brotliCompressSync(raw, {
                  params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
                })
              : undefined,
            gzip: isCompressible ? zlib.gzipSync(raw, { level: 6 }) : undefined,
          };
          compressedAssetCache.set(fullPath, entry);
        }

        res.setHeader('Content-Type', entry.mime);
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.setHeader('Vary', 'Accept-Encoding');

        const acceptEncoding = req.headers['accept-encoding'] || '';
        if (entry.br && acceptEncoding.includes('br')) {
          res.setHeader('Content-Encoding', 'br');
          return res.status(200).send(entry.br);
        }
        if (entry.gzip && acceptEncoding.includes('gzip')) {
          res.setHeader('Content-Encoding', 'gzip');
          return res.status(200).send(entry.gzip);
        }
        return res.status(200).send(entry.raw);
      } catch (_e) {
        return next();
      }
    });

    app.use(express.static('dist', { index: false, maxAge: '7d' }));

    app.get('*', (req, res) => {
      const distIndexPath = path.resolve(process.cwd(), 'dist/index.html');
      if (fs.existsSync(distIndexPath)) {
        const rawHtml = fs.readFileSync(distIndexPath, 'utf-8');
        const finalHtml = injectRouteSEOIntoHtml(
          rawHtml,
          req.originalUrl || '/',
          getResolvedBaseUrl(req)
        );
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Vary', 'Accept-Encoding');
        const acceptEncoding = req.headers['accept-encoding'] || '';
        const buf = Buffer.from(finalHtml, 'utf-8');
        if (acceptEncoding.includes('br')) {
          res.setHeader('Content-Encoding', 'br');
          return res.status(200).send(
            zlib.brotliCompressSync(buf, {
              params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
            })
          );
        }
        if (acceptEncoding.includes('gzip')) {
          res.setHeader('Content-Encoding', 'gzip');
          return res.status(200).send(zlib.gzipSync(buf, { level: 6 }));
        }
        res.status(200).send(buf);
      } else {
        res.sendFile('dist/index.html', { root: '.' });
      }
    });
  }

  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on port ${port} (mode: ${process.env.NODE_ENV || 'development'})`);
  });
}

if (
  process.env.VITEST !== 'true' &&
  process.env.SEO_VALIDATE_ONLY !== 'true' &&
  !process.argv[1]?.includes('validate-seo')
) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}

