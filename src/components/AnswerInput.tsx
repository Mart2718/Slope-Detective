import React, { useState, useEffect } from 'react';
import { InputMode, SlopeFraction } from '../types';
import { Check, X, Sparkles, Hash, MousePointerClick } from 'lucide-react';

interface AnswerInputProps {
  options: string[];
  correctAnswer: SlopeFraction;
  selectedOption: string | null;
  isSubmitted: boolean;
  onSelectOption: (option: string) => void;
  onSubmitAnswer: (answer: string) => void;
}

export const AnswerInput: React.FC<AnswerInputProps> = ({
  options,
  correctAnswer,
  selectedOption,
  isSubmitted,
  onSelectOption,
  onSubmitAnswer,
}) => {
  const [inputMode, setInputMode] = useState<InputMode>('multiple_choice');
  const [customNumerator, setCustomNumerator] = useState('');
  const [customDenominator, setCustomDenominator] = useState('');
  const [specialChoice, setSpecialChoice] = useState<'undefined' | '0' | 'integer' | 'fraction'>('fraction');

  useEffect(() => {
    setCustomNumerator('');
    setCustomDenominator('');
    setSpecialChoice('fraction');
  }, [options, correctAnswer]);

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitted) return;

    let finalVal = '';
    if (specialChoice === 'undefined') {
      finalVal = 'undefined';
    } else if (specialChoice === '0') {
      finalVal = '0';
    } else if (specialChoice === 'integer') {
      finalVal = customNumerator.trim();
    } else {
      const num = customNumerator.trim();
      const den = customDenominator.trim();
      if (!num) return;
      if (!den || den === '1') {
        finalVal = num;
      } else {
        finalVal = `${num}/${den}`;
      }
    }

    if (finalVal) {
      onSubmitAnswer(finalVal);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto my-3">
      {/* Mode Switcher Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Select Answer:
        </span>
        <div className="flex items-center gap-1 bg-zinc-900/80 p-1 rounded-lg border border-zinc-800">
          <button
            onClick={() => setInputMode('multiple_choice')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold transition-all cursor-pointer ${
              inputMode === 'multiple_choice'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <MousePointerClick className="w-3.5 h-3.5" />
            <span>Choices</span>
          </button>
          <button
            onClick={() => setInputMode('free_entry')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold transition-all cursor-pointer ${
              inputMode === 'free_entry'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Hash className="w-3.5 h-3.5" />
            <span>Exact Input</span>
          </button>
        </div>
      </div>

      {inputMode === 'multiple_choice' ? (
        <div className="grid grid-cols-2 gap-3">
          {options.map((opt, idx) => {
            const isSelected = selectedOption === opt;
            const isCorrectOpt = opt === correctAnswer.formatted;

            let buttonStyle =
              'bg-zinc-900/90 hover:bg-zinc-800 text-zinc-100 border-zinc-800 hover:border-red-500/50 hover:shadow-red-500/10';

            if (isSubmitted) {
              if (isCorrectOpt) {
                buttonStyle =
                  'bg-emerald-950/90 text-emerald-200 border-emerald-500/90 ring-2 ring-emerald-500/40 shadow-emerald-900/30';
              } else if (isSelected) {
                buttonStyle =
                  'bg-rose-950/90 text-rose-200 border-rose-500/90 ring-2 ring-rose-500/40';
              } else {
                buttonStyle = 'bg-zinc-950/40 text-zinc-600 border-zinc-900/50 opacity-50';
              }
            } else if (isSelected) {
              buttonStyle =
                'bg-red-950/90 text-white border-red-500 ring-2 ring-red-500/50 shadow-red-950';
            }

            return (
              <button
                key={`opt_${idx}_${opt}`}
                disabled={isSubmitted}
                onClick={() => {
                  onSelectOption(opt);
                  onSubmitAnswer(opt);
                }}
                className={`relative flex items-center justify-center p-4 rounded-xl border-2 font-mono text-xl sm:text-2xl font-extrabold shadow-md transition-all active:scale-95 cursor-pointer min-h-[64px] ${buttonStyle}`}
              >
                <span>{opt}</span>

                {isSubmitted && isCorrectOpt && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-emerald-500 text-zinc-950 p-1 rounded-full shadow-lg">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                )}

                {isSubmitted && isSelected && !isCorrectOpt && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-rose-500 text-zinc-950 p-1 rounded-full shadow-lg">
                    <X className="w-4 h-4 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        /* Free Entry Mode */
        <form onSubmit={handleCustomSubmit} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-4 shadow-xl">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              type="button"
              onClick={() => setSpecialChoice('fraction')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                specialChoice === 'fraction'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              Fraction (a/b)
            </button>
            <button
              type="button"
              onClick={() => setSpecialChoice('integer')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                specialChoice === 'integer'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              Whole Number
            </button>
            <button
              type="button"
              onClick={() => setSpecialChoice('0')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                specialChoice === '0'
                  ? 'bg-amber-600 text-white'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              0 (Horizontal)
            </button>
            <button
              type="button"
              onClick={() => setSpecialChoice('undefined')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                specialChoice === 'undefined'
                  ? 'bg-rose-600 text-white'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              undefined (Vertical)
            </button>
          </div>

          <div className="flex flex-col items-center justify-center p-3 bg-zinc-950 rounded-xl border border-zinc-800 min-h-[90px]">
            {specialChoice === 'fraction' && (
              <div className="flex flex-col items-center gap-1 font-mono text-xl font-bold">
                <input
                  type="text"
                  placeholder="Rise (e.g. -3)"
                  value={customNumerator}
                  onChange={(e) => setCustomNumerator(e.target.value)}
                  className="w-28 text-center bg-zinc-900 border border-zinc-700 rounded py-1 text-white focus:outline-none focus:border-red-500"
                />
                <div className="w-28 h-0.5 bg-red-500 my-0.5" />
                <input
                  type="text"
                  placeholder="Run (e.g. 4)"
                  value={customDenominator}
                  onChange={(e) => setCustomDenominator(e.target.value)}
                  className="w-28 text-center bg-zinc-900 border border-zinc-700 rounded py-1 text-white focus:outline-none focus:border-red-500"
                />
              </div>
            )}

            {specialChoice === 'integer' && (
              <input
                type="text"
                placeholder="Slope (e.g. 2 or -5)"
                value={customNumerator}
                onChange={(e) => setCustomNumerator(e.target.value)}
                className="w-36 text-center font-mono text-2xl font-bold bg-zinc-900 border border-zinc-700 rounded py-2 text-white focus:outline-none focus:border-red-500"
              />
            )}

            {specialChoice === '0' && (
              <div className="font-mono text-3xl font-extrabold text-amber-400">0</div>
            )}

            {specialChoice === 'undefined' && (
              <div className="font-mono text-2xl font-extrabold text-rose-400">undefined</div>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitted}
            className="w-full py-3 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-bold rounded-xl shadow-lg shadow-red-600/20 transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2 text-base"
          >
            <Sparkles className="w-5 h-5" />
            <span>Submit Slope Answer</span>
          </button>
        </form>
      )}
    </div>
  );
};
