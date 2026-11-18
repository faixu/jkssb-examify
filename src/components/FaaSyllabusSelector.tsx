import React from 'react';
import {
  SYLLABUS_TAXONOMY,
  FaaSubjectName,
  SUBJECT_TO_CATEGORY_ID,
  CATEGORY_ID_TO_SUBJECT,
  getFaaTaxonomyTag,
} from '../utils/faaTaxonomyEngine';
import { deduplicateFlashcards } from '../data/initialDecks';
import { CategoryId, Flashcard } from '../types';
import { BookOpen, Filter, RotateCcw } from 'lucide-react';

interface FaaSyllabusSelectorProps {
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (category: CategoryId | 'all') => void;
  selectedSubTopic: string;
  onSelectSubTopic: (subTopic: string) => void;
  cards?: Flashcard[];
  compact?: boolean;
}

const FAA_SUBJECT_KEYS = Object.keys(SYLLABUS_TAXONOMY) as FaaSubjectName[];

export const FaaSyllabusSelector: React.FC<FaaSyllabusSelectorProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedSubTopic,
  onSelectSubTopic,
  cards = [],
  compact = false,
}) => {
  const activeFaaSubject: FaaSubjectName | '' =
    selectedCategory !== 'all' && CATEGORY_ID_TO_SUBJECT[selectedCategory]
      ? (CATEGORY_ID_TO_SUBJECT[selectedCategory] as FaaSubjectName)
      : '';

  const availableSubTopics: readonly string[] = activeFaaSubject
    ? SYLLABUS_TAXONOMY[activeFaaSubject]
    : [];

  const uniqueCategoryCards = React.useMemo(() => {
    if (selectedCategory === 'all') return deduplicateFlashcards(cards);
    return deduplicateFlashcards(cards.filter((c) => c.categoryId === selectedCategory));
  }, [cards, selectedCategory]);

  // Calculate question counts per subject and sub-topic if cards are passed
  const subTopicCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    if (!activeFaaSubject || uniqueCategoryCards.length === 0) return counts;
    for (const card of uniqueCategoryCards) {
      const tag = getFaaTaxonomyTag(card);
      counts[tag.sub_topic] = (counts[tag.sub_topic] || 0) + 1;
    }
    return counts;
  }, [uniqueCategoryCards, activeFaaSubject]);

  const totalSubjectQuestions = uniqueCategoryCards.length;

  const handleSubjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value === 'ALL_SUBJECTS') {
      onSelectCategory('all');
      onSelectSubTopic('All Topics');
      return;
    }
    const subjectKey = value as FaaSubjectName;
    const mappedCategory = SUBJECT_TO_CATEGORY_ID[subjectKey];
    if (mappedCategory) {
      onSelectCategory(mappedCategory);
      // Automatically reset 2nd dropdown to "All Topics" when Subject changes
      onSelectSubTopic('All Topics');
    }
  };

  const handleSubTopicChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSelectSubTopic(e.target.value);
  };

  return (
    <div
      className={`rounded-2xl border border-indigo-500/30 bg-slate-900/95 ${
        compact ? 'p-3' : 'p-4'
      } shadow-md`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-600 text-white shadow-xs shrink-0">
            <BookOpen size={14} />
          </span>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-200">
              JKSSB Accounts Assistant (Finance) 2-Tier Syllabus Filter
            </h3>
            {!compact && (
              <p className="text-[11px] text-slate-400">
                Select a Subject to dynamically unlock its official syllabus Sub-Topics
              </p>
            )}
          </div>
        </div>

        {(activeFaaSubject || selectedSubTopic !== 'All Topics') && (
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onSelectSubTopic('All Topics');
            }}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-300 hover:text-white px-2.5 py-1 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 transition-colors cursor-pointer"
          >
            <RotateCcw size={11} />
            Reset Filter
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Tier 1: Subject Dropdown */}
        <div>
          <label
            htmlFor="faa-subject-select"
            className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5"
          >
            1. Select Subject
          </label>
          <select
            id="faa-subject-select"
            value={activeFaaSubject || 'ALL_SUBJECTS'}
            onChange={handleSubjectChange}
            className="w-full px-3 py-2 text-xs sm:text-sm font-semibold bg-slate-950 border border-slate-700/90 rounded-xl text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all cursor-pointer"
          >
            <option value="ALL_SUBJECTS">
              -- Select a Subject (All 8 Official Subjects) --
            </option>
            {FAA_SUBJECT_KEYS.map((subject, idx) => (
              <option key={subject} value={subject}>
                {idx + 1}. {subject}
              </option>
            ))}
          </select>
        </div>

        {/* Tier 2: Linked Sub-Topic Dropdown */}
        <div>
          <label
            htmlFor="faa-subtopic-select"
            className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5"
          >
            <span className="inline-flex items-center gap-1">
              <Filter size={11} className="text-indigo-400" />
              2. Select Sub-Topic
            </span>
            {activeFaaSubject && cards.length > 0 && (
              <span className="text-[10px] font-mono font-bold text-emerald-400">
                {selectedSubTopic === 'All Topics'
                  ? `${totalSubjectQuestions} MCQs Available`
                  : `${subTopicCounts[selectedSubTopic] || 0} MCQs in Topic`}
              </span>
            )}
          </label>
          <select
            id="faa-subtopic-select"
            value={selectedSubTopic}
            onChange={handleSubTopicChange}
            disabled={!activeFaaSubject}
            className="w-full px-3 py-2 text-xs sm:text-sm font-semibold bg-slate-950 border border-slate-700/90 rounded-xl text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <option value="All Topics">
              {activeFaaSubject
                ? `All Topics (${availableSubTopics.length} Syllabus Clauses)`
                : 'Select a Subject first...'}
            </option>
            {availableSubTopics.map((subTopic) => {
              const count = subTopicCounts[subTopic];
              return (
                <option key={subTopic} value={subTopic}>
                  {subTopic}
                  {cards.length > 0 && count !== undefined ? ` (${count} MCQs)` : ''}
                </option>
              );
            })}
          </select>
        </div>
      </div>
    </div>
  );
};
