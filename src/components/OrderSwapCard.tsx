import React, { useState } from 'react';
import { Point, SlopeFraction } from '../types';
import { ArrowLeftRight, HelpCircle, Lock } from 'lucide-react';

interface OrderSwapCardProps {
  pointA: Point;
  pointB: Point;
  slope: SlopeFraction;
  isSubmitted?: boolean;
}

export const OrderSwapCard: React.FC<OrderSwapCardProps> = ({
  pointA,
  pointB,
  slope,
  isSubmitted = false,
}) => {
  const [swapped, setSwapped] = useState(false);

  const p1 = swapped ? pointB : pointA;
  const p2 = swapped ? pointA : pointB;

  const rise = p2.y - p1.y;
  const run = p2.x - p1.x;

  return (
    <div className="w-full max-w-lg mx-auto bg-zinc-900 border border-red-500/30 rounded-2xl p-4 sm:p-5 shadow-xl relative overflow-hidden my-3">
      {/* Background glow accent */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center gap-2 text-red-400 font-bold text-sm sm:text-base">
          <ArrowLeftRight className="w-5 h-5 text-red-400 animate-pulse" />
          <span>Order Independence Lab</span>
        </div>
        <button
          onClick={() => setSwapped(!swapped)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900 text-red-300 text-xs font-semibold border border-red-800/60 transition-all active:scale-95 cursor-pointer shadow-sm"
          title="Swap starting point order to see how signs change"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          <span>Swap Point 1 &amp; 2</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4 text-center">
        <div className="p-3 bg-zinc-800/80 rounded-xl border border-zinc-700">
          <div className="text-xs text-red-400 font-bold uppercase tracking-wider mb-1">
            Point 1 {swapped ? '(Point B)' : '(Point A)'}
          </div>
          <div className="text-xl font-mono text-white font-bold">
            ({p1.x}, {p1.y})
          </div>
        </div>

        <div className="p-3 bg-zinc-800/80 rounded-xl border border-zinc-700">
          <div className="text-xs text-zinc-300 font-bold uppercase tracking-wider mb-1">
            Point 2 {swapped ? '(Point A)' : '(Point B)'}
          </div>
          <div className="text-xl font-mono text-white font-bold">
            ({p2.x}, {p2.y})
          </div>
        </div>
      </div>

      {/* Live Calculation Box */}
      <div className="p-3 bg-zinc-950/90 rounded-xl border border-zinc-800 font-mono text-sm space-y-2">
        <div className="text-xs font-sans text-zinc-400 flex items-center justify-between">
          <span>Active Subtraction Order:</span>
          <span className="text-red-300 font-semibold">
            Point 1 ({p1.x}, {p1.y}) → Point 2 ({p2.x}, {p2.y})
          </span>
        </div>

        <div className="flex items-center justify-center gap-2 text-base sm:text-lg pt-1">
          <span className="text-zinc-300 font-bold">m =</span>
          <div className="flex flex-col items-center">
            <span className="text-rose-400 font-bold border-b border-zinc-700 px-2 pb-0.5">
              y₂ - y₁ = {p2.y} - ({p1.y}) = {rise}
            </span>
            <span className="text-zinc-300 font-bold px-2 pt-0.5">
              x₂ - x₁ = {p2.x} - ({p1.x}) = {run}
            </span>
          </div>
          <span className="text-zinc-300 font-bold">=</span>

          {isSubmitted ? (
            <span className="text-emerald-400 text-xl font-extrabold bg-emerald-950/60 px-3 py-1 rounded-lg border border-emerald-800 animate-in fade-in">
              {slope.formatted}
            </span>
          ) : (
            <span className="text-amber-400 text-xs font-sans font-bold bg-amber-950/40 px-3 py-2 rounded-lg border border-amber-800/60 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Calculate below!</span>
            </span>
          )}
        </div>
      </div>

      <div className="mt-3 text-xs text-zinc-400 bg-red-950/20 p-2.5 rounded-lg border border-red-900/30 flex items-start gap-2">
        <HelpCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
        <span>
          <strong className="text-red-300">Try Swapping Points!</strong> Click "Swap Point 1 &amp; 2" to observe how $y_2 - y_1$ and $x_2 - x_1$ change. Choose the simplified slope answer below.
        </span>
      </div>
    </div>
  );
};

