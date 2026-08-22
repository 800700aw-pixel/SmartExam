import React from 'react';
import { Flame, Play, Clock, Trophy, Award } from 'lucide-react';
import { DailyQuiz } from '../types';
import { dbStore } from '../services/dbStore';

interface DailyQuizViewProps {
  quiz?: DailyQuiz | null;
  onStartQuiz?: () => void;
  language?: string;
}

export const DailyQuizView: React.FC<DailyQuizViewProps> = ({
  quiz = dbStore.getTodayDailyQuiz(),
  onStartQuiz,
}) => {
  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 text-white rounded-3xl p-8 shadow-xl text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto text-white shadow-inner">
          <Flame size={36} className="fill-white" />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">
            🔥 Daily Challenge
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-3">
            {quiz?.title || "Today's Daily Challenge Quiz"}
          </h2>
          <p className="text-amber-100 text-xs sm:text-sm mt-1 max-w-md mx-auto">
            5 questions refreshed every 24 hours. Keep your streak alive and earn rank bonus points!
          </p>
        </div>

        <div className="flex items-center justify-center gap-6 text-xs font-bold pt-2">
          <div className="flex items-center gap-1.5">
            <Clock size={16} /> {quiz?.duration_minutes || 10} Minutes
          </div>
          <div className="flex items-center gap-1.5">
            <Trophy size={16} /> {quiz?.question_ids?.length || 5} Questions
          </div>
          <div className="flex items-center gap-1.5">
            <Award size={16} /> +50 XP Streak Bonus
          </div>
        </div>

        <button
          onClick={onStartQuiz}
          className="w-full sm:w-auto px-8 py-3.5 bg-white text-amber-600 hover:bg-amber-50 font-extrabold text-sm rounded-2xl shadow-lg transition"
        >
          Start Challenge Now
        </button>
      </div>
    </div>
  );
};
