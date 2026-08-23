import React from 'react';
import { Bookmark, Trash2, Play } from 'lucide-react';
import { BookmarkItem, Question, LanguageCode } from '../types';
import { MathText } from './MathText';
import { dbStore } from '../services/dbStore';
import { getQuestionTextDisplay, getExplanationDisplay, isUrduOrArabicText } from './ExamPortalView';

interface BookmarksViewProps {
  bookmarks?: BookmarkItem[];
  questions?: Question[];
  language?: LanguageCode;
  onRemoveBookmark?: (questionId: string) => void;
  onPracticeBookmarks?: () => void;
  onStartPractice?: (config?: any) => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  bookmarks = dbStore.getBookmarks('user_student_1'),
  questions = dbStore.getQuestions(),
  language = 'en',
  onRemoveBookmark,
  onPracticeBookmarks,
}) => {
  const safeBookmarks = bookmarks || [];
  const safeQuestions = questions || [];

  const bookmarkedQuestions = safeBookmarks
    .map((b) => safeQuestions.find((q) => q.id === b.question_id))
    .filter(Boolean) as Question[];

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bookmark className="text-indigo-600 dark:text-indigo-400" size={24} />
            <span>Bookmarked Questions ({bookmarkedQuestions.length})</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Questions saved for revision and quick study before exams.
          </p>
        </div>

        {bookmarkedQuestions.length > 0 && (
          <button
            onClick={onPracticeBookmarks}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-1.5 shrink-0"
          >
            <Play size={14} className="fill-white" />
            <span>Practice Saved Questions</span>
          </button>
        )}
      </div>

      {bookmarkedQuestions.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-3">
          <Bookmark size={40} className="text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">
            No Bookmarked Questions
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            While taking tests or practicing, click the Bookmark icon on tricky questions to save them here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarkedQuestions.map((q, idx) => {
            const qDisplay = getQuestionTextDisplay(q, language === 'ur' ? 'ur' : language === 'hi' ? 'hi' : 'bilingual');
            const explDisplay = getExplanationDisplay(q, language === 'ur' ? 'ur' : language === 'hi' ? 'hi' : 'bilingual');
            const isUrdu = isUrduOrArabicText(qDisplay.primary) || language === 'ur';

            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-600 uppercase">
                    Saved Question #{idx + 1}
                  </span>
                  <button
                    onClick={() => onRemoveBookmark && onRemoveBookmark(q.id)}
                    className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-xl transition"
                    title="Remove bookmark"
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

                {explDisplay.primary && (
                  <div
                    dir={isUrdu ? 'rtl' : 'ltr'}
                    className={`p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs space-y-1 ${
                      isUrdu ? 'text-right' : ''
                    }`}
                  >
                    <div className="font-bold text-indigo-600">
                      {isUrdu ? '💡 وضاحت / حل:' : '💡 Solution:'}
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{explDisplay.primary}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
