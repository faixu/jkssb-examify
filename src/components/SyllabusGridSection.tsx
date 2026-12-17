import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Play, Search } from 'lucide-react';
import { Flashcard } from '../types';
import {
  HOMEPAGE_SYLLABUS_SUBJECTS,
  HomepageSubjectDef,
  matchQuestionsForHomepageSubSection,
} from '../data/homepageSyllabus';
import { SUBJECT_TRACKS, filterCardsBySubjectTrack, SubjectTrackConfig } from '../utils/subjectSections';

interface SyllabusGridSectionProps {
  allCards: Flashcard[];
  onPracticeSubSection: (title: string, subtitle: string, pool: Flashcard[]) => void;
}

type SyllabusFilterTab = 'all' | 'core_faa' | 'aptitude_reasoning' | 'high_weightage';

export const SyllabusGridSection: React.FC<SyllabusGridSectionProps> = ({
  allCards,
  onPracticeSubSection,
}) => {
  const [activeTab, setActiveTab] = useState<SyllabusFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedNumbers, setExpandedNumbers] = useState<Record<string, boolean>>({
    '01': true,
    '02': true,
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSubjects = useMemo(() => {
    return HOMEPAGE_SYLLABUS_SUBJECTS.filter((subj) => {
      if (activeTab === 'core_faa' && subj.group !== 'core_faa') return false;
      if (activeTab === 'aptitude_reasoning' && subj.group !== 'aptitude_reasoning') return false;
      if (activeTab === 'high_weightage' && !subj.highWeightage) return false;

      if (!normalizedQuery) return true;
      const matchesSubject =
        subj.title.toLowerCase().includes(normalizedQuery) ||
        subj.shortTitle.toLowerCase().includes(normalizedQuery);
      const matchesSub = subj.subSections.some((s) =>
        s.title.toLowerCase().includes(normalizedQuery)
      );
      return matchesSubject || matchesSub;
    });
  }, [activeTab, normalizedQuery]);

  const allExpanded = useMemo(
    () =>
      filteredSubjects.length > 0 &&
      filteredSubjects.every((s) => Boolean(expandedNumbers[s.number])),
    [filteredSubjects, expandedNumbers]
  );

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedNumbers({});
    } else {
      const next: Record<string, boolean> = {};
      for (const subj of filteredSubjects) {
        next[subj.number] = true;
      }
      setExpandedNumbers(next);
    }
  };

  const toggleSubject = (num: string) => {
    setExpandedNumbers((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const filteredTracks: SubjectTrackConfig[] = useMemo(() => {
    if (!normalizedQuery) return SUBJECT_TRACKS;
    return SUBJECT_TRACKS.filter(
      (tr) =>
        tr.title.toLowerCase().includes(normalizedQuery) ||
        tr.subSections.some((s) => s.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const handleSubjectPractice = (subj: HomepageSubjectDef) => {
    const pool = allCards.filter((c) => c.categoryId === subj.categoryId);
    onPracticeSubSection(
      `${subj.number} · ${subj.shortTitle}`,
      `Full Subject Practice (${pool.length.toLocaleString()} Solved MCQs)`,
      pool.length > 0 ? pool : allCards
    );
  };

  return (
    <section id="syllabus-directory" className="bg-[#F9FAFB] border-b border-[#E2E8F0] py-12">
      <div className="container-layout space-y-10">
        {/* Section Heading + Toolbar */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#64748B] m-0">
                01–10 SYLLABUS MATRIX
              </p>
              <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight m-0">
                Complete JKSSB Syllabus &amp; Sub-Section Bank
              </h2>
              <p className="text-sm text-[#334155] m-0">
                Expand any subject to practice individual syllabus clauses in a shuffled MCQ session.
              </p>
            </div>

            <button
              type="button"
              onClick={toggleExpandAll}
              className="self-start md:self-auto font-mono text-xs font-semibold text-[#0F172A] bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#CBD5E1] px-3.5 py-2 rounded-lg cursor-pointer transition-colors"
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>

          {/* Filter Tabs + Live Search Input */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: 'All Subjects (10)' },
                  { id: 'core_faa', label: 'Core FAA (8)' },
                  { id: 'aptitude_reasoning', label: 'Aptitude & Reasoning (2)' },
                  { id: 'high_weightage', label: 'High Weightage' },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-[#0F172A] text-white border-[#0F172A]'
                        : 'bg-[#FFFFFF] text-[#334155] border-[#E2E8F0] hover:border-[#CBD5E1]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subjects or sub-sections..."
                aria-label="Filter subjects or sub-sections"
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#FFFFFF] text-[#0F172A] border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#0F172A]"
              />
            </div>
          </div>
        </div>

        {/* 10-Subject 2-Column Hairline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {filteredSubjects.map((subj) => {
            const isExpanded = Boolean(expandedNumbers[subj.number]) || Boolean(normalizedQuery);
            const subjectCount = allCards.filter((c) => c.categoryId === subj.categoryId).length;
            const visibleSubSections = normalizedQuery
              ? subj.subSections.filter(
                  (s) =>
                    s.title.toLowerCase().includes(normalizedQuery) ||
                    subj.title.toLowerCase().includes(normalizedQuery)
                )
              : subj.subSections;

            return (
              <div
                key={subj.number}
                className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden"
              >
                {/* Card Header */}
                <div className="bg-[#F9FAFB] px-4 py-3.5 border-b border-[#E2E8F0] flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleSubject(subj.number)}
                    aria-expanded={isExpanded}
                    className="flex items-start gap-3 text-left bg-transparent border-0 p-0 cursor-pointer flex-1 min-w-0"
                  >
                    <span className="font-mono text-xs font-bold text-[#64748B] pt-0.5 shrink-0">
                      {subj.number}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-sm font-bold text-[#0F172A] leading-snug m-0">
                        {subj.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#64748B] tabular-nums">
                        <span>{subj.marksBadge}</span>
                        <span>•</span>
                        <span>{subj.subSections.length} Sub-Sections</span>
                        <span>•</span>
                        <span className="text-[#059669] font-semibold">
                          {subjectCount.toLocaleString()} Solved
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSubjectPractice(subj)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#0F172A] hover:bg-[#1E293B] text-white text-[11px] font-semibold border-0 cursor-pointer transition-colors"
                    >
                      <Play className="w-2.5 h-2.5" aria-hidden="true" />
                      <span>Practice</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSubject(subj.number)}
                      aria-label={isExpanded ? 'Collapse sub-sections' : 'Expand sub-sections'}
                      className="p-1 text-[#64748B] hover:text-[#0F172A] bg-transparent border-0 cursor-pointer"
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expandable Sub-Sections List */}
                {isExpanded && (
                  <ul className="list-none m-0 p-0 divide-y divide-[#E2E8F0]">
                    {visibleSubSections.map((sub) => {
                      const matched = matchQuestionsForHomepageSubSection(allCards, subj, sub);
                      return (
                        <li
                          key={sub.title}
                          className="px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-[#F9FAFB] transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-[#334155] truncate">
                              {sub.title}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                              {matched.length} MCQs
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onPracticeSubSection(
                                  subj.shortTitle,
                                  sub.title,
                                  matched
                                )
                              }
                              className="px-2.5 py-1 rounded border border-[#E2E8F0] hover:border-[#0F172A] bg-[#FFFFFF] text-[#0F172A] text-[11px] font-semibold cursor-pointer transition-colors"
                            >
                              Practice
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        {/* Dedicated Competitive Exams, Subject-Wise GK & Computer Fundamental Sub-Sections */}
        <div id="study-sheets" className="pt-4 border-t border-[#E2E8F0] space-y-4">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#64748B] m-0">
              TOPIC-WISE PRACTICE DIRECTORY
            </p>
            <h2 className="text-xl font-bold text-[#0F172A] tracking-tight m-0">
              Competitive Exams, Subject-Wise GK &amp; Computer Fundamental MCQs
            </h2>
            <p className="text-sm text-[#334155] m-0">
              Direct practice tracks covering Aptitude, Verbal &amp; Non-Verbal Reasoning, DI, Banking Awareness, State-Wise &amp; Subject GK, and MS Office.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
            {filteredTracks.map((track) => (
              <div
                key={track.id}
                className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden"
              >
                <div className="bg-[#F9FAFB] px-4 py-3 border-b border-[#E2E8F0] space-y-0.5">
                  <h3 className="text-sm font-bold text-[#0F172A] m-0">{track.title}</h3>
                  <p className="text-[11px] text-[#64748B] m-0">{track.subSections.length} Sub-Sections</p>
                </div>
                <ul className="list-none m-0 p-0 divide-y divide-[#E2E8F0]">
                  {track.subSections.map((subName) => {
                    const pool = filterCardsBySubjectTrack(allCards, track.id, subName);
                    return (
                      <li
                        key={subName}
                        className="px-4 py-2 flex items-center justify-between gap-2 hover:bg-[#F9FAFB] transition-colors"
                      >
                        <span className="text-xs font-medium text-[#334155] truncate">
                          {subName}
                        </span>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                            {pool.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => onPracticeSubSection(track.title, subName, pool)}
                            className="px-2 py-0.5 rounded border border-[#E2E8F0] hover:border-[#0F172A] bg-[#FFFFFF] text-[#0F172A] text-[11px] font-semibold cursor-pointer transition-colors"
                          >
                            Practice
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
