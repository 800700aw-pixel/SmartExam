import React, { useState, useEffect, useRef } from 'react';
import {
  Clock,
  Bookmark,
  Flag,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Menu,
  X,
  Send,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { Question, Test, TestAttempt, AttemptAnswer, LanguageCode } from '../types';
import { MathText } from './MathText';
import { isRTL } from '../i18n/translations';
import { dbStore } from '../services/dbStore';
import {
  ViewLanguage,
  getQuestionTextDisplay,
  getOptionTextDisplay,
  isUrduOrArabicText,
} from './ExamPortalView';

interface TestRunnerProps {
  test?: Test;
  testId?: string;
  questions?: Question[];
  language?: LanguageCode;
  onComplete?: (attempt: TestAttempt) => void;
  onExit?: () => void;
  onToggleBookmark?: (questionId: string) => void;
  bookmarkedQuestionIds?: string[];
}

export const TestRunner: React.FC<TestRunnerProps> = ({
  test: propTest,
  testId,
  questions: propQuestions,
  language: initialLanguage = 'en',
  onComplete,
  onExit,
  onToggleBookmark = (_qId: string) => {},
  bookmarkedQuestionIds = [],
}) => {
  const [activeLang, setActiveLang] = useState<ViewLanguage>(
    initialLanguage === 'ur' ? 'ur' : initialLanguage === 'hi' ? 'hi' : initialLanguage === 'mr' ? 'mr' : 'bilingual'
  );

  useEffect(() => {
    if (initialLanguage === 'ur') {
      setActiveLang('ur');
    } else if (initialLanguage === 'hi') {
      setActiveLang('hi');
    } else if (initialLanguage === 'mr') {
      setActiveLang('mr');
    }
  }, [initialLanguage]);
  const test: Test = propTest || (testId ? dbStore.getTestById(testId) : undefined) || {
    id: testId || 'test_demo',
    title: 'Practice Mock Test',
    exam_id: 'exam_mahatet',
    paper_id: '',
    description: '',
    duration_minutes: 60,
    total_questions: 10,
    marks_per_question: 1,
    negative_marks: 0.25,
    passing_marks: 5,
    question_selection_type: 'fixed',
    question_ids: [],
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const questions: Question[] = (propQuestions && propQuestions.length > 0)
    ? propQuestions
    : (test.question_ids && test.question_ids.length > 0)
    ? (test.question_ids.map((id) => dbStore.getQuestionById(id)).filter(Boolean) as Question[])
    : dbStore.getQuestions({ exam_id: test.exam_id });

  const safeQuestions = questions && questions.length > 0 ? questions : dbStore.getQuestions();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({}); // question_id -> option ('a'|'b'|'c'|'d')
  const [markedForReview, setMarkedForReview] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const [timeSpent, setTimeSpent] = useState<Record<string, number>>({}); // question_id -> seconds
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    (test?.duration_minutes || 60) * 60
  );
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showPaletteDrawer, setShowPaletteDrawer] = useState(false);
  const [timerAlert, setTimerAlert] = useState<string | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const currentQuestion = safeQuestions[currentIndex] || safeQuestions[0];
  const rtl = activeLang === 'ur' || isRTL(initialLanguage as LanguageCode);

  // Initialize visited for first question
  useEffect(() => {
    if (currentQuestion) {
      setVisited((prev) => ({ ...prev, [currentQuestion.id]: true }));
    }
  }, [currentIndex, currentQuestion]);

  // Timer countdown & Auto-save
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          handleAutoSubmit();
          return 0;
        }
        if (prev === 600) {
          setTimerAlert('⏰ 10 minutes remaining!');
          setTimeout(() => setTimerAlert(null), 4000);
        }
        if (prev === 300) {
          setTimerAlert('⚠️ 5 minutes remaining! Review your answers.');
          setTimeout(() => setTimerAlert(null), 4000);
        }
        return prev - 1;
      });

      // Increment time spent on current question
      if (currentQuestion) {
        setTimeSpent((prev) => ({
          ...prev,
          [currentQuestion.id]: (prev[currentQuestion.id] || 0) + 1,
        }));
      }
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentQuestion]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (optionKey: string) => {
    if (!currentQuestion) return;
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionKey,
    }));
  };

  const handleClearAnswer = () => {
    if (!currentQuestion) return;
    setUserAnswers((prev) => {
      const copy = { ...prev };
      delete copy[currentQuestion.id];
      return copy;
    });
  };

  const handleToggleMarkReview = () => {
    if (!currentQuestion) return;
    setMarkedForReview((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const getQuestionPaletteState = (qId: string) => {
    const isAns = userAnswers[qId] !== undefined;
    const isMarked = markedForReview[qId];
    const isVis = visited[qId];

    if (isAns && isMarked) return 'answered_marked'; // Green
    if (isMarked) return 'marked'; // Yellow
    if (isAns) return 'answered'; // Blue
    if (isVis) return 'not_answered'; // Red
    return 'not_visited'; // Grey
  };

  const handleNext = () => {
    if (currentIndex < safeQuestions.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      const nextQ = safeQuestions[nextIdx];
      if (nextQ) setVisited((prev) => ({ ...prev, [nextQ.id]: true }));
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleAutoSubmit = () => {
    calculateAndSubmit();
  };

  const calculateAndSubmit = () => {
    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    let totalMaxScore = 0;
    let rawScore = 0;

    const answerRecords: Record<string, AttemptAnswer> = {};

    safeQuestions.forEach((q) => {
      const qMarks = q.marks !== undefined ? q.marks : (test?.marks_per_question || 1);
      const qNeg = q.negative_marks !== undefined ? q.negative_marks : (test?.negative_marks || 0);
      totalMaxScore += qMarks;

      const selected = userAnswers[q.id];
      const correctAns = (q.correct_answer || 'a').toLowerCase().trim();
      const isCorrect = selected === correctAns;

      if (selected) {
        if (isCorrect) {
          correctCount++;
          rawScore += qMarks;
        } else {
          wrongCount++;
          rawScore -= qNeg;
        }
      } else {
        skippedCount++;
      }

      answerRecords[q.id] = {
        question_id: q.id,
        selected_answer: selected,
        correct_answer: correctAns,
        is_correct: isCorrect,
        is_marked: !!markedForReview[q.id],
        time_spent: timeSpent[q.id] || 0,
      };
    });

    const finalScore = Math.max(0, parseFloat(rawScore.toFixed(2)));
    const maxScore = totalMaxScore || (safeQuestions.length * (test?.marks_per_question || 1));
    const percentage = Math.round((finalScore / (maxScore || 1)) * 100);
    const attemptedCount = correctCount + wrongCount;
    const accuracy =
      attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

    const attemptResult: TestAttempt = {
      id: `attempt_${Date.now()}`,
      user_id: 'user_student_1',
      test_id: test?.id || 'test_demo',
      test_title: test?.title || 'Practice Test',
      exam_id: test?.exam_id || '',
      started_at: new Date().toISOString(),
      submitted_at: new Date().toISOString(),
      time_taken_seconds: (test?.duration_minutes || 60) * 60 - remainingSeconds,
      score: finalScore,
      max_score: maxScore,
      percentage,
      correct_count: correctCount,
      wrong_count: wrongCount,
      skipped_count: skippedCount,
      accuracy,
      status: 'completed',
      answers: answerRecords,
    };

    if (onComplete) {
      onComplete(attemptResult);
    }
  };

  // Counting for palette summary
  const answeredCount = Object.keys(userAnswers).length;
  const markedCount = Object.values(markedForReview).filter(Boolean).length;
  const notAnsweredCount = Object.keys(visited).length - answeredCount;
  const notVisitedCount = safeQuestions.length - Object.keys(visited).length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-100 dark:bg-slate-950 flex flex-col overflow-hidden select-none">
      {/* Top Header Bar */}
      <header className="bg-slate-900 text-white px-4 py-3 border-b border-slate-800 flex items-center justify-between shadow-md shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
            title="Exit test"
          >
            <ChevronLeft size={20} />
          </button>
          <div>
            <h2 className="font-bold text-sm sm:text-base tracking-tight truncate max-w-[220px] sm:max-w-md">
              {test?.title || 'Practice Test'}
            </h2>
            <div className="text-[11px] text-slate-400">
              Question {currentIndex + 1} of {safeQuestions.length}
            </div>
          </div>
        </div>

        {/* Language Selection & Timer Box */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Lang Switch */}
          <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs">
            <button
              onClick={() => setActiveLang('bilingual')}
              className={`px-2 py-1 rounded-lg font-bold transition text-[10px] sm:text-xs ${
                activeLang === 'bilingual' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              🌐
            </button>
            <button
              onClick={() => setActiveLang('en')}
              className={`px-2 py-1 rounded-lg font-bold transition text-[10px] sm:text-xs ${
                activeLang === 'en' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setActiveLang('hi')}
              className={`px-2 py-1 rounded-lg font-bold transition text-[10px] sm:text-xs ${
                activeLang === 'hi' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              HI
            </button>
            <button
              onClick={() => setActiveLang('ur')}
              className={`px-2 py-1 rounded-lg font-bold transition text-[10px] sm:text-xs ${
                activeLang === 'ur' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              UR
            </button>
          </div>

          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border font-mono font-bold text-sm sm:text-base ${
              remainingSeconds < 300
                ? 'bg-rose-950/80 border-rose-500 text-rose-400 animate-pulse'
                : 'bg-slate-800 border-slate-700 text-amber-400'
            }`}
          >
            <Clock size={18} />
            <span>{formatTimer(remainingSeconds)}</span>
          </div>

          <button
            onClick={() => setShowPaletteDrawer(true)}
            className="md:hidden p-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-200 border border-slate-700 flex items-center gap-1"
            title="Question Palette"
          >
            <Menu size={18} />
          </button>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="flex bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl items-center gap-1.5 shadow-md shadow-emerald-600/20 shrink-0"
            title="Submit Test"
          >
            <Send size={14} />
            <span>Submit<span className="hidden sm:inline"> Test</span></span>
          </button>
        </div>
      </header>

      {/* Warning Timer Banner */}
      {timerAlert && (
        <div className="bg-amber-500 text-slate-950 text-xs font-bold px-4 py-1.5 text-center shadow-md animate-bounce">
          {timerAlert}
        </div>
      )}

      {/* Main Body Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left / Center Question Box */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {currentQuestion ? (
            <div className="max-w-3xl mx-auto space-y-6">
              {/* Question Header & Action bar */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      Question {currentIndex + 1} of {safeQuestions.length}
                    </span>
                    {safeQuestions.length === 60 && (
                      <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-md ${
                        currentIndex < 35
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                          : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-800'
                      }`}>
                        {currentIndex < 35 ? 'Section A: Fact-Based (+2 Marks)' : 'Section B: Case Scenario (+4 Marks)'}
                      </span>
                    )}
                    {currentQuestion.marks && (
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                        +{currentQuestion.marks} Marks {currentQuestion.negative_marks ? `(-${currentQuestion.negative_marks})` : '(No Negative)'}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggleBookmark(currentQuestion.id)}
                      className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition ${
                        bookmarkedQuestionIds.includes(currentQuestion.id)
                          ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 text-amber-700 dark:text-amber-400'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Bookmark
                        size={15}
                        className={
                          bookmarkedQuestionIds.includes(currentQuestion.id)
                            ? 'fill-amber-500'
                            : ''
                        }
                      />
                      <span className="hidden sm:inline">Bookmark</span>
                    </button>

                    <button
                      onClick={handleToggleMarkReview}
                      className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition ${
                        markedForReview[currentQuestion.id]
                          ? 'bg-amber-500 text-white border-amber-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Sparkles size={15} />
                      <span className="hidden sm:inline">
                        {markedForReview[currentQuestion.id] ? 'Marked' : 'Mark for Review'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Question Text */}
                {(() => {
                  const qDisplay = getQuestionTextDisplay(currentQuestion, activeLang);
                  const isUrdu = isUrduOrArabicText(qDisplay.primary) || activeLang === 'ur';

                  return (
                    <div className="space-y-3">
                      <div
                        dir={isUrdu ? 'rtl' : 'ltr'}
                        className={`text-base sm:text-lg font-medium text-slate-900 dark:text-white leading-relaxed ${
                          isUrdu ? 'text-right' : ''
                        }`}
                      >
                        <MathText text={qDisplay.primary} />
                      </div>

                      {qDisplay.secondary && (
                        <div
                          dir={isUrduOrArabicText(qDisplay.secondary) ? 'rtl' : 'ltr'}
                          className={`p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border-l-3 border-indigo-500 text-sm text-slate-700 dark:text-slate-300 leading-relaxed ${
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
                  );
                })()}

                {/* Options List */}
                <div className="space-y-3 pt-2">
                  {['a', 'b', 'c', 'd'].map((key) => {
                    const optDisplay = getOptionTextDisplay(currentQuestion, key, activeLang);
                    if (!optDisplay.primary) return null;

                    const isSelected = userAnswers[currentQuestion.id] === key;
                    const isUrdu = isUrduOrArabicText(optDisplay.primary) || activeLang === 'ur';

                    return (
                      <button
                        key={key}
                        onClick={() => handleSelectOption(key)}
                        className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3.5 transition ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-700 shadow-md shadow-indigo-600/20 font-semibold'
                            : 'bg-slate-50/80 dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 hover:border-indigo-400 dark:hover:border-indigo-500'
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs uppercase shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-white text-indigo-700'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {key}
                        </div>
                        <div
                          dir={isUrdu ? 'rtl' : 'ltr'}
                          className={`flex-1 text-sm sm:text-base leading-relaxed space-y-1 ${
                            isUrdu ? 'text-right' : ''
                          }`}
                        >
                          <div>
                            <MathText text={optDisplay.primary} />
                          </div>
                          {optDisplay.secondary && (
                            <div className="text-xs text-slate-400 font-normal border-t border-slate-200/50 dark:border-slate-700/50 pt-1">
                              <MathText text={optDisplay.secondary} />
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Action Footer inside Question Box */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleClearAnswer}
                    className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-slate-200/60 dark:hover:bg-slate-800"
                  >
                    Clear
                  </button>

                  <button
                    onClick={() => setShowPaletteDrawer(true)}
                    className="md:hidden px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200 dark:border-slate-700 flex items-center gap-1.5"
                  >
                    <Menu size={14} />
                    <span>Palette</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs disabled:opacity-40"
                  >
                    Previous
                  </button>

                  {currentIndex === safeQuestions.length - 1 ? (
                    <button
                      onClick={() => setShowSubmitModal(true)}
                      className="px-5 py-2 sm:px-6 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/30 flex items-center gap-1.5 animate-pulse"
                    >
                      <Send size={14} />
                      <span>Submit Test</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20"
                    >
                      Next Question
                    </button>
                  )}

                  {/* Direct Mobile Submit */}
                  <button
                    onClick={() => setShowSubmitModal(true)}
                    className="md:hidden px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/25 flex items-center gap-1"
                  >
                    <Send size={13} />
                    <span>Submit</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500">No question available</div>
          )}
        </main>

        {/* Right Question Palette (Desktop Sidebar) */}
        <aside className="w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-5 flex-col h-full hidden md:flex shrink-0 overflow-y-auto">
          <div className="font-bold text-sm text-slate-900 dark:text-white mb-3">
            Question Palette
          </div>

          {/* Palette Color Legend */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl mb-4">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-blue-600" />
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-rose-600" />
              <span>Not Ans ({notAnsweredCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-amber-400" />
              <span>Marked ({markedCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-slate-300 dark:bg-slate-700" />
              <span>Not Visited ({notVisitedCount})</span>
            </div>
          </div>

          {/* Question Palette Number Grid */}
          <div className="grid grid-cols-5 gap-2 flex-1 overflow-y-auto align-content-start">
            {safeQuestions.map((q, idx) => {
              const state = getQuestionPaletteState(q.id);
              const isCurrent = idx === currentIndex;

              let colorClasses = 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
              if (state === 'answered') colorClasses = 'bg-blue-600 text-white font-bold';
              else if (state === 'not_answered') colorClasses = 'bg-rose-600 text-white font-bold';
              else if (state === 'marked') colorClasses = 'bg-amber-400 text-slate-950 font-bold';
              else if (state === 'answered_marked') colorClasses = 'bg-emerald-600 text-white font-bold';

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-11 h-11 rounded-xl text-xs flex items-center justify-center transition ${colorClasses} ${
                    isCurrent ? 'ring-2 ring-indigo-500 ring-offset-2 font-extrabold scale-105' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="w-full mt-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 rounded-xl shadow-md shadow-emerald-600/20"
          >
            Submit Entire Test
          </button>
        </aside>
      </div>

      {/* Mobile Question Palette Drawer */}
      {showPaletteDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex flex-col justify-end md:hidden">
          <div className="bg-white dark:bg-slate-900 rounded-t-3xl border-t border-slate-200 dark:border-slate-800 p-5 max-h-[85vh] flex flex-col shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Question Palette
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select question or submit test
                </p>
              </div>
              <button
                onClick={() => setShowPaletteDrawer(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl my-3 shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-blue-600" />
                <span>Answered ({answeredCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-rose-600" />
                <span>Not Ans ({notAnsweredCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-amber-400" />
                <span>Marked ({markedCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-slate-300 dark:bg-slate-700" />
                <span>Not Visited ({notVisitedCount})</span>
              </div>
            </div>

            {/* Question Grid */}
            <div className="grid grid-cols-5 gap-2 overflow-y-auto p-1 flex-1 my-1">
              {safeQuestions.map((q, idx) => {
                const state = getQuestionPaletteState(q.id);
                const isCurrent = idx === currentIndex;

                let colorClasses = 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
                if (state === 'answered') colorClasses = 'bg-blue-600 text-white font-bold';
                else if (state === 'not_answered') colorClasses = 'bg-rose-600 text-white font-bold';
                else if (state === 'marked') colorClasses = 'bg-amber-400 text-slate-950 font-bold';
                else if (state === 'answered_marked') colorClasses = 'bg-emerald-600 text-white font-bold';

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowPaletteDrawer(false);
                    }}
                    className={`h-11 rounded-xl text-xs flex items-center justify-center transition ${colorClasses} ${
                      isCurrent ? 'ring-2 ring-indigo-500 ring-offset-2 font-extrabold scale-105' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Bottom Actions in Drawer */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0">
              <button
                onClick={() => setShowPaletteDrawer(false)}
                className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowPaletteDrawer(false);
                  setShowSubmitModal(true);
                }}
                className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-1.5"
              >
                <Send size={14} />
                <span>Submit Entire Test</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Submit Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 max-w-md w-full shadow-2xl space-y-5">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-3">
                <Send size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Submit Test Confirmation
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Are you sure you want to finalize and submit your test?
              </p>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl text-center">
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">Answered</div>
                <div className="text-lg font-extrabold text-blue-600">{answeredCount}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">Skipped</div>
                <div className="text-lg font-extrabold text-rose-500">
                  {safeQuestions.length - answeredCount}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">Marked</div>
                <div className="text-lg font-extrabold text-amber-500">{markedCount}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs"
              >
                Continue Test
              </button>
              <button
                onClick={calculateAndSubmit}
                className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20"
              >
                Confirm & Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
