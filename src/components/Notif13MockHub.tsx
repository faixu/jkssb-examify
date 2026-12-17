import React, { useState } from 'react';
import {
  FileText,
  Clock,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Trophy,
  Zap,
  Loader2,
  BookOpen,
  Send,
} from 'lucide-react';
import { MockTestResult } from '../types';
import {
  NOTIF_13_EXAMS,
  NOTIF_13_NOTICE_REF,
  NOTIF_13_SYLLABUS_PDF,
  Notif13AnnexureCode,
} from '../data/notif13Mocks/blueprints';
import { Notif13MockMode } from '../data/notif13Mocks/loader';

interface Notif13MockHubProps {
  savedResults: MockTestResult[];
  loadingExamKey: string | null;
  loadingBulkKey?: string | null;
  onStartExam: (annexure: Notif13AnnexureCode, mode: Notif13MockMode) => void;
  onBulkPushExam?: (annexure: Notif13AnnexureCode) => void;
}

type DepartmentFilter =
  | 'all'
  | 'Industries & Commerce'
  | 'Animal & Sheep Husbandry'
  | 'Social Welfare'
  | 'Transport';

export const Notif13MockHub: React.FC<Notif13MockHubProps> = ({
  savedResults,
  loadingExamKey,
  loadingBulkKey = null,
  onStartExam,
  onBulkPushExam,
}) => {
  const [deptFilter, setDeptFilter] = useState<DepartmentFilter>('all');
  const [expandedSyllabus, setExpandedSyllabus] = useState<Record<string, boolean>>({});

  const filteredExams =
    deptFilter === 'all'
      ? NOTIF_13_EXAMS
      : NOTIF_13_EXAMS.filter((exam) => exam.department === deptFilter);

  const toggleSyllabus = (annexure: string) => {
    setExpandedSyllabus((prev) => ({
      ...prev,
      [annexure]: !prev[annexure],
    }));
  };

  const getBestResult = (examKey: string) => {
    const attempts = savedResults.filter(
      (r) => r.examKey === examKey || r.examKey === `${examKey}-full`
    );
    if (attempts.length === 0) return null;
    return attempts.reduce((best, curr) => (curr.score > best.score ? curr : best), attempts[0]);
  };

  return (
    <div className="space-y-6">
      {/* Header Summary Card */}
      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-mono font-semibold text-[#1D4ED8] uppercase tracking-wider m-0">
              {NOTIF_13_NOTICE_REF}
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] m-0">
              JKSSB Notification No. 13 of 2025 — CBT Mock Test Series (Annexures A–H)
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed m-0">
              Syllabus-accurate Computer Based Test simulations covering all 8 Annexures (AHTO,
              Supervisor Mission Poshan, MVTA, Fitter, Greaser Washer, Mechanic, Stores Officer, and
              Upholster) with +1.00 / −0.25 negative marking, section-wise analytics, and detailed
              explanations.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={NOTIF_13_SYLLABUS_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-xs whitespace-nowrap"
            >
              <FileText className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
              <span>Official Syllabus PDF</span>
            </a>
          </div>
        </div>

        {/* Department Filter Row */}
        <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-[#E2E8F0]">
          {(
            [
              { id: 'all', label: `All Posts (${NOTIF_13_EXAMS.length})` },
              { id: 'Industries & Commerce', label: 'Industries & Commerce (1)' },
              { id: 'Animal & Sheep Husbandry', label: 'Animal & Sheep Husbandry (1)' },
              { id: 'Social Welfare', label: 'Social Welfare (1)' },
              { id: 'Transport', label: 'Transport Department (6)' },
            ] as const
          ).map((tab) => {
            const isActive = deptFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDeptFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-[#FFFFFF] text-[#334155] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Exam Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredExams.map((exam) => {
          const best = getBestResult(exam.examKey);
          const isExpanded = !!expandedSyllabus[exam.annexure];
          const isFullLoading = loadingExamKey === `${exam.examKey}-full`;
          const isSprintLoading = loadingExamKey === `${exam.examKey}-sprint`;

          return (
            <article
              key={exam.annexure}
              className="bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-3">
                {/* Metadata Header */}
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#1D4ED8] font-semibold">
                    ANNEXURE {exam.annexure} · {exam.department}
                  </span>
                  <span className="text-[#64748B] tabular-nums">{exam.itemNumbers}</span>
                </div>

                {/* Title & Description */}
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#0F172A] leading-snug m-0">
                    {exam.postTitle}
                  </h3>
                  {exam.statusNote && (
                    <p className="text-[11px] font-mono text-[#059669] font-medium m-0">
                      ● {exam.statusNote}
                    </p>
                  )}
                  <p className="text-xs text-[#475569] leading-relaxed m-0">{exam.summary}</p>
                </div>

                {/* Key Exam Parameters */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#0F172A] pt-2.5 border-t border-[#E2E8F0] tabular-nums">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#64748B]" aria-hidden="true" />
                    {exam.mockQuestionCount} Qs · {exam.mockDurationMins}m
                  </span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span className="text-[#475569]">
                    Official: {exam.officialMarks}M / {exam.officialDurationMins}m
                  </span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span className="text-[#B45309] font-semibold">
                    +1 / −{exam.negativeMark.toFixed(2)}
                  </span>
                </div>

                {/* Expandable Syllabus Breakdown */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleSyllabus(exam.annexure)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#1D4ED8] bg-transparent border-0 p-0 cursor-pointer transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                    <span>
                      {isExpanded
                        ? 'Hide Syllabus Modules'
                        : `View Syllabus Modules (${exam.sections.length})`}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded && (
                    <ul className="mt-3 space-y-2 pt-3 border-t border-[#E2E8F0] list-none p-0 m-0">
                      {exam.sections.map((sec) => (
                        <li key={sec.name} className="text-xs space-y-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-[#0F172A]">{sec.name}</span>
                            {sec.marks !== undefined && (
                              <span className="font-mono font-semibold text-[#1D4ED8] shrink-0 tabular-nums">
                                {sec.marks} Marks
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#475569] leading-snug m-0">{sec.topics}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Footer Actions & Best Score */}
              <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  {best ? (
                    <span className="inline-flex items-center gap-1.5 text-[#15803D] font-semibold tabular-nums">
                      <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                      Best Score: {best.score} / {best.maxMarks} ({best.accuracy}%)
                    </span>
                  ) : (
                    <span className="text-[#475569]">
                      Not attempted yet · Fresh shuffle every attempt
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={loadingExamKey !== null}
                    onClick={() => onStartExam(exam.annexure, 'full')}
                    className="flex-1 btn-primary text-xs py-2.5"
                  >
                    {isFullLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        <span>Loading Exam…</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {best ? 'Retake' : 'Start'} {exam.mockQuestionCount}-Q CBT Mock
                        </span>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={loadingExamKey !== null}
                    onClick={() => onStartExam(exam.annexure, 'sprint')}
                    className="btn-ghost text-xs py-2.5"
                    title="30-question rapid CBT mock proportionally sampled across all modules"
                  >
                    {isSprintLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Zap className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                    )}
                    <span>30-Q Sprint</span>
                  </button>

                  {onBulkPushExam && (
                    <button
                      type="button"
                      disabled={loadingExamKey !== null || loadingBulkKey !== null}
                      onClick={() => onBulkPushExam(exam.annexure)}
                      className="btn-ghost text-xs py-2.5 px-3"
                      title={`Load ${exam.shortTitle} questions into Bulk Telegram Broadcaster (@flshmnd)`}
                    >
                      {loadingBulkKey === exam.examKey ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Send className="w-3.5 h-3.5 text-[#0F172A]" aria-hidden="true" />
                      )}
                      <span>Bulk Push</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
