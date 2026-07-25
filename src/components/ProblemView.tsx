import React, { useState } from 'react';
import { Problem } from '../types';
import { GraphCanvas } from './GraphCanvas';
import { TableView } from './TableView';
import { OrderSwapCard } from './OrderSwapCard';
import { Eye, EyeOff } from 'lucide-react';

interface ProblemViewProps {
  problem: Problem;
  isSubmitted: boolean;
}

export const ProblemView: React.FC<ProblemViewProps> = ({
  problem,
  isSubmitted,
}) => {
  const [showRiseRunHint, setShowRiseRunHint] = useState(false);

  const { format, specialType, pointA, pointB, tablePoints, tableHeaderFormat, slope } = problem;

  return (
    <div className="w-full max-w-xl mx-auto my-2 space-y-3">
      {/* Format Badge Header */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold uppercase tracking-wider text-red-400 bg-red-950/80 px-2.5 py-1 rounded-lg border border-red-800/60 shadow-sm">
          {specialType === 'order_swap'
            ? 'Order Independence Lab'
            : specialType === 'horizontal'
            ? 'Horizontal Line Case'
            : specialType === 'vertical'
            ? 'Vertical Line Case'
            : format === 'table'
            ? 'Data Table Format'
            : format === 'graph'
            ? 'Coordinate Graph Format'
            : 'Standard Coordinates Format'}
        </span>

        {format === 'graph' && (
          <button
            onClick={() => setShowRiseRunHint(!showRiseRunHint)}
            className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-800/90 px-2.5 py-1 rounded-lg border border-zinc-700 transition-all cursor-pointer"
          >
            {showRiseRunHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-red-400" />}
            <span>{showRiseRunHint ? 'Hide Rise/Run' : 'Show Rise/Run'}</span>
          </button>
        )}
      </div>

      {/* Render Problem View by Special / Format Type */}
      {specialType === 'order_swap' ? (
        <OrderSwapCard pointA={pointA} pointB={pointB} slope={slope} isSubmitted={isSubmitted} />
      ) : format === 'table' ? (
        <TableView
          points={tablePoints || [pointA, pointB]}
          headerFormat={tableHeaderFormat}
          highlightPair={[pointA, pointB]}
        />
      ) : format === 'graph' ? (
        <div className="flex flex-col items-center">
          <GraphCanvas
            pointA={pointA}
            pointB={pointB}
            showRiseRunHint={showRiseRunHint || isSubmitted}
          />
          <div className="text-xs text-zinc-400 mt-2 text-center">
            Find the slope m = Δy / Δx between Point A and Point B on the grid.
          </div>
        </div>
      ) : (
        /* Standard Coordinates View */
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl text-center space-y-4 relative overflow-hidden">
          <div className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">
            Calculate slope ($m$) between points:
          </div>

          <div className="flex items-center justify-center gap-4 font-mono text-2xl sm:text-3xl font-extrabold text-white">
            <div className="p-3 bg-zinc-950 rounded-xl border border-red-500/50 text-red-400 shadow-inner flex flex-col items-center">
              <span className="text-[10px] font-sans text-red-400 font-bold uppercase tracking-wider mb-1">
                Point A
              </span>
              <span className="text-white">
                ({pointA.x}, {pointA.y})
              </span>
            </div>

            <span className="text-zinc-600 font-sans text-xl">&amp;</span>

            <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-600 text-zinc-200 shadow-inner flex flex-col items-center">
              <span className="text-[10px] font-sans text-zinc-400 font-bold uppercase tracking-wider mb-1">
                Point B
              </span>
              <span className="text-white">
                ({pointB.x}, {pointB.y})
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

