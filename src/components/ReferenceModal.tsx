import React from 'react';
import { BookOpen, X, ArrowUpRight, ArrowDownRight, MoveHorizontal, MoveVertical, HelpCircle, GraduationCap } from 'lucide-react';

interface ReferenceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReferenceModal: React.FC<ReferenceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-zinc-800/90 border-b border-zinc-700">
          <div className="flex items-center gap-2.5 text-red-400 font-extrabold text-lg">
            <GraduationCap className="w-5 h-5 text-red-400" />
            <span>Santa Ana College Slope Guide</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 text-zinc-200 max-h-[80vh] overflow-y-auto">
          {/* Main Formula */}
          <div className="bg-zinc-950 p-4 rounded-xl border border-red-500/30 text-center space-y-2">
            <div className="text-xs uppercase tracking-wider font-bold text-red-400">
              The Slope Formula
            </div>
            <div className="font-mono text-2xl font-extrabold text-white flex items-center justify-center gap-2">
              <span>m =</span>
              <div className="flex flex-col items-center">
                <span className="text-rose-400 border-b border-zinc-700 px-2">Rise (Δy)</span>
                <span className="text-zinc-300 px-2">Run (Δx)</span>
              </div>
              <span>=</span>
              <div className="flex flex-col items-center">
                <span className="text-rose-400 border-b border-zinc-700 px-2">y₂ - y₁</span>
                <span className="text-zinc-300 px-2">x₂ - x₁</span>
              </div>
            </div>
          </div>

          {/* 4 Types of Slopes Grid */}
          <div>
            <div className="text-sm font-bold text-zinc-300 mb-3">The 4 Types of Slope:</div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-zinc-950 rounded-xl border border-emerald-500/30">
                <div className="flex items-center gap-1.5 font-bold text-emerald-400 mb-1">
                  <ArrowUpRight className="w-4 h-4" />
                  <span>Positive Slope (m &gt; 0)</span>
                </div>
                <p className="text-zinc-400">Rises from left to right. As x increases, y increases.</p>
              </div>

              <div className="p-3 bg-zinc-950 rounded-xl border border-rose-500/30">
                <div className="flex items-center gap-1.5 font-bold text-rose-400 mb-1">
                  <ArrowDownRight className="w-4 h-4" />
                  <span>Negative Slope (m &lt; 0)</span>
                </div>
                <p className="text-zinc-400">Falls from left to right. As x increases, y decreases.</p>
              </div>

              <div className="p-3 bg-zinc-950 rounded-xl border border-amber-500/30">
                <div className="flex items-center gap-1.5 font-bold text-amber-400 mb-1">
                  <MoveHorizontal className="w-4 h-4" />
                  <span>Zero Slope (m = 0)</span>
                </div>
                <p className="text-zinc-400">Horizontal line. Rise = 0. Zero divided by any run equals 0.</p>
              </div>

              <div className="p-3 bg-zinc-950 rounded-xl border border-red-500/30">
                <div className="flex items-center gap-1.5 font-bold text-red-400 mb-1">
                  <MoveVertical className="w-4 h-4" />
                  <span>Undefined Slope</span>
                </div>
                <p className="text-zinc-400">Vertical line. Run = 0. Division by zero is mathematically undefined!</p>
              </div>
            </div>
          </div>

          {/* FAQ / Order Independence */}
          <div className="p-4 bg-red-950/30 border border-red-900/40 rounded-xl space-y-2">
            <div className="flex items-center gap-2 font-bold text-red-300 text-sm">
              <HelpCircle className="w-4 h-4 text-red-400" />
              <span>Does order matter when choosing Point 1 and Point 2?</span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              <strong>No! Order is completely independent.</strong> Whether you calculate:
              <br />
              <code className="text-red-300 bg-red-950 px-1.5 py-0.5 rounded my-1 inline-block">m = (y₂ - y₁) / (x₂ - x₁)</code> or <code className="text-red-300 bg-red-950 px-1.5 py-0.5 rounded my-1 inline-block">m = (y₁ - y₂) / (x₁ - x₂)</code>
              <br />
              As long as you start with the <strong>same point first in both the numerator and denominator</strong>, the negative signs will cancel out and yield the exact same slope!
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-zinc-800/50 border-t border-zinc-800 text-center">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-sm rounded-xl transition-all cursor-pointer shadow-md shadow-red-600/20"
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
};

