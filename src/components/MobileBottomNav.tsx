import React from 'react';
import {
  LayoutDashboard,
  GraduationCap,
  Target,
  Layers,
  User,
  MoreHorizontal,
} from 'lucide-react';
import { LanguageCode } from '../types';
import { getTranslation } from '../i18n/translations';

interface MobileBottomNavProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  language: LanguageCode;
  onOpenMoreDrawer: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentTab,
  onSelectTab,
  language,
  onOpenMoreDrawer,
}) => {
  const bottomItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'exams', label: 'Exams', icon: GraduationCap },
    { id: 'practice', label: 'Practice', icon: Target },
    { id: 'test_series', label: 'Tests', icon: Layers },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 flex items-center justify-around shadow-lg">
      {bottomItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition ${
              isActive
                ? 'text-indigo-600 dark:text-indigo-400 font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Icon size={20} className={isActive ? 'stroke-[2.5]' : ''} />
            <span className="text-[10px] mt-0.5">{item.label}</span>
          </button>
        );
      })}

      <button
        onClick={onOpenMoreDrawer}
        className="flex flex-col items-center justify-center py-1 px-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
      >
        <MoreHorizontal size={20} />
        <span className="text-[10px] mt-0.5">More</span>
      </button>
    </div>
  );
};
