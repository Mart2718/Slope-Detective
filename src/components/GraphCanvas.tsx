import React from 'react';
import { Point } from '../types';

interface GraphCanvasProps {
  pointA: Point;
  pointB: Point;
  showRiseRunHint?: boolean;
  gridRange?: number; // e.g. 8 => -8 to +8
  className?: string;
  interactive?: boolean;
  onPointClick?: (point: Point) => void;
}

export const GraphCanvas: React.FC<GraphCanvasProps> = ({
  pointA,
  pointB,
  showRiseRunHint = false,
  gridRange = 8,
  className = '',
  interactive = false,
  onPointClick,
}) => {
  const size = 360; // SVG viewBox dimensions (360x360)
  const padding = 30;
  const plotSize = size - padding * 2;

  // Coordinate mapping: math (x, y) -> SVG (cx, cy)
  const toSvgX = (x: number) => padding + ((x + gridRange) / (gridRange * 2)) * plotSize;
  const toSvgY = (y: number) => padding + ((gridRange - y) / (gridRange * 2)) * plotSize;

  const ax1 = toSvgX(pointA.x);
  const ay1 = toSvgY(pointA.y);
  const ax2 = toSvgX(pointB.x);
  const ay2 = toSvgY(pointB.y);

  // Calculate line endpoints to span across grid bounds
  let lineX1 = ax1;
  let lineY1 = ay1;
  let lineX2 = ax2;
  let lineY2 = ay2;

  const dx = pointB.x - pointA.x;
  const dy = pointB.y - pointA.y;

  if (dx === 0) {
    // Vertical line
    lineX1 = ax1;
    lineY1 = toSvgY(gridRange);
    lineX2 = ax1;
    lineY2 = toSvgY(-gridRange);
  } else if (dy === 0) {
    // Horizontal line
    lineX1 = toSvgX(-gridRange);
    lineY1 = ay1;
    lineX2 = toSvgX(gridRange);
    lineY2 = ay1;
  } else {
    // Extend slope line through grid boundary
    const m = dy / dx;
    const b = pointA.y - m * pointA.x;

    const xMin = -gridRange;
    const xMax = gridRange;
    const yAtXMin = m * xMin + b;
    const yAtXMax = m * xMax + b;

    lineX1 = toSvgX(xMin);
    lineY1 = toSvgY(yAtXMin);
    lineX2 = toSvgX(xMax);
    lineY2 = toSvgY(yAtXMax);
  }

  // Corner for rise/run right triangle
  // Corner point has X of Point B and Y of Point A (or vice versa)
  const cornerX = ax2;
  const cornerY = ay1;

  const rise = pointB.y - pointA.y;
  const run = pointB.x - pointA.x;

  // Ticks array
  const ticks = [];
  for (let i = -gridRange; i <= gridRange; i += 2) {
    if (i !== 0) ticks.push(i);
  }

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[360px] h-auto bg-zinc-950 border border-zinc-800 rounded-xl shadow-lg overflow-hidden"
      >
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Grid lines */}
        {Array.from({ length: gridRange * 2 + 1 }).map((_, idx) => {
          const val = -gridRange + idx;
          const xPos = toSvgX(val);
          const yPos = toSvgY(val);
          const isAxis = val === 0;

          return (
            <React.Fragment key={`grid_${val}`}>
              {/* Vertical gridline */}
              <line
                x1={xPos}
                y1={padding}
                x2={xPos}
                y2={size - padding}
                stroke={isAxis ? '#a1a1aa' : '#27272a'}
                strokeWidth={isAxis ? 2 : 1}
              />
              {/* Horizontal gridline */}
              <line
                x1={padding}
                y1={yPos}
                x2={size - padding}
                y2={yPos}
                stroke={isAxis ? '#a1a1aa' : '#27272a'}
                strokeWidth={isAxis ? 2 : 1}
              />
            </React.Fragment>
          );
        })}

        {/* Axis Arrowheads & Labels */}
        <text x={size - padding + 12} y={toSvgY(0) + 4} fill="#a1a1aa" fontSize="11" fontWeight="bold" textAnchor="start">
          x
        </text>
        <text x={toSvgX(0)} y={padding - 10} fill="#a1a1aa" fontSize="11" fontWeight="bold" textAnchor="middle">
          y
        </text>

        {/* Axis Ticks */}
        {ticks.map((val) => (
          <React.Fragment key={`tick_${val}`}>
            {/* X Tick label */}
            <text
              x={toSvgX(val)}
              y={toSvgY(0) + 14}
              fill="#71717a"
              fontSize="9"
              fontFamily="sans-serif"
              textAnchor="middle"
            >
              {val}
            </text>
            {/* Y Tick label */}
            <text
              x={toSvgX(0) - 8}
              y={toSvgY(val) + 3}
              fill="#71717a"
              fontSize="9"
              fontFamily="sans-serif"
              textAnchor="end"
            >
              {val}
            </text>
          </React.Fragment>
        ))}

        {/* Full Slope Line */}
        <line
          x1={lineX1}
          y1={lineY1}
          x2={lineX2}
          y2={lineY2}
          stroke="url(#lineGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          filter="url(#glow)"
        />

        {/* Rise and Run Right Triangle Overlay */}
        {showRiseRunHint && (
          <g>
            {/* Run line (horizontal: from ax1 to cornerX at ay1) */}
            {run !== 0 && (
              <>
                <line
                  x1={ax1}
                  y1={ay1}
                  x2={cornerX}
                  y2={cornerY}
                  stroke="#e4e4e7"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
                <rect
                  x={(ax1 + cornerX) / 2 - 28}
                  y={ay1 + (ay2 > ay1 ? -18 : 6)}
                  width="56"
                  height="16"
                  rx="4"
                  fill="#18181b"
                  stroke="#a1a1aa"
                  strokeWidth="1"
                />
                <text
                  x={(ax1 + cornerX) / 2}
                  y={ay1 + (ay2 > ay1 ? -6 : 18)}
                  fill="#ffffff"
                  fontSize="10"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  Run: {run}
                </text>
              </>
            )}

            {/* Rise line (vertical: from cornerX at ay1 to ax2 at ay2) */}
            {rise !== 0 && (
              <>
                <line
                  x1={cornerX}
                  y1={cornerY}
                  x2={ax2}
                  y2={ay2}
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
                <rect
                  x={cornerX + (ax2 > ax1 ? 6 : -62)}
                  y={(ay1 + ay2) / 2 - 10}
                  width="56"
                  height="16"
                  rx="4"
                  fill="#18181b"
                  stroke="#ef4444"
                  strokeWidth="1"
                />
                <text
                  x={cornerX + (ax2 > ax1 ? 34 : -34)}
                  y={(ay1 + ay2) / 2 + 2}
                  fill="#fca5a5"
                  fontSize="10"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  Rise: {rise}
                </text>
              </>
            )}
          </g>
        )}

        {/* Point A */}
        <g
          className={interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''}
          onClick={() => interactive && onPointClick && onPointClick(pointA)}
        >
          <circle cx={ax1} cy={ay1} r="7" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
          <rect
            x={ax1 + (pointA.x >= 0 ? 10 : -65)}
            y={ay1 + (pointA.y >= 0 ? -22 : 10)}
            width="55"
            height="18"
            rx="4"
            fill="#18181b"
            stroke="#ef4444"
            strokeWidth="1"
          />
          <text
            x={ax1 + (pointA.x >= 0 ? 37 : -38)}
            y={ay1 + (pointA.y >= 0 ? -9 : 23)}
            fill="#fca5a5"
            fontSize="10"
            fontWeight="bold"
            textAnchor="middle"
          >
            A({pointA.x},{pointA.y})
          </text>
        </g>

        {/* Point B */}
        <g
          className={interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''}
          onClick={() => interactive && onPointClick && onPointClick(pointB)}
        >
          <circle cx={ax2} cy={ay2} r="7" fill="#a1a1aa" stroke="#ffffff" strokeWidth="2" />
          <rect
            x={ax2 + (pointB.x >= 0 ? 10 : -65)}
            y={ay2 + (pointB.y >= 0 ? -22 : 10)}
            width="55"
            height="18"
            rx="4"
            fill="#18181b"
            stroke="#71717a"
            strokeWidth="1"
          />
          <text
            x={ax2 + (pointB.x >= 0 ? 37 : -38)}
            y={ay2 + (pointB.y >= 0 ? -9 : 23)}
            fill="#ffffff"
            fontSize="10"
            fontWeight="bold"
            textAnchor="middle"
          >
            B({pointB.x},{pointB.y})
          </text>
        </g>
      </svg>
    </div>
  );
};
