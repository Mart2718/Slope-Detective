import React from 'react';
import { Stats } from '../types';
import { Flame, Trophy, Edit3, BookOpen, Search, GraduationCap } from 'lucide-react';

interface HeaderProps {
  stats: Stats;
  onOpenScratchpad: () => void;
  onOpenReference: () => void;
  onOpenStats: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  stats,
  onOpenScratchpad,
  onOpenReference,
  onOpenStats,
}) => {
  const accuracy =
    stats.totalAttempted > 0
      ? Math.round((stats.totalCorrect / stats.totalAttempted) * 100)
      : 0;

  return (
    <header className="w-full max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3 bg-zinc-900/90 backdrop-blur border-b border-zinc-800 rounded-b-2xl shadow-2xl sticky top-0 z-30">
      {/* Title & SAC Branding */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-red-600 text-white rounded-xl flex items-center justify-center shadow-md shadow-red-600/30 ring-1 ring-red-400/40">
          <GraduationCap className="w-5 h-5 stroke-[2.5]" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-lg sm:text-xl text-white tracking-tight leading-tight">
              Slope Detective
            </h1>
            <span className="bg-red-950/80 text-red-400 text-[10px] font-black uppercase px-2 py-0.5 rounded-full border border-red-800/80 tracking-wider">
              SAC Math
            </span>
          </div>
          <p className="text-[11px] text-zinc-400 font-medium flex items-center gap-1.5">
            <span>Santa Ana College Math Department</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-300 font-mono">m = Rise / Run</span>
          </p>
        </div>
      </div>

      {/* Center Stats Bar */}
      <div className="flex items-center gap-2 sm:gap-3 bg-zinc-950/90 px-3 py-1.5 rounded-xl border border-zinc-800 shadow-inner">
        {/* Streak */}
        <div
          onClick={onOpenStats}
          className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity"
          title="Current Streak"
        >
          <Flame
            className={`w-4 h-4 ${
              stats.currentStreak > 0 ? 'text-red-500 fill-red-500 animate-bounce' : 'text-zinc-600'
            }`}
          />
          <span className="font-mono font-extrabold text-sm text-red-400">
            {stats.currentStreak}
          </span>
        </div>

        <div className="w-px h-4 bg-zinc-800" />

        {/* Best Streak */}
        <div
          onClick={onOpenStats}
          className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity text-xs font-mono text-zinc-300"
          title="Best Streak"
        >
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-bold">{stats.bestStreak}</span>
        </div>

        <div className="w-px h-4 bg-zinc-800" />

        {/* Accuracy */}
        <div
          onClick={onOpenStats}
          className="text-xs font-mono font-bold text-emerald-400 cursor-pointer hover:opacity-80 transition-opacity"
          title="Overall Accuracy"
        >
          {accuracy}%
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onOpenScratchpad}
          className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700/80 transition-all active:scale-95 cursor-pointer shadow-sm hover:text-white"
          title="Open Scratchpad"
        >
          <Edit3 className="w-4 h-4 text-red-400" />
        </button>

        <button
          onClick={onOpenReference}
          className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700/80 transition-all active:scale-95 cursor-pointer shadow-sm hover:text-white"
          title="Formula & Concept Guide"
        >
          <BookOpen className="w-4 h-4 text-zinc-300" />
        </button>

        <button
          onClick={onOpenStats}
          className="p-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition-all active:scale-95 cursor-pointer shadow-md shadow-red-600/20 flex items-center gap-1"
          title="Open Career Stats"
        >
          <Trophy className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};

