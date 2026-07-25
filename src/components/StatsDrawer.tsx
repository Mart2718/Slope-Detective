import React, { useState } from 'react';
import { Stats, Achievement, CategoryMode } from '../types';
import { Trophy, History, Flame, Target, X, Award, CheckCircle2, XCircle } from 'lucide-react';

interface StatsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  stats: Stats;
  achievements: Achievement[];
}

export const StatsDrawer: React.FC<StatsDrawerProps> = ({
  isOpen,
  onClose,
  stats,
  achievements,
}) => {
  const [tab, setTab] = useState<'overview' | 'badges' | 'history'>('overview');

  if (!isOpen) return null;

  const totalAcc =
    stats.totalAttempted > 0
      ? Math.round((stats.totalCorrect / stats.totalAttempted) * 100)
      : 0;

  const categoryLabels: Record<CategoryMode, string> = {
    mix: 'Mixed All',
    coordinates: 'Coordinates',
    table: 'Tables',
    graph: 'Graphs',
    special: 'Zero & Undefined',
    order_swap: 'Order Swap',
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-8 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-zinc-800/90 border-b border-zinc-700">
          <div className="flex items-center gap-2.5 text-red-400 font-extrabold text-lg">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>Detective Career &amp; Stats</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-zinc-800 bg-zinc-950/60 p-1.5 gap-1">
          <button
            onClick={() => setTab('overview')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'overview'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>Overview</span>
          </button>
          <button
            onClick={() => setTab('badges')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'badges'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Badges</span>
          </button>
          <button
            onClick={() => setTab('history')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'history'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <History className="w-4 h-4" />
            <span>History</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {tab === 'overview' && (
            <>
              {/* Core Metrics Grid */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                  <div className="text-red-500 font-extrabold text-2xl flex items-center justify-center gap-1">
                    <Flame className="w-5 h-5 fill-red-500" />
                    <span>{stats.currentStreak}</span>
                  </div>
                  <div className="text-[11px] text-zinc-400 font-semibold uppercase mt-1">Current Streak</div>
                </div>

                <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                  <div className="text-amber-400 font-extrabold text-2xl">
                    {stats.bestStreak}
                  </div>
                  <div className="text-[11px] text-zinc-400 font-semibold uppercase mt-1">Best Streak</div>
                </div>

                <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                  <div className="text-emerald-400 font-extrabold text-2xl">
                    {totalAcc}%
                  </div>
                  <div className="text-[11px] text-zinc-400 font-semibold uppercase mt-1">Accuracy</div>
                </div>
              </div>

              {/* Mode Breakdown */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Performance by Round Type:
                </div>
                {(Object.keys(categoryLabels) as CategoryMode[]).map((catKey) => {
                  const stat = stats.byCategory[catKey] || { attempted: 0, correct: 0 };
                  const pct = stat.attempted > 0 ? Math.round((stat.correct / stat.attempted) * 100) : 0;

                  return (
                    <div key={catKey} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-zinc-300">{categoryLabels[catKey]}</span>
                        <span className="text-zinc-400 font-mono">
                          {stat.correct} / {stat.attempted} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-red-600 to-emerald-400 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === 'badges' && (
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((ach) => {
                const isUnlocked = !!ach.unlockedAt;
                return (
                  <div
                    key={ach.id}
                    className={`p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                      isUnlocked
                        ? 'bg-red-950/50 border-red-500/50 text-red-100'
                        : 'bg-zinc-950/60 border-zinc-800 text-zinc-500 opacity-60'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{ach.icon}</span>
                    <div>
                      <div className="font-bold text-sm text-zinc-200">{ach.title}</div>
                      <div className="text-xs text-zinc-400 mt-0.5 leading-snug">{ach.description}</div>
                      {isUnlocked && (
                        <span className="inline-block mt-2 text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800">
                          Unlocked
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'history' && (
            <div className="space-y-2">
              {stats.history.length === 0 ? (
                <div className="text-center py-8 text-zinc-500 text-sm">
                  No rounds completed yet. Start solving problems!
                </div>
              ) : (
                stats.history.map((rec, idx) => (
                  <div
                    key={rec.id || `hist_${idx}`}
                    className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 flex items-center justify-between font-mono text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      {rec.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                      <div>
                        <div className="text-zinc-300 font-semibold">
                          ({rec.problem.pointA.x}, {rec.problem.pointA.y}) &amp; ({rec.problem.pointB.x}, {rec.problem.pointB.y})
                        </div>
                        <div className="text-[10px] text-zinc-500 font-sans uppercase">
                          Format: {rec.problem.format}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald-400 font-bold text-sm">
                        m = {rec.problem.slope.formatted}
                      </div>
                      {!rec.isCorrect && (
                        <div className="text-[10px] text-rose-400">
                          Ans: {rec.userAnswer}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

