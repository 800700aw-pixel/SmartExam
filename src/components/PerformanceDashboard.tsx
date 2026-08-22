import React from 'react';
import {
  BarChart3,
  Trophy,
  Target,
  Zap,
  TrendingUp,
  Brain,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { PerformanceSummary } from '../types';
import { dbStore } from '../services/dbStore';

interface PerformanceDashboardProps {
  performance?: PerformanceSummary | null;
  onPracticeTopic?: (topicName: string) => void;
  language?: string;
  onStartPractice?: (config?: any) => void;
}

export const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({
  performance = dbStore.getPerformanceSummary('user_student_1'),
  onPracticeTopic,
}) => {
  const mockTrendData = [
    { test: 'Mock 1', score: 55, accuracy: 62 },
    { test: 'Mock 2', score: 64, accuracy: 70 },
    { test: 'Mock 3', score: 72, accuracy: 76 },
    { test: 'Mock 4', score: 81, accuracy: 82 },
    { test: 'Mock 5', score: 88, accuracy: 88 },
  ];

  const mockSubjectData = [
    { subject: 'Child Dev', score: 82 },
    { subject: 'Maths', score: 65 },
    { subject: 'Marathi', score: 90 },
    { subject: 'English', score: 74 },
    { subject: 'EVS', score: 78 },
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="text-indigo-600 dark:text-indigo-400" size={24} />
          <span>Student Analytics & Progress Report</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          In-depth insights into your score trends, subject accuracy, time management, and weak topics.
        </p>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm text-center">
          <div className="text-xs font-semibold text-slate-500">Questions Attempted</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {performance?.total_questions_attempted || 320}
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm text-center">
          <div className="text-xs font-semibold text-slate-500">Tests Completed</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {performance?.total_tests_taken || 14}
          </div>
        </div>

        <div className="p-5 bg-emerald-50 dark:bg-emerald-950/30 rounded-3xl border border-emerald-200/60 dark:border-emerald-900/40 text-center">
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Average Accuracy</div>
          <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 mt-1">
            {performance?.average_accuracy || 78}%
          </div>
        </div>

        <div className="p-5 bg-indigo-50 dark:bg-indigo-950/30 rounded-3xl border border-indigo-200/60 dark:border-indigo-900/40 text-center">
          <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400">Best Score</div>
          <div className="text-2xl font-extrabold text-indigo-700 dark:text-indigo-400 mt-1">
            {performance?.best_score || 88}
          </div>
        </div>
      </div>

      {/* Visual Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Score Trend Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-indigo-600" />
              <span>Score & Accuracy Progress Trend</span>
            </h3>
          </div>
          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockTrendData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="test" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.2} name="Score %" />
                <Area type="monotone" dataKey="accuracy" stroke="#10b981" fill="#34d399" fillOpacity={0.1} name="Accuracy %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject Score Bar Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Target size={18} className="text-indigo-600" />
              <span>Subject-wise Mastery %</span>
            </h3>
          </div>
          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockSubjectData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="subject" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#6366f1" radius={[8, 8, 0, 0]} name="Accuracy %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Weak Topics Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle size={18} className="text-rose-500" />
            <span>Recommended Focus Topics</span>
          </h3>
        </div>

        <div className="space-y-3">
          {[
            { name: 'Profit & Loss (Mathematics)', accuracy: 48, attempts: 25 },
            { name: 'Child Development Theories (Pedagogy)', accuracy: 52, attempts: 30 },
            { name: 'Algebraic Equations (Mathematics)', accuracy: 58, attempts: 18 },
          ].map((topic) => (
            <div
              key={topic.name}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-white">
                  {topic.name}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Accuracy: <span className="text-rose-600 font-bold">{topic.accuracy}%</span> • {topic.attempts} Questions Attempted
                </div>
              </div>

              <button
                onClick={() => onPracticeTopic(topic.name)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-sm shrink-0"
              >
                Practice Topic
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
