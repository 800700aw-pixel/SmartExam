import React from 'react';
import {
  Flame,
  Target,
  Trophy,
  ArrowRight,
  BookOpen,
  Sparkles,
  Zap,
  ShieldCheck,
  Clock,
  CheckCircle2,
  FileSpreadsheet,
  Award,
  Download,
  Smartphone,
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
  onOpenInstallModal?: () => void;
}

export const StudentDashboardView: React.FC<StudentDashboardViewProps> = ({
  exams = dbStore.getExams(),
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
  onOpenInstallModal,
}) => {
  const handleEnterExam = (id: string = 'exam_shi') => {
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
      onStartPractice({ mode: 'practice', exam_id: 'exam_shi' });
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

  const totalQuestionsCount = dbStore.getQuestions({ exam_id: 'exam_shi' }).length || 793;
  const totalNotesCount = dbStore.getStudyMaterials('exam_shi').length || 18;

  return (
    <div className="relative space-y-6 pb-12">
      {/* Subtle, standard background watermark across dashboard (light transparency) */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.035] dark:opacity-[0.06] select-none"
      >
        <img
          src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1920&q=80"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover filter contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--cream)]/60 to-[var(--cream)]" />
      </div>

      {/* =========================================================================
          GRAND HIGHLIGHTED HERO BANNER: CBT-SHI & HAJ TRAINER (ATTRACTIVE & PROMINENT)
         ========================================================================= */}
      <div className="relative z-10 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 text-white shadow-xl border border-emerald-600/40 p-6 sm:p-8 md:p-10">
        {/* Soft, beautiful Haj sacred background photo with light transparency & gentle blend */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1920&q=80"
            alt="Makkah Holy Kaaba & Grand Mosque"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-25 mix-blend-luminosity scale-105 transform transition duration-1000"
          />
          {/* Subtle gradient overlays so text remains 100% crisp and readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-teal-950/80 to-slate-950/85" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-emerald-900/30" />
        </div>

        {/* Ambient atmospheric glows */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none z-0" />
        <div className="absolute bottom-0 left-1/4 -mb-20 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl pointer-events-none z-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none z-0" />

        <div className="relative z-10 space-y-6">
          {/* Top badges & Live Streak */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/40 shadow-xs">
                <ShieldCheck size={14} className="text-amber-300" />
                HCoI & MoMA Official Pattern
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/25 text-emerald-200 border border-emerald-400/30">
                <Sparkles size={13} className="text-emerald-300" />
                Circular No. 07 Syllabus
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 text-slate-200 border border-white/10">
                <Award size={13} className="text-amber-400" />
                Selection & Certification 2026
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-emerald-100 border border-white/15">
              <Flame size={15} className="fill-amber-400 text-amber-400" />
              <span>5 Day Study Streak</span>
            </div>
          </div>

          {/* Main Title & Hero Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center text-3xl sm:text-4xl shadow-xl border-2 border-amber-300/80 shrink-0">
                  🕋
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-300">
                    State Haj Inspector & State Haj Trainer
                  </div>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-extrabold text-white tracking-tight leading-tight">
                    CBT-SHI & Haj Trainer Examination Portal
                  </h1>
                </div>
              </div>

              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl font-light">
                Official online Computer Based Test (CBT) simulator for State Haj Inspector (SHI) &amp; State Haj Trainer candidates. Featuring the official <strong className="font-semibold text-white">170-Marks Full CBT Mock Test</strong> (60 Questions | 120 Minutes) with bilingual EN/HI support, timer countdown, and 60-question interactive palette.
              </p>

              {/* KPI Counters Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 max-w-2xl">
                <div className="bg-emerald-900/60 backdrop-blur-sm border border-emerald-700/60 rounded-2xl p-3.5 text-center shadow-inner">
                  <div className="text-2xl font-bold font-mono text-amber-300">170 M</div>
                  <div className="text-[11px] font-medium text-emerald-200">Total Marks</div>
                </div>
                <div className="bg-emerald-900/60 backdrop-blur-sm border border-emerald-700/60 rounded-2xl p-3.5 text-center shadow-inner">
                  <div className="text-2xl font-bold font-mono text-white">60 Qs</div>
                  <div className="text-[11px] font-medium text-emerald-200">Full CBT Test</div>
                </div>
                <div className="bg-emerald-900/60 backdrop-blur-sm border border-emerald-700/60 rounded-2xl p-3.5 text-center shadow-inner">
                  <div className="text-2xl font-bold font-mono text-amber-300">120 Min</div>
                  <div className="text-[11px] font-medium text-emerald-200">Exam Timer</div>
                </div>
                <div className="bg-emerald-900/60 backdrop-blur-sm border border-emerald-700/60 rounded-2xl p-3.5 text-center shadow-inner">
                  <div className="text-2xl font-bold font-mono text-white">EN • HI</div>
                  <div className="text-[11px] font-medium text-emerald-200">Bilingual Mode</div>
                </div>
              </div>
            </div>

            {/* Quick Action Box inside Hero */}
            <div className="lg:col-span-4 bg-emerald-900/60 backdrop-blur-md border border-emerald-500/40 rounded-2xl p-5 space-y-3 shadow-2xl">
              <div className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center justify-between pb-1 border-b border-emerald-700/50">
                <span className="flex items-center gap-1.5">
                  <Zap size={14} className="text-amber-400" />
                  Direct CBT Exam Launch
                </span>
                <span className="text-[10px] bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full font-extrabold">
                  Official Test
                </span>
              </div>

              {/* Direct Mock Test Button - Highlighted */}
              <button
                onClick={() => handleTestLaunch('test_shi_cbt_170')}
                className="w-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-sm py-4 px-4 rounded-xl shadow-lg hover:shadow-xl transition flex items-center justify-between gap-2 group cursor-pointer active:scale-98 border-2 border-amber-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-slate-950 text-amber-400 flex items-center justify-center font-bold shrink-0">
                    <Clock size={20} className="stroke-[2.5]" />
                  </div>
                  <div className="text-left leading-tight">
                    <div className="text-sm font-extrabold">▶ Start 170-Marks Mock Test</div>
                    <div className="text-[11px] font-bold text-slate-800 opacity-95 font-sans mt-0.5">
                      State Haj Inspector (SHI) CBT Test (60 Qs)
                    </div>
                  </div>
                </div>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform stroke-[2.5]" />
              </button>

              {/* View All Mock Tests & Test Series Page */}
              <button
                onClick={() => handleTabChange('test_series')}
                className="w-full bg-emerald-950/90 hover:bg-emerald-900 text-emerald-200 hover:text-white font-bold text-xs py-3 px-4 rounded-xl border border-emerald-600/60 transition flex items-center justify-between gap-2 cursor-pointer shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <FileSpreadsheet size={15} className="text-amber-400" />
                  <span>View All Mock Tests &amp; Sectional CBTs</span>
                </div>
                <ArrowRight size={14} className="text-amber-400" />
              </button>

              {/* Enter Dedicated Exam Portal Button */}
              <button
                onClick={() => handleEnterExam('exam_shi')}
                className="w-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs py-2.5 px-4 rounded-xl border border-white/20 transition flex items-center justify-between gap-2 group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-emerald-300" />
                  <span>Exam Details &amp; Syllabus Portal</span>
                </div>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {onOpenInstallModal && (
                <button
                  onClick={onOpenInstallModal}
                  className="w-full bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 font-bold text-xs py-2.5 px-4 rounded-xl border border-emerald-500/50 transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Download size={14} className="text-amber-300 stroke-[2.5]" />
                  <span>📲 Install App on Phone / PC (ऑफलाइन ऐप)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left 2 Cols */}
        <div className="md:col-span-2 space-y-6">
          {/* Direct Mock Test Center Card */}
          <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-2xl border border-emerald-500/30 p-5 sm:p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-800/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-md shrink-0">
                    <Clock size={22} className="stroke-[2.5]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base sm:text-lg font-serif font-extrabold text-white">
                        Direct Mock Test Hub • सीधे मॉक टेस्ट दें
                      </h3>
                      <span className="text-[10px] bg-amber-400 text-slate-950 font-extrabold px-2 py-0.5 rounded-full uppercase">
                        Instant Start
                      </span>
                    </div>
                    <p className="text-xs text-emerald-200/80">
                      Real exam simulation with timer, bilingual question palette, negative marking &amp; instant AI score breakdown.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleTabChange('test_series')}
                  className="self-start sm:self-auto text-xs font-bold text-amber-300 hover:text-amber-200 flex items-center gap-1 transition underline decoration-amber-400/50 underline-offset-4"
                >
                  <span>View All 23+ Tests</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              {/* Direct Mock Test Action Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* 170 Marks Full Mock */}
                <div className="bg-white/10 hover:bg-white/15 border border-white/15 hover:border-amber-400/50 rounded-xl p-3.5 transition flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded">
                        170 MARKS
                      </span>
                      <span className="text-[11px] text-emerald-300 font-mono">120 Mins</span>
                    </div>
                    <div className="text-sm font-bold text-white mt-2 group-hover:text-amber-200 transition">
                      Full CBT-SHI Mock Test
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                      Section A (40 Qs) + Section B (20 Qs) with Circular No. 07 exact weights.
                    </div>
                  </div>
                  <button
                    onClick={() => handleTestLaunch('test_shi_cbt_170')}
                    className="mt-3 w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-xs py-2 rounded-lg transition shadow flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <span>Start Test Now</span>
                    <ArrowRight size={13} className="stroke-[2.5]" />
                  </button>
                </div>

                {/* Section A Focus Mock */}
                <div className="bg-white/10 hover:bg-white/15 border border-white/15 hover:border-emerald-400/50 rounded-xl p-3.5 transition flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                        80 MARKS
                      </span>
                      <span className="text-[11px] text-emerald-300 font-mono">60 Mins</span>
                    </div>
                    <div className="text-sm font-bold text-white mt-2 group-hover:text-emerald-200 transition">
                      Section A: Core Haj Knowledge
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                      Rules, Hajj Committee Act, Nusuk, Haramain, Air &amp; Embarkation guidelines.
                    </div>
                  </div>
                  <button
                    onClick={() => handleTestLaunch('test_section_a')}
                    className="mt-3 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 rounded-lg transition shadow flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <span>Start Section A</span>
                    <ArrowRight size={13} />
                  </button>
                </div>

                {/* Section B Scenario Mock */}
                <div className="bg-white/10 hover:bg-white/15 border border-white/15 hover:border-teal-400/50 rounded-xl p-3.5 transition flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded">
                        80 MARKS
                      </span>
                      <span className="text-[11px] text-teal-300 font-mono">45 Mins</span>
                    </div>
                    <div className="text-sm font-bold text-white mt-2 group-hover:text-teal-200 transition">
                      Section B: Scenario Case Studies
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                      Mina crisis, lost pilgrim tracing, heatstroke triage, crowd control drills.
                    </div>
                  </div>
                  <button
                    onClick={() => handleTestLaunch('test_shi_scenario_1')}
                    className="mt-3 w-full bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs py-2 rounded-lg transition shadow flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <span>Start Section B</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>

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
                  {dailyQuiz?.title || "CBT-SHI Daily Challenge Quiz"}
                </h3>
                <p className="text-xs text-[var(--bark-muted)] mt-1">
                  Sharpen your Haj Inspector scenario instincts and maintain your 🔥 5-Day streak (+50 XP).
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

          {/* Spotlight: Official 170-Marks CBT Mock Test (As shown in user image) */}
          <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-2xl border-2 border-amber-400/80 p-6 shadow-xl relative overflow-hidden space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-800/80 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    ★ Official Blueprint CBT Test
                  </span>
                  <span className="text-xs text-amber-300 font-mono font-bold">120 Mins • 170 Marks • 60 Qs</span>
                </div>
                <h3 className="text-lg sm:text-xl font-serif font-extrabold text-white">
                  State Haj Inspector (SHI) Official CBT Mock Test — 170 Marks
                </h3>
              </div>
              <button
                onClick={() => handleTestLaunch('test_shi_cbt_170')}
                className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-sm px-6 py-3 rounded-xl shadow-lg transition flex items-center justify-center gap-2 shrink-0 active:scale-95"
              >
                <span>▶ Start Mock Test Now</span>
                <ArrowRight size={16} className="stroke-[2.5]" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="bg-white/10 rounded-xl p-3 border border-white/10">
                <div className="text-xs font-bold text-amber-300">Section A: Fact-Based</div>
                <div className="text-[11px] text-slate-300 mt-0.5">35 Questions × 2 Marks = 70 Marks (Haj Policy, Meeqat, Acts)</div>
              </div>
              <div className="bg-white/10 rounded-xl p-3 border border-white/10">
                <div className="text-xs font-bold text-emerald-300">Section B: Case Scenarios</div>
                <div className="text-[11px] text-slate-300 mt-0.5">25 Questions × 4 Marks = 100 Marks (Crisis, Triage, Tasreeh)</div>
              </div>
              <div className="bg-white/10 rounded-xl p-3 border border-white/10">
                <div className="text-xs font-bold text-teal-300">Real Exam Controls</div>
                <div className="text-[11px] text-slate-300 mt-0.5">1-60 Palette • Bilingual EN/HI • No Negative Marking</div>
              </div>
            </div>
          </div>

          {/* Recommended CBT Tests for SHI */}
          <div className="bg-[var(--cream-card)] rounded-2xl border border-[var(--mist)] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-serif font-bold text-[var(--bark)] flex items-center gap-2">
                <Sparkles className="text-[var(--clay)]" size={19} />
                <span>All CBT Mock Tests for State Haj Inspector</span>
              </h3>
              <button
                onClick={() => handleTabChange('test_series')}
                className="text-xs font-semibold text-[var(--sage)] hover:underline"
              >
                View All Tests →
              </button>
            </div>

            <div className="space-y-3">
              {/* Test 1 - Full 170M */}
              <div className="p-4 rounded-xl border-2 border-amber-400/50 hover:border-amber-500 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--mist-light)] shadow-sm">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold bg-amber-500/20 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded border border-amber-400/40">
                      OFFICIAL 170 MARKS
                    </span>
                    <span className="text-xs text-[var(--bark-muted)] font-mono">120 Mins • 170 Marks • 60 Qs</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[var(--bark)] mt-1">
                    State Haj Inspector (SHI) Official CBT Mock Test — 170 Marks
                  </h4>
                  <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                    Section A (35 Qs × 2M = 70M) + Section B (25 Qs × 4M = 100M). Starts with Tasreeh capacity and official policy questions.
                  </p>
                </div>
                <button
                  onClick={() => handleTestLaunch('test_shi_cbt_170')}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-xl shrink-0 transition shadow flex items-center justify-center gap-1.5"
                >
                  <span>Start Test</span>
                  <ArrowRight size={14} className="stroke-[2.5]" />
                </button>
              </div>

              {/* Test 2 - Section B Scenario */}
              <div className="p-4 rounded-xl border border-[var(--mist)] hover:border-[var(--sage)] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--mist-light)]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold bg-[var(--sage)]/15 text-[var(--sage-dark)] px-2 py-0.5 rounded">
                      SECTION B SCENARIOS
                    </span>
                    <span className="text-xs text-[var(--bark-muted)] font-mono">60 Mins • 100 Marks • 25 Qs</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[var(--bark)] mt-1">
                    CBT SHI Case Scenarios &amp; Crisis Management Test (100 Marks)
                  </h4>
                  <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                    Mina fire drill, heat exhaustion triage, lost pilgrim tracing &amp; elderly support management (4 Marks each).
                  </p>
                </div>
                <button
                  onClick={() => handleTestLaunch('test_shi_cbt_mock_2')}
                  className="bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-bold text-xs px-4 py-2 rounded-xl shrink-0 transition"
                >
                  Start Test
                </button>
              </div>

              {/* Test 3 - Section A Fact-Based */}
              <div className="p-4 rounded-xl border border-[var(--mist)] hover:border-[var(--sage)] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--mist-light)]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded">
                      SECTION A FACTS
                    </span>
                    <span className="text-xs text-[var(--bark-muted)] font-mono">60 Mins • 70 Marks • 35 Qs</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[var(--bark)] mt-1">
                    CBT SHI Fact-Based Policy &amp; Guidelines Rapid Test (70 Marks)
                  </h4>
                  <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                    High-yield policy rules, Haj Committee Act 2002, 1:150 deputation ratio, quota percentages, and health norms.
                  </p>
                </div>
                <button
                  onClick={() => handleTestLaunch('test_shi_cbt_mock_3')}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-2 rounded-xl shrink-0 transition"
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
                <span>Modules Needing Review</span>
                <span className="text-[10px] text-[var(--clay)] font-extrabold">Priority</span>
              </div>
              <div className="space-y-2">
                <div className="p-2.5 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[var(--bark)]">
                      Haj Suvidha App & Portals
                    </div>
                    <div className="text-[10px] text-[var(--clay)]">Accuracy: 58%</div>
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
                      First Aid & Heat Stroke Triage
                    </div>
                    <div className="text-[10px] text-[var(--clay)]">Accuracy: 64%</div>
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
          <div className="bg-gradient-to-br from-[var(--sage-dark)] to-[var(--sage)] text-white rounded-2xl p-5 shadow-sm space-y-2.5">
            <div className="flex items-center gap-2 text-[var(--leaf-light)] text-xs font-bold uppercase tracking-wider">
              <BookOpen size={15} />
              <span>Key Guideline Revision</span>
            </div>
            <h4 className="font-serif font-bold text-sm text-white">
              Haj Suvidha SOS & Lost Pilgrim Protocol
            </h4>
            <p className="text-xs text-[var(--mist-light)] leading-relaxed">
              When an SOS alert is triggered in Mina, immediately verify the pilgrim's Wristband RFID / QR Code, GPS coordinates on the Inspector dashboard, and notify the nearest sector Maktab office.
            </p>
            <button
              onClick={() => handleTabChange('study_material')}
              className="mt-2 bg-[var(--cream)] text-[var(--sage-dark)] font-bold text-xs px-3.5 py-1.5 rounded-lg shadow-sm hover:bg-[var(--mist-light)] transition inline-flex items-center gap-1"
            >
              <span>Read Full Guidelines</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
