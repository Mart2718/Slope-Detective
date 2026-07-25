import { Stats, Achievement, UserAnswerRecord, CategoryMode } from '../types';

const STATS_KEY = 'slope_detective_stats_v1';
const ACHIEVEMENTS_KEY = 'slope_detective_achievements_v1';

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_correct',
    title: 'First Clue',
    description: 'Solve your first slope problem correctly.',
    icon: '🔍',
    unlockedAt: null,
  },
  {
    id: 'streak_5',
    title: 'On the Trail',
    description: 'Reach a streak of 5 correct answers in a row.',
    icon: '🔥',
    unlockedAt: null,
  },
  {
    id: 'streak_10',
    title: 'Master Detective',
    description: 'Reach a streak of 10 correct answers in a row.',
    icon: '🏆',
    unlockedAt: null,
  },
  {
    id: 'zero_hero',
    title: 'Zero Hero',
    description: 'Correctly identify 3 horizontal lines (slope = 0).',
    icon: '➖',
    unlockedAt: null,
  },
  {
    id: 'undefined_expert',
    title: 'Undefined Expert',
    description: 'Correctly identify 3 vertical lines (slope = undefined).',
    icon: '🚪',
    unlockedAt: null,
  },
  {
    id: 'order_swap',
    title: 'Order Independence',
    description: 'Prove order does not matter by solving 3 Order-Swap cases.',
    icon: '🔄',
    unlockedAt: null,
  },
  {
    id: 'graph_master',
    title: 'Graph Investigator',
    description: 'Solve 5 graph-based slope problems correctly.',
    icon: '📈',
    unlockedAt: null,
  },
  {
    id: 'table_wizard',
    title: 'Table Analyst',
    description: 'Solve 5 table-based slope problems correctly.',
    icon: '📊',
    unlockedAt: null,
  },
];

export const INITIAL_STATS: Stats = {
  currentStreak: 0,
  bestStreak: 0,
  totalAttempted: 0,
  totalCorrect: 0,
  byCategory: {
    mix: { attempted: 0, correct: 0 },
    coordinates: { attempted: 0, correct: 0 },
    table: { attempted: 0, correct: 0 },
    graph: { attempted: 0, correct: 0 },
    special: { attempted: 0, correct: 0 },
    order_swap: { attempted: 0, correct: 0 },
  },
  history: [],
};

export function loadStats(): Stats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...INITIAL_STATS,
        ...parsed,
        byCategory: { ...INITIAL_STATS.byCategory, ...parsed.byCategory },
      };
    }
  } catch (e) {
    console.error('Failed to load stats:', e);
  }
  return INITIAL_STATS;
}

export function saveStats(stats: Stats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats:', e);
  }
}

export function loadAchievements(): Achievement[] {
  try {
    const raw = localStorage.getItem(ACHIEVEMENTS_KEY);
    if (raw) {
      const savedList: Achievement[] = JSON.parse(raw);
      // Merge with default in case new achievements were added
      return DEFAULT_ACHIEVEMENTS.map((def) => {
        const found = savedList.find((a) => a.id === def.id);
        return found ? found : def;
      });
    }
  } catch (e) {
    console.error('Failed to load achievements:', e);
  }
  return DEFAULT_ACHIEVEMENTS;
}

export function saveAchievements(list: Achievement[]): void {
  try {
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('Failed to save achievements:', e);
  }
}

export function recordAnswer(
  currentStats: Stats,
  currentAchievements: Achievement[],
  record: UserAnswerRecord,
  category: CategoryMode
): { updatedStats: Stats; updatedAchievements: Achievement[]; newlyUnlocked: Achievement[] } {
  const isCorrect = record.isCorrect;
  const newCurrentStreak = isCorrect ? currentStats.currentStreak + 1 : 0;
  const newBestStreak = Math.max(currentStats.bestStreak, newCurrentStreak);

  const catStat = currentStats.byCategory[category] || { attempted: 0, correct: 0 };
  const updatedCategoryStat = {
    attempted: catStat.attempted + 1,
    correct: catStat.correct + (isCorrect ? 1 : 0),
  };

  const updatedStats: Stats = {
    ...currentStats,
    currentStreak: newCurrentStreak,
    bestStreak: newBestStreak,
    totalAttempted: currentStats.totalAttempted + 1,
    totalCorrect: currentStats.totalCorrect + (isCorrect ? 1 : 0),
    byCategory: {
      ...currentStats.byCategory,
      [category]: updatedCategoryStat,
    },
    history: [record, ...currentStats.history].slice(0, 50), // keep last 50
  };

  saveStats(updatedStats);

  // Check achievements unlock
  const newlyUnlocked: Achievement[] = [];
  const now = Date.now();

  const updatedAchievements = currentAchievements.map((ach) => {
    if (ach.unlockedAt) return ach; // Already unlocked

    let unlock = false;
    if (ach.id === 'first_correct' && isCorrect) unlock = true;
    if (ach.id === 'streak_5' && newCurrentStreak >= 5) unlock = true;
    if (ach.id === 'streak_10' && newCurrentStreak >= 10) unlock = true;

    if (isCorrect) {
      const prob = record.problem;
      if (ach.id === 'zero_hero' && prob.slope.isZero) {
        const zeroCount = updatedStats.history.filter((h) => h.isCorrect && h.problem.slope.isZero).length;
        if (zeroCount >= 3) unlock = true;
      }
      if (ach.id === 'undefined_expert' && prob.slope.isUndefined) {
        const undCount = updatedStats.history.filter((h) => h.isCorrect && h.problem.slope.isUndefined).length;
        if (undCount >= 3) unlock = true;
      }
      if (ach.id === 'order_swap' && prob.specialType === 'order_swap') {
        const swapCount = updatedStats.history.filter((h) => h.isCorrect && h.problem.specialType === 'order_swap').length;
        if (swapCount >= 3) unlock = true;
      }
      if (ach.id === 'graph_master' && prob.format === 'graph') {
        const graphCount = updatedStats.history.filter((h) => h.isCorrect && h.problem.format === 'graph').length;
        if (graphCount >= 5) unlock = true;
      }
      if (ach.id === 'table_wizard' && prob.format === 'table') {
        const tableCount = updatedStats.history.filter((h) => h.isCorrect && h.problem.format === 'table').length;
        if (tableCount >= 5) unlock = true;
      }
    }

    if (unlock) {
      const unlockedObj = { ...ach, unlockedAt: now };
      newlyUnlocked.push(unlockedObj);
      return unlockedObj;
    }
    return ach;
  });

  if (newlyUnlocked.length > 0) {
    saveAchievements(updatedAchievements);
  }

  return { updatedStats, updatedAchievements, newlyUnlocked };
}
