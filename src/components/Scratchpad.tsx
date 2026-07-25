import React, { useRef, useState, useEffect } from 'react';
import { Edit3, Eraser, RotateCcw, X, PenTool, MoveHorizontal } from 'lucide-react';
import { Point } from '../types';

interface ScratchpadProps {
  isOpen: boolean;
  onClose: () => void;
  pointA?: Point;
  pointB?: Point;
}

export const Scratchpad: React.FC<ScratchpadProps> = ({
  isOpen,
  onClose,
  pointA,
  pointB,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#ef4444');
  const [lineWidth, setLineWidth] = useState(3);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, [isOpen]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.strokeStyle = tool === 'eraser' ? '#0f172a' : color;
    ctx.lineWidth = tool === 'eraser' ? 20 : lineWidth;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  if (!isOpen) return null;

  return (
    <aside className="fixed right-2 sm:right-6 top-16 sm:top-20 z-40 w-[calc(100vw-1rem)] sm:w-[400px] md:w-[430px] bg-zinc-900/95 border border-zinc-700/80 rounded-2xl shadow-2xl flex flex-col backdrop-blur-md transition-all duration-300 animate-in slide-in-from-right-8 fade-in overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-800/90 border-b border-zinc-700">
        <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
          <Edit3 className="w-4 h-4 text-red-400" />
          <span>Side Scratchpad</span>
          <span className="text-[10px] text-zinc-400 font-normal hidden sm:inline">(SAC Math)</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={clearCanvas}
            className="p-1.5 text-zinc-400 hover:text-rose-400 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer"
            title="Clear Scratchpad"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer"
            title="Close Side Scratchpad"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Point Values Banner - Always Visible in Scratchpad Header */}
      {pointA && pointB && (
        <div className="bg-zinc-950 px-3 py-2 border-b border-zinc-800 flex items-center justify-around font-mono text-xs shadow-inner">
          <div className="flex items-center gap-1.5">
            <span className="text-red-400 font-bold uppercase text-[10px] font-sans">Point A</span>
            <span className="text-white font-black bg-zinc-900 px-2 py-0.5 rounded border border-red-500/40 text-sm">
              ({pointA.x}, {pointA.y})
            </span>
          </div>
          <span className="text-zinc-600 font-sans text-xs">&amp;</span>
          <div className="flex items-center gap-1.5">
            <span className="text-zinc-300 font-bold uppercase text-[10px] font-sans">Point B</span>
            <span className="text-white font-black bg-zinc-900 px-2 py-0.5 rounded border border-zinc-600 text-sm">
              ({pointB.x}, {pointB.y})
            </span>
          </div>
        </div>
      )}

      {/* Canvas Area */}
      <div className="relative bg-zinc-950 p-2 flex justify-center items-center">
        <canvas
          ref={canvasRef}
          width={400}
          height={280}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="border border-zinc-800 rounded-xl bg-zinc-950 cursor-crosshair touch-none w-full h-[280px]"
        />
      </div>

      {/* Toolbar */}
      <div className="p-2.5 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setTool('pen')}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              tool === 'pen'
                ? 'bg-red-600 text-white border-red-500 shadow-sm'
                : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Pen</span>
          </button>
          <button
            onClick={() => setTool('eraser')}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              tool === 'eraser'
                ? 'bg-red-600 text-white border-red-500 shadow-sm'
                : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700'
            }`}
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Eraser</span>
          </button>
        </div>

        {/* Colors */}
        {tool === 'pen' && (
          <div className="flex items-center gap-1.5">
            {['#ef4444', '#ffffff', '#a1a1aa', '#f59e0b', '#10b981', '#38bdf8'].map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                style={{ backgroundColor: c }}
                className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform ${
                  color === c ? 'scale-125 border-white ring-2 ring-red-500' : 'border-transparent hover:scale-110'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};
