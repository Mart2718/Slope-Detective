import React from 'react';
import { Point } from '../types';

interface TableViewProps {
  points: Point[];
  headerFormat?: 'y' | 'fx';
  highlightPair?: [Point, Point];
}

export const TableView: React.FC<TableViewProps> = ({
  points,
  headerFormat = 'y',
  highlightPair,
}) => {
  return (
    <div className="w-full max-w-sm mx-auto my-2 overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900/90 shadow-lg">
      <div className="bg-zinc-800/80 px-4 py-2 border-b border-zinc-700 text-center font-semibold text-zinc-300 text-sm tracking-wide">
        Function Table: Calculate Rate of Change ($m$)
      </div>
      <div className="overflow-x-auto p-4 flex justify-center">
        <table className="min-w-[240px] text-center border-collapse">
          <thead>
            <tr className="border-b-2 border-red-500/40 text-red-400 text-base font-bold bg-zinc-800/50">
              <th className="py-2.5 px-6 border-r border-zinc-700/60">x</th>
              <th className="py-2.5 px-6">{headerFormat === 'fx' ? 'f(x)' : 'y'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/80 font-mono text-lg text-zinc-200">
            {points.map((pt, idx) => {
              const isHighlighted =
                highlightPair &&
                highlightPair.some((hp) => hp.x === pt.x && hp.y === pt.y);

              return (
                <tr
                  key={`tbl_row_${idx}`}
                  className={`transition-colors ${
                    isHighlighted
                      ? 'bg-red-950/70 text-red-200 font-bold'
                      : 'hover:bg-zinc-800/40'
                  }`}
                >
                  <td className="py-2.5 px-6 border-r border-zinc-800/80">
                    <span className="inline-flex items-center gap-1.5">
                      {pt.x}
                      {pt.label && (
                        <span className="text-xs font-sans text-red-400 bg-red-950 px-1.5 py-0.5 rounded border border-red-800">
                          {pt.label}
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="py-2.5 px-6">
                    <span className="text-white font-bold">{pt.y}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

