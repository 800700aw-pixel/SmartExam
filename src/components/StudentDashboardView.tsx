import React, { useState } from 'react';
import {
  Flame,
  Target,
  Trophy,
  ArrowRight,
  BookOpen,
  Sparkles,
  Zap,
  CheckCircle,
} from 'lucide-react';
import { Exam, PerformanceSummary, LanguageCode, DailyQuiz } from '../types';
import { dbStore } from '../services/dbStore';

interface StudentDashboardViewProps {
  exams?: Exam[];
  selectedExamId?: string;
  onSelectExamId?: (id: string) => void;
  onEnterExamPortal?: (examId: string) => void;
  performance?: PerformanceSummary | null;
  dailyQuiz?: DailyQuiz | null;
  onStartDailyQuiz?: () => void;
  onStartPractice?: (config?: any) => void;
  onStartTest?: (testId: string) => void;
  onNavigateTab?: (tab: string) => void;
  onSelectTab?: (tab: string) => void;
  language: LanguageCode;
}

export const StudentDashboardView: React.FC<StudentDashboardViewProps> = ({
  exams = dbStore.getExams(),
  selectedExamId: propsSelectedExamId,
  onSelectExamId,
  onEnterExamPortal,
  performance = dbStore.getPerformanceSummary('user_student_1'),
  dailyQuiz = dbStore.getTodayDailyQuiz(),
  onStartDailyQuiz,
  onStartPractice,
  onStartTest,
  onNavigateTab,
  onSelectTab,
  language,
}) => {
  const safeExams = exams || [];
  const [internalExamId, setInternalExamId] = useState<string>(
    propsSelectedExamId || (safeExams[0] ? safeExams[0].id : 'exam_shi')
  );

  const activeExamId = propsSelectedExamId || internalExamId;
  const currentExam = safeExams.find((e) => e.id === activeExamId) || safeExams[0];

  const handleExamChange = (id: string) => {
    setInternalExamId(id);
    if (onSelectExamId) onSelectExamId(id);
  };

  const handleEnterExam = (id: string) => {
    if (onEnterExamPortal) {
      onEnterExamPortal(id);
    } else if (onSelectExamId) {
      onSelectExamId(id);
      if (onSelectTab) onSelectTab('exam_portal');
    }
  };

  const handleTabChange = (tab: string) => {
    if (onNavigateTab) onNavigateTab(tab);
    if (onSelectTab) onSelectTab(tab);
  };

  const handlePracticeLaunch = () => {
    if (onStartPractice) {
      onStartPractice({ mode: 'practice', exam_id: activeExamId });
    } else {
      handleTabChange('practice');
    }
  };

  const handleTestLaunch = (testId: string) => {
    if (onStartTest) {
      onStartTest(testId);
    } else {
      handleTabChange('test_series');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Welcome Banner - Natural Tones Earthy Gradient */}
      <div className="bg-gradient-to-r from-[var(--sage-dark)] via-[var(--sage)] to-[var(--bark-light)] text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-[var(--leaf-light)] text-xs font-semibold uppercase tracking-widest mb-1">
              <span>Welcome Back 👋</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-[var(--cream)] font-bold">
                <Flame size={14} className="fill-[var(--clay)] text-[var(--clay)]" /> 5 Day Streak
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              Ready to ace your target exam?
            </h2>
            <p className="text-[var(--mist-light)] text-sm mt-1 max-w-xl">
              Select any target exam below to enter its dedicated workspace with exclusive study materials, question practice, and tests.
            </p>
          </div>
        </div>
      </div>

      {/* DIRECT EXAM PORTALS GRID - Click to enter isolated exam environment */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-serif font-bold text-[var(--bark)] flex items-center gap-2">
              <span>
                {language === 'ur'
                  ? 'اپنے مطلوبہ امتحان کا انتخاب کریں (Select Target Exam)'
                  : language === 'hi'
                  ? 'अपनी लक्षित परीक्षा चुनें (Select Your Target Exam)'
                  : language === 'mr'
                  ? 'आपली लक्ष्य परीक्षा निवडा (Select Your Target Exam)'
                  : 'Select Your Target Exam'}
              </span>
            </h3>
            <p className="text-xs text-[var(--bark-muted)]">
              Entering an exam displays only its dedicated study materials, questions with instant solutions, and tests.
            </p>
          </div>
          <span className="text-[10px] bg-[var(--sage)]/10 text-[var(--sage-dark)] font-extrabold px-3 py-1 rounded-full uppercase hidden sm:inline-block">
            {safeExams.length} Available Portals
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {safeExams.map((exam) => {
            const qCount = dbStore.getQuestions({ exam_id: exam.id }).length;
            const matCount = dbStore.getStudyMaterials(exam.id).length;
            const isSHI = exam.id === 'exam_shi';

            return (
              <div
                key={exam.id}
                onClick={() => handleEnterExam(exam.id)}
                className={`p-5 rounded-3xl border transition flex flex-col justify-between cursor-pointer group shadow-sm hover:shadow-md ${
                  isSHI
                    ? 'bg-gradient-to-b from-[var(--cream-card)] to-[var(--mist-light)] border-[var(--sage)] ring-2 ring-[var(--sage)]/30'
                    : 'bg-[var(--cream-card)] border-[var(--mist)] hover:border-[var(--sage)]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl p-2 bg-[var(--mist)]/40 rounded-2xl group-hover:scale-110 transition">
                      {exam.logo || '🎓'}
                    </span>
                    <span className="text-[10px] font-extrabold bg-[var(--sage)]/10 text-[var(--sage-dark)] px-2.5 py-1 rounded-lg uppercase">
                      {exam.category}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-serif font-bold text-base text-[var(--bark)] group-hover:text-[var(--sage)] transition">
                        {exam.short_name}
                      </h4>
                      {isSHI && (
                        <span className="text-[9px] bg-[var(--clay)] text-white font-extrabold px-1.5 py-0.5 rounded-md uppercase">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--bark-muted)] mt-1 line-clamp-2 leading-relaxed">
                      {exam.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[var(--mist)] flex items-center justify-between">
                  <div className="text-[11px] text-[var(--bark-muted)]">
                    <strong className="text-[var(--bark)]">{qCount}</strong> Questions •{' '}
                    <strong className="text-[var(--bark)]">{matCount}</strong> Notes
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEnterExam(exam.id);
                    }}
                    className="bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-bold text-xs px-3.5 py-1.5 rounded-xl flex items-center gap-1 shadow-xs transition"
                  >
                    <span>Enter Portal →</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left 2 Cols */}
        <div className="md:col-span-2 space-y-6">
          {/* Daily Quiz Challenge Card */}
          <div className="bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[var(--clay)] flex items-center justify-center text-white shadow-md shrink-0">
                <Flame size={26} className="fill-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[var(--clay)] uppercase tracking-wider">
                    Today's Challenge
                  </span>
                  <span className="text-[10px] bg-[var(--sage)] text-white font-extrabold px-2 py-0.5 rounded-full">
                    5 Qs | 10 Min
                  </span>
                </div>
                <h3 className="text-lg font-serif font-bold text-[var(--bark)] mt-0.5">
                  {dailyQuiz?.title || "Today's Daily Challenge Quiz"}
                </h3>
                <p className="text-xs text-[var(--bark-muted)] mt-1">
                  Complete today's daily quiz to maintain your 🔥 5-Day streak and earn +50 XP.
                </p>
              </div>
            </div>
            <button
              onClick={() => (onStartDailyQuiz ? onStartDailyQuiz() : handleTestLaunch('daily'))}
              className="bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-bold text-xs px-5 py-3 rounded-xl shadow-sm flex items-center justify-center gap-2 shrink-0 transition"
            >
              <span>Attempt Today's Quiz</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Quick Action Practice Builder Launch */}
          <div className="bg-[var(--cream-card)] rounded-2xl border border-[var(--mist)] p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-serif font-bold text-[var(--bark)] flex items-center gap-2">
                  <Target className="text-[var(--sage)]" size={20} />
                  <span>Topic-wise Practice Mode</span>
                </h3>
                <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                  Select subjects and topics to practice questions with instant solutions.
                </p>
              </div>
              <button
                onClick={handlePracticeLaunch}
                className="bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-sm flex items-center gap-1.5 transition"
              >
                <span>Launch Builder</span>
                <Zap size={14} />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div
                onClick={handlePracticeLaunch}
                className="p-3 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] hover:border-[var(--sage)] cursor-pointer transition text-center"
              >
                <div className="text-xs font-bold text-[var(--bark)]">Practice Mode</div>
                <div className="text-[10px] text-[var(--bark-muted)] mt-0.5">Instant Explanation</div>
              </div>
              <div
                onClick={handlePracticeLaunch}
                className="p-3 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] hover:border-[var(--sage)] cursor-pointer transition text-center"
              >
                <div className="text-xs font-bold text-[var(--bark)]">Exam Mode</div>
                <div className="text-[10px] text-[var(--bark-muted)] mt-0.5">Timed Practice</div>
              </div>
              <div
                onClick={() => handleTabChange('wrong_questions')}
                className="p-3 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] hover:border-[var(--clay)] cursor-pointer transition text-center"
              >
                <div className="text-xs font-bold text-[var(--clay)]">Weak Area Mode</div>
                <div className="text-[10px] text-[var(--bark-muted)] mt-0.5">Focus Mistakes</div>
              </div>
              <div
                onClick={() => handleTabChange('bookmarks')}
                className="p-3 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] hover:border-[var(--sage)] cursor-pointer transition text-center"
              >
                <div className="text-xs font-bold text-[var(--sage)]">Revision Mode</div>
                <div className="text-[10px] text-[var(--bark-muted)] mt-0.5">Bookmarked Qs</div>
              </div>
            </div>
          </div>

          {/* Recommended Tests */}
          <div className="bg-[var(--cream-card)] rounded-2xl border border-[var(--mist)] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-serif font-bold text-[var(--bark)] flex items-center gap-2">
                <Sparkles className="text-[var(--clay)]" size={19} />
                <span>Recommended Mock Tests for {currentExam?.short_name || 'MAHATET'}</span>
              </h3>
              <button
                onClick={() => handleTabChange('test_series')}
                className="text-xs font-semibold text-[var(--sage)] hover:underline"
              >
                View All Tests →
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-xl border border-[var(--mist)] hover:border-[var(--sage)] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--mist-light)]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold bg-[var(--sage)]/10 text-[var(--sage)] px-2 py-0.5 rounded">
                      FULL MOCK
                    </span>
                    <span className="text-xs text-[var(--bark-muted)]">150 Mins • 150 Marks</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[var(--bark)] mt-1">
                    {currentExam?.short_name || 'MAHATET'} Full Paper 1 Mock Test
                  </h4>
                  <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                    Covers Child Dev, Mathematics, Marathi, English, and EVS.
                  </p>
                </div>
                <button
                  onClick={() => handleTestLaunch('test_mahatet_mock_1')}
                  className="bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-bold text-xs px-4 py-2 rounded-xl shrink-0"
                >
                  Start Test
                </button>
              </div>

              <div className="p-4 rounded-xl border border-[var(--mist)] hover:border-[var(--sage)] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--mist-light)]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold bg-[var(--sage)]/10 text-[var(--sage)] px-2 py-0.5 rounded">
                      SUBJECT TEST
                    </span>
                    <span className="text-xs text-[var(--bark-muted)]">30 Mins • Mathematics</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[var(--bark)] mt-1">
                    Mathematics & Pedagogy Practice Mock
                  </h4>
                  <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                    Speed & accuracy booster for math calculations.
                  </p>
                </div>
                <button
                  onClick={() => handleTestLaunch('test_mahatet_mock_2')}
                  className="bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-bold text-xs px-4 py-2 rounded-xl shrink-0"
                >
                  Start Test
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Performance Summary Sidebar */}
        <div className="space-y-6">
          {/* Performance Card */}
          <div className="bg-[var(--cream-card)] rounded-2xl border border-[var(--mist)] p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--mist)] pb-3">
              <h3 className="font-serif font-bold text-sm text-[var(--bark)] flex items-center gap-2">
                <Trophy size={18} className="text-[var(--clay)]" />
                <span>Your Performance</span>
              </h3>
              <button
                onClick={() => handleTabChange('performance')}
                className="text-xs font-semibold text-[var(--sage)] hover:underline"
              >
                Details →
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-[var(--mist-light)] rounded-xl text-center">
                <div className="text-xs text-[var(--bark-muted)]">Questions Attempted</div>
                <div className="text-xl font-serif font-extrabold text-[var(--bark)] mt-1">
                  {performance?.total_questions_attempted || 320}
                </div>
              </div>
              <div className="p-3 bg-[var(--mist-light)] rounded-xl text-center">
                <div className="text-xs text-[var(--bark-muted)]">Tests Completed</div>
                <div className="text-xl font-serif font-extrabold text-[var(--bark)] mt-1">
                  {performance?.total_tests_taken || 14}
                </div>
              </div>
              <div className="p-3 bg-[var(--sage)]/10 rounded-xl text-center">
                <div className="text-xs text-[var(--sage)]">Accuracy %</div>
                <div className="text-xl font-serif font-extrabold text-[var(--sage)] mt-1">
                  {performance?.average_accuracy || 78}%
                </div>
              </div>
              <div className="p-3 bg-[var(--mist-light)] rounded-xl text-center">
                <div className="text-xs text-[var(--bark-muted)]">Best Score</div>
                <div className="text-xl font-serif font-extrabold text-[var(--bark)] mt-1">
                  {performance?.best_score || 88}
                </div>
              </div>
            </div>

            {/* Weak Topics Widget */}
            <div className="pt-2">
              <div className="text-xs font-bold text-[var(--bark)] mb-2 flex items-center justify-between">
                <span>Weak Topics Identified</span>
                <span className="text-[10px] text-[var(--clay)] font-extrabold">Needs Review</span>
              </div>
              <div className="space-y-2">
                <div className="p-2.5 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[var(--bark)]">
                      Profit & Loss
                    </div>
                    <div className="text-[10px] text-[var(--clay)]">Accuracy: 48%</div>
                  </div>
                  <button
                    onClick={handlePracticeLaunch}
                    className="text-[10px] font-bold bg-[var(--clay)] text-white px-2.5 py-1 rounded-lg hover:bg-[var(--clay-hover)]"
                  >
                    Practice
                  </button>
                </div>
                <div className="p-2.5 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[var(--bark)]">
                      Child Development Theories
                    </div>
                    <div className="text-[10px] text-[var(--clay)]">Accuracy: 52%</div>
                  </div>
                  <button
                    onClick={handlePracticeLaunch}
                    className="text-[10px] font-bold bg-[var(--clay)] text-white px-2.5 py-1 rounded-lg hover:bg-[var(--clay-hover)]"
                  >
                    Practice
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Study Material Flashcard */}
          <div className="bg-[var(--sage)] text-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 text-[var(--leaf-light)] text-xs font-bold uppercase tracking-wider mb-2">
              <BookOpen size={15} />
              <span>Study Material Note</span>
            </div>
            <h4 className="font-serif font-bold text-sm text-white">
              Percentage to Fraction Conversion Sheet
            </h4>
            <p className="text-xs text-[var(--mist-light)] mt-1 line-clamp-2">
              Memorize 1/3 = 33.33%, 1/8 = 12.5% to calculate profit and loss problems 2x faster in MAHATET.
            </p>
            <button
              onClick={() => handleTabChange('study_material')}
              className="mt-3 bg-[var(--cream)] text-[var(--sage-dark)] font-bold text-xs px-3 py-1.5 rounded-lg shadow-sm hover:bg-[var(--mist-light)] transition"
            >
              Read Full Formulas →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
