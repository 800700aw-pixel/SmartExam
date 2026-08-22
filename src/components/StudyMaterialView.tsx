import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Download,
  Target,
  Zap,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  BrainCircuit,
} from 'lucide-react';
import { StudyMaterial, Question, LanguageCode } from '../types';
import { MathText } from './MathText';
import { dbStore } from '../services/dbStore';
import { apiClient } from '../services/apiClient';
import {
  ViewLanguage,
  getQuestionTextDisplay,
  getOptionTextDisplay,
  getExplanationDisplay,
  isUrduOrArabicText,
} from './ExamPortalView';

interface StudyMaterialViewProps {
  materials?: StudyMaterial[];
  language?: LanguageCode;
  selectedExamId?: string;
}

export const StudyMaterialView: React.FC<StudyMaterialViewProps> = ({
  materials: propMaterials,
  language = 'en',
  selectedExamId,
}) => {
  const exams = dbStore.getExams();
  const [activeExamId, setActiveExamId] = useState<string>(selectedExamId || 'exam_shi');
  const [activeTab, setActiveTab] = useState<'notes' | 'practice'>('notes');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Practice state
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [aiExplanations, setAiExplanations] = useState<Record<string, string>>({});
  const [loadingAiId, setLoadingAiId] = useState<string | null>(null);

  const materials = useMemo(() => {
    const list = propMaterials || dbStore.getStudyMaterials(activeExamId);
    return list.filter((m) => !activeExamId || m.exam_id === activeExamId);
  }, [propMaterials, activeExamId]);

  const questions = useMemo(() => {
    return dbStore.getQuestions({ exam_id: activeExamId });
  }, [activeExamId]);

  const subjects = useMemo(() => {
    return dbStore.getSubjects(activeExamId);
  }, [activeExamId]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (selectedSubjectFilter !== 'all' && q.subject_id !== selectedSubjectFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const text = (q.translations?.[language]?.question_text || q.question_text || '').toLowerCase();
        const expl = (q.translations?.[language]?.explanation || q.explanation || '').toLowerCase();
        return text.includes(query) || expl.includes(query) || q.id.toLowerCase().includes(query);
      }
      return true;
    });
  }, [questions, selectedSubjectFilter, searchQuery, language]);

  const currentQ = filteredQuestions[currentQIndex] || filteredQuestions[0];

  const totalAnswered = Object.keys(userAnswers).length;
  const totalCorrect = useMemo(() => {
    let count = 0;
    Object.entries(userAnswers).forEach(([qId, ans]) => {
      const q = questions.find((item) => item.id === qId);
      if (q && q.correct_answer?.toLowerCase().trim() === String(ans).toLowerCase().trim()) {
        count++;
      }
    });
    return count;
  }, [userAnswers, questions]);

  const handleSelectOption = (questionId: string, optionKey: string) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: optionKey }));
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
        [question.id]: res.explanation || 'AI guidance generated.',
      }));
    } catch {
      setAiExplanations((prev) => ({
        ...prev,
        [question.id]: 'AI Tutor ready. Refer to official HCoI provisions.',
      }));
    } finally {
      setLoadingAiId(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header with Exam Selector */}
      <div className="bg-[var(--cream-card)] p-6 rounded-3xl border border-[var(--mist)] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-serif font-bold text-[var(--bark)] flex items-center gap-2">
              <BookOpen className="text-[var(--sage)]" size={24} />
              <span>Study Material & Interactive Practice (अभ्यास साहित्य व प्रश्न सराव)</span>
            </h2>
            <p className="text-xs text-[var(--bark-muted)] mt-1">
              Read comprehensive study notes, formula sheets, and practice all questions with instant answer verification.
            </p>
          </div>

          {/* Exam Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[var(--bark-muted)] shrink-0">Exam:</span>
            <select
              value={activeExamId}
              onChange={(e) => {
                setActiveExamId(e.target.value);
                setCurrentQIndex(0);
                setSelectedSubjectFilter('all');
              }}
              className="bg-[var(--mist-light)] text-[var(--bark)] font-bold text-xs px-3 py-2 rounded-xl border border-[var(--mist)] focus:outline-none focus:ring-2 focus:ring-[var(--sage)]"
            >
              {exams.map((exam) => (
                <option key={exam.id} value={exam.id}>
                  {exam.short_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tab switcher: Notes vs Practice */}
        <div className="flex items-center gap-2 pt-2 border-t border-[var(--mist)]">
          <button
            onClick={() => setActiveTab('notes')}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition ${
              activeTab === 'notes'
                ? 'bg-[var(--sage)] text-white shadow-sm'
                : 'bg-[var(--mist-light)] text-[var(--bark-muted)] hover:text-[var(--bark)]'
            }`}
          >
            <BookOpen size={15} />
            <span>Study Notes & Guidelines ({materials.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('practice')}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition ${
              activeTab === 'practice'
                ? 'bg-[var(--sage)] text-white shadow-sm'
                : 'bg-[var(--mist-light)] text-[var(--bark-muted)] hover:text-[var(--bark)]'
            }`}
          >
            <Zap size={15} className="text-[var(--clay)]" />
            <span>Interactive Questions Practice ({questions.length} Qs - Instant Solution)</span>
          </button>
        </div>
      </div>

      {/* ================= NOTES TAB ================= */}
      {activeTab === 'notes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {materials.length === 0 ? (
            <div className="md:col-span-2 p-12 text-center bg-[var(--cream-card)] rounded-3xl border border-[var(--mist)] text-sm text-[var(--bark-muted)]">
              No study notes available for this exam yet.
            </div>
          ) : (
            materials.map((mat) => (
              <div
                key={mat.id}
                className="bg-[var(--cream-card)] rounded-3xl border border-[var(--mist)] p-6 space-y-4 shadow-sm hover:border-[var(--sage)] transition flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-[var(--sage)]/10 text-[var(--sage-dark)] px-2.5 py-1 rounded-lg uppercase">
                      {mat.type || mat.material_type || 'NOTES'}
                    </span>
                    <button
                      onClick={() => {
                        setSelectedSubjectFilter(mat.subject_id || 'all');
                        setActiveTab('practice');
                      }}
                      className="text-xs font-bold text-[var(--sage)] hover:underline flex items-center gap-1"
                    >
                      <Zap size={13} />
                      <span>Practice Related Qs →</span>
                    </button>
                  </div>

                  <h3 className="font-serif font-bold text-base text-[var(--bark)]">{mat.title}</h3>
                  <p className="text-xs text-[var(--bark-muted)] leading-relaxed">{mat.description}</p>

                  {(mat.content || mat.content_body) && (
                    <div className="p-4 bg-[var(--mist-light)] rounded-2xl border border-[var(--mist)] text-xs text-[var(--bark)] space-y-2 max-h-60 overflow-y-auto">
                      <div className="text-[10px] text-[var(--sage)] font-bold uppercase tracking-wider">
                        Summary & Guidelines:
                      </div>
                      <MathText text={mat.content || mat.content_body || ''} />
                    </div>
                  )}
                </div>

                {mat.file_url && (
                  <div className="pt-3 border-t border-[var(--mist)]">
                    <a
                      href={mat.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white font-bold text-xs px-4 py-2 rounded-xl shadow-xs transition"
                    >
                      <Download size={14} />
                      <span>Download Study PDF</span>
                    </a>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* ================= PRACTICE TAB (INSTANT ANSWER REVEAL) ================= */}
      {activeTab === 'practice' && (
        <div className="space-y-6">
          {/* Stats Bar */}
          <div className="bg-[var(--cream-card)] border border-[var(--mist)] rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="text-xs font-bold text-[var(--bark)]">
                Attempted: <span className="text-[var(--sage)]">{totalAnswered}</span> / {questions.length}
              </div>
              <div className="h-4 w-px bg-[var(--mist)]" />
              <div className="text-xs font-bold text-emerald-600">
                Correct: {totalCorrect}
              </div>
              <div className="h-4 w-px bg-[var(--mist)]" />
              <div className="text-xs font-bold text-[var(--bark-muted)]">
                Accuracy: {totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0}%
              </div>
            </div>

            {/* Filter and search */}
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-[var(--bark-muted)] shrink-0" />
              <select
                value={selectedSubjectFilter}
                onChange={(e) => {
                  setSelectedSubjectFilter(e.target.value);
                  setCurrentQIndex(0);
                }}
                className="bg-[var(--mist-light)] text-[var(--bark)] text-xs font-bold px-3 py-1.5 rounded-xl border border-[var(--mist)] focus:outline-none"
              >
                <option value="all">All Topics ({questions.length} Qs)</option>
                {subjects.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Question Card */}
          {filteredQuestions.length === 0 ? (
            <div className="p-12 text-center bg-[var(--cream-card)] rounded-3xl border border-[var(--mist)] text-sm text-[var(--bark-muted)]">
              No questions found.
            </div>
          ) : currentQ ? (
            <div className="space-y-4">
              {/* Question Navigation */}
              <div className="flex items-center justify-between bg-[var(--cream-card)] px-5 py-3 rounded-2xl border border-[var(--mist)] shadow-sm">
                <button
                  onClick={() => setCurrentQIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentQIndex === 0}
                  className="text-xs font-bold text-[var(--bark)] disabled:opacity-30 flex items-center gap-1 hover:text-[var(--sage)]"
                >
                  <ChevronLeft size={16} /> Previous
                </button>
                <span className="text-xs font-extrabold text-[var(--sage)]">
                  Question {currentQIndex + 1} of {filteredQuestions.length}
                </span>
                <button
                  onClick={() =>
                    setCurrentQIndex((prev) => Math.min(filteredQuestions.length - 1, prev + 1))
                  }
                  disabled={currentQIndex === filteredQuestions.length - 1}
                  className="text-xs font-bold text-[var(--bark)] disabled:opacity-30 flex items-center gap-1 hover:text-[var(--sage)]"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>

              {/* Main Card */}
              <div className="bg-[var(--cream-card)] rounded-3xl border border-[var(--mist)] p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-[var(--mist)] pb-3">
                  <span className="text-[10px] font-extrabold bg-[var(--sage)]/10 text-[var(--sage-dark)] px-2.5 py-1 rounded-lg uppercase">
                    {currentQ.id.toUpperCase()}
                  </span>
                  <button
                    onClick={() => handleToggleBookmark(currentQ.id)}
                    className={`p-2 rounded-xl text-xs font-semibold border transition ${
                      bookmarkedIds.includes(currentQ.id)
                        ? 'bg-amber-50 border-amber-300 text-amber-600'
                        : 'border-[var(--mist)] text-[var(--bark-muted)] hover:border-[var(--sage)]'
                    }`}
                  >
                    <Bookmark
                      size={16}
                      className={bookmarkedIds.includes(currentQ.id) ? 'fill-amber-500' : ''}
                    />
                  </button>
                </div>

                {(() => {
                  const viewLang: ViewLanguage = (language as ViewLanguage) || 'bilingual';
                  const qDisplay = getQuestionTextDisplay(currentQ, viewLang);
                  const explDisplay = getExplanationDisplay(currentQ, viewLang);
                  const isUrdu = isUrduOrArabicText(qDisplay.primary) || viewLang === 'ur';

                  return (
                    <>
                      <div
                        dir={isUrdu ? 'rtl' : 'ltr'}
                        className={`text-base sm:text-lg font-serif font-bold text-[var(--bark)] leading-relaxed ${
                          isUrdu ? 'text-right font-sans' : ''
                        }`}
                      >
                        <MathText text={qDisplay.primary} />
                        {qDisplay.secondary && (
                          <div
                            dir={isUrduOrArabicText(qDisplay.secondary) ? 'rtl' : 'ltr'}
                            className="mt-2 text-sm text-[var(--bark-muted)] font-normal border-t border-[var(--mist)] pt-2"
                          >
                            <MathText text={qDisplay.secondary} />
                          </div>
                        )}
                      </div>

                      {/* Options */}
                      <div className="space-y-3">
                        {['a', 'b', 'c', 'd'].map((key) => {
                          const optDisplay = getOptionTextDisplay(currentQ, key, viewLang);
                          if (!optDisplay.primary) return null;

                          const selected = userAnswers[currentQ.id];
                          const isThisSelected = selected === key;
                          const isThisCorrect =
                            (currentQ.correct_answer || 'a').toLowerCase().trim() === key;
                          const isOptUrdu = isUrduOrArabicText(optDisplay.primary) || viewLang === 'ur';

                          let style =
                            'border-[var(--mist)] bg-[var(--mist-light)] text-[var(--bark)] hover:border-[var(--sage)]';

                          if (selected) {
                            if (isThisCorrect) {
                              style =
                                'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500/20';
                            } else if (isThisSelected) {
                              style =
                                'border-rose-500 bg-rose-50 text-rose-950 font-bold ring-2 ring-rose-500/20';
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
                                dir={isOptUrdu ? 'rtl' : 'ltr'}
                                className={`flex-1 text-sm sm:text-base leading-relaxed ${isOptUrdu ? 'text-right' : ''}`}
                              >
                                <MathText text={optDisplay.primary} />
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

                      {/* Instant Solution Box */}
                      {userAnswers[currentQ.id] && (
                        <div className="p-5 bg-[var(--mist-light)] rounded-2xl border border-[var(--mist)] space-y-3">
                          <div className="flex items-center justify-between border-b border-[var(--mist)] pb-2.5">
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
                                ? (viewLang === 'ur' ? '✓ درست جواب (Correct)!' : '✓ Correct Answer!')
                                : (viewLang === 'ur' ? '✗ غلط انتخاب (Incorrect)' : '✗ Incorrect Choice')}
                            </span>
                            <span className="text-xs font-bold text-[var(--sage-dark)]">
                              {viewLang === 'ur' ? 'سرکاری جواب کلید: آپشن ' : 'Correct Option: '}
                              {(currentQ.correct_answer || 'A').toUpperCase()}
                            </span>
                            <button
                              onClick={() => handleResetAnswer(currentQ.id)}
                              className="text-xs text-[var(--bark-muted)] hover:text-[var(--bark)] flex items-center gap-1"
                            >
                              <RotateCcw size={13} /> Reset
                            </button>
                          </div>

                          <p
                            dir={isUrduOrArabicText(explDisplay.primary) || viewLang === 'ur' ? 'rtl' : 'ltr'}
                            className={`text-xs sm:text-sm text-[var(--bark)] leading-relaxed ${
                              isUrduOrArabicText(explDisplay.primary) || viewLang === 'ur' ? 'text-right' : ''
                            }`}
                          >
                            <MathText text={explDisplay.primary} />
                          </p>
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};
