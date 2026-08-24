import React, { useState } from 'react';
import {
  Search,
  Globe,
  Sun,
  Moon,
  Shield,
  UserCheck,
  Wifi,
  WifiOff,
  Menu,
  X,
  BookOpen,
  Download,
  Smartphone,
} from 'lucide-react';
import { LanguageCode, UserRole } from '../types';
import { getTranslation, isRTL } from '../i18n/translations';

interface HeaderProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  role: UserRole;
  onRoleToggle: () => void;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
  isOnline: boolean;
  onSearch: (query: string) => void;
  onMobileMenuToggle: () => void;
  isMobileMenuOpen: boolean;
  onOpenInstallModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  role,
  onRoleToggle,
  theme,
  onThemeToggle,
  isOnline,
  onSearch,
  onMobileMenuToggle,
  isMobileMenuOpen,
  onOpenInstallModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setSearchQuery(q);
    onSearch(q);
  };

  const rtl = isRTL(language);

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left branding & mobile drawer toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMobileMenuToggle}
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <BookOpen size={22} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-slate-900 dark:text-white leading-none tracking-tight">
                CBT-SHI <span className="text-indigo-600 dark:text-indigo-400">&amp; Haj Trainer</span>
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  {getTranslation(language, 'tagline')}
                </span>
                <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  <span>Created by:</span>
                  <strong className="text-slate-900 dark:text-slate-200 font-bold">Abdul Wajid</strong>
                  <a href="tel:9271537433" className="hover:underline font-mono text-[10px] bg-emerald-100 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded text-emerald-800 dark:text-emerald-300">
                    9271537433
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-4" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder={getTranslation(language, 'search_placeholder')}
            className="w-full pl-9 pr-4 py-2 rounded-xl text-sm bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-transparent focus:border-indigo-500 dark:focus:border-indigo-400 focus:outline-none transition"
          />
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Offline/Online Badge */}
          <div
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
              isOnline
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
            }`}
          >
            {isOnline ? (
              <>
                <Wifi size={13} className="text-emerald-500" />
                <span>Online</span>
              </>
            ) : (
              <>
                <WifiOff size={13} className="text-amber-500" />
                <span>Offline Safe</span>
              </>
            )}
          </div>

          {/* Install App Button */}
          {onOpenInstallModal && (
            <button
              onClick={onOpenInstallModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-sm shadow-emerald-600/20 hover:shadow-md transition active:scale-95 cursor-pointer"
              title="Install App for Offline CBT Practice"
            >
              <Download size={14} className="stroke-[2.5]" />
              <span className="hidden sm:inline">Install App</span>
              <span className="sm:hidden text-[10px]">App</span>
            </button>
          )}

          {/* Language Selector */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition">
              <Globe size={15} className="text-indigo-500" />
              <span className="uppercase font-semibold">{language}</span>
            </button>
            <div className="absolute right-0 top-full mt-1 w-36 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 hidden group-hover:block z-50">
              <button
                onClick={() => onLanguageChange('en')}
                className={`w-full text-left px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 ${
                  language === 'en' ? 'text-indigo-600 font-bold' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                English (EN)
              </button>
              <button
                onClick={() => onLanguageChange('mr')}
                className={`w-full text-left px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 ${
                  language === 'mr' ? 'text-indigo-600 font-bold' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                मराठी (MR)
              </button>
              <button
                onClick={() => onLanguageChange('hi')}
                className={`w-full text-left px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 ${
                  language === 'hi' ? 'text-indigo-600 font-bold' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                हिंदी (HI)
              </button>
            </div>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={onThemeToggle}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} />}
          </button>

          {/* Role Status / Admin Authentication Control */}
          {role === 'admin' ? (
            <button
              onClick={onRoleToggle}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition"
              title="Click to Exit & Lock Admin Hub"
            >
              <Shield size={14} />
              <span>Admin Hub (Exit 🔒)</span>
            </button>
          ) : (
            <button
              onClick={onRoleToggle}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Staff / Admin Portal Access"
              aria-label="Staff Access"
            >
              <Shield size={16} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
