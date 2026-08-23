import React from 'react';
import { XCircle, Play, Trash2 } from 'lucide-react';
import { WrongQuestionItem, Question, LanguageCode } from '../types';
import { MathText } from './MathText';
import { dbStore } from '../services/dbStore';
import { getQuestionTextDisplay, getExplanationDisplay, isUrduOrArabicText } from './ExamPortalView';

interface WrongQuestionsViewProps {
  wrongItems?: WrongQuestionItem[];
  questions?: Question[];
  language?: LanguageCode;
  onRemoveWrong?: (questionId: string) => void;
  onPracticeWrongSession?: () => void;
  onStartPractice?: (config?: any) => void;
}

export const WrongQuestionsView: React.FC<WrongQuestionsViewProps> = ({
  wrongItems = dbStore.getWrongQuestions('user_student_1'),
  questions = dbStore.getQuestions(),
  language = 'en',
  onRemoveWrong,
  onPracticeWrongSession,
}) => {
  const safeWrongItems = wrongItems || [];
  const safeQuestions = questions || [];

  const wrongQuestions = safeWrongItems
    .map((item) => safeQuestions.find((q) => q.id === item.question_id))
    .filter(Boolean) as Question[];

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <XCircle className="text-rose-500" size={24} />
            <span>Mistakes & Weak Questions Log ({wrongQuestions.length})</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Re-practice questions answered incorrectly in previous mock tests to eliminate weak spots.
          </p>
        </div>

        {wrongQuestions.length > 0 && (
          <button
            onClick={onPracticeWrongSession}
            className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-rose-600/20 flex items-center gap-1.5 shrink-0"
          >
            <Play size={14} className="fill-white" />
            <span>Practice Mistakes ({wrongQuestions.length})</span>
          </button>
        )}
      </div>

      {wrongQuestions.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-3">
          <XCircle size={40} className="text-emerald-500 mx-auto" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">
            No Active Mistakes!
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            You currently have zero uncorrected wrong questions. Great job!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {wrongQuestions.map((q, idx) => {
            const qDisplay = getQuestionTextDisplay(q, language === 'ur' ? 'ur' : language === 'hi' ? 'hi' : 'bilingual');
            const explDisplay = getExplanationDisplay(q, language === 'ur' ? 'ur' : language === 'hi' ? 'hi' : 'bilingual');
            const isUrdu = isUrduOrArabicText(qDisplay.primary) || language === 'ur';

            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-rose-200 dark:border-rose-900/40 p-6 space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-600 uppercase">
                    Incorrect Question #{idx + 1}
                  </span>
                  <button
                    onClick={() => onRemoveWrong && onRemoveWrong(q.id)}
                    className="p-2 text-slate-400 hover:text-slate-600 rounded-xl transition"
                    title="Remove from mistakes log"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div
                  dir={isUrdu ? 'rtl' : 'ltr'}
                  className={`text-sm font-semibold text-slate-900 dark:text-white leading-relaxed ${
                    isUrdu ? 'text-right' : ''
                  }`}
                >
                  <MathText text={qDisplay.primary} />
                </div>

                <div
                  dir={isUrdu ? 'rtl' : 'ltr'}
                  className={`p-3.5 bg-rose-50/60 dark:bg-rose-950/30 rounded-xl text-xs space-y-1 border border-rose-100 dark:border-rose-900/40 ${
                    isUrdu ? 'text-right' : ''
                  }`}
                >
                  <div className="font-bold text-rose-700 dark:text-rose-400">
                    Correct Answer: Option {(q.correct_answer || 'a').toUpperCase()}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 mt-1">
                    {explDisplay.primary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
