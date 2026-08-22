import React, { useState } from 'react';
import { Target, Zap, Sliders, Play, CheckCircle, Brain, RefreshCw, Bookmark } from 'lucide-react';
import { Exam, Subject, Topic, PracticeMode, QuestionDifficulty, LanguageCode } from '../types';
import { dbStore } from '../services/dbStore';

interface PracticeBuilderProps {
  exams?: Exam[];
  subjects?: Subject[];
  topics?: Topic[];
  onStartPractice?: (config: any) => void;
  onStartSession?: (config: any) => void;
  language: LanguageCode;
}

export const PracticeBuilder: React.FC<PracticeBuilderProps> = ({
  exams = dbStore.getExams(),
  subjects = dbStore.getSubjects(),
  topics = dbStore.getTopics(),
  onStartPractice,
  onStartSession,
  language,
}) => {
  const safeExams = exams || [];
  const safeSubjects = subjects || [];
  const safeTopics = topics || [];

  const [selectedExamId, setSelectedExamId] = useState<string>(safeExams[0]?.id || '');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('');
  const [difficulty, setDifficulty] = useState<QuestionDifficulty | 'all'>('all');
  const [count, setCount] = useState<number>(10);
  const [mode, setMode] = useState<PracticeMode>('practice');
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(language);

  const filteredSubjects = safeSubjects.filter((s) => !selectedExamId || s.exam_id === selectedExamId);
  const filteredTopics = safeTopics.filter((t) => !selectedSubjectId || t.subject_id === selectedSubjectId);

  const handleStart = () => {
    const config = {
      exam_id: selectedExamId,
      examId: selectedExamId,
      subject_id: selectedSubjectId,
      subjectId: selectedSubjectId,
      topic_id: selectedTopicId,
      topicId: selectedTopicId,
      difficulty: difficulty === 'all' ? undefined : difficulty,
      count,
      question_count: count,
      mode,
      language: selectedLang,
    };
    if (onStartPractice) {
      onStartPractice(config);
    } else if (onStartSession) {
      onStartSession(config);
    }
  };

  const modeOptions: { id: PracticeMode; title: string; desc: string; icon: any }[] = [
    {
      id: 'practice',
      title: 'Practice Mode',
      desc: 'Instant answer verification and detailed explanations after every question.',
      icon: CheckCircle,
    },
    {
      id: 'exam',
      title: 'Exam Mode',
      desc: 'Simulated environment with timer. Answers and explanations revealed after submission.',
      icon: Zap,
    },
    {
      id: 'random',
      title: 'Random Mixed Mode',
      desc: 'Random selection across all subjects with balanced difficulty (30% Easy, 50% Med, 20% Hard).',
      icon: RefreshCw,
    },
    {
      id: 'weak_area',
      title: 'Weak Area Focus',
      desc: 'Automatically targets questions from your lowest accuracy topics.',
      icon: Brain,
    },
    {
      id: 'revision',
      title: 'Revision Mode',
      desc: 'Re-attempts previously bookmarked questions and past incorrect questions.',
      icon: Bookmark,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
            <Target size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Smart Practice Builder</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Customize your study session by target exam, subject, topic, and practice mode.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Step 1: Mode Selection */}
          <div>
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider block mb-3">
              1. Select Practice Mode
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {modeOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = mode === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setMode(opt.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition flex flex-col justify-between ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-800/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 font-bold text-sm mb-1">
                        <Icon size={18} className={isSelected ? 'text-indigo-600' : 'text-slate-500'} />
                        <span>{opt.title}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                        {opt.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
            {/* Exam Select */}
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Target Exam
              </label>
              <select
                value={selectedExamId}
                onChange={(e) => {
                  setSelectedExamId(e.target.value);
                  setSelectedSubjectId('');
                  setSelectedTopicId('');
                }}
                className="w-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium text-xs px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="">All Exams</option>
                {safeExams.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Subject Select */}
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Subject
              </label>
              <select
                value={selectedSubjectId}
                onChange={(e) => {
                  setSelectedSubjectId(e.target.value);
                  setSelectedTopicId('');
                }}
                className="w-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium text-xs px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="">All Subjects</option>
                {filteredSubjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Topic Select */}
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Topic
              </label>
              <select
                value={selectedTopicId}
                onChange={(e) => setSelectedTopicId(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium text-xs px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="">All Topics</option>
                {filteredTopics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty */}
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium text-xs px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="all">Mixed / All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            {/* Question Count */}
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Number of Questions
              </label>
              <select
                value={count}
                onChange={(e) => setCount(parseInt(e.target.value, 10))}
                className="w-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium text-xs px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value={5}>5 Questions (Quick)</option>
                <option value={10}>10 Questions (Standard)</option>
                <option value={20}>20 Questions (In-depth)</option>
                <option value={30}>30 Questions (Full Set)</option>
              </select>
            </div>

            {/* Language */}
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Question Language
              </label>
              <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value as LanguageCode)}
                className="w-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium text-xs px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="en">English</option>
                <option value="mr">मराठी (Marathi)</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="ur">اردو (Urdu)</option>
              </select>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={handleStart}
            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-sm py-4 rounded-2xl shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition"
          >
            <Play size={18} className="fill-white" />
            <span>Start Practice Session Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
