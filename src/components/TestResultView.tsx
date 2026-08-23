import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Trophy,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  BookOpen,
  ArrowRight,
  Brain,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Award,
  Layers,
} from 'lucide-react';
import { TestAttempt, Question, LanguageCode } from '../types';
import { MathText } from './MathText';
import { apiClient } from '../services/apiClient';
import { dbStore } from '../services/dbStore';
import {
  getQuestionTextDisplay,
  getOptionTextDisplay,
  getExplanationDisplay,
  isUrduOrArabicText,
  ViewLanguage,
} from './ExamPortalView';

interface TestResultViewProps {
  attempt: TestAttempt;
  questions?: Question[];
  language: LanguageCode;
  onRetake?: () => void;
  onPracticeWrong?: () => void;
  onBackToDashboard?: () => void;
  onClose?: () => void;
}

export const TestResultView: React.FC<TestResultViewProps> = ({
  attempt,
  questions: propQuestions,
  language,
  onRetake,
  onPracticeWrong,
  onBackToDashboard,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'review'>('summary');
  const [aiExplanations, setAiExplanations] = useState<Record<string, string>>({});
  const [loadingAi, setLoadingAi] = useState<Record<string, boolean>>({});

  // Question resolution
  const resolvedQuestions: Question[] = React.useMemo(() => {
    if (propQuestions && propQuestions.length > 0) return propQuestions;
    if (attempt.answers) {
      const qIds = Object.keys(attempt.answers);
      const qs = qIds.map((id) => dbStore.getQuestionById(id)).filter(Boolean) as Question[];
      if (qs.length > 0) return qs;
    }
    return dbStore.getQuestions();
  }, [propQuestions, attempt.answers]);

  const is170MarksExam = attempt.max_score === 170 || resolvedQuestions.length === 60;

  // Compute Section A and Section B scores if 170-mark test
  const sectionStats = React.useMemo(() => {
    if (!is170MarksExam) return null;

    let secACorrect = 0;
    let secAWrong = 0;
    let secAScore = 0;

    let secBCorrect = 0;
    let secBWrong = 0;
    let secBScore = 0;

    resolvedQuestions.forEach((q, idx) => {
      const ans = attempt.answers?.[q.id];
      const isSecA = idx < 35;
      const marks = isSecA ? 2 : 4;
      const neg = isSecA ? 0.5 : 1.0;

      if (ans?.is_correct) {
        if (isSecA) {
          secACorrect++;
          secAScore += marks;
        } else {
          secBCorrect++;
          secBScore += marks;
        }
      } else if (ans?.selected_answer) {
        if (isSecA) {
          secAWrong++;
          secAScore -= neg;
        } else {
          secBWrong++;
          secBScore -= neg;
        }
      }
    });

    return {
      secAScore: Math.max(0, parseFloat(secAScore.toFixed(2))),
      secACorrect,
      secAWrong,
      secBScore: Math.max(0, parseFloat(secBScore.toFixed(2))),
      secBCorrect,
      secBWrong,
    };
  }, [is170MarksExam, resolvedQuestions, attempt.answers]);

  useEffect(() => {
    if (attempt.percentage >= 50) {
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // silent
      }
    }
  }, [attempt]);

  const handleAskAITutor = async (qId: string, userAns?: string) => {
    setLoadingAi((prev) => ({ ...prev, [qId]: true }));
    try {
      const res = await apiClient.explainQuestion(qId, userAns);
      setAiExplanations((prev) => ({ ...prev, [qId]: res.explanation }));
    } catch {
      setAiExplanations((prev) => ({
        ...prev,
        [qId]: 'Unable to fetch AI explanation. Please check connection.',
      }));
    } finally {
      setLoadingAi((prev) => ({ ...prev, [qId]: false }));
    }
  };

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  const isPassed = attempt.percentage >= 50;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl text-center relative overflow-hidden">
        <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-amber-500/10">
          <Trophy size={32} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Test Completed!</h2>
        <p className="text-slate-300 text-xs sm:text-sm mt-1">{attempt.test_title}</p>

        {/* Score metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mt-6 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
          <div>
            <div className="text-[10px] text-slate-300 uppercase font-bold">Total Score</div>
            <div className="text-xl sm:text-2xl font-extrabold text-amber-300 mt-0.5">
              {attempt.score} / {attempt.max_score}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-300 uppercase font-bold">Percentage</div>
            <div className="text-xl sm:text-2xl font-extrabold text-emerald-400 mt-0.5">
              {attempt.percentage}%
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-300 uppercase font-bold">Accuracy</div>
            <div className="text-xl sm:text-2xl font-extrabold text-indigo-300 mt-0.5">
              {attempt.accuracy}%
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-300 uppercase font-bold">Time Taken</div>
            <div className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
              {formatSeconds(attempt.time_taken_seconds)}
            </div>
          </div>
        </div>

        {/* Pass / Fail Status Badge */}
        <div className="mt-4">
          <span
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase ${
              isPassed
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
            }`}
          >
            {isPassed ? '✓ QUALIFIED / PASSED' : '✗ NEEDS IMPROVEMENT (Cut-off: 50%)'}
          </span>
        </div>
      </div>

      {/* Sectional Performance Breakdown for 170-Marks SHI CBT */}
      {sectionStats && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Layers size={18} className="text-amber-600" />
            <span>Official CBT Sectional Analysis (Circular No. 07)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Section A Box */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-300/60 dark:border-amber-800/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold bg-amber-600 text-white px-2 py-0.5 rounded uppercase">
                  Section A: Fact-Based (35 Qs)
                </span>
                <span className="text-xs font-extrabold text-amber-900 dark:text-amber-200">
                  {sectionStats.secAScore} / 70 Marks
                </span>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Correct: <strong className="text-emerald-600">{sectionStats.secACorrect}</strong> • Wrong: <strong className="text-rose-600">{sectionStats.secAWrong}</strong>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full"
                  style={{ width: `${Math.min(100, (sectionStats.secAScore / 70) * 100)}%` }}
                />
              </div>
            </div>

            {/* Section B Box */}
            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-300/60 dark:border-indigo-800/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold bg-indigo-600 text-white px-2 py-0.5 rounded uppercase">
                  Section B: Case Scenarios (25 Qs)
                </span>
                <span className="text-xs font-extrabold text-indigo-900 dark:text-indigo-200">
                  {sectionStats.secBScore} / 100 Marks
                </span>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Correct: <strong className="text-emerald-600">{sectionStats.secBCorrect}</strong> • Wrong: <strong className="text-rose-600">{sectionStats.secBWrong}</strong>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full rounded-full"
                  style={{ width: `${Math.min(100, (sectionStats.secBScore / 100) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl max-w-md mx-auto text-xs font-bold">
        <button
          onClick={() => setActiveTab('summary')}
          className={`flex-1 py-2.5 rounded-xl transition ${
            activeTab === 'summary'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Performance Summary
        </button>
        <button
          onClick={() => setActiveTab('review')}
          className={`flex-1 py-2.5 rounded-xl transition ${
            activeTab === 'review'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Detailed Solutions ({resolvedQuestions.length})
        </button>
      </div>

      {/* Tab 1: Summary */}
      {activeTab === 'summary' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 rounded-xl">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">Correct Answers</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {attempt.correct_count}
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 bg-rose-100 dark:bg-rose-950/50 text-rose-600 rounded-xl">
                <XCircle size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">Wrong Answers</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {attempt.wrong_count}
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl">
                <HelpCircle size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">Skipped Questions</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {attempt.skipped_count}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            {onClose && (
              <button
                onClick={onClose}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition"
              >
                Back to Dashboard
              </button>
            )}
            <button
              onClick={() => setActiveTab('review')}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition"
            >
              Review All Questions & Answers
            </button>
          </div>
        </div>
      ) : (
        /* Review Answers List */
        <div className="space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white px-2">
            Question Review & Solutions ({resolvedQuestions.length} Questions)
          </h3>

          {resolvedQuestions.map((q, idx) => {
            const ansRecord = attempt.answers?.[q.id];
            const isCorrect = ansRecord?.is_correct;
            const selected = ansRecord?.selected_answer;
            const correctAns = (q.correct_answer || 'a').toLowerCase().trim();

            const isSecA = idx < 35;
            const qMarks = isSecA ? 2 : 4;
            const qNeg = isSecA ? 0.5 : 1.0;

            const qDisplay = getQuestionTextDisplay(q, language === 'ur' ? 'ur' : language === 'hi' ? 'hi' : 'bilingual');
            const isUrdu = isUrduOrArabicText(qDisplay.primary) || language === 'ur';

            return (
              <div
                key={q.id}
                className={`bg-white dark:bg-slate-900 rounded-2xl border p-5 space-y-3 ${
                  isCorrect
                    ? 'border-emerald-200 dark:border-emerald-900/50'
                    : selected
                    ? 'border-rose-200 dark:border-rose-900/50'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                {/* Question Status Badge */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 uppercase">Question {idx + 1}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded ${
                      isSecA ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                    }`}>
                      {isSecA ? 'Section A (+2, -0.5)' : 'Section B (+4, -1.0)'}
                    </span>
                  </div>
                  {isCorrect ? (
                    <span className="text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle2 size={14} /> Correct (+{qMarks})
                    </span>
                  ) : selected ? (
                    <span className="text-rose-600 bg-rose-50 dark:bg-rose-950/50 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <XCircle size={14} /> Wrong (-{qNeg})
                    </span>
                  ) : (
                    <span className="text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                      Skipped (0)
                    </span>
                  )}
                </div>

                {/* Question Text */}
                <div
                  dir={isUrdu ? 'rtl' : 'ltr'}
                  className={`text-sm font-semibold text-slate-900 dark:text-white leading-relaxed ${
                    isUrdu ? 'text-right' : ''
                  }`}
                >
                  <MathText text={qDisplay.primary} />
                </div>

                {/* Options display */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                  {['a', 'b', 'c', 'd'].map((key) => {
                    const optDisplay = getOptionTextDisplay(q, key, language === 'ur' ? 'ur' : language === 'hi' ? 'hi' : 'bilingual');
                    if (!optDisplay.primary) return null;

                    const isThisSelected = selected === key;
                    const isThisCorrect = correctAns === key;
                    const isOptUrdu = isUrduOrArabicText(optDisplay.primary) || language === 'ur';

                    let bg = 'bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300';
                    if (isThisCorrect) {
                      bg = 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 font-bold border border-emerald-300 dark:border-emerald-700';
                    } else if (isThisSelected && !isThisCorrect) {
                      bg = 'bg-rose-100 dark:bg-rose-950 text-rose-900 dark:text-rose-200 font-bold border border-rose-300 dark:border-rose-700';
                    }

                    return (
                      <div
                        key={key}
                        dir={isOptUrdu ? 'rtl' : 'ltr'}
                        className={`p-3 rounded-xl flex items-center gap-2 ${bg} ${isOptUrdu ? 'text-right' : ''}`}
                      >
                        <span className="uppercase font-bold shrink-0">{key}.</span>
                        <div className="flex-1">
                          <MathText text={optDisplay.primary} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Explanation */}
                {(() => {
                  const expDisplay = getExplanationDisplay(q, language === 'ur' ? 'ur' : language === 'hi' ? 'hi' : 'bilingual');
                  const isExpUrdu = isUrduOrArabicText(expDisplay.primary) || language === 'ur';
                  return (
                    <div
                      dir={isExpUrdu ? 'rtl' : 'ltr'}
                      className={`mt-3 p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs space-y-1.5 border border-slate-200 dark:border-slate-800 ${
                        isExpUrdu ? 'text-right' : ''
                      }`}
                    >
                      <div className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <BookOpen size={14} className="text-indigo-600 shrink-0" />
                        <span>{isExpUrdu ? 'سرکاری وضاحتی نوٹ و رہنمائی:' : 'Official Solution & Guidelines:'}</span>
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        <MathText text={expDisplay.primary} />
                      </div>
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
