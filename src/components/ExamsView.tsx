import React, { useState } from 'react';
import { GraduationCap, BookOpen, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { Exam, ExamPaper, Subject } from '../types';
import { dbStore } from '../services/dbStore';

interface ExamsViewProps {
  exams?: Exam[];
  papers?: ExamPaper[];
  subjects?: Subject[];
  onSelectExamForPractice?: (examId: string) => void;
  onSelectExamForTests?: (examId: string) => void;
  onStartPractice?: (config?: any) => void;
  language?: string;
}

export const ExamsView: React.FC<ExamsViewProps> = ({
  exams = dbStore.getExams(),
  papers = dbStore.getPapers(),
  subjects = dbStore.getSubjects(),
  onSelectExamForPractice,
  onSelectExamForTests,
  onStartPractice,
}) => {
  const safeExams = (exams || []).filter((e) => e.is_active !== false);
  const safePapers = papers || [];
  const safeSubjects = subjects || [];

  const [activeExamId, setActiveExamId] = useState<string>(safeExams[0]?.id || '');
  const activeExam = safeExams.find((e) => e.id === activeExamId) || safeExams[0];

  const examPapers = safePapers.filter((p) => p.exam_id === activeExamId);
  const examSubjects = safeSubjects.filter((s) => s.exam_id === activeExamId);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="text-indigo-600 dark:text-indigo-400" size={24} />
            <span>Competitive Exam Catalog</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Explore eligibility, pattern, syllabus, papers, and tests for your target exam.
          </p>
        </div>
      </div>

      {/* Exam Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {safeExams.map((exam) => {
          const isActive = exam.id === activeExamId;
          return (
            <button
              key={exam.id}
              onClick={() => setActiveExamId(exam.id)}
              className={`px-4 py-2.5 rounded-2xl font-bold text-xs whitespace-nowrap transition flex items-center gap-2 shrink-0 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              <span>{exam.logo || '🎓'}</span>
              <span>{exam.short_name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Exam Overview Details */}
      {activeExam && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div>
              <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-1">
                {activeExam.category} • {activeExam.exam_type}
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {activeExam.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                {activeExam.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onSelectExamForPractice(activeExam.id)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm"
              >
                Practice Questions
              </button>
              <button
                onClick={() => onSelectExamForTests(activeExam.id)}
                className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700"
              >
                Mock Tests
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Eligibility & Pattern */}
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                <div className="font-bold text-xs text-slate-800 dark:text-slate-200 mb-1">
                  📋 Qualification & Eligibility
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {activeExam.eligibility || 'Graduation or professional diploma required.'}
                </p>
              </div>

              <div className="p-4 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-2xl border border-indigo-100 dark:border-indigo-900/40">
                <div className="font-bold text-xs text-indigo-900 dark:text-indigo-300 mb-1">
                  ⏱️ Exam Pattern & Marking Scheme
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeExam.pattern_summary || '150 Questions | 150 Marks | 150 Minutes'}
                </p>
              </div>
            </div>

            {/* Syllabus & Subjects */}
            <div className="space-y-3">
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                Core Subjects in {activeExam.short_name}
              </div>
              <div className="space-y-2">
                {examSubjects.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {sub.name}
                      </div>
                      <div className="text-[10px] text-slate-500">{sub.description}</div>
                    </div>
                    <BookOpen size={16} className="text-indigo-500 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
