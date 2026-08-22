import React from 'react';
import { User, Flame, Award, Globe, Shield, History } from 'lucide-react';
import { Exam, TestAttempt, LanguageCode } from '../types';
import { dbStore } from '../services/dbStore';

interface UserProfileViewProps {
  exams?: Exam[];
  selectedExamId?: string;
  onSelectExamId?: (id: string) => void;
  language?: LanguageCode;
  onLanguageChange?: (lang: LanguageCode) => void;
  testAttempts?: TestAttempt[];
  onOpenAdminLogin?: () => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  exams = dbStore.getExams(),
  selectedExamId = 'exam_mahatet',
  onSelectExamId,
  language = 'en',
  onLanguageChange,
  testAttempts = dbStore.getAttempts('user_student_1'),
  onOpenAdminLogin,
}) => {
  const safeExams = exams || [];
  const safeAttempts = testAttempts || [];
  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Profile Header */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm text-center space-y-4">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-500 text-white font-extrabold text-2xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-600/20">
          ST
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Student User
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">student@parikshaprep.in • PWA Offline Ready</p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <span className="bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1">
            <Flame size={15} className="fill-amber-500" /> 5-Day Streak
          </span>
          <span className="bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1">
            <Award size={15} /> Level 3 Aspirant
          </span>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-sm">
        <h3 className="font-bold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
          Exam & Language Settings
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
              Primary Target Exam
            </label>
            <select
              value={selectedExamId}
              onChange={(e) => onSelectExamId && onSelectExamId(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold text-xs px-3.5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
            >
              {safeExams.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
              Default Interface Language
            </label>
            <select
              value={language}
              onChange={(e) => onLanguageChange && onLanguageChange(e.target.value as LanguageCode)}
              className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold text-xs px-3.5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
            >
              <option value="en">English</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="ur">اردو (Urdu RTL)</option>
            </select>
          </div>

          {/* Discreet Staff Portal Button */}
          {onOpenAdminLogin && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                Are you an exam coordinator or staff?
              </div>
              <button
                type="button"
                onClick={onOpenAdminLogin}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-amber-950/50 hover:text-amber-800 dark:hover:text-amber-300 border border-slate-200 dark:border-slate-700 transition flex items-center gap-1.5"
              >
                <Shield size={14} />
                <span>Staff / Admin Login</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Test History */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <History size={18} className="text-indigo-600" />
          <span>Recent Test History ({safeAttempts.length})</span>
        </h3>

        {safeAttempts.length === 0 ? (
          <div className="text-center py-6 text-xs text-slate-500">
            No test attempts logged yet. Take a test to see your history here!
          </div>
        ) : (
          <div className="space-y-3">
            {safeAttempts.map((att) => (
              <div
                key={att.id}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">
                    {att.test_title}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    Score: {att.score}/{att.max_score} • {att.percentage}% ({att.correct_count} Correct, {att.wrong_count} Wrong)
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-lg">
                  {att.percentage}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
