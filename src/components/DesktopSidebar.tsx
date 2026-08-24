import React from 'react';
import {
  LayoutDashboard,
  GraduationCap,
  Target,
  Layers,
  FileText,
  Flame,
  Newspaper,
  BookOpen,
  BarChart3,
  Bookmark,
  XCircle,
  History,
  User,
  ShieldAlert,
  PlusCircle,
  BrainCircuit,
  FileCheck2,
  Database,
  BarChart2,
  Download,
  Smartphone,
} from 'lucide-react';
import { LanguageCode, UserRole } from '../types';
import { getTranslation } from '../i18n/translations';

interface DesktopSidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  language: LanguageCode;
  role: UserRole;
  onOpenAdminLogin?: () => void;
  onLogoutAdmin?: () => void;
  onOpenInstallModal?: () => void;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  currentTab,
  onSelectTab,
  language,
  role,
  onOpenAdminLogin,
  onLogoutAdmin,
  onOpenInstallModal,
}) => {
  const isExamPortal = currentTab === 'exam_portal';

  const studentNavItems = [
    { id: 'dashboard', label: getTranslation(language, 'dashboard'), icon: LayoutDashboard },
    { id: 'exams', label: getTranslation(language, 'exams'), icon: GraduationCap },
    { id: 'practice', label: getTranslation(language, 'practice'), icon: Target },
    { id: 'test_series', label: getTranslation(language, 'test_series'), icon: Layers },
    { id: 'previous_papers', label: getTranslation(language, 'previous_papers'), icon: FileText },
    { id: 'daily_quiz', label: getTranslation(language, 'daily_quiz'), icon: Flame, badge: '🔥 Daily' },
    { id: 'current_affairs', label: getTranslation(language, 'current_affairs'), icon: Newspaper },
    { id: 'study_material', label: getTranslation(language, 'study_material'), icon: BookOpen },
    { id: 'performance', label: getTranslation(language, 'performance'), icon: BarChart3 },
    { id: 'bookmarks', label: getTranslation(language, 'bookmarks'), icon: Bookmark },
    { id: 'wrong_questions', label: getTranslation(language, 'wrong_questions'), icon: XCircle },
    { id: 'test_history', label: getTranslation(language, 'test_history'), icon: History },
    { id: 'profile', label: getTranslation(language, 'profile'), icon: User },
  ];

  const adminNavItems = [
    { id: 'admin_dashboard', label: 'Admin Overview', icon: LayoutDashboard },
    { id: 'admin_exams', label: 'Exams & Syllabus', icon: GraduationCap },
    { id: 'admin_questions', label: 'Question Bank', icon: PlusCircle },
    { id: 'admin_ai_generator', label: 'AI Question Generator', icon: BrainCircuit, badge: '✨ AI' },
    { id: 'admin_ai_review', label: 'AI Review Queue', icon: FileCheck2 },
    { id: 'admin_tests', label: 'Test Builder', icon: Layers },
    { id: 'admin_content', label: 'News & Material', icon: Newspaper },
    { id: 'admin_backup', label: 'Backup & Restore', icon: Database },
    { id: 'admin_analytics', label: 'Platform Reports', icon: BarChart2 },
  ];

  return (
    <aside className="w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-[calc(100vh-65px)] sticky top-[65px] overflow-y-auto p-3 shrink-0 hidden md:block">
      {/* Return to Dashboard indicator if in Exam Portal */}
      {isExamPortal && (
        <div className="mb-3 p-2.5 bg-[var(--sage)]/10 border border-[var(--sage)]/30 rounded-2xl">
          <div className="text-[10px] font-bold text-[var(--sage-dark)] uppercase tracking-wider mb-1">
            Active Exam Workspace
          </div>
          <button
            onClick={() => onSelectTab('dashboard')}
            className="w-full bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-white text-xs font-bold py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span>← Return to Dashboard</span>
          </button>
        </div>
      )}

      {/* Role Header Banner */}
      {role === 'admin' && (
        <div className="mb-3 px-3 py-2 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs">
            <ShieldAlert size={16} />
            <span>ADMINISTRATOR PANEL</span>
          </div>
        </div>
      )}

      {/* Nav links */}
      <nav className="space-y-1">
        <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          {role === 'admin' ? 'Admin Management' : 'Student Menu'}
        </div>

        {(role === 'admin' ? adminNavItems : studentNavItems).map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-xs transition ${
                isActive
                  ? role === 'admin'
                    ? 'bg-amber-600 text-white font-semibold shadow-md shadow-amber-600/20'
                    : 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/20'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon size={17} className={isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Staff / Admin Action Area */}
      <div className="pt-3 mt-auto border-t border-slate-200 dark:border-slate-800 space-y-2">
        {/* PWA App Install Banner */}
        {onOpenInstallModal && (
          <button
            onClick={onOpenInstallModal}
            className="w-full text-left p-3 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-200/80 dark:border-emerald-800/60 hover:border-emerald-400 dark:hover:border-emerald-600 transition group cursor-pointer shadow-xs"
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                <Download size={14} className="stroke-[2.5]" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition">
                  Install Web App
                </div>
                <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">
                  100% Offline Safe
                </div>
              </div>
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
              Get 1-click home screen access & full screen CBT mode.
            </div>
          </button>
        )}

        {role === 'admin' ? (
          <button
            onClick={onLogoutAdmin}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 transition"
          >
            <span>🔒 Exit Admin Hub</span>
          </button>
        ) : (
          <button
            onClick={onOpenAdminLogin}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-medium text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Administrator / Staff Login"
          >
            <span>🔒 Staff Login</span>
          </button>
        )}

        <div className="px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 text-center">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
            Created by : <span className="font-bold text-slate-800 dark:text-slate-200">Abdul Wajid</span>
          </div>
          <a
            href="tel:9271537433"
            className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline font-mono inline-block mt-0.5"
          >
            📞 9271537433
          </a>
        </div>
      </div>
    </aside>
  );
};
