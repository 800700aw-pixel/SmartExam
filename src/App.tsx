import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { DesktopSidebar } from './components/DesktopSidebar';
import { MobileBottomNav } from './components/MobileBottomNav';

import { StudentDashboardView } from './components/StudentDashboardView';
import { ExamsView } from './components/ExamsView';
import { PracticeBuilder } from './components/PracticeBuilder';
import { PracticeSession } from './components/PracticeSession';
import { TestSeriesView } from './components/TestSeriesView';
import { PreviousPapersView } from './components/PreviousPapersView';
import { DailyQuizView } from './components/DailyQuizView';
import { CurrentAffairsView } from './components/CurrentAffairsView';
import { StudyMaterialView } from './components/StudyMaterialView';
import { PerformanceDashboard } from './components/PerformanceDashboard';
import { BookmarksView } from './components/BookmarksView';
import { WrongQuestionsView } from './components/WrongQuestionsView';
import { UserProfileView } from './components/UserProfileView';
import { TestRunner } from './components/TestRunner';
import { TestResultView } from './components/TestResultView';
import { ExamPortalView } from './components/ExamPortalView';
import { AdminPaidKeysManager } from './components/AdminPaidKeysManager';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminSecuritySettings } from './components/AdminSecuritySettings';
import { AppInstallModal } from './components/AppInstallModal';
import { AdminAuthService } from './services/adminAuth';
import { GeneratedCBTExam, generateOfficialSHICBTTest } from './services/cbtEngine';

import { LanguageCode, UserRole, PracticeMode, TestAttempt } from './types';
import { dbStore } from './services/dbStore';
import {
  LayoutDashboard,
  GraduationCap,
  PlusCircle,
  BrainCircuit,
  FileCheck2,
  Layers,
  Newspaper,
  Database,
  BarChart2,
  Sparkles,
  CheckCircle,
  Trash2,
  RefreshCw,
  Search,
  BookOpen,
  Filter
} from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [selectedExamId, setSelectedExamId] = useState<string>('exam_shi');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [role, setRole] = useState<UserRole>(() =>
    AdminAuthService.isAdminAuthenticated() ? 'admin' : 'student'
  );
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState<boolean>(false);

  // Active Test / Practice Session State
  const [activePracticeConfig, setActivePracticeConfig] = useState<{
    mode: PracticeMode;
    exam_id: string;
    subject_id?: string;
    topic_id?: string;
    difficulty?: 'easy' | 'medium' | 'hard';
    question_count?: number;
  } | null>(null);

  const [activeTestId, setActiveTestId] = useState<string | null>(null);
  const [activeCustomCBT, setActiveCustomCBT] = useState<GeneratedCBTExam | null>(null);
  const [completedAttempt, setCompletedAttempt] = useState<TestAttempt | null>(null);

  // Admin Queue / Management State
  const [aiGenExam, setAiGenExam] = useState<string>('exam_mahatet');
  const [aiGenSubject, setAiGenSubject] = useState<string>('sub_cdp');
  const [aiGenTopic, setAiGenTopic] = useState<string>('topic_cdp_1');
  const [aiGenCount, setAiGenCount] = useState<number>(5);
  const [aiGenDifficulty, setAiGenDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [aiGenCustom, setAiGenCustom] = useState<string>('');
  const [isAiGenerating, setIsAiGenerating] = useState<boolean>(false);
  const [aiGenSuccessMsg, setAiGenSuccessMsg] = useState<string | null>(null);

  // Ensure browser tab title is CBT-SHI & Haj Trainer
  useEffect(() => {
    document.title = 'CBT-SHI & Haj Trainer';
  }, []);

  // Keyboard shortcut listener for Staff/Admin Access (Alt + A)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.altKey && e.key.toLowerCase() === 'a') || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a')) {
        e.preventDefault();
        if (role === 'admin') {
          handleAdminLogout();
        } else {
          setIsAdminAuthModalOpen(true);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [role]);

  // Sync theme class on <html>
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Online / Offline Detection
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // PWA App Installation prompt capture
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsInstallModalOpen(false);
      console.log('CBT-SHI App was successfully installed');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleAdminLogout = () => {
    AdminAuthService.logout();
    setRole('student');
    if (currentTab.startsWith('admin_')) {
      setCurrentTab('dashboard');
    }
  };

  const handleRoleToggle = () => {
    if (role === 'admin') {
      handleAdminLogout();
    } else {
      setIsAdminAuthModalOpen(true);
    }
  };

  const handleAdminLoginSuccess = () => {
    setRole('admin');
    setCurrentTab('admin_dashboard');
  };

  const handleSelectTab = (tab: string) => {
    if (tab.startsWith('admin_')) {
      if (!AdminAuthService.isAdminAuthenticated()) {
        setIsAdminAuthModalOpen(true);
        return;
      }
    }
    setCurrentTab(tab);
    setIsMobileMenuOpen(false);
  };

  const handleStartPractice = (config: any) => {
    setActivePracticeConfig(config);
  };

  const handleStartTest = (testId: string) => {
    if (
      testId === 'test_shi_cbt_170' ||
      testId === 'test_shi_cbt_mock_1' ||
      testId === 'test_shi_official_cbt_170'
    ) {
      const generated = generateOfficialSHICBTTest();
      setActiveCustomCBT(generated);
      setActiveTestId(generated.test.id);
      return;
    }
    setActiveCustomCBT(null);
    setActiveTestId(testId);
  };

  const handleStartCustomCBT = (cbtExam: GeneratedCBTExam) => {
    setActiveCustomCBT(cbtExam);
    setActiveTestId(cbtExam.test.id);
  };

  const handleTestComplete = (attempt: TestAttempt) => {
    setCompletedAttempt(attempt);
    setActiveTestId(null);
    setActiveCustomCBT(null);
    setActivePracticeConfig(null);
  };

  const handleGenerateAIQuestions = async () => {
    try {
      setIsAiGenerating(true);
      setAiGenSuccessMsg(null);
      await dbStore.generateAIQuestions({
        exam_id: aiGenExam,
        subject_id: aiGenSubject,
        topic_id: aiGenTopic,
        difficulty: aiGenDifficulty,
        question_type: 'mcq',
        language: language,
        count: aiGenCount,
        custom_instructions: aiGenCustom,
      });
      setAiGenSuccessMsg(`Successfully generated ${aiGenCount} questions! Check the AI Review Queue.`);
    } catch (err: any) {
      alert(`AI Generation Notice: ${err?.message || 'Using fallback generator'}`);
    } finally {
      setIsAiGenerating(false);
    }
  };

  // Full Screen Overlays for Test Running / Results
  if (activePracticeConfig) {
    return (
      <PracticeSession
        config={activePracticeConfig}
        language={language}
        onComplete={handleTestComplete}
        onExit={() => setActivePracticeConfig(null)}
      />
    );
  }

  if (activeTestId) {
    return (
      <TestRunner
        test={activeCustomCBT?.test}
        questions={activeCustomCBT?.questions}
        testId={activeTestId}
        language={language}
        onComplete={handleTestComplete}
        onExit={() => {
          setActiveTestId(null);
          setActiveCustomCBT(null);
        }}
      />
    );
  }

  if (completedAttempt) {
    return (
      <TestResultView
        attempt={completedAttempt}
        language={language}
        onClose={() => setCompletedAttempt(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[var(--cream)] text-[var(--bark)] flex flex-col font-sans transition-colors duration-200">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        role={role}
        onRoleToggle={handleRoleToggle}
        theme={theme}
        onThemeToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        isOnline={isOnline}
        onSearch={setSearchQuery}
        onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
        onOpenInstallModal={() => setIsInstallModalOpen(true)}
      />

      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* Desktop Sidebar */}
        <DesktopSidebar
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
          language={language}
          role={role}
          onOpenAdminLogin={() => setIsAdminAuthModalOpen(true)}
          onLogoutAdmin={handleAdminLogout}
          onOpenInstallModal={() => setIsInstallModalOpen(true)}
        />

        {/* Mobile Drawer Navigation if Open */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="w-72 bg-[var(--cream)] h-full p-4 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <h3 className="font-serif font-bold text-lg mb-3 text-[var(--bark)]">Navigation</h3>
              <DesktopSidebar
                currentTab={currentTab}
                onSelectTab={handleSelectTab}
                language={language}
                role={role}
                onOpenAdminLogin={() => setIsAdminAuthModalOpen(true)}
                onLogoutAdmin={handleAdminLogout}
                onOpenInstallModal={() => {
                  setIsMobileMenuOpen(false);
                  setIsInstallModalOpen(true);
                }}
              />
            </div>
          </div>
        )}

        {/* Main Workspace Content Area */}
        <main className="flex-1 p-4 md:p-6 min-w-0 pb-20 md:pb-8">
          {/* STUDENT VIEWS */}
          {role === 'student' && (
            <>
              {currentTab === 'dashboard' && (
                <StudentDashboardView
                  language={language}
                  selectedExamId={selectedExamId}
                  onSelectExamId={(id) => setSelectedExamId(id)}
                  onEnterExamPortal={(id) => {
                    setSelectedExamId(id);
                    setCurrentTab('exam_portal');
                  }}
                  onSelectTab={setCurrentTab}
                  onStartPractice={handleStartPractice}
                  onStartTest={handleStartTest}
                  onOpenInstallModal={() => setIsInstallModalOpen(true)}
                />
              )}

              {currentTab === 'exam_portal' && (
                <ExamPortalView
                  examId={selectedExamId}
                  language={language}
                  onBackToDashboard={() => setCurrentTab('dashboard')}
                  onStartPractice={handleStartPractice}
                  onStartTest={handleStartTest}
                  onStartCustomCBT={handleStartCustomCBT}
                  userRole={role}
                />
              )}

              {currentTab === 'exams' && (
                <ExamsView
                  language={language}
                  onStartPractice={handleStartPractice}
                />
              )}

              {currentTab === 'practice' && (
                <PracticeBuilder
                  language={language}
                  onStartSession={handleStartPractice}
                />
              )}

              {currentTab === 'test_series' && (
                <TestSeriesView
                  language={language}
                  onStartTest={handleStartTest}
                  onStartCustomCBT={handleStartCustomCBT}
                  userRole={role}
                />
              )}

              {currentTab === 'previous_papers' && (
                <PreviousPapersView
                  language={language}
                  onStartPaperTest={handleStartTest}
                />
              )}

              {currentTab === 'daily_quiz' && (
                <DailyQuizView
                  language={language}
                  onStartQuiz={handleStartTest}
                />
              )}

              {currentTab === 'current_affairs' && (
                <CurrentAffairsView language={language} />
              )}

              {currentTab === 'study_material' && (
                <StudyMaterialView
                  language={language}
                  selectedExamId={selectedExamId}
                />
              )}

              {currentTab === 'performance' && (
                <PerformanceDashboard language={language} />
              )}

              {currentTab === 'bookmarks' && (
                <BookmarksView
                  language={language}
                  onStartPractice={handleStartPractice}
                />
              )}

              {currentTab === 'wrong_questions' && (
                <WrongQuestionsView
                  language={language}
                  onStartPractice={handleStartPractice}
                />
              )}

              {(currentTab === 'test_history' || currentTab === 'profile') && (
                <UserProfileView
                  language={language}
                  onOpenAdminLogin={() => setIsAdminAuthModalOpen(true)}
                />
              )}
            </>
          )}

          {/* ADMIN VIEWS */}
          {role === 'admin' && (
            <div className="space-y-6">
              {currentTab === 'admin_dashboard' && (
                <div className="space-y-6">
                  <div className="bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-3 bg-[var(--sage)]/10 text-[var(--sage)] rounded-xl">
                        <LayoutDashboard size={24} />
                      </div>
                      <div>
                        <h2 className="font-serif font-bold text-xl text-[var(--bark)]">Admin Control Hub</h2>
                        <p className="text-xs text-[var(--bark-muted)]">Manage exams, AI item bank, test series, and content</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                      <div className="bg-[var(--mist-light)] p-4 rounded-xl border border-[var(--mist)]">
                        <span className="text-xs font-medium text-[var(--bark-muted)]">Total Exams</span>
                        <p className="text-2xl font-serif font-bold text-[var(--bark)] mt-1">{dbStore.getExams().length}</p>
                      </div>
                      <div className="bg-[var(--mist-light)] p-4 rounded-xl border border-[var(--mist)]">
                        <span className="text-xs font-medium text-[var(--bark-muted)]">Question Bank</span>
                        <p className="text-2xl font-serif font-bold text-[var(--bark)] mt-1">{dbStore.getQuestions().length}</p>
                      </div>
                      <div className="bg-[var(--mist-light)] p-4 rounded-xl border border-[var(--mist)]">
                        <span className="text-xs font-medium text-[var(--bark-muted)]">Mock Tests</span>
                        <p className="text-2xl font-serif font-bold text-[var(--bark)] mt-1">{dbStore.getTests().length}</p>
                      </div>
                      <div className="bg-[var(--mist-light)] p-4 rounded-xl border border-[var(--mist)]">
                        <span className="text-xs font-medium text-[var(--bark-muted)]">AI Pending Review</span>
                        <p className="text-2xl font-serif font-bold text-[var(--clay)] mt-1">
                          {dbStore.getQuestions({ status: 'review' }).length}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Admin Actions */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button
                      onClick={() => setCurrentTab('admin_ai_generator')}
                      className="p-5 bg-gradient-to-br from-[var(--sage)] to-[var(--sage-dark)] text-white rounded-2xl text-left shadow-sm hover:opacity-95 transition"
                    >
                      <BrainCircuit size={28} className="mb-2" />
                      <h3 className="font-bold text-base">Generate AI Questions</h3>
                      <p className="text-xs text-white/80 mt-1">Use Gemini 3.6 Flash to craft multi-lingual exam questions</p>
                    </button>
                    <button
                      onClick={() => setCurrentTab('admin_questions')}
                      className="p-5 bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl text-left shadow-sm hover:border-[var(--sage)] transition"
                    >
                      <PlusCircle size={28} className="text-[var(--sage)] mb-2" />
                      <h3 className="font-bold text-base text-[var(--bark)]">Question Repository</h3>
                      <p className="text-xs text-[var(--bark-muted)] mt-1">Browse, edit, and approve items in the question bank</p>
                    </button>
                    <button
                      onClick={() => setCurrentTab('admin_ai_review')}
                      className="p-5 bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl text-left shadow-sm hover:border-[var(--sage)] transition"
                    >
                      <FileCheck2 size={28} className="text-[var(--clay)] mb-2" />
                      <h3 className="font-bold text-base text-[var(--bark)]">Review Queue</h3>
                      <p className="text-xs text-[var(--bark-muted)] mt-1">Approve or edit AI generated draft questions</p>
                    </button>
                  </div>

                  {/* SHI Paid CBT Key & Price Manager */}
                  <AdminPaidKeysManager />

                  {/* Admin Master Password & Session Security Settings */}
                  <AdminSecuritySettings onLogout={handleAdminLogout} />
                </div>
              )}

              {currentTab === 'admin_ai_generator' && (
                <div className="bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-6 shadow-sm space-y-6">
                  <div className="flex items-center gap-3 border-b border-[var(--mist)] pb-4">
                    <div className="p-3 bg-[var(--sage)]/10 text-[var(--sage)] rounded-xl">
                      <BrainCircuit size={24} />
                    </div>
                    <div>
                      <h2 className="font-serif font-bold text-xl text-[var(--bark)]">AI Question Generator</h2>
                      <p className="text-xs text-[var(--bark-muted)]">Automated MCQ item creation powered by Gemini AI</p>
                    </div>
                  </div>

                  {aiGenSuccessMsg && (
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-200 text-xs font-semibold flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle size={18} />
                        <span>{aiGenSuccessMsg}</span>
                      </div>
                      <button
                        onClick={() => setCurrentTab('admin_ai_review')}
                        className="px-3 py-1 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                      >
                        Go to Review Queue
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[var(--bark)] mb-1">Target Exam</label>
                      <select
                        value={aiGenExam}
                        onChange={(e) => setAiGenExam(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-[var(--mist-light)] border border-[var(--mist)] rounded-xl text-[var(--bark)]"
                      >
                        {dbStore.getExams().map((ex) => (
                          <option key={ex.id} value={ex.id}>{ex.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[var(--bark)] mb-1">Subject</label>
                      <select
                        value={aiGenSubject}
                        onChange={(e) => setAiGenSubject(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-[var(--mist-light)] border border-[var(--mist)] rounded-xl text-[var(--bark)]"
                      >
                        {dbStore.getSubjects(aiGenExam).map((s) => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[var(--bark)] mb-1">Difficulty</label>
                      <select
                        value={aiGenDifficulty}
                        onChange={(e) => setAiGenDifficulty(e.target.value as any)}
                        className="w-full px-3 py-2 text-sm bg-[var(--mist-light)] border border-[var(--mist)] rounded-xl text-[var(--bark)]"
                      >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[var(--bark)] mb-1">Number of Questions</label>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={aiGenCount}
                        onChange={(e) => setAiGenCount(parseInt(e.target.value) || 5)}
                        className="w-full px-3 py-2 text-sm bg-[var(--mist-light)] border border-[var(--mist)] rounded-xl text-[var(--bark)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--bark)] mb-1">Custom Prompt Guidance (Optional)</label>
                    <textarea
                      rows={3}
                      value={aiGenCustom}
                      onChange={(e) => setAiGenCustom(e.target.value)}
                      placeholder="e.g. Focus on Piaget's stages of cognitive development with practical classroom scenarios."
                      className="w-full px-3 py-2 text-sm bg-[var(--mist-light)] border border-[var(--mist)] rounded-xl text-[var(--bark)]"
                    />
                  </div>

                  <button
                    onClick={handleGenerateAIQuestions}
                    disabled={isAiGenerating}
                    className="w-full py-3 bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-semibold rounded-xl transition flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                  >
                    {isAiGenerating ? (
                      <>
                        <RefreshCw size={18} className="animate-spin" />
                        <span>Generating Questions with Gemini AI...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={18} />
                        <span>Generate {aiGenCount} MCQs Now</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {(currentTab === 'admin_questions' || currentTab === 'admin_ai_review') && (
                <div className="bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-serif font-bold text-xl text-[var(--bark)]">
                        {currentTab === 'admin_ai_review' ? 'AI Review Queue' : 'Question Repository'}
                      </h2>
                      <p className="text-xs text-[var(--bark-muted)]">
                        {currentTab === 'admin_ai_review'
                          ? 'Review and approve AI generated draft questions before publication'
                          : 'Manage all verified questions across exams and topics'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 mt-4">
                    {dbStore
                      .getQuestions(currentTab === 'admin_ai_review' ? { status: 'review' } : {})
                      .map((q) => (
                        <div
                          key={q.id}
                          className="p-4 bg-[var(--mist-light)] border border-[var(--mist)] rounded-xl space-y-2"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[var(--sage)] uppercase tracking-wider">
                              {q.difficulty} • {q.is_ai_generated ? '✨ AI Draft' : 'Verified'}
                            </span>
                            <span className="text-[var(--bark-muted)]">Status: {q.status}</span>
                          </div>
                          <p className="font-medium text-sm text-[var(--bark)]">{q.question_text}</p>
                          <div className="grid grid-cols-2 gap-2 text-xs text-[var(--bark-muted)]">
                            <div>A: {q.option_a}</div>
                            <div>B: {q.option_b}</div>
                            <div>C: {q.option_c}</div>
                            <div>D: {q.option_d}</div>
                          </div>
                          <div className="pt-2 flex items-center justify-end gap-2">
                            {q.status === 'review' && (
                              <button
                                onClick={() => {
                                  dbStore.saveQuestion({ ...q, status: 'published' });
                                  setCurrentTab(currentTab);
                                }}
                                className="px-3 py-1 bg-[var(--sage)] text-white text-xs font-semibold rounded-lg hover:bg-[var(--sage-dark)]"
                              >
                                Approve & Publish
                              </button>
                            )}
                            <button
                              onClick={() => {
                                dbStore.deleteQuestion(q.id);
                                setCurrentTab(currentTab);
                              }}
                              className="px-3 py-1 bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 text-xs font-semibold rounded-lg hover:bg-rose-200"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {(currentTab === 'admin_exams' ||
                currentTab === 'admin_tests' ||
                currentTab === 'admin_content' ||
                currentTab === 'admin_backup' ||
                currentTab === 'admin_analytics') && (
                <div className="bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-6 shadow-sm space-y-4">
                  <h2 className="font-serif font-bold text-xl text-[var(--bark)]">Admin Operations</h2>
                  <p className="text-xs text-[var(--bark-muted)]">Manage settings and backup dumps</p>
                  <div className="p-4 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] text-xs text-[var(--bark)]">
                    <p className="font-semibold">Local JSON Storage: Connected & Active</p>
                    <p className="mt-1 text-[var(--bark-muted)]">All changes are saved to local database storage instantly.</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Global Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm py-4 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              CBT-SHI & Haj Trainer Examination Portal
            </span>
            <span>•</span>
            <span>All Rights Reserved</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 font-semibold shadow-xs">
            <span className="text-slate-600 dark:text-slate-400 font-normal">Created by :</span>
            <span className="font-bold text-slate-900 dark:text-white">Abdul Wajid</span>
            <span className="text-emerald-400 dark:text-emerald-600">•</span>
            <a
              href="tel:9271537433"
              className="font-mono font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <span>📞</span> 9271537433
            </a>
          </div>
        </div>
      </footer>

      <MobileBottomNav
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        language={language}
        onOpenMoreDrawer={() => setIsMobileMenuOpen(true)}
      />

      {/* Secure Admin Portal Login Modal */}
      <AdminLoginModal
        isOpen={isAdminAuthModalOpen}
        onClose={() => setIsAdminAuthModalOpen(false)}
        onSuccess={handleAdminLoginSuccess}
        language={language}
      />

      {/* Official PWA / Offline App Install Modal */}
      <AppInstallModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
        deferredPrompt={deferredPrompt}
        language={language}
        onInstallSuccess={() => {
          setDeferredPrompt(null);
          setIsInstallModalOpen(false);
        }}
      />
    </div>
  );
}
