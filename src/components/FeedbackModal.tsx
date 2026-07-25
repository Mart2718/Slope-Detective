import React from 'react';
import { Problem } from '../types';
import { CheckCircle2, XCircle, ArrowRight, Lightbulb, Sparkles, HelpCircle } from 'lucide-react';

interface FeedbackModalProps {
  problem: Problem;
  userAnswer: string;
  isCorrect: boolean;
  onNextProblem: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  problem,
  userAnswer,
  isCorrect,
  onNextProblem,
}) => {
  const { pointA, pointB, slope, explanation } = problem;

  return (
    <div className="w-full max-w-xl mx-auto my-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Top Banner */}
      <div
        className={`flex items-center gap-3 p-3.5 rounded-xl border mb-4 ${
          isCorrect
            ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-200'
            : 'bg-rose-950/80 border-rose-500/60 text-rose-200'
        }`}
      >
        {isCorrect ? (
          <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0" />
        ) : (
          <XCircle className="w-7 h-7 text-rose-400 shrink-0" />
        )}
        <div className="flex-1">
          <div className="font-extrabold text-lg">
            {isCorrect ? 'Correct Slope Detective!' : 'Not Quite! Here is Why:'}
          </div>
          <div className="text-xs opacity-90">
            {isCorrect
              ? `You identified slope m = ${slope.formatted}`
              : `Your answer: ${userAnswer} | Correct slope: ${slope.formatted}`}
          </div>
        </div>
      </div>

      {/* Math Step-by-Step Breakdown */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
          <Sparkles className="w-4 h-4 text-red-400" />
          <span>Step-by-Step Slope Calculation:</span>
        </div>

        {/* Formula Box */}
        <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 font-mono text-sm sm:text-base space-y-2">
          <div className="flex justify-center items-center gap-3 text-zinc-300 font-semibold border-b border-zinc-800/80 pb-2">
            <span>Points:</span>
            <span className="text-red-400 font-bold">A({pointA.x}, {pointA.y})</span>
            <span className="text-zinc-500">&amp;</span>
            <span className="text-zinc-200 font-bold">B({pointB.x}, {pointB.y})</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center pt-1 text-xs sm:text-sm">
            <div className="bg-rose-950/40 border border-rose-900/50 p-2 rounded-lg text-rose-300">
              <span className="block text-zinc-400 text-[11px] font-sans">Rise (Δy):</span>
              <strong className="text-rose-400 text-base">{pointB.y} - ({pointA.y}) = {explanation.rise}</strong>
            </div>
            <div className="bg-zinc-800/80 border border-zinc-700/80 p-2 rounded-lg text-zinc-200">
              <span className="block text-zinc-400 text-[11px] font-sans">Run (Δx):</span>
              <strong className="text-zinc-200 text-base">{pointB.x} - ({pointA.x}) = {explanation.run}</strong>
            </div>
          </div>

          {/* Formula Fraction */}
          <div className="flex items-center justify-center gap-2 pt-2 text-lg font-bold">
            <span className="text-zinc-400">m =</span>
            <div className="flex flex-col items-center">
              <span className="text-rose-400 border-b border-zinc-700 px-2">{explanation.rise}</span>
              <span className="text-zinc-200 px-2">{explanation.run}</span>
            </div>
            <span className="text-zinc-400">=</span>
            <span className="text-emerald-400 text-xl font-extrabold bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-800">
              {slope.formatted}
            </span>
          </div>
        </div>

        {/* Instant Why Line */}
        {explanation.whyText && (
          <div className="flex items-start gap-2.5 bg-amber-950/30 border border-amber-900/40 p-3 rounded-xl text-amber-200 text-xs sm:text-sm">
            <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-amber-300 block mb-0.5">Key Insight:</strong>
              {explanation.whyText}
            </div>
          </div>
        )}

        {/* Order Comparison Explanation if present */}
        {explanation.orderComparisonText && (
          <div className="flex items-start gap-2.5 bg-red-950/30 border border-red-900/40 p-3 rounded-xl text-red-200 text-xs sm:text-sm">
            <HelpCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div className="whitespace-pre-line font-mono text-xs text-red-300">
              {explanation.orderComparisonText}
            </div>
          </div>
        )}
      </div>

      {/* Next Round Button */}
      <div className="mt-5 pt-3 border-t border-zinc-800">
        <button
          onClick={onNextProblem}
          className="w-full py-3.5 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-xl shadow-lg shadow-red-600/20 transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2 text-base group"
        >
          <span>Next Round</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

