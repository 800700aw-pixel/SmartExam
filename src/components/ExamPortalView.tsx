import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Target,
  Layers,
  FileText,
  BarChart2,
  Sparkles,
  CheckCircle2,
  XCircle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  Filter,
  Flame,
  Download,
  ExternalLink,
  BrainCircuit,
  HelpCircle,
  Trophy,
  Share2,
  BookMarked,
  Info,
  Check,
  Zap,
  Languages,
  Globe,
} from 'lucide-react';
import {
  Exam,
  Subject,
  Topic,
  Question,
  StudyMaterial,
  Test,
  LanguageCode,
  PracticeMode,
} from '../types';
import { dbStore } from '../services/dbStore';
import { MathText } from './MathText';
import { apiClient } from '../services/apiClient';
import { getUrduText, isUrduOrArabicText, isDevanagariText } from '../utils/urduConverter';
import {
  generateOfficialSHICBTTest,
  isSHITestUnlocked,
  GeneratedCBTExam,
  getPaidSettings,
} from '../services/cbtEngine';
import { SHIPremiumPassModal } from './SHIPremiumPassModal';

export type ViewLanguage = 'bilingual' | 'en' | 'hi' | 'mr' | 'ur';

export { isUrduOrArabicText, getUrduText };

export function getQuestionTextDisplay(q: Question, lang: ViewLanguage): { primary: string; secondary?: string | null } {
  if (lang === 'en') {
    if (q.translations?.en?.question_text) return { primary: q.translations.en.question_text };
    if (q.question_text.includes(' / ')) {
      return { primary: q.question_text.split(' / ')[0].trim() };
    }
    return { primary: q.question_text };
  }

  if (lang === 'hi') {
    if (q.translations?.hi?.question_text) return { primary: q.translations.hi.question_text };
    if (q.question_text.includes(' / ')) {
      const parts = q.question_text.split(' / ');
      for (let i = 1; i < parts.length; i++) {
        if (/[\u0900-\u097F]/.test(parts[i])) {
          return { primary: parts[i].trim() };
        }
      }
      return { primary: parts.length > 1 ? parts[1].trim() : parts[0].trim() };
    }
    return { primary: q.translations?.hi?.question_text || q.question_text };
  }

  if (lang === 'mr') {
    if (q.translations?.mr?.question_text) return { primary: q.translations.mr.question_text };
    if (q.translations?.hi?.question_text) return { primary: q.translations.hi.question_text };
    if (q.question_text.includes(' / ')) {
      const parts = q.question_text.split(' / ');
      for (let i = 1; i < parts.length; i++) {
        if (/[\u0900-\u097F]/.test(parts[i])) {
          return { primary: parts[i].trim() };
        }
      }
    }
    return { primary: q.question_text };
  }

  if (lang === 'ur') {
    if (q.translations?.ur?.question_text) return { primary: q.translations.ur.question_text };
    // Extract or convert to authentic Urdu
    const urduConverted = getUrduText(q.question_text);
    if (urduConverted) return { primary: urduConverted };
    return { primary: q.question_text };
  }

  // Bilingual Mode (Default)
  if (q.translations?.en?.question_text && q.translations?.hi?.question_text && q.translations.en.question_text !== q.translations.hi.question_text) {
    return {
      primary: q.translations.en.question_text,
      secondary: q.translations.hi.question_text,
    };
  }

  if (q.question_text.includes(' / ')) {
    const parts = q.question_text.split(' / ');
    return {
      primary: parts[0].trim(),
      secondary: parts.slice(1).join(' / ').trim(),
    };
  }

  return { primary: q.question_text };
}

export function getOptionTextDisplay(q: Question, key: string, lang: ViewLanguage): { primary: string; secondary?: string | null } {
  const rawKey = `option_${key}` as keyof Question;
  const rawText = String((q as any)[rawKey] || '');

  if (lang === 'en') {
    const enTrans = q.translations?.en?.[`option_${key}` as keyof typeof q.translations.en];
    if (enTrans) return { primary: enTrans };
    if (rawText.includes(' / ')) {
      return { primary: rawText.split(' / ')[0].trim() };
    }
    return { primary: rawText };
  }

  if (lang === 'hi') {
    const hiTrans = q.translations?.hi?.[`option_${key}` as keyof typeof q.translations.hi];
    if (hiTrans) return { primary: hiTrans };
    if (rawText.includes(' / ')) {
      const parts = rawText.split(' / ');
      for (let i = 1; i < parts.length; i++) {
        if (/[\u0900-\u097F]/.test(parts[i])) {
          return { primary: parts[i].trim() };
        }
      }
      return { primary: parts.length > 1 ? parts[1].trim() : parts[0].trim() };
    }
    return { primary: rawText };
  }

  if (lang === 'mr') {
    const mrTrans = q.translations?.mr?.[`option_${key}` as keyof typeof q.translations.mr];
    if (mrTrans) return { primary: mrTrans };
    const hiTrans = q.translations?.hi?.[`option_${key}` as keyof typeof q.translations.hi];
    if (hiTrans) return { primary: hiTrans };
    return { primary: rawText };
  }

  if (lang === 'ur') {
    const urTrans = q.translations?.ur?.[`option_${key}` as keyof typeof q.translations.ur];
    if (urTrans) return { primary: urTrans };
    // Convert to authentic Urdu
    const urduConverted = getUrduText(rawText);
    if (urduConverted) return { primary: urduConverted };
    return { primary: rawText };
  }

  // Bilingual Mode
  if (q.translations?.en?.[`option_${key}` as keyof typeof q.translations.en] && q.translations?.hi?.[`option_${key}` as keyof typeof q.translations.hi]) {
    return {
      primary: q.translations.en[`option_${key}` as keyof typeof q.translations.en] as string,
      secondary: q.translations.hi[`option_${key}` as keyof typeof q.translations.hi] as string,
    };
  }

  if (rawText.includes(' / ')) {
    const parts = rawText.split(' / ');
    return {
      primary: parts[0].trim(),
      secondary: parts.slice(1).join(' / ').trim(),
    };
  }

  return { primary: rawText };
}

export function getExplanationDisplay(q: Question, lang: ViewLanguage): { primary: string; secondary?: string | null } {
  if (lang === 'en') {
    return {
      primary: q.translations?.en?.explanation || q.explanation || 'Refer to official HCoI and MoMA guidelines.',
    };
  }

  if (lang === 'hi') {
    return {
      primary: q.translations?.hi?.explanation || q.explanation || 'हज कमेटी ऑफ इंडिया और अल्पसंख्यक कार्य मंत्रालय के आधिकारिक दिशानिर्देश देखें।',
    };
  }

  if (lang === 'mr') {
    return {
      primary: q.translations?.mr?.explanation || q.translations?.hi?.explanation || q.explanation || '',
    };
  }

  if (lang === 'ur') {
    if (q.translations?.ur?.explanation) {
      return { primary: q.translations.ur.explanation };
    }
    const raw = q.explanation || q.translations?.hi?.explanation || '';
    if (raw) {
      return { primary: getUrduText(raw) };
    }
    return {
      primary: 'حج کمیٹی آف انڈیا اور وزارت اقلیتی امور کے رہنما خطوط ملاحظہ فرمائیں۔',
    };
  }

  // Bilingual Mode
  if (q.translations?.en?.explanation && q.translations?.hi?.explanation && q.translations.en.explanation !== q.translations.hi.explanation) {
    return {
      primary: q.translations.en.explanation,
      secondary: q.translations.hi.explanation,
    };
  }

  return { primary: q.explanation || 'Refer to official HCoI and MoMA guidelines.' };
}

interface ExamPortalViewProps {
  examId: string;
  language: LanguageCode;
  onBackToDashboard: () => void;
  onStartPractice: (config: any) => void;
  onStartTest: (testId: string) => void;
  onStartCustomCBT?: (cbtExam: GeneratedCBTExam) => void;
  userRole?: string;
}

export const ExamPortalView: React.FC<ExamPortalViewProps> = ({
  examId,
  language,
  onBackToDashboard,
  onStartPractice,
  onStartTest,
  onStartCustomCBT,
  userRole = 'student',
}) => {
  const [activeSubTab, setActiveSubTab] = useState<
    'materials' | 'interactive_practice' | 'mock_tests' | 'syllabus' | 'performance'
  >('materials');

  const [isSHIModalOpen, setIsSHIModalOpen] = useState(false);
  const [isSHIUnlocked, setIsSHIUnlocked] = useState<boolean>(() => isSHITestUnlocked(userRole));
  const [isGeneratingCBT, setIsGeneratingCBT] = useState(false);

  const paidSettings = getPaidSettings();

  const handleLaunchOfficial170Test = () => {
    if (!isSHIUnlocked && paidSettings.isPaidModeEnabled && userRole !== 'admin') {
      setIsSHIModalOpen(true);
      return;
    }

    setIsGeneratingCBT(true);
    setTimeout(() => {
      const generated = generateOfficialSHICBTTest();
      setIsGeneratingCBT(false);
      if (onStartCustomCBT) {
        onStartCustomCBT(generated);
      } else {
        onStartTest(generated.test.id);
      }
    }, 400);
  };

  const handleLaunchFreeTrial = () => {
    const fullTest = generateOfficialSHICBTTest();
    const trialQuestions = [
      ...fullTest.questions.slice(0, 6),
      ...fullTest.questions.slice(35, 39),
    ];

    const trialCBT: GeneratedCBTExam = {
      ...fullTest,
      questions: trialQuestions,
      totalQuestions: 10,
      totalMarks: 170,
      durationMinutes: 20,
      test: {
        ...fullTest.test,
        title: 'SHI 170-Marks CBT (Free 10-Question Mini Trial)',
        duration_minutes: 20,
        total_questions: 10,
      },
    };

    if (onStartCustomCBT) {
      onStartCustomCBT(trialCBT);
    } else {
      onStartTest('test_shi_official_cbt_170');
    }
  };

  // Exam entity
  const exam = dbStore.getExamById(examId) || dbStore.getExams()[0];
  const subjects = useMemo(() => dbStore.getSubjects(examId), [examId]);
  const topics = useMemo(() => dbStore.getTopics(), []);
  const materials = useMemo(() => dbStore.getStudyMaterials(examId), [examId]);
  const tests = useMemo(() => dbStore.getTests(examId), [examId]);
  const allQuestions = useMemo(() => dbStore.getQuestions({ exam_id: examId }), [examId]);

  // Interactive Practice State
  const [practiceLanguage, setPracticeLanguage] = useState<ViewLanguage>(
    language === 'ur' ? 'ur' : language === 'hi' ? 'hi' : language === 'mr' ? 'mr' : 'bilingual'
  );

  // Sync practiceLanguage when global language changes
  React.useEffect(() => {
    if (language === 'ur') {
      setPracticeLanguage('ur');
    } else if (language === 'hi') {
      setPracticeLanguage('hi');
    } else if (language === 'mr') {
      setPracticeLanguage('mr');
    }
  }, [language]);

  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('all');
  const [questionSearchQuery, setQuestionSearchQuery] = useState<string>('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [aiExplanations, setAiExplanations] = useState<Record<string, string>>({});
  const [loadingAiId, setLoadingAiId] = useState<string | null>(null);
  const [activeMaterialId, setActiveMaterialId] = useState<string>(materials[0]?.id || '');

  // Filter questions
  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (selectedSubjectFilter !== 'all' && q.subject_id !== selectedSubjectFilter) {
        return false;
      }
      if (questionSearchQuery.trim()) {
        const query = questionSearchQuery.toLowerCase();
        const textEn = (q.translations?.en?.question_text || q.question_text || '').toLowerCase();
        const textHi = (q.translations?.hi?.question_text || '').toLowerCase();
        const explEn = (q.translations?.en?.explanation || q.explanation || '').toLowerCase();
        const explHi = (q.translations?.hi?.explanation || '').toLowerCase();
        return (
          textEn.includes(query) ||
          textHi.includes(query) ||
          explEn.includes(query) ||
          explHi.includes(query) ||
          q.id.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [allQuestions, selectedSubjectFilter, questionSearchQuery]);

  // Safe current question
  const currentQ = filteredQuestions[currentQuestionIndex] || filteredQuestions[0];

  // Stats calculation
  const totalAnswered = Object.keys(userAnswers).length;
  const totalCorrect = useMemo(() => {
    let count = 0;
    Object.entries(userAnswers).forEach(([qId, ans]) => {
      const q = allQuestions.find((item) => item.id === qId);
      if (q && q.correct_answer?.toLowerCase().trim() === String(ans).toLowerCase().trim()) {
        count++;
      }
    });
    return count;
  }, [userAnswers, allQuestions]);

  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const handleSelectOption = (questionId: string, optionKey: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
  };

  const handleResetAnswer = (questionId: string) => {
    setUserAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleToggleBookmark = (questionId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  const handleAskAI = async (question: Question) => {
    setLoadingAiId(question.id);
    try {
      const selected = userAnswers[question.id];
      const res = await apiClient.explainQuestion(question.id, selected);
      setAiExplanations((prev) => ({
        ...prev,
        [question.id]: res.explanation || 'AI analysis completed.',
      }));
    } catch {
      setAiExplanations((prev) => ({
        ...prev,
        [question.id]: 'AI Tutor is ready. For detailed official HCoI provisions, check the study notes.',
      }));
    } finally {
      setLoadingAiId(null);
    }
  };

  if (!exam) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-sm text-[var(--bark-muted)]">Exam not found.</p>
        <button
          onClick={onBackToDashboard}
          className="px-4 py-2 bg-[var(--sage)] text-white rounded-xl text-xs font-bold"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-16">
      {/* Top Breadcrumb & Return to Dashboard Bar */}
      <div className="flex items-center justify-between bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-4 shadow-sm">
        <button
          onClick={onBackToDashboard}
          id="btn-return-dashboard"
          className="flex items-center gap-2 text-xs font-bold text-[var(--sage-dark)] hover:text-[var(--sage)] bg-[var(--mist-light)] hover:bg-[var(--mist)] px-4 py-2.5 rounded-xl border border-[var(--mist)] transition"
        >
          <ArrowLeft size={16} />
          <span>← Back to Dashboard (Change Exam / डॅशबोर्डवर परत जा)</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs text-[var(--bark-muted)]">
          <span className="font-semibold text-[var(--bark)]">{exam.short_name} Dedicated Portal</span>
          <span>•</span>
          <span className="text-[var(--sage)] font-bold">{allQuestions.length} Questions Ready</span>
        </div>
      </div>

      {/* Dedicated Exam Banner */}
      <div className="bg-gradient-to-r from-[var(--sage-dark)] via-[var(--sage)] to-[var(--bark-light)] text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[var(--leaf-light)] text-xs font-bold uppercase tracking-wider">
              <span className="px-2.5 py-0.5 bg-white/10 rounded-full">{exam.category}</span>
              <span>•</span>
              <span>{exam.exam_type}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{exam.logo || '🕋'}</span>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                {exam.name}
              </h1>
            </div>
            <p className="text-[var(--mist-light)] text-xs sm:text-sm max-w-2xl leading-relaxed">
              {exam.description}
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex sm:flex-col gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 text-center sm:text-left">
              <div className="text-[10px] text-[var(--mist-light)] font-bold uppercase tracking-wider">
                Question Bank
              </div>
              <div className="text-lg font-serif font-extrabold text-white mt-0.5">
                {allQuestions.length} Practice Qs
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 text-center sm:text-left">
              <div className="text-[10px] text-[var(--mist-light)] font-bold uppercase tracking-wider">
                Study Materials
              </div>
              <div className="text-lg font-serif font-extrabold text-white mt-0.5">
                {materials.length} Modules & Notes
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Portal Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-[var(--mist)]">
        <button
          onClick={() => setActiveSubTab('materials')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition ${
            activeSubTab === 'materials'
              ? 'bg-[var(--sage)] text-white shadow-sm'
              : 'text-[var(--bark-muted)] hover:text-[var(--bark)] hover:bg-[var(--mist-light)]'
          }`}
        >
          <BookOpen size={16} />
          <span>Study Material & Notes ({materials.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('interactive_practice')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition ${
            activeSubTab === 'interactive_practice'
              ? 'bg-[var(--sage)] text-white shadow-sm'
              : 'text-[var(--bark-muted)] hover:text-[var(--bark)] hover:bg-[var(--mist-light)]'
          }`}
        >
          <Target size={16} />
          <span>Interactive Practice ({allQuestions.length} Qs - Instant Solution)</span>
          <span className="text-[10px] bg-[var(--clay)] text-white font-extrabold px-1.5 py-0.2 rounded-full">
            Instant
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab('mock_tests')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition ${
            activeSubTab === 'mock_tests'
              ? 'bg-[var(--sage)] text-white shadow-sm'
              : 'text-[var(--bark-muted)] hover:text-[var(--bark)] hover:bg-[var(--mist-light)]'
          }`}
        >
          <Layers size={16} />
          <span>Mock Tests & CBT ({tests.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('syllabus')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition ${
            activeSubTab === 'syllabus'
              ? 'bg-[var(--sage)] text-white shadow-sm'
              : 'text-[var(--bark-muted)] hover:text-[var(--bark)] hover:bg-[var(--mist-light)]'
          }`}
        >
          <FileText size={16} />
          <span>Syllabus & Blueprint</span>
        </button>

        <button
          onClick={() => setActiveSubTab('performance')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition ${
            activeSubTab === 'performance'
              ? 'bg-[var(--sage)] text-white shadow-sm'
              : 'text-[var(--bark-muted)] hover:text-[var(--bark)] hover:bg-[var(--mist-light)]'
          }`}
        >
          <BarChart2 size={16} />
          <span>My Progress</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* SUB-TAB 1: STUDY MATERIAL & NOTES (WITH INTEGRATED QUESTIONS PRACTICE) */}
      {/* ========================================================================= */}
      {activeSubTab === 'materials' && (
        <div className="space-y-6">
          {/* Header Action Banner */}
          <div className="bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-[var(--bark)] flex items-center gap-2">
                <BookOpen className="text-[var(--sage)]" size={20} />
                <span>{exam.short_name} Official Study Materials & Guidelines</span>
              </h2>
              <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                Comprehensive notes, policy acts, rules, and instant topic-wise question solving.
              </p>
            </div>

            <button
              onClick={() => setActiveSubTab('interactive_practice')}
              className="bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm flex items-center gap-2 shrink-0 transition"
            >
              <Zap size={15} />
              <span>Practice All {allQuestions.length} Questions with Instant Solutions →</span>
            </button>
          </div>

          {/* Material Modules Grid & Active Viewer */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Col: Module selector */}
            <div className="lg:col-span-1 space-y-3">
              <div className="text-xs font-bold text-[var(--bark-muted)] uppercase tracking-wider px-1">
                Study Modules ({materials.length})
              </div>
              {materials.map((mat) => {
                const isSelected = activeMaterialId === mat.id;
                const relatedQs = allQuestions.filter(
                  (q) => q.subject_id === mat.subject_id || q.topic_id === mat.topic_id
                );

                return (
                  <div
                    key={mat.id}
                    onClick={() => setActiveMaterialId(mat.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition text-left ${
                      isSelected
                        ? 'bg-[var(--mist-light)] border-[var(--sage)] shadow-sm'
                        : 'bg-[var(--cream-card)] border-[var(--mist)] hover:border-[var(--sage)]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-extrabold bg-[var(--sage)]/10 text-[var(--sage-dark)] px-2 py-0.5 rounded uppercase">
                        {mat.type || 'GUIDELINES'}
                      </span>
                      <span className="text-[10px] font-bold text-[var(--clay)]">
                        {relatedQs.length} Qs Attached
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-sm text-[var(--bark)] line-clamp-2">
                      {mat.title}
                    </h3>
                    <p className="text-xs text-[var(--bark-muted)] mt-1 line-clamp-2">
                      {mat.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right 2 Cols: Active Material Note Detail + Topic Question Practice */}
            <div className="lg:col-span-2 space-y-6">
              {materials.find((m) => m.id === activeMaterialId) ? (
                (() => {
                  const activeMat = materials.find((m) => m.id === activeMaterialId)!;
                  const relatedQs = allQuestions.filter(
                    (q) => q.subject_id === activeMat.subject_id || q.topic_id === activeMat.topic_id
                  );

                  return (
                    <div className="bg-[var(--cream-card)] rounded-3xl border border-[var(--mist)] p-6 sm:p-8 space-y-6 shadow-sm">
                      <div className="border-b border-[var(--mist)] pb-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[var(--sage)] uppercase tracking-wider">
                            Official Module Note
                          </span>
                          <span className="text-xs text-[var(--bark-muted)]">
                            Language: English / Hindi / Marathi
                          </span>
                        </div>
                        <h2 className="text-xl font-serif font-bold text-[var(--bark)]">
                          {activeMat.title}
                        </h2>
                        <p className="text-xs text-[var(--bark-muted)] leading-relaxed">
                          {activeMat.description}
                        </p>
                      </div>

                      {/* Content Body */}
                      <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-[var(--bark)] leading-relaxed space-y-4 bg-[var(--mist-light)]/60 p-5 rounded-2xl border border-[var(--mist)] font-sans">
                        <MathText text={activeMat.content_body || activeMat.content || ''} />
                      </div>

                      {/* Attached Practice Questions Section */}
                      {relatedQs.length > 0 && (
                        <div className="pt-4 border-t border-[var(--mist)] space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-serif font-bold text-base text-[var(--bark)] flex items-center gap-2">
                                <Zap size={18} className="text-[var(--clay)]" />
                                <span>Practice Questions for this Topic ({relatedQs.length} Qs)</span>
                              </h3>
                              <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                                Instant answer verification & multilingual solution on click.
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                setSelectedSubjectFilter(activeMat.subject_id || 'all');
                                setActiveSubTab('interactive_practice');
                              }}
                              className="text-xs font-bold text-[var(--sage)] hover:underline"
                            >
                              Open Full Screen →
                            </button>
                          </div>

                          <div className="space-y-4">
                            {relatedQs.slice(0, 3).map((q, idx) => {
                              const selected = userAnswers[q.id];
                              const isCorrect =
                                selected && selected.toLowerCase() === (q.correct_answer || 'a').toLowerCase();
                              const isWrong = selected && !isCorrect;
                              const qText =
                                q.translations?.[language]?.question_text || q.question_text;
                              const qExpl =
                                q.translations?.[language]?.explanation || q.explanation;

                              return (
                                <div
                                  key={q.id}
                                  className="p-5 rounded-2xl border border-[var(--mist)] bg-[var(--mist-light)] space-y-3"
                                >
                                  <div className="flex items-center justify-between text-xs text-[var(--bark-muted)] font-semibold">
                                    <span>Question #{idx + 1} ({q.id.toUpperCase()})</span>
                                    {selected && (
                                      <span
                                        className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                                          isCorrect
                                            ? 'bg-emerald-100 text-emerald-800'
                                            : 'bg-rose-100 text-rose-800'
                                        }`}
                                      >
                                        {isCorrect ? '✓ CORRECT (+1 Mark)' : '✗ WRONG'}
                                      </span>
                                    )}
                                  </div>

                                  <div className="font-bold text-sm text-[var(--bark)] leading-relaxed">
                                    <MathText text={qText} />
                                  </div>

                                  {/* Options */}
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                    {['a', 'b', 'c', 'd'].map((key) => {
                                      const optText =
                                        q.translations?.[language]?.[
                                          `option_${key}` as keyof typeof q.translations.en
                                        ] || (q as any)[`option_${key}`];

                                      if (!optText) return null;

                                      const isOptSelected = selected === key;
                                      const isOptCorrect =
                                        (q.correct_answer || 'a').toLowerCase() === key;

                                      let btnStyle =
                                        'bg-[var(--cream-card)] border-[var(--mist)] text-[var(--bark)] hover:border-[var(--sage)]';

                                      if (selected) {
                                        if (isOptCorrect) {
                                          btnStyle =
                                            'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                                        } else if (isOptSelected) {
                                          btnStyle =
                                            'bg-rose-50 border-rose-500 text-rose-900 font-bold';
                                        }
                                      }

                                      return (
                                        <button
                                          key={key}
                                          onClick={() => handleSelectOption(q.id, key)}
                                          className={`p-3 rounded-xl border text-left text-xs flex items-center gap-2 transition ${btnStyle}`}
                                        >
                                          <span className="w-5 h-5 rounded-lg bg-[var(--mist)] flex items-center justify-center font-bold text-[10px] uppercase shrink-0">
                                            {key}
                                          </span>
                                          <span className="flex-1">
                                            <MathText text={optText} />
                                          </span>
                                        </button>
                                      );
                                    })}
                                  </div>

                                  {/* Instant Explanation Reveal */}
                                  {selected && (
                                    <div className="p-3.5 bg-[var(--cream-card)] rounded-xl border border-[var(--mist)] space-y-2 mt-2">
                                      <div className="flex items-center justify-between text-xs font-bold">
                                        <span className="text-[var(--sage)] flex items-center gap-1">
                                          <CheckCircle2 size={15} /> Correct Answer: Option{' '}
                                          {(q.correct_answer || 'A').toUpperCase()}
                                        </span>
                                        <button
                                          onClick={() => handleResetAnswer(q.id)}
                                          className="text-[10px] text-[var(--bark-muted)] hover:underline flex items-center gap-1"
                                        >
                                          <RotateCcw size={12} /> Reset
                                        </button>
                                      </div>
                                      <p className="text-xs text-[var(--bark)] leading-relaxed">
                                        <MathText text={qExpl} />
                                      </p>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                <div className="p-12 text-center text-sm text-[var(--bark-muted)] bg-[var(--cream-card)] rounded-3xl border border-[var(--mist)]">
                  Select a module from the left to read notes and practice questions.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-TAB 2: INTERACTIVE QUESTION PRACTICE (ALL 133 QUESTIONS WITH INSTANT ANSWER REVEAL) */}
      {/* ========================================================================= */}
      {activeSubTab === 'interactive_practice' && (
        <div className="space-y-6">
          {/* Top Control Bar & Live Stats */}
          <div className="bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-serif font-bold text-[var(--bark)] flex items-center gap-2">
                  <Target className="text-[var(--sage)]" size={22} />
                  <span>Interactive Question Bank (Instant Solution Mode)</span>
                </h2>
                <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                  Click any option to instantly see if it is correct, view official explanations, tricks, and guidelines.
                </p>
              </div>

              {/* Live Score Counters */}
              <div className="flex items-center gap-3 bg-[var(--mist-light)] px-4 py-2 rounded-xl border border-[var(--mist)]">
                <div className="text-center">
                  <div className="text-[10px] font-bold text-[var(--bark-muted)] uppercase">Attempted</div>
                  <div className="text-sm font-bold text-[var(--bark)]">
                    {totalAnswered} / {allQuestions.length}
                  </div>
                </div>
                <div className="h-6 w-px bg-[var(--mist)]" />
                <div className="text-center">
                  <div className="text-[10px] font-bold text-emerald-600 uppercase">Correct</div>
                  <div className="text-sm font-bold text-emerald-600">{totalCorrect}</div>
                </div>
                <div className="h-6 w-px bg-[var(--mist)]" />
                <div className="text-center">
                  <div className="text-[10px] font-bold text-[var(--sage)] uppercase">Accuracy</div>
                  <div className="text-sm font-bold text-[var(--sage)]">{accuracy}%</div>
                </div>
              </div>
            </div>

            {/* Language Switcher Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--mist)]">
              <div className="flex items-center gap-2">
                <Languages size={16} className="text-[var(--sage)] shrink-0" />
                <span className="text-xs font-bold text-[var(--bark)]">Question Language:</span>
                <div className="flex flex-wrap items-center gap-1.5 bg-[var(--mist-light)] p-1 rounded-xl border border-[var(--mist)]">
                  <button
                    onClick={() => setPracticeLanguage('bilingual')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                      practiceLanguage === 'bilingual'
                        ? 'bg-[var(--sage)] text-white shadow-xs'
                        : 'text-[var(--bark-muted)] hover:text-[var(--bark)]'
                    }`}
                  >
                    🌐 Bilingual (EN + HI)
                  </button>
                  <button
                    onClick={() => setPracticeLanguage('en')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                      practiceLanguage === 'en'
                        ? 'bg-[var(--sage)] text-white shadow-xs'
                        : 'text-[var(--bark-muted)] hover:text-[var(--bark)]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setPracticeLanguage('hi')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                      practiceLanguage === 'hi'
                        ? 'bg-[var(--sage)] text-white shadow-xs'
                        : 'text-[var(--bark-muted)] hover:text-[var(--bark)]'
                    }`}
                  >
                    हिंदी (Hindi)
                  </button>
                  <button
                    onClick={() => setPracticeLanguage('mr')}
                    className={`text-xs font-bold px-2.5 py-1.5 rounded-lg transition ${
                      practiceLanguage === 'mr'
                        ? 'bg-[var(--sage)] text-white shadow-xs'
                        : 'text-[var(--bark-muted)] hover:text-[var(--bark)]'
                    }`}
                  >
                    मराठी
                  </button>
                  <button
                    onClick={() => setPracticeLanguage('ur')}
                    className={`text-xs font-bold px-2.5 py-1.5 rounded-lg transition ${
                      practiceLanguage === 'ur'
                        ? 'bg-[var(--sage)] text-white shadow-xs'
                        : 'text-[var(--bark-muted)] hover:text-[var(--bark)]'
                    }`}
                  >
                    اردو
                  </button>
                </div>
              </div>

              {/* Reset Progress */}
              {totalAnswered > 0 && (
                <button
                  onClick={() => setUserAnswers({})}
                  className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-rose-50 border border-transparent hover:border-rose-200 transition"
                >
                  <RotateCcw size={13} /> Reset Attempts
                </button>
              )}
            </div>

            {/* Filters: Subject dropdown + Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 border-t border-[var(--mist)]">
              <div className="flex items-center gap-2 flex-1">
                <Filter size={15} className="text-[var(--bark-muted)] shrink-0" />
                <select
                  value={selectedSubjectFilter}
                  onChange={(e) => {
                    setSelectedSubjectFilter(e.target.value);
                    setCurrentQuestionIndex(0);
                  }}
                  className="w-full sm:w-auto bg-[var(--mist-light)] text-[var(--bark)] text-xs font-bold px-3 py-2 rounded-xl border border-[var(--mist)] focus:outline-none focus:ring-2 focus:ring-[var(--sage)]"
                >
                  <option value="all">All Subjects / All {allQuestions.length} Questions</option>
                  {subjects.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--bark-muted)] size-4" />
                <input
                  type="text"
                  value={questionSearchQuery}
                  onChange={(e) => {
                    setQuestionSearchQuery(e.target.value);
                    setCurrentQuestionIndex(0);
                  }}
                  placeholder="Search questions (e.g. 1:150, Nusuk, Meeqat, आवास)..."
                  className="w-full pl-9 pr-4 py-2 text-xs bg-[var(--mist-light)] text-[var(--bark)] rounded-xl border border-[var(--mist)] focus:outline-none focus:ring-2 focus:ring-[var(--sage)]"
                />
              </div>
            </div>
          </div>

          {/* Main Question Solving Area */}
          {filteredQuestions.length === 0 ? (
            <div className="p-12 text-center bg-[var(--cream-card)] rounded-3xl border border-[var(--mist)]">
              <p className="text-sm text-[var(--bark-muted)]">No questions match your filter.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Question Navigation Bar */}
              <div className="flex items-center justify-between bg-[var(--cream-card)] px-5 py-3 rounded-2xl border border-[var(--mist)] shadow-sm">
                <button
                  onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentQuestionIndex === 0}
                  className="text-xs font-bold text-[var(--bark)] disabled:opacity-30 hover:text-[var(--sage)] flex items-center gap-1"
                >
                  <ChevronLeft size={16} /> Previous
                </button>

                <div className="flex items-center gap-2">
                  <div className="text-xs font-extrabold text-[var(--sage)]">
                    Question {currentQuestionIndex + 1} of {filteredQuestions.length}
                  </div>
                  <span className="text-[11px] text-[var(--bark-muted)]">
                    ({Math.round(((currentQuestionIndex + 1) / filteredQuestions.length) * 100)}%)
                  </span>
                </div>

                <button
                  onClick={() =>
                    setCurrentQuestionIndex((prev) =>
                      Math.min(filteredQuestions.length - 1, prev + 1)
                    )
                  }
                  disabled={currentQuestionIndex === filteredQuestions.length - 1}
                  className="text-xs font-bold text-[var(--bark)] disabled:opacity-30 hover:text-[var(--sage)] flex items-center gap-1"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>

              {/* Active Question Card */}
              {currentQ && (() => {
                const qDisplay = getQuestionTextDisplay(currentQ, practiceLanguage);
                const explDisplay = getExplanationDisplay(currentQ, practiceLanguage);

                return (
                  <div className="bg-[var(--cream-card)] rounded-3xl border border-[var(--mist)] p-6 sm:p-8 space-y-6 shadow-sm">
                    <div className="flex items-center justify-between border-b border-[var(--mist)] pb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold bg-[var(--sage)]/10 text-[var(--sage-dark)] px-2.5 py-1 rounded-lg uppercase tracking-wider">
                          {currentQ.id.toUpperCase()}
                        </span>
                        <span className="text-xs text-[var(--bark-muted)]">
                          Marks: +{currentQ.marks || 1}
                        </span>
                        {currentQ.negative_marks ? (
                          <span className="text-xs text-rose-500">
                            (-{currentQ.negative_marks})
                          </span>
                        ) : null}
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Quick Lang Switch on Card */}
                        <button
                          onClick={() =>
                            setPracticeLanguage((prev) =>
                              prev === 'bilingual' ? 'en' : prev === 'en' ? 'hi' : prev === 'hi' ? 'ur' : prev === 'ur' ? 'mr' : 'bilingual'
                            )
                          }
                          className="text-[11px] font-bold px-2.5 py-1 rounded-lg border border-[var(--mist)] bg-[var(--mist-light)] text-[var(--bark)] hover:border-[var(--sage)] transition flex items-center gap-1"
                          title="Toggle Language"
                        >
                          <Globe size={12} className="text-[var(--sage)]" />
                          <span className="uppercase font-mono">{practiceLanguage === 'ur' ? 'اردو (UR)' : practiceLanguage}</span>
                        </button>

                        <button
                          onClick={() => handleToggleBookmark(currentQ.id)}
                          className={`p-2 rounded-xl text-xs font-semibold border transition ${
                            bookmarkedIds.includes(currentQ.id)
                              ? 'bg-amber-50 border-amber-300 text-amber-600'
                              : 'border-[var(--mist)] text-[var(--bark-muted)] hover:border-[var(--sage)]'
                          }`}
                          title="Bookmark Question"
                        >
                          <Bookmark
                            size={16}
                            className={bookmarkedIds.includes(currentQ.id) ? 'fill-amber-500' : ''}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Question Text with Bilingual support */}
                    <div className="space-y-3">
                      {/* Primary Text */}
                      <div
                        dir={isUrduOrArabicText(qDisplay.primary) || practiceLanguage === 'ur' ? 'rtl' : 'ltr'}
                        className={`text-base sm:text-lg font-serif font-bold text-[var(--bark)] leading-relaxed ${
                          isUrduOrArabicText(qDisplay.primary) || practiceLanguage === 'ur' ? 'text-right font-sans' : ''
                        }`}
                      >
                        <MathText text={qDisplay.primary} />
                      </div>

                      {/* Secondary Translation (Hindi in Bilingual Mode) */}
                      {qDisplay.secondary && (
                        <div
                          dir={isUrduOrArabicText(qDisplay.secondary) ? 'rtl' : 'ltr'}
                          className={`p-3.5 bg-[var(--mist-light)]/60 rounded-xl border-l-3 border-[var(--sage)] text-sm sm:text-base font-sans text-[var(--bark)] leading-relaxed ${
                            isUrduOrArabicText(qDisplay.secondary) ? 'text-right border-l-0 border-r-3' : ''
                          }`}
                        >
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--sage-dark)] mb-1">
                            {isUrduOrArabicText(qDisplay.secondary) ? 'اردو ترجمہ (Urdu Translation):' : 'हिंदी अनुवाद (Hindi Translation):'}
                          </div>
                          <MathText text={qDisplay.secondary} />
                        </div>
                      )}
                    </div>

                    {/* Options List */}
                    <div className="space-y-3">
                      {['a', 'b', 'c', 'd'].map((key) => {
                        const optDisplay = getOptionTextDisplay(currentQ, key, practiceLanguage);
                        if (!optDisplay.primary) return null;

                        const selected = userAnswers[currentQ.id];
                        const isThisSelected = selected === key;
                        const isThisCorrect =
                          (currentQ.correct_answer || 'a').toLowerCase().trim() === key;

                        let style =
                          'border-[var(--mist)] bg-[var(--mist-light)] text-[var(--bark)] hover:border-[var(--sage)]';

                        if (selected) {
                          if (isThisCorrect) {
                            style =
                              'border-emerald-500 bg-emerald-50/90 text-emerald-950 font-bold ring-2 ring-emerald-500/20';
                          } else if (isThisSelected) {
                            style =
                              'border-rose-500 bg-rose-50/90 text-rose-950 font-bold ring-2 ring-rose-500/20';
                          }
                        }

                        return (
                          <button
                            key={key}
                            onClick={() => handleSelectOption(currentQ.id, key)}
                            className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3.5 transition ${style}`}
                          >
                            <div
                              className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs uppercase shrink-0 mt-0.5 ${
                                selected && isThisCorrect
                                  ? 'bg-emerald-600 text-white'
                                  : selected && isThisSelected
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-[var(--mist)] text-[var(--bark)]'
                              }`}
                            >
                              {key}
                            </div>
                            <div
                              dir={isUrduOrArabicText(optDisplay.primary) || practiceLanguage === 'ur' ? 'rtl' : 'ltr'}
                              className={`flex-1 text-sm sm:text-base leading-relaxed space-y-1 ${
                                isUrduOrArabicText(optDisplay.primary) || practiceLanguage === 'ur' ? 'text-right' : ''
                              }`}
                            >
                              <div>
                                <MathText text={optDisplay.primary} />
                              </div>
                              {optDisplay.secondary && (
                                <div className="text-xs text-[var(--bark-muted)] font-normal border-t border-[var(--mist)]/40 pt-1">
                                  <MathText text={optDisplay.secondary} />
                                </div>
                              )}
                            </div>
                            {selected && isThisCorrect && (
                              <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={20} />
                            )}
                            {selected && isThisSelected && !isThisCorrect && (
                              <XCircle className="text-rose-600 shrink-0 mt-0.5" size={20} />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Instant Solution Box Revealed on Option Select */}
                    {userAnswers[currentQ.id] && (
                      <div className="p-5 bg-[var(--mist-light)] rounded-2xl border border-[var(--mist)] space-y-4 animate-fadeIn">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--mist)] pb-3">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-xs font-extrabold px-2.5 py-1 rounded-lg uppercase ${
                                userAnswers[currentQ.id].toLowerCase() ===
                                (currentQ.correct_answer || 'a').toLowerCase()
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {userAnswers[currentQ.id].toLowerCase() ===
                              (currentQ.correct_answer || 'a').toLowerCase()
                                ? (practiceLanguage === 'ur' ? '✓ درست جواب (Correct)!' : '✓ Correct Answer!')
                                : (practiceLanguage === 'ur' ? '✗ غلط انتخاب (Incorrect)' : '✗ Incorrect Choice')}
                            </span>
                            <span className="text-xs font-bold text-[var(--sage-dark)]">
                              {practiceLanguage === 'ur' ? 'سرکاری جواب کلید: آپشن ' : 'Official Key: Option '}
                              {(currentQ.correct_answer || 'A').toUpperCase()}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleAskAI(currentQ)}
                              disabled={loadingAiId === currentQ.id}
                              className="text-xs font-bold text-[var(--sage)] hover:text-[var(--sage-dark)] bg-white px-3 py-1.5 rounded-xl border border-[var(--mist)] flex items-center gap-1.5 shadow-xs transition"
                            >
                              <Sparkles size={14} className="text-[var(--clay)]" />
                              <span>
                                {loadingAiId === currentQ.id ? 'Analyzing...' : 'Ask AI Tutor'}
                              </span>
                            </button>
                            <button
                              onClick={() => handleResetAnswer(currentQ.id)}
                              className="text-xs font-semibold text-[var(--bark-muted)] hover:text-[var(--bark)] px-2 py-1.5"
                              title="Try again"
                            >
                              <RotateCcw size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Official Pedagogical Explanation with Bilingual rendering */}
                        <div className="space-y-2">
                          <div className="text-[11px] font-bold text-[var(--sage)] uppercase tracking-wider">
                            {practiceLanguage === 'ur' ? 'سرکاری رہنما خطوط اور وضاحت (Explanation):' : 'Official Guideline & Explanation:'}
                          </div>
                          <p
                            dir={isUrduOrArabicText(explDisplay.primary) || practiceLanguage === 'ur' ? 'rtl' : 'ltr'}
                            className={`text-xs sm:text-sm text-[var(--bark)] leading-relaxed ${
                              isUrduOrArabicText(explDisplay.primary) || practiceLanguage === 'ur' ? 'text-right' : ''
                            }`}
                          >
                            <MathText text={explDisplay.primary} />
                          </p>
                          {explDisplay.secondary && (
                            <div className="p-3 bg-white/70 rounded-xl border-l-2 border-[var(--sage)] text-xs sm:text-sm text-[var(--bark)] leading-relaxed">
                              <div className="text-[10px] font-bold text-[var(--sage-dark)] mb-0.5">
                                हिंदी व्याख्या (Hindi Explanation):
                              </div>
                              <MathText text={explDisplay.secondary} />
                            </div>
                          )}
                        </div>

                        {/* Trick / Rule Guideline if available */}
                        {currentQ.trick && (
                          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/80 text-xs font-semibold text-amber-900">
                            💡 <span className="font-bold">Key Rule / Shortcut:</span> {currentQ.trick}
                          </div>
                        )}

                        {/* AI Generated Additional Insights if clicked */}
                        {aiExplanations[currentQ.id] && (
                          <div className="p-3.5 bg-white rounded-xl border border-[var(--mist)] text-xs text-[var(--bark)] space-y-1">
                            <div className="font-bold text-[var(--clay)] flex items-center gap-1.5">
                              <BrainCircuit size={14} />
                              <span>AI Assistant Note</span>
                            </div>
                            <p className="leading-relaxed">{aiExplanations[currentQ.id]}</p>
                          </div>
                        )}

                        {/* Next Question Shortcut */}
                        <div className="pt-2 flex justify-end">
                          <button
                            onClick={() =>
                              setCurrentQuestionIndex((prev) =>
                                Math.min(filteredQuestions.length - 1, prev + 1)
                              )
                            }
                            className="bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm flex items-center gap-1.5 transition"
                          >
                            <span>Next Question</span>
                            <ChevronRight size={15} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Question Palette Grid */}
              <div className="bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[var(--bark-muted)]">
                  <span>Question Palette ({filteredQuestions.length} Questions)</span>
                  <div className="flex items-center gap-3 text-[10px]">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Correct
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Wrong
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--mist)]" /> Unsolved
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-8 sm:grid-cols-12 md:grid-cols-16 lg:grid-cols-20 gap-1.5 max-h-48 overflow-y-auto p-1">
                  {filteredQuestions.map((q, idx) => {
                    const ans = userAnswers[q.id];
                    const isCorrect =
                      ans && ans.toLowerCase() === (q.correct_answer || 'a').toLowerCase();
                    const isWrong = ans && !isCorrect;
                    const isCurrent = idx === currentQuestionIndex;

                    let badgeColor =
                      'bg-[var(--mist-light)] text-[var(--bark-muted)] border-[var(--mist)]';

                    if (isCorrect) {
                      badgeColor = 'bg-emerald-500 text-white border-emerald-600 font-bold';
                    } else if (isWrong) {
                      badgeColor = 'bg-rose-500 text-white border-rose-600 font-bold';
                    }

                    return (
                      <button
                        key={q.id}
                        onClick={() => setCurrentQuestionIndex(idx)}
                        className={`h-7 rounded-lg text-[10px] font-bold border transition ${badgeColor} ${
                          isCurrent ? 'ring-2 ring-[var(--sage)] scale-105' : ''
                        }`}
                        title={`Question ${idx + 1}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-TAB 3: MOCK TESTS & CBT */}
      {/* ========================================================================= */}
      {activeSubTab === 'mock_tests' && (
        <div className="space-y-6">
          <div className="bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-[var(--bark)] flex items-center gap-2">
                <Layers className="text-[var(--sage)]" size={22} />
                <span>Full CBT Mock Tests for {exam.short_name}</span>
              </h2>
              <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                Official 170-Marks Computer Based Test (Circular No. 07 Annexure-III) with Section A (70M) & Section B (100M).
              </p>
            </div>

            <div className="flex items-center gap-2">
              {isSHIUnlocked ? (
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 px-3.5 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs font-bold">
                  ✓ Unlocked (VIP Pass Active)
                </span>
              ) : (
                <button
                  onClick={() => setIsSHIModalOpen(true)}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl transition shadow-xs"
                >
                  Enter Access Key (₹{paidSettings.priceINR})
                </button>
              )}
            </div>
          </div>

          {/* Official 170-Marks CBT Highlight Box */}
          <div className="bg-[var(--cream-card)] rounded-3xl border-2 border-amber-300/80 dark:border-amber-700/60 p-6 sm:p-7 space-y-5 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--mist)] pb-5">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-extrabold bg-amber-600 text-white px-2.5 py-0.5 rounded uppercase">
                    170 MARKS OFFICIAL CBT
                  </span>
                  <span className="text-xs font-bold text-[var(--bark-muted)] bg-[var(--mist-light)] px-2.5 py-0.5 rounded border border-[var(--mist)]">
                    120 Mins • 60 Questions (Dynamic Random)
                  </span>
                  {!isSHIUnlocked && (
                    <span className="text-[10px] font-extrabold bg-rose-500/15 text-rose-700 dark:text-rose-300 px-2 py-0.5 rounded border border-rose-300 dark:border-rose-800">
                      Private & Paid Series
                    </span>
                  )}
                </div>
                <h3 className="font-serif font-extrabold text-lg sm:text-xl text-[var(--bark)]">
                  HCoI State Haj Inspector (SHI) Selection CBT (170 Marks)
                </h3>
                <p className="text-xs text-[var(--bark-muted)]">
                  Section A: 35 Fact-based Questions (70 Marks @ +2, No Negative) • Section B: 25 Situation Scenarios (100 Marks @ +4, No Negative)
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <button
                  onClick={handleLaunchOfficial170Test}
                  disabled={isGeneratingCBT}
                  className={`px-6 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition shadow-md ${
                    isSHIUnlocked
                      ? 'bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white shadow-[var(--sage)]/25'
                      : 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/30'
                  }`}
                >
                  {isGeneratingCBT ? (
                    <span>Generating Random 60 Qs...</span>
                  ) : isSHIUnlocked ? (
                    <span>Start 170-Marks CBT Exam →</span>
                  ) : (
                    <span>Unlock & Start 170-Marks Test</span>
                  )}
                </button>

                {!isSHIUnlocked && (
                  <button
                    onClick={handleLaunchFreeTrial}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-[var(--bark)] bg-[var(--mist-light)] hover:bg-[var(--mist)] border border-[var(--mist)] transition"
                  >
                    10-Q Demo Free
                  </button>
                )}
              </div>
            </div>

            {/* Quick Summary Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-300/40 dark:border-amber-800/40">
                <div className="font-bold text-amber-900 dark:text-amber-200">Section A: Fact-Based (35 Qs / 70M)</div>
                <div className="text-[11px] text-[var(--bark-muted)] mt-0.5">Saudi logistics, rituals, baggage, first aid, Haj Suvidha app (+2 Marks | No Negative)</div>
              </div>
              <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-300/40 dark:border-indigo-800/40">
                <div className="font-bold text-indigo-900 dark:text-indigo-200">Section B: Case Scenarios (25 Qs / 100M)</div>
                <div className="text-[11px] text-[var(--bark-muted)] mt-0.5">Pilgrim conflict, emergency response, lost elderly, crowd management (+4 Marks | No Negative)</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tests.map((test) => (
              <div
                key={test.id}
                className="bg-[var(--cream-card)] rounded-2xl border border-[var(--mist)] p-6 space-y-4 shadow-sm hover:border-[var(--sage)] transition flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-[var(--sage)]/10 text-[var(--sage)] px-2.5 py-1 rounded-lg uppercase">
                      CBT MOCK TEST
                    </span>
                    <span className="text-xs text-[var(--bark-muted)] font-semibold">
                      {test.duration_minutes} Mins • {test.total_questions} Questions
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-base text-[var(--bark)]">{test.title}</h3>
                  <p className="text-xs text-[var(--bark-muted)] leading-relaxed">
                    {test.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--mist)] flex items-center justify-between">
                  <div className="text-[11px] text-[var(--bark-muted)]">
                    Pass Marks: <strong className="text-[var(--bark)]">{test.passing_marks || 3}</strong>
                  </div>
                  <button
                    onClick={() => {
                      if (test.id.includes('cbt') || test.id.includes('shi')) {
                        handleLaunchOfficial170Test();
                      } else {
                        onStartTest(test.id);
                      }
                    }}
                    className="bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm transition"
                  >
                    Start Mock Test →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <SHIPremiumPassModal
            isOpen={isSHIModalOpen}
            onClose={() => setIsSHIModalOpen(false)}
            onUnlocked={() => setIsSHIUnlocked(true)}
            onStartFreeTrial={handleLaunchFreeTrial}
            language={language}
          />
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-TAB 4: SYLLABUS & BLUEPRINT */}
      {/* ========================================================================= */}
      {activeSubTab === 'syllabus' && (
        <div className="bg-[var(--cream-card)] rounded-3xl border border-[var(--mist)] p-6 sm:p-8 space-y-6 shadow-sm">
          <div>
            <h2 className="text-xl font-serif font-bold text-[var(--bark)]">
              {exam.name} - Detailed Syllabus & Pattern
            </h2>
            <p className="text-xs text-[var(--bark-muted)] mt-1">
              Structure, eligibility criteria, and topic distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-[var(--mist-light)] rounded-2xl border border-[var(--mist)]">
              <h3 className="font-bold text-xs text-[var(--bark-muted)] uppercase tracking-wider mb-1">
                Exam Pattern
              </h3>
              <p className="text-xs font-semibold text-[var(--bark)]">{exam.pattern_summary}</p>
            </div>

            <div className="p-4 bg-[var(--mist-light)] rounded-2xl border border-[var(--mist)]">
              <h3 className="font-bold text-xs text-[var(--bark-muted)] uppercase tracking-wider mb-1">
                Eligibility & Qualifications
              </h3>
              <p className="text-xs font-semibold text-[var(--bark)]">{exam.eligibility}</p>
            </div>
          </div>

          {/* Subjects and Topics List */}
          <div className="space-y-4 pt-2">
            <h3 className="font-serif font-bold text-base text-[var(--bark)]">
              Subjects & Core Topics ({subjects.length} Subjects)
            </h3>

            <div className="space-y-3">
              {subjects.map((sub, sIdx) => {
                const subTopics = topics.filter((t) => t.subject_id === sub.id);
                return (
                  <div
                    key={sub.id}
                    className="p-5 rounded-2xl border border-[var(--mist)] bg-[var(--mist-light)] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif font-bold text-sm text-[var(--bark)]">
                        {sIdx + 1}. {sub.name}
                      </h4>
                      <span className="text-[10px] font-bold text-[var(--sage)] bg-white px-2 py-0.5 rounded border border-[var(--mist)]">
                        {subTopics.length} Topics
                      </span>
                    </div>
                    <p className="text-xs text-[var(--bark-muted)]">{sub.description}</p>

                    {subTopics.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-1.5">
                        {subTopics.map((t) => (
                          <span
                            key={t.id}
                            className="text-[11px] bg-white text-[var(--bark)] px-2.5 py-1 rounded-lg border border-[var(--mist)]"
                          >
                            • {t.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-TAB 5: EXAM PERFORMANCE & PROGRESS */}
      {/* ========================================================================= */}
      {activeSubTab === 'performance' && (
        <div className="bg-[var(--cream-card)] rounded-3xl border border-[var(--mist)] p-6 sm:p-8 space-y-6 shadow-sm">
          <div>
            <h2 className="text-xl font-serif font-bold text-[var(--bark)]">
              My Performance in {exam.short_name}
            </h2>
            <p className="text-xs text-[var(--bark-muted)] mt-1">
              Your real-time question solving accuracy and practice tracker.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-[var(--mist-light)] rounded-2xl text-center border border-[var(--mist)]">
              <div className="text-xs text-[var(--bark-muted)] font-medium">Questions Attempted</div>
              <div className="text-2xl font-serif font-extrabold text-[var(--bark)] mt-1">
                {totalAnswered} / {allQuestions.length}
              </div>
            </div>
            <div className="p-4 bg-emerald-50 rounded-2xl text-center border border-emerald-200">
              <div className="text-xs text-emerald-700 font-medium">Correct Answers</div>
              <div className="text-2xl font-serif font-extrabold text-emerald-700 mt-1">
                {totalCorrect}
              </div>
            </div>
            <div className="p-4 bg-[var(--sage)]/10 rounded-2xl text-center border border-[var(--sage)]/20">
              <div className="text-xs text-[var(--sage)] font-medium">Accuracy</div>
              <div className="text-2xl font-serif font-extrabold text-[var(--sage)] mt-1">
                {accuracy}%
              </div>
            </div>
            <div className="p-4 bg-amber-50 rounded-2xl text-center border border-amber-200">
              <div className="text-xs text-amber-700 font-medium">Bookmarked Questions</div>
              <div className="text-2xl font-serif font-extrabold text-amber-700 mt-1">
                {bookmarkedIds.length}
              </div>
            </div>
          </div>

          <div className="p-5 bg-[var(--mist-light)] rounded-2xl border border-[var(--mist)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif font-bold text-sm text-[var(--bark)]">
                Ready for another practice round?
              </h3>
              <p className="text-xs text-[var(--bark-muted)] mt-0.5">
                Revise all questions with instant explanations to achieve 100% accuracy.
              </p>
            </div>
            <button
              onClick={() => setActiveSubTab('interactive_practice')}
              className="bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm transition shrink-0"
            >
              Continue Practice →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
