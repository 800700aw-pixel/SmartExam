import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Sparkles,
  RotateCcw,
  Trophy,
  Globe,
  Languages,
} from 'lucide-react';
import { Question, LanguageCode, PracticeMode } from '../types';
import { MathText } from './MathText';
import { apiClient } from '../services/apiClient';
import { dbStore } from '../services/dbStore';
import {
  ViewLanguage,
  getQuestionTextDisplay,
  getOptionTextDisplay,
  getExplanationDisplay,
  isUrduOrArabicText,
} from './ExamPortalView';

interface PracticeSessionProps {
  questions?: Question[];
  config?: any;
  mode?: PracticeMode;
  language?: LanguageCode;
  onExit?: () => void;
  onComplete?: (attempt?: any) => void;
  onToggleBookmark?: (questionId: string) => void;
  bookmarkedQuestionIds?: string[];
}

export const PracticeSession: React.FC<PracticeSessionProps> = ({
  questions: propQuestions,
  config,
  mode = 'practice',
  language = 'en',
  onExit = () => {},
  onComplete,
  onToggleBookmark = (_qId: string) => {},
  bookmarkedQuestionIds = [],
}) => {
  const [practiceLang, setPracticeLang] = useState<ViewLanguage>(
    language === 'ur' ? 'ur' : language === 'hi' ? 'hi' : language === 'mr' ? 'mr' : 'bilingual'
  );

  React.useEffect(() => {
    if (language === 'ur') {
      setPracticeLang('ur');
    } else if (language === 'hi') {
      setPracticeLang('hi');
    } else if (language === 'mr') {
      setPracticeLang('mr');
    }
  }, [language]);
  const questions = propQuestions && propQuestions.length > 0
    ? propQuestions
    : config
    ? dbStore.getQuestions(config)
    : dbStore.getQuestions();

  const safeQuestions = questions && questions.length > 0 ? questions : dbStore.getQuestions();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showResultScreen, setShowResultScreen] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const currentQ = safeQuestions[currentIndex] || safeQuestions[0];

  if (!currentQ || showResultScreen) {
    let correct = 0;
    let wrong = 0;
    Object.entries(selectedAnswers).forEach(([qId, ans]) => {
      const q = safeQuestions.find((item) => item.id === qId);
      if (q && q.correct_answer?.toLowerCase().trim() === ans) {
        correct++;
      } else {
        wrong++;
      }
    });

    return (
      <div className="max-w-md mx-auto my-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-6 shadow-xl">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
          <Trophy size={32} />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Practice Session Complete!
          </h2>
          <p className="text-xs text-slate-500 mt-1">Great job practicing your target topics.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl text-center">
          <div>
            <div className="text-xs text-slate-500 font-medium">Correct</div>
            <div className="text-xl font-extrabold text-emerald-600 mt-0.5">{correct}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Wrong</div>
            <div className="text-xl font-extrabold text-rose-500 mt-0.5">{wrong}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setSelectedAnswers({});
              setCurrentIndex(0);
              setShowResultScreen(false);
            }}
            className="flex-1 py-3 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5"
          >
            <RotateCcw size={15} /> Re-practice
          </button>
          <button
            onClick={onExit}
            className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-md shadow-indigo-600/20"
          >
            Finish
          </button>
        </div>
      </div>
    );
  }

  const selectedOpt = selectedAnswers[currentQ.id];
  const correctOpt = (currentQ.correct_answer || 'a').toLowerCase().trim();

  const handleSelect = (key: string) => {
    if (selectedOpt && mode === 'practice') return; // once answered in practice mode, locked
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: key }));
  };

  const handleNext = () => {
    setAiExplanation(null);
    if (currentIndex < safeQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResultScreen(true);
    }
  };

  const handlePrev = () => {
    setAiExplanation(null);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleAskAI = async () => {
    setLoadingAi(true);
    try {
      const res = await apiClient.explainQuestion(currentQ.id, selectedOpt);
      setAiExplanation(res.explanation);
    } catch {
      setAiExplanation('Unable to generate AI explanation at this time.');
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Session Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <button
          onClick={onExit}
          className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:underline flex items-center gap-1"
        >
          <ChevronLeft size={16} /> Exit Practice
        </button>

        {/* Language Selection */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setPracticeLang('bilingual')}
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition ${
              practiceLang === 'bilingual'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            🌐 Bilingual
          </button>
          <button
            onClick={() => setPracticeLang('en')}
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition ${
              practiceLang === 'en'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setPracticeLang('hi')}
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition ${
              practiceLang === 'hi'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            हिंदी
          </button>
          <button
            onClick={() => setPracticeLang('mr')}
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition ${
              practiceLang === 'mr'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            मराठी
          </button>
          <button
            onClick={() => setPracticeLang('ur')}
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition ${
              practiceLang === 'ur'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            اردو
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
            Question {currentIndex + 1} of {safeQuestions.length}
          </span>
          <button
            onClick={() => onToggleBookmark(currentQ.id)}
            className={`p-2 rounded-xl text-xs font-semibold border ${
              bookmarkedQuestionIds.includes(currentQ.id)
                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 text-amber-600'
                : 'border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
          >
            <Bookmark
              size={16}
              className={bookmarkedQuestionIds.includes(currentQ.id) ? 'fill-amber-500' : ''}
            />
          </button>
        </div>
      </div>

      {/* Main Card */}
      {(() => {
        const qDisplay = getQuestionTextDisplay(currentQ, practiceLang);
        const explDisplay = getExplanationDisplay(currentQ, practiceLang);

        return (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="space-y-3">
              <div
                dir={isUrduOrArabicText(qDisplay.primary) || practiceLang === 'ur' ? 'rtl' : 'ltr'}
                className={`text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed ${
                  isUrduOrArabicText(qDisplay.primary) || practiceLang === 'ur' ? 'text-right' : ''
                }`}
              >
                <MathText text={qDisplay.primary} />
              </div>
              {qDisplay.secondary && (
                <div
                  dir={isUrduOrArabicText(qDisplay.secondary) ? 'rtl' : 'ltr'}
                  className={`p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border-l-3 border-indigo-500 text-sm text-slate-800 dark:text-slate-200 leading-relaxed ${
                    isUrduOrArabicText(qDisplay.secondary) ? 'text-right border-l-0 border-r-3' : ''
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
                    {isUrduOrArabicText(qDisplay.secondary) ? 'اردو ترجمہ:' : 'हिंदी अनुवाद:'}
                  </div>
                  <MathText text={qDisplay.secondary} />
                </div>
              )}
            </div>

            {/* Options */}
            <div className="space-y-3">
              {['a', 'b', 'c', 'd'].map((key) => {
                const optDisplay = getOptionTextDisplay(currentQ, key, practiceLang);
                if (!optDisplay.primary) return null;

                const isThisSelected = selectedOpt === key;
                const isThisCorrect = correctOpt === key;

                let borderAndBg =
                  'border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:border-indigo-400';

                if (selectedOpt && mode === 'practice') {
                  if (isThisCorrect) {
                    borderAndBg =
                      'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-bold';
                  } else if (isThisSelected) {
                    borderAndBg =
                      'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 font-bold';
                  }
                } else if (isThisSelected) {
                  borderAndBg = 'border-indigo-600 bg-indigo-600 text-white font-bold';
                }

                return (
                  <button
                    key={key}
                    onClick={() => handleSelect(key)}
                    className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3.5 transition ${borderAndBg}`}
                  >
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs uppercase shrink-0 mt-0.5 ${
                        isThisSelected && mode !== 'practice'
                          ? 'bg-white text-indigo-700'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {key}
                    </div>
                    <div
                      dir={isUrduOrArabicText(optDisplay.primary) || practiceLang === 'ur' ? 'rtl' : 'ltr'}
                      className={`flex-1 text-sm sm:text-base leading-relaxed space-y-1 ${
                        isUrduOrArabicText(optDisplay.primary) || practiceLang === 'ur' ? 'text-right' : ''
                      }`}
                    >
                      <div>
                        <MathText text={optDisplay.primary} />
                      </div>
                      {optDisplay.secondary && (
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-normal border-t border-slate-200/50 dark:border-slate-700/50 pt-1">
                          <MathText text={optDisplay.secondary} />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Instant Solution Box in Practice Mode */}
            {selectedOpt && mode === 'practice' && (
              <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 size={16} /> Solution & Explanation
                  </span>
                  <button
                    onClick={handleAskAI}
                    disabled={loadingAi}
                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-950/60 px-2.5 py-1 rounded-lg flex items-center gap-1"
                  >
                    <Sparkles size={13} />
                    <span>{loadingAi ? 'Asking AI...' : 'Ask AI Tutor'}</span>
                  </button>
                </div>

                <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <p>
                    <MathText text={explDisplay.primary} />
                  </p>
                  {explDisplay.secondary && (
                    <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border-l-2 border-indigo-500 text-xs">
                      <MathText text={explDisplay.secondary} />
                    </div>
                  )}
                </div>

                {currentQ.trick && (
                  <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                    ⚡ Shortcut Trick: {currentQ.trick}
                  </div>
                )}

                {aiExplanation && (
                  <div className="p-3 bg-indigo-950 text-indigo-100 rounded-xl text-xs space-y-1">
                    <div className="font-bold text-amber-300 flex items-center gap-1">
                      <Sparkles size={13} /> AI Tutor Guidance:
                    </div>
                    <div className="whitespace-pre-line">{aiExplanation}</div>
                  </div>
                )}
              </div>
            )}

            {/* Footer Navigation */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20"
              >
                {currentIndex === safeQuestions.length - 1 ? 'Finish Practice' : 'Next Question'}
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
