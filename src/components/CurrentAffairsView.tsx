import React, { useState } from 'react';
import { Newspaper, Calendar, Tag, Search, BookMarked } from 'lucide-react';
import { CurrentAffair } from '../types';
import { dbStore } from '../services/dbStore';

interface CurrentAffairsViewProps {
  currentAffairs?: CurrentAffair[];
  language?: string;
}

export const CurrentAffairsView: React.FC<CurrentAffairsViewProps> = ({
  currentAffairs = dbStore.getCurrentAffairs(),
}) => {
  const safeCurrentAffairs = currentAffairs || [];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'all',
    'Maharashtra State',
    'National',
    'Economy & Banking',
    'Science & Tech',
    'Sports',
  ];

  const filtered = safeCurrentAffairs.filter((ca) => {
    const contentText = ca.content || ca.description || '';
    const matchesCat = selectedCategory === 'all' || ca.category === selectedCategory;
    const matchesQuery =
      !searchQuery ||
      ca.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contentText.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Newspaper className="text-indigo-600 dark:text-indigo-400" size={24} />
            <span>Daily Current Affairs & GK Bulletin</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Handpicked exam-oriented daily news for MPSC, MAHATET, and State Competitive Exams.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search news..."
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-slate-100 dark:bg-slate-800 border-0 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat === 'all' ? 'All News' : cat}
          </button>
        ))}
      </div>

      {/* News Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((ca) => (
          <article
            key={ca.id}
            className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-sm hover:border-indigo-400 transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold mb-2">
                <span className="flex items-center gap-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 px-2.5 py-0.5 rounded-md font-bold">
                  {ca.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={13} /> {ca.date}
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                {ca.title}
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                {ca.content || ca.description}
              </p>
            </div>

            {ca.tags && ca.tags.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap pt-3 border-t border-slate-100 dark:border-slate-800">
                <Tag size={12} className="text-slate-400" />
                {ca.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
