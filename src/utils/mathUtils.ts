import { Point, SlopeFraction, Problem, FormatType, SpecialType, CategoryMode } from '../types';

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

export function calculateSlope(p1: Point, p2: Point): SlopeFraction {
  const rise = p2.y - p1.y;
  const run = p2.x - p1.x;

  if (run === 0) {
    return {
      numerator: rise,
      denominator: 0,
      isUndefined: true,
      isZero: false,
      formatted: 'undefined',
      decimalValue: null,
    };
  }

  if (rise === 0) {
    return {
      numerator: 0,
      denominator: run,
      isUndefined: false,
      isZero: true,
      formatted: '0',
      decimalValue: 0,
    };
  }

  const common = gcd(rise, run);
  let num = rise / common;
  let den = run / common;

  // Ensure negative sign is in numerator
  if (den < 0) {
    num = -num;
    den = -den;
  }

  const formatted = den === 1 ? `${num}` : `${num}/${den}`;
  const decimalValue = num / den;

  return {
    numerator: num,
    denominator: den,
    isUndefined: false,
    isZero: false,
    formatted,
    decimalValue,
  };
}

function getRandomInt(min: number, max: number, exclude: number[] = []): number {
  let val: number;
  do {
    val = Math.floor(Math.random() * (max - min + 1)) + min;
  } while (exclude.includes(val));
  return val;
}

export function generateDistractors(correctSlope: SlopeFraction, p1: Point, p2: Point): string[] {
  const optionsSet = new Set<string>();
  optionsSet.add(correctSlope.formatted);

  const rise = p2.y - p1.y;
  const run = p2.x - p1.x;

  // Common error 1: Inverted (run over rise)
  if (rise !== 0 && run !== 0) {
    const invSlope = calculateSlope({ x: 0, y: 0 }, { x: rise, y: run });
    optionsSet.add(invSlope.formatted);
  }

  // Common error 2: Sign flip
  if (!correctSlope.isUndefined && !correctSlope.isZero) {
    const negSlope = calculateSlope({ x: p1.x, y: p1.y }, { x: p2.x, y: p1.y - rise });
    optionsSet.add(negSlope.formatted);
  }

  // Common error 3: Confusing 0 and undefined
  if (correctSlope.isUndefined) {
    optionsSet.add('0');
    optionsSet.add('1');
    optionsSet.add('-1');
  } else if (correctSlope.isZero) {
    optionsSet.add('undefined');
    optionsSet.add('1');
    optionsSet.add('-1');
  }

  // Common error 4: Subtraction error (adding instead of subtracting)
  if (p1.x !== p2.x && p1.y !== p2.y) {
    const addRise = p2.y + p1.y;
    const addRun = p2.x - p1.x;
    if (addRun !== 0) {
      const errSlope = calculateSlope({ x: 0, y: 0 }, { x: addRun, y: addRise });
      optionsSet.add(errSlope.formatted);
    }
  }

  // Fill up with plausible random fractions/integers if set is small
  const pool = ['1/2', '-1/2', '2/3', '-2/3', '3/4', '-3/4', '2', '-2', '3', '-3', '0', 'undefined', '4/3', '-4/3'];
  let poolIdx = 0;
  while (optionsSet.size < 4 && poolIdx < pool.length) {
    optionsSet.add(pool[poolIdx]);
    poolIdx++;
  }

  // Shuffle options
  const options = Array.from(optionsSet).slice(0, 4);
  return options.sort(() => Math.random() - 0.5);
}

export function generateProblem(category: CategoryMode): Problem {
  let format: FormatType = 'coordinates';
  let specialType: SpecialType = 'standard';

  if (category === 'coordinates') {
    format = 'coordinates';
  } else if (category === 'table') {
    format = 'table';
  } else if (category === 'graph') {
    format = 'graph';
  } else if (category === 'special') {
    specialType = Math.random() < 0.5 ? 'horizontal' : 'vertical';
    format = Math.random() < 0.5 ? 'coordinates' : 'graph';
  } else if (category === 'order_swap') {
    specialType = 'order_swap';
    format = 'coordinates';
  } else {
    // 'mix' mode: sample from all formats and special types
    const roll = Math.random();
    if (roll < 0.25) {
      format = 'coordinates';
    } else if (roll < 0.50) {
      format = 'table';
    } else if (roll < 0.75) {
      format = 'graph';
    } else if (roll < 0.88) {
      specialType = Math.random() < 0.5 ? 'horizontal' : 'vertical';
      format = Math.random() < 0.5 ? 'coordinates' : 'graph';
    } else {
      specialType = 'order_swap';
      format = 'coordinates';
    }
  }

  let p1: Point;
  let p2: Point;

  const range = format === 'graph' ? 6 : 9; // keep graph points comfortably on screen

  if (specialType === 'horizontal') {
    const y = getRandomInt(-range, range);
    const x1 = getRandomInt(-range, range - 2);
    const x2 = getRandomInt(x1 + 1, range);
    p1 = { x: x1, y, label: 'Point A' };
    p2 = { x: x2, y, label: 'Point B' };
  } else if (specialType === 'vertical') {
    const x = getRandomInt(-range, range);
    const y1 = getRandomInt(-range, range - 2);
    const y2 = getRandomInt(y1 + 1, range);
    p1 = { x, y: y1, label: 'Point A' };
    p2 = { x, y: y2, label: 'Point B' };
  } else {
    // Standard or order_swap
    let x1 = getRandomInt(-range, range);
    let y1 = getRandomInt(-range, range);
    let x2 = getRandomInt(-range, range, [x1]); // Ensure not vertical unless specialType vertical
    let y2 = getRandomInt(-range, range, [y1]); // Ensure not horizontal unless specialType horizontal

    p1 = { x: x1, y: y1, label: 'Point A' };
    p2 = { x: x2, y: y2, label: 'Point B' };
  }

  const slope = calculateSlope(p1, p2);
  const options = generateDistractors(slope, p1, p2);

  const rise = p2.y - p1.y;
  const run = p2.x - p1.x;

  // Formula steps construction
  const formulaSteps: string[] = [];
  let whyText = '';

  formulaSteps.push(`Point 1 = (${p1.x}, ${p1.y}), Point 2 = (${p2.x}, ${p2.y})`);
  formulaSteps.push(`\\text{Rise} = y_2 - y_1 = ${p2.y} - (${p1.y}) = ${rise}`);
  formulaSteps.push(`\\text{Run} = x_2 - x_1 = ${p2.x} - (${p1.x}) = ${run}`);

  if (slope.isUndefined) {
    formulaSteps.push(`m = \\frac{\\text{Rise}}{\\text{Run}} = \\frac{${rise}}{0}`);
    whyText = `Division by zero is undefined! A vertical line has an infinite steepness with zero horizontal change (run = 0). Therefore, the slope is undefined.`;
  } else if (slope.isZero) {
    formulaSteps.push(`m = \\frac{\\text{Rise}}{\\text{Run}} = \\frac{0}{${run}} = 0`);
    whyText = `Zero divided by any non-zero number is 0! A horizontal line has zero vertical change (rise = 0), so its slope is 0.`;
  } else {
    formulaSteps.push(`m = \\frac{${rise}}{${run}} = ${slope.formatted}`);
    whyText = `Rise over Run simplifies to ${slope.formatted}. For every ${Math.abs(slope.denominator)} units moved horizontally, the line moves ${slope.numerator > 0 ? 'up' : 'down'} by ${Math.abs(slope.numerator)} units.`;
  }

  // Order comparison text if order_swap
  let orderComparisonText: string | undefined;
  if (specialType === 'order_swap') {
    const riseSwapped = p1.y - p2.y;
    const runSwapped = p1.x - p2.x;
    if (run === 0) {
      orderComparisonText = `Swapping labels: Rise = ${riseSwapped}, Run = ${runSwapped}. Division by zero is still undefined!`;
    } else if (rise === 0) {
      orderComparisonText = `Swapping labels: Rise = ${riseSwapped}, Run = ${runSwapped}. 0 / ${runSwapped} is still 0!`;
    } else {
      orderComparisonText = `Order Independence Check:\nCalculating (B → A): (${p2.y} - ${p1.y}) / (${p2.x} - ${p1.x}) = ${rise} / ${run} = ${slope.formatted}.\nCalculating (A → B): (${p1.y} - ${p2.y}) / (${p1.x} - ${p2.x}) = ${riseSwapped} / ${runSwapped} = ${slope.formatted}.\nNotice both signs flip, giving the EXACT same simplified slope!`;
    }
  }

  // Table points generation (3 to 4 collinear points)
  let tablePoints: Point[] | undefined;
  if (format === 'table') {
    tablePoints = [p1, p2];
    // Generate 1 or 2 extra collinear points if non-vertical
    if (run !== 0) {
      const step = Math.sign(run) * Math.max(1, Math.abs(slope.denominator));
      const mDec = slope.decimalValue!;
      const p3 = { x: p2.x + step, y: Math.round(p2.y + mDec * step) };
      const p4 = { x: p1.x - step, y: Math.round(p1.y - mDec * step) };
      tablePoints.push(p3);
      tablePoints.unshift(p4);
    }
  }

  return {
    id: `prob_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    format,
    specialType,
    pointA: p1,
    pointB: p2,
    tablePoints,
    slope,
    options,
    explanation: {
      rise,
      run,
      formulaSteps,
      whyText,
      orderComparisonText,
    },
    tableHeaderFormat: Math.random() < 0.5 ? 'y' : 'fx',
  };
}
