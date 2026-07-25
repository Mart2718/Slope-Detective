export type FormatType = 'coordinates' | 'table' | 'graph';
export type SpecialType = 'standard' | 'horizontal' | 'vertical' | 'order_swap';

export type CategoryMode = 'mix' | 'coordinates' | 'table' | 'graph' | 'special' | 'order_swap';
export type InputMode = 'multiple_choice' | 'free_entry';

export interface Point {
  x: number;
  y: number;
  label?: string;
}

export interface SlopeFraction {
  numerator: number;
  denominator: number;
  isUndefined: boolean;
  isZero: boolean;
  formatted: string; // e.g., "3/4", "-2", "0", "undefined"
  decimalValue: number | null;
}

export interface Problem {
  id: string;
  format: FormatType;
  specialType: SpecialType;
  pointA: Point;
  pointB: Point;
  // For tables with 3 or 4 points
  tablePoints?: Point[];
  // For order-independence checks
  swappedPointA?: Point;
  swappedPointB?: Point;
  slope: SlopeFraction;
  options: string[]; // Choices for multiple choice
  explanation: {
    rise: number;
    run: number;
    formulaSteps: string[];
    whyText: string;
    orderComparisonText?: string;
  };
  tableHeaderFormat?: 'y' | 'fx'; // e.g. x | y or x | f(x)
}

export interface UserAnswerRecord {
  id: string;
  timestamp: number;
  problem: Problem;
  userAnswer: string;
  isCorrect: boolean;
  timeTakenSeconds: number;
}

export interface Stats {
  currentStreak: number;
  bestStreak: number;
  totalAttempted: number;
  totalCorrect: number;
  byCategory: Record<CategoryMode, { attempted: number; correct: number }>;
  history: UserAnswerRecord[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: number | null; // timestamp or null
}
