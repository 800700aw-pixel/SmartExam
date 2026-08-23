import React from 'react';
import { FileText, Download, ExternalLink, Play, CheckCircle2 } from 'lucide-react';
import { PreviousYearPaper, Exam } from '../types';
import { dbStore } from '../services/dbStore';

interface PreviousPapersViewProps {
  papers?: PreviousYearPaper[];
  exams?: Exam[];
  onStartOnlineTest?: (testId: string) => void;
  onStartPaperTest?: (testId: string) => void;
  language?: string;
}

export const PreviousPapersView: React.FC<PreviousPapersViewProps> = ({
  papers = dbStore.getPreviousPapers(),
  exams = dbStore.getExams(),
  onStartOnlineTest,
  onStartPaperTest,
}) => {
  const safeExams = (exams || []).filter((e) => e.is_active !== false);
  const activeExamIds = new Set(safeExams.map((e) => e.id));
  const safePapers = (papers || []).filter((p) => !p.exam_id || activeExamIds.has(p.exam_id));
  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FileText className="text-indigo-600 dark:text-indigo-400" size={24} />
          <span>Previous Year Question Papers (PYP)</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Download original question paper PDFs with answer keys or solve them as interactive online timed tests.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {safePapers.map((paper) => {
          const exam = safeExams.find((e) => e.id === paper.exam_id);
          return (
            <div
              key={paper.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm hover:border-indigo-400 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 px-2.5 py-1 rounded-lg">
                  {paper.year} • {exam?.short_name || 'EXAM'}
                </span>
                <span className="text-xs text-slate-500 font-semibold">
                  {paper.duration_minutes} Mins | {paper.total_marks} Marks
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                {paper.title}
              </h3>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {paper.is_online_available && paper.online_test_id && (
                  <button
                    onClick={() => onStartOnlineTest(paper.online_test_id!)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-600/20"
                  >
                    <Play size={14} className="fill-white" />
                    <span>Attempt Online Test</span>
                  </button>
                )}

                {paper.pdf_url && (
                  <a
                    href={paper.pdf_url}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-1.5"
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>
                )}

                {paper.answer_key_url && (
                  <a
                    href={paper.answer_key_url}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-1.5"
                  >
                    <ExternalLink size={14} />
                    <span>Answer Key</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
