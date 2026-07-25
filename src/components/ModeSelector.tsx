import React from 'react';
import { CategoryMode } from '../types';
import { Sparkles, Hash, Table, LineChart, MoveHorizontal, ArrowLeftRight } from 'lucide-react';

interface ModeSelectorProps {
  currentMode: CategoryMode;
  onSelectMode: (mode: CategoryMode) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  currentMode,
  onSelectMode,
}) => {
  const modes: { id: CategoryMode; label: string; icon: React.ReactNode }[] = [
    { id: 'mix', label: 'Mix All', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'coordinates', label: 'Coordinates', icon: <Hash className="w-3.5 h-3.5" /> },
    { id: 'table', label: 'Tables', icon: <Table className="w-3.5 h-3.5" /> },
    { id: 'graph', label: 'Graphs', icon: <LineChart className="w-3.5 h-3.5" /> },
    { id: 'special', label: 'Zero & Undefined', icon: <MoveHorizontal className="w-3.5 h-3.5" /> },
    { id: 'order_swap', label: 'Order Swap', icon: <ArrowLeftRight className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto my-3 overflow-x-auto no-scrollbar py-1 px-2">
      <div className="flex items-center justify-center gap-1.5 min-w-max">
        {modes.map((m) => {
          const isActive = currentMode === m.id;
          return (
            <button
              key={m.id}
              onClick={() => onSelectMode(m.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap active:scale-95 ${
                isActive
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30 ring-2 ring-red-400/50'
                  : 'bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 border border-zinc-800'
              }`}
            >
              {m.icon}
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

