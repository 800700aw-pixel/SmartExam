import React, { useState } from 'react';
import {
  Layers,
  Lock,
  Unlock,
  CheckCircle2,
  Play,
  Trophy,
  Sparkles,
  Clock,
  HelpCircle,
  ShieldCheck,
  Zap,
  KeyRound,
  RotateCcw,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import { TestSeries, Test, Exam, Question } from '../types';
import { dbStore } from '../services/dbStore';
import {
  generateOfficialSHICBTTest,
  isSHITestUnlocked,
  GeneratedCBTExam,
  getPaidSettings,
} from '../services/cbtEngine';
import { SHIPremiumPassModal } from './SHIPremiumPassModal';

interface TestSeriesViewProps {
  testSeriesList?: TestSeries[];
  tests?: Test[];
  exams?: Exam[];
  onStartTest: (testId: string) => void;
  onStartCustomCBT?: (cbtExam: GeneratedCBTExam) => void;
  language?: string;
  userRole?: string;
}

export const TestSeriesView: React.FC<TestSeriesViewProps> = ({
  testSeriesList = dbStore.getTestSeries(),
  tests = dbStore.getTests(),
  exams = dbStore.getExams(),
  onStartTest,
  onStartCustomCBT,
  language = 'en',
  userRole = 'student',
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => isSHITestUnlocked(userRole));
  const [isGenerating, setIsGenerating] = useState(false);

  const paidSettings = getPaidSettings();

  const handleLaunchOfficial170Test = () => {
    // If not unlocked and paid mode enabled, open paywall modal
    if (!isUnlocked && paidSettings.isPaidModeEnabled && userRole !== 'admin') {
      setIsModalOpen(true);
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      const generated = generateOfficialSHICBTTest();
      setIsGenerating(false);
      if (onStartCustomCBT) {
        onStartCustomCBT(generated);
      } else {
        onStartTest(generated.test.id);
      }
    }, 400);
  };

  const handleLaunchFreeTrial = () => {
    // Generate mini trial (10 questions)
    const fullTest = generateOfficialSHICBTTest();
    const trialQuestions = [
      ...fullTest.questions.slice(0, 6), // 6 facts
      ...fullTest.questions.slice(35, 39), // 4 scenarios
    ];

    const trialCBT: GeneratedCBTExam = {
      ...fullTest,
      questions: trialQuestions,
      totalQuestions: 10,
      totalMarks: 170, // proportional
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

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-[var(--cream-card)] p-6 sm:p-7 rounded-3xl border border-[var(--mist)] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold bg-amber-500/15 text-amber-800 dark:text-amber-300 px-2.5 py-1 rounded-lg uppercase tracking-wider flex items-center gap-1">
              <Sparkles size={12} />
              <span>Official Haj 2027 Pattern</span>
            </span>
            <span className="text-[10px] font-extrabold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 px-2.5 py-1 rounded-lg uppercase">
              Circular No. 07 (Annexure-III)
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-[var(--bark)] mt-1.5 flex items-center gap-2">
            <Layers className="text-[var(--sage)]" size={24} />
            <span>State Haj Inspector (SHI) Computer Based Test</span>
          </h2>
          <p className="text-xs text-[var(--bark-muted)] mt-1 max-w-2xl leading-relaxed">
            Exclusive 170-Marks Full CBT Simulation with on-the-fly random question generation from 750+ question bank.
          </p>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-3">
          {isUnlocked ? (
            <div className="inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 px-3.5 py-2 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-xs font-bold shadow-sm">
              <Unlock size={16} />
              <span>VIP Test Series Active</span>
            </div>
          ) : (
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded-2xl text-xs font-bold shadow-md shadow-amber-600/20 transition"
            >
              <KeyRound size={15} />
              <span>Enter Access Code (₹{paidSettings.priceINR})</span>
            </button>
          )}
        </div>
      </div>

      {/* Primary Dedicated 170-Marks Official CBT Card */}
      <div className="bg-[var(--cream-card)] rounded-3xl border-2 border-amber-300/80 dark:border-amber-700/60 p-6 sm:p-8 space-y-6 shadow-md relative overflow-hidden">
        {/* Background watermark badge */}
        <div className="absolute -right-6 -bottom-6 opacity-5 pointer-events-none text-amber-900 dark:text-amber-100">
          <Trophy size={220} />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[var(--mist)] pb-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold bg-amber-600 text-white px-3 py-1 rounded-lg uppercase tracking-wider">
                170 MARKS FULL CBT
              </span>
              <span className="text-xs font-bold text-[var(--bark-muted)] bg-[var(--mist-light)] px-3 py-1 rounded-lg border border-[var(--mist)]">
                ⏱️ 120 Minutes (2.0 Hours)
              </span>
              <span className="text-xs font-bold text-[var(--bark-muted)] bg-[var(--mist-light)] px-3 py-1 rounded-lg border border-[var(--mist)]">
                🎯 60 Questions (Dynamic Random)
              </span>
              {!isUnlocked && (
                <span className="text-[11px] font-extrabold bg-rose-500/15 text-rose-700 dark:text-rose-300 px-2.5 py-1 rounded-lg border border-rose-300 dark:border-rose-800 flex items-center gap-1">
                  <Lock size={12} />
                  <span>Private / Paid Series</span>
                </span>
              )}
            </div>

            <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-[var(--bark)] pt-1">
              Official SHI Computer-Based Test (170 Marks)
            </h3>
            <p className="text-xs sm:text-sm text-[var(--bark-muted)] leading-relaxed">
              Every attempt dynamically pulls a brand new randomized exam paper strictly following the official Haj Committee of India syllabus blueprint:
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              onClick={handleLaunchOfficial170Test}
              disabled={isGenerating}
              className={`px-7 py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2.5 transition shadow-lg ${
                isUnlocked
                  ? 'bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white shadow-[var(--sage)]/25'
                  : 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/30'
              }`}
            >
              {isGenerating ? (
                <>
                  <RotateCcw className="animate-spin" size={18} />
                  <span>Generating Random Test...</span>
                </>
              ) : isUnlocked ? (
                <>
                  <Play size={18} className="fill-white" />
                  <span>Start 170-Marks CBT Exam →</span>
                </>
              ) : (
                <>
                  <Lock size={18} />
                  <span>Unlock & Start 170-Marks Test</span>
                </>
              )}
            </button>

            {!isUnlocked && (
              <button
                onClick={handleLaunchFreeTrial}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-[var(--bark)] bg-[var(--mist-light)] hover:bg-[var(--mist)] border border-[var(--mist)] transition text-center"
              >
                Try 10-Question Mini Demo Free
              </button>
            )}
          </div>
        </div>

        {/* Sectional Blueprint Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Section A */}
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-300/60 dark:border-amber-800/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase bg-amber-600 text-white px-2.5 py-0.5 rounded">
                Section A
              </span>
              <span className="text-xs font-extrabold text-amber-900 dark:text-amber-200">
                35 Questions • 70 Marks
              </span>
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-[var(--bark)]">
                Fact-Based Knowledge Questions (B.1 to B.7)
              </h4>
              <p className="text-xs text-[var(--bark-muted)] mt-1">
                Rituals, Saudi geography, Makkah/Madinah logistics, flight Baggage norms, first aid, Haj Suvidha app, and consular documentation.
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-bold text-[var(--bark-muted)] pt-1 border-t border-amber-200/50 dark:border-amber-900/40">
              <span className="text-emerald-700 dark:text-emerald-400">✓ +2.0 Marks for Correct</span>
              <span className="text-rose-700 dark:text-rose-400">✗ -0.5 Marks (25% Negative)</span>
            </div>
          </div>

          {/* Section B */}
          <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-300/60 dark:border-indigo-800/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase bg-indigo-600 text-white px-2.5 py-0.5 rounded">
                Section B
              </span>
              <span className="text-xs font-extrabold text-indigo-900 dark:text-indigo-200">
                25 Questions • 100 Marks
              </span>
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-[var(--bark)]">
                Situation & Case Scenario-Based Decision Making (B.8)
              </h4>
              <p className="text-xs text-[var(--bark-muted)] mt-1">
                Pilgrim conflict de-escalation, lost elderly in Mina, heatstroke crisis at Arafat, anti-corruption, and emergency evacuation.
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-bold text-[var(--bark-muted)] pt-1 border-t border-indigo-200/50 dark:border-indigo-900/40">
              <span className="text-emerald-700 dark:text-emerald-400">✓ +4.0 Marks for Correct</span>
              <span className="text-rose-700 dark:text-rose-400">✗ -1.0 Marks (Negative penalty)</span>
            </div>
          </div>
        </div>

        {/* Feature Tags */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] text-center">
            <div className="text-[10px] uppercase font-bold text-[var(--bark-muted)]">Question Selection</div>
            <div className="text-xs font-bold text-[var(--bark)] mt-0.5">100% Random & Unique</div>
          </div>
          <div className="p-3 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] text-center">
            <div className="text-[10px] uppercase font-bold text-[var(--bark-muted)]">Language Support</div>
            <div className="text-xs font-bold text-[var(--bark)] mt-0.5">Urdu (RTL), Hindi, English</div>
          </div>
          <div className="p-3 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] text-center">
            <div className="text-[10px] uppercase font-bold text-[var(--bark-muted)]">Passing Cut-Off</div>
            <div className="text-xs font-bold text-[var(--bark)] mt-0.5">85 Marks (50%)</div>
          </div>
          <div className="p-3 bg-[var(--mist-light)] rounded-xl border border-[var(--mist)] text-center">
            <div className="text-[10px] uppercase font-bold text-[var(--bark-muted)]">Attempts Allowed</div>
            <div className="text-xs font-bold text-[var(--bark)] mt-0.5">Unlimited Re-tests</div>
          </div>
        </div>
      </div>

      {/* Premium Pass Modal */}
      <SHIPremiumPassModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onUnlocked={() => setIsUnlocked(true)}
        onStartFreeTrial={handleLaunchFreeTrial}
        language={language}
      />
    </div>
  );
};
