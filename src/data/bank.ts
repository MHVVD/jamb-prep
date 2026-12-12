import type { Difficulty, Letter, Question, SourceType } from '../types';
import { LETTERS } from '../types';
import { questionHash } from '../lib/hash';
import {
  BIOLOGY_ROWS, CHEMISTRY_ROWS, ECONOMICS_ROWS, ENGLISH_PASSAGE_ROWS, ENGLISH_ROWS, GOVERNMENT_ROWS,
  LITERATURE_ROWS, MATHS_ROWS, PASSAGE_LIBRARY, PHYSICS_ROWS, type Row
} from './questions-handwritten';
import { BIOLOGY_EXTRA_ROWS, ECONOMICS_EXTRA_ROWS, GOVERNMENT_EXTRA_ROWS, LITERATURE_EXTRA_ROWS } from './questions-extra-arts-sci';
import { ENGLISH_EXTRA_ROWS, ENGLISH_PASSAGE2_ROWS, PASSAGE_MARKET } from './questions-extra-english';
import { ACCOUNTS_ROWS, COMMERCE_ROWS } from './questions-commerce-accounts';
import { CHEMISTRY_EXTRA_ROWS } from './questions-extra-chemistry';
import { CRS_ROWS, IRS_ROWS } from './questions-crs-irs';
import { AGRIC_ROWS, GEOGRAPHY_ROWS } from './questions-geo-agric';
import { CIVIC_ROWS, HISTORY_ROWS } from './questions-history-civic';

/** Bump when the bundled bank changes so existing installs refresh built-in questions. */
export const BANK_VERSION = 4;

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const D: Record<'e' | 'm' | 'h', Difficulty> = { e: 'easy', m: 'medium', h: 'hard' };

interface Draft {
  id: string;
  subject: string;
  topic: string;
  subtopic: string;
  difficulty: Difficulty;
  text: string;
  correct: string;
  distractors: string[];
  explanation: string;
  source: SourceType;
  passage?: string;
}

/** Place the correct option at a balanced position: positions cycle A,B,C,D with a seeded twist. */
function finalise(d: Draft, slot: number, seed: number): Question {
  const rnd = mulberry32(seed * 7919 + d.id.length);
  const others = [...d.distractors];
  for (let i = others.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [others[i], others[j]] = [others[j], others[i]];
  }
  const opts: string[] = [];
  let k = 0;
  for (let i = 0; i < 4; i++) opts.push(i === slot ? d.correct : others[k++]);
  const options = { A: opts[0], B: opts[1], C: opts[2], D: opts[3] } as Record<Letter, string>;
  return {
    id: d.id,
    subject: d.subject,
    topic: d.topic,
    subtopic: d.subtopic,
    year: null,
    text: d.text,
    options,
    answer: LETTERS[slot],
    explanation: d.explanation,
    difficulty: d.difficulty,
    source: d.source,
    passage: d.passage,
    hash: questionHash(d.subject, d.text, options),
    builtIn: true
  };
}

function fromRows(subject: string, code: string, rows: Row[], passage?: string, idPrefix = ''): Draft[] {
  return rows.map((r, i) => {
    const [topic, subtopic, diff, text, a, b, c, dd, ans, explanation] = r;
    const opts: Record<Letter, string> = { A: a, B: b, C: c, D: dd };
    return {
      id: `${code}-${idPrefix}${String(i + 1).padStart(3, '0')}`,
      subject, topic, subtopic, difficulty: D[diff], text,
      correct: opts[ans],
      distractors: LETTERS.filter((l) => l !== ans).map((l) => opts[l]),
      explanation, source: 'jamb-style' as SourceType, passage
    };
  });
}

/* ------------------------------------------------------------------ */
/* Syllabus-based generated questions – answers are computed, not typed */
/* ------------------------------------------------------------------ */

const fmt = (n: number) => String(Math.round(n * 1000) / 1000);
const pick = <T,>(r: () => number, arr: T[]) => arr[Math.floor(r() * arr.length)];
const int = (r: () => number, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));

type Gen = (r: () => number) => Omit<Draft, 'id' | 'subject' | 'source'> | null;

function uniqueDistractors(correct: string, cands: string[], fill: () => string): string[] {
  const out: string[] = [];
  for (const c of cands) if (c !== correct && !out.includes(c)) out.push(c);
  let guard = 0;
  while (out.length < 3 && guard++ < 50) {
    const f = fill();
    if (f !== correct && !out.includes(f)) out.push(f);
  }
  return out.slice(0, 3);
}

function divisionSteps(n: number, b: number): string {
  const steps: string[] = [];
  let x = n;
  while (x > 0) {
    steps.push(`${x} ÷ ${b} = ${Math.floor(x / b)} r ${x % b}`);
    x = Math.floor(x / b);
  }
  return steps.join('; ');
}

function quadTerm(coef: number, s: string, first: boolean): string {
  if (coef === 0) return '';
  const sign = coef < 0 ? ' - ' : first ? '' : ' + ';
  const a = Math.abs(coef);
  return sign + (a === 1 && s ? '' : String(a)) + s;
}

const MATHS_GENS: Gen[] = [
  (r) => {
    const n = int(r, 20, 99);
    const b = pick(r, [2, 5, 8]);
    const ans = n.toString(b);
    const wrap = (s: string) => `$${s}_{${b}}$`;
    const rev = ans.split('').reverse().join('');
    return {
      topic: 'Number Bases', subtopic: 'Conversion between bases', difficulty: 'easy',
      text: `Convert $${n}_{10}$ to base ${b}.`,
      correct: wrap(ans),
      distractors: uniqueDistractors(wrap(ans), [wrap(rev), wrap((n + 1).toString(b)), wrap((n - 1).toString(b))], () => wrap((n + int(r, 2, 9)).toString(b))),
      explanation: `Divide repeatedly by ${b} and read the remainders from the bottom up: ${divisionSteps(n, b)}. So $${n}_{10} = ${ans}_{${b}}$.`
    };
  },
  (r) => {
    let r1 = 0, r2 = 0;
    while (r1 === 0 || r2 === 0 || r1 === r2 || r1 === -r2) { r1 = int(r, -6, 6); r2 = int(r, -6, 6); }
    const p = -(r1 + r2), q = r1 * r2;
    const eq = `$x^2${quadTerm(p, 'x', false)}${q === 0 ? '' : (q < 0 ? ' - ' : ' + ') + Math.abs(q)} = 0$`;
    const show = (a: number, b: number) => { const [x, y] = [a, b].sort((m, n) => m - n); return `$x = ${x}$ or $x = ${y}$`; };
    const correct = show(r1, r2);
    return {
      topic: 'Polynomials', subtopic: 'Quadratic equations', difficulty: 'medium',
      text: `Solve the equation ${eq}.`,
      correct,
      distractors: uniqueDistractors(correct, [show(-r1, -r2), show(r1, -r2), show(-r1, r2)], () => show(r1 + int(r, 1, 3), r2)),
      explanation: `Factorise: $(x ${r1 < 0 ? '+' : '-'} ${Math.abs(r1)})(x ${r2 < 0 ? '+' : '-'} ${Math.abs(r2)}) = 0$, since the two numbers ${r1} and ${r2} add up to ${r1 + r2} and multiply to ${q}. Hence ${correct.replace(/\$/g, '')}.`
    };
  },
  (r) => {
    const P = pick(r, [5000, 8000, 12000, 20000, 25000]);
    const R = pick(r, [4, 5, 6, 8, 10]);
    const T = pick(r, [2, 3, 4, 5]);
    const I = (P * R * T) / 100;
    const n = (x: number) => `₦${x.toLocaleString('en-US')}`;
    return {
      topic: 'Fractions, Decimals, Approximations and Percentages', subtopic: 'Simple interest', difficulty: 'easy',
      text: `Find the simple interest on ₦${P.toLocaleString('en-US')} for ${T} years at ${R}% per annum.`,
      correct: n(I),
      distractors: uniqueDistractors(n(I), [n((P * R) / 100), n(P + I), n(I * 2)], () => n(I + 100 * int(r, 1, 9))),
      explanation: `$I = \\frac{PRT}{100} = \\frac{${P} \\times ${R} \\times ${T}}{100} = ${I}$. So the interest is ${n(I)}. (${n(P + I)} would be the total amount.)`
    };
  },
  (r) => {
    const m = int(r, 6, 15);
    const nums: number[] = [];
    for (let i = 0; i < 4; i++) nums.push(int(r, m - 5, m + 5));
    const last = 5 * m - nums.reduce((a, b) => a + b, 0);
    if (last < 1 || last > 30) return null;
    nums.push(last);
    const sorted = [...nums].sort((a, b) => a - b);
    return {
      topic: 'Measures of Location', subtopic: 'Mean', difficulty: 'easy',
      text: `Find the mean of the numbers ${nums.join(', ')}.`,
      correct: String(m),
      distractors: uniqueDistractors(String(m), [String(sorted[2]), String(m + 1), String(m - 1)], () => String(m + int(r, 2, 5))),
      explanation: `Mean $= \\frac{\\text{sum}}{\\text{number of values}} = \\frac{${nums.join(' + ')}}{5} = \\frac{${5 * m}}{5} = ${m}$.`
    };
  },
  (r) => {
    const a = int(r, 2, 10), d = int(r, 2, 7), n = int(r, 8, 20);
    const T = a + (n - 1) * d;
    const seq = [a, a + d, a + 2 * d].join(', ');
    return {
      topic: 'Progression', subtopic: 'Arithmetic progression', difficulty: 'easy',
      text: `Find the ${n}th term of the arithmetic progression ${seq}, ...`,
      correct: String(T),
      distractors: uniqueDistractors(String(T), [String(a + n * d), String(a + (n - 2) * d), String(n * d)], () => String(T + int(r, 1, 9))),
      explanation: `$T_n = a + (n - 1)d$ with $a = ${a}$, $d = ${d}$: $T_{${n}} = ${a} + ${n - 1} \\times ${d} = ${T}$.`
    };
  },
  (r) => {
    const a = int(r, 2, 6), n = pick(r, [2, 3]), k = int(r, 1, 4);
    const ans = a * n * k ** (n - 1);
    return {
      topic: 'Differentiation', subtopic: 'Derivatives of polynomials', difficulty: 'medium',
      text: `If $y = ${a}x^{${n}}$, find $\\frac{dy}{dx}$ when $x = ${k}$.`,
      correct: String(ans),
      distractors: uniqueDistractors(String(ans), [String(a * k ** n), String(a * n * k ** n), String(a * (n - 1) * k ** (n - 1))], () => String(ans + int(r, 1, 6))),
      explanation: `$\\frac{dy}{dx} = ${a * n}x^{${n - 1}}$. At $x = ${k}$: $${a * n} \\times ${k}^{${n - 1}} = ${ans}$.`
    };
  },
  (r) => {
    const items: [number, number, number, number][] = [[8, 2, 3, 2], [27, 2, 3, 3], [16, 3, 4, 2], [32, 3, 5, 2], [125, 2, 3, 5], [64, 2, 3, 4], [81, 3, 4, 3]];
    const [base, num, den, root] = pick(r, items);
    const ans = root ** num;
    return {
      topic: 'Indices, Logarithms and Surds', subtopic: 'Laws of indices', difficulty: 'medium',
      text: `Evaluate $${base}^{\\frac{${num}}{${den}}}$.`,
      correct: String(ans),
      distractors: uniqueDistractors(String(ans), [String(root), String(root ** (num + 1)), String(root * den)], () => String(ans * 2 + int(r, 1, 5))),
      explanation: `$${base}^{\\frac{${num}}{${den}}} = (\\sqrt[${den}]{${base}})^{${num}} = ${root}^{${num}} = ${ans}$.`
    };
  }
];

const PHYSICS_GENS: Gen[] = [
  (r) => {
    const u = int(r, 0, 10), a = int(r, 2, 5), t = int(r, 2, 8);
    const v = u + a * t;
    const s = (x: number) => `${x} m/s`;
    return {
      topic: 'Motion', subtopic: 'Equations of motion', difficulty: 'easy',
      text: `A car starts with a velocity of ${u} m/s and accelerates uniformly at ${a} m/s² for ${t} s. Find its final velocity.`,
      correct: s(v),
      distractors: uniqueDistractors(s(v), [s(u + a), s(a * t + 2 * u + 1), s(u * t + a)], () => s(v + int(r, 1, 6))),
      explanation: `$v = u + at = ${u} + ${a} \\times ${t} = ${v}$ m/s.`
    };
  },
  (r) => {
    const R = pick(r, [2, 4, 5, 6, 8, 10, 12, 20]), I = pick(r, [0.5, 2, 3, 4]);
    const V = R * I;
    const o = (x: number) => `${fmt(x)} Ω`;
    return {
      topic: 'Current Electricity', subtopic: "Ohm's law", difficulty: 'easy',
      text: `A p.d. of ${fmt(V)} V drives a current of ${fmt(I)} A through a resistor. Find the resistance.`,
      correct: o(R),
      distractors: uniqueDistractors(o(R), [o(V * I), o(V + I), o(R * 2)], () => o(R + int(r, 1, 5))),
      explanation: `By Ohm's law, $R = \\frac{V}{I} = \\frac{${fmt(V)}}{${fmt(I)}} = ${R}$ Ω.`
    };
  },
  (r) => {
    const m = pick(r, [2, 4, 5, 10]), v = pick(r, [2, 3, 4, 6, 10]);
    const ke = 0.5 * m * v * v;
    const j = (x: number) => `${fmt(x)} J`;
    return {
      topic: 'Work, Energy and Power', subtopic: 'Kinetic and potential energy', difficulty: 'easy',
      text: `Calculate the kinetic energy of a ${m} kg body moving with a speed of ${v} m/s.`,
      correct: j(ke),
      distractors: uniqueDistractors(j(ke), [j(m * v * v), j(0.5 * m * v), j(m * v)], () => j(ke + int(r, 1, 9) * 2)),
      explanation: `$KE = \\frac{1}{2}mv^2 = \\frac{1}{2} \\times ${m} \\times ${v}^2 = ${fmt(ke)}$ J.`
    };
  },
  (r) => {
    const rho = pick(r, [2, 3, 4, 5, 8]), V = pick(r, [5, 10, 20, 25]);
    const m = rho * V;
    const d = (x: number) => `${fmt(x)} g/cm³`;
    return {
      topic: 'Liquids at Rest', subtopic: 'Density', difficulty: 'easy',
      text: `A solid of mass ${m} g has a volume of ${V} cm³. Find its density.`,
      correct: d(rho),
      distractors: uniqueDistractors(d(rho), [d(m * V), d(V / m), d(m - V)], () => d(rho + int(r, 1, 6))),
      explanation: `Density $= \\frac{\\text{mass}}{\\text{volume}} = \\frac{${m}}{${V}} = ${rho}$ g/cm³.`
    };
  },
  (r) => {
    const W = pick(r, [600, 1200, 2400, 3000]), t = pick(r, [10, 20, 30, 60]);
    const P = W / t;
    const w = (x: number) => `${fmt(x)} W`;
    return {
      topic: 'Work, Energy and Power', subtopic: 'Power', difficulty: 'easy',
      text: `A pump does ${W} J of work in ${t} s. Calculate its power.`,
      correct: w(P),
      distractors: uniqueDistractors(w(P), [w(W * t), w(P / 2), w(P * 2)], () => w(P + int(r, 1, 9))),
      explanation: `Power $= \\frac{\\text{work}}{\\text{time}} = \\frac{${W}}{${t}} = ${fmt(P)}$ W.`
    };
  }
];

const COMPOUNDS: [string, number, string][] = [
  ['$\\text{H}_2\\text{O}$', 18, 'H = 1, O = 16: 2(1) + 16 = 18'],
  ['$\\text{CO}_2$', 44, 'C = 12, O = 16: 12 + 2(16) = 44'],
  ['$\\text{NaOH}$', 40, 'Na = 23, O = 16, H = 1: 23 + 16 + 1 = 40'],
  ['$\\text{CaCO}_3$', 100, 'Ca = 40, C = 12, O = 16: 40 + 12 + 3(16) = 100'],
  ['$\\text{H}_2\\text{SO}_4$', 98, 'H = 1, S = 32, O = 16: 2(1) + 32 + 4(16) = 98'],
  ['$\\text{NH}_3$', 17, 'N = 14, H = 1: 14 + 3(1) = 17'],
  ['$\\text{CH}_4$', 16, 'C = 12, H = 1: 12 + 4(1) = 16']
];

const CHEMISTRY_GENS: Gen[] = [
  (r) => {
    const [f, M, how] = pick(r, COMPOUNDS);
    const n = pick(r, [0.25, 0.5, 2, 3]);
    const mass = n * M;
    const mol = (x: number) => `${fmt(x)} mol`;
    return {
      topic: 'Chemical Combination', subtopic: 'Mole concept', difficulty: 'easy',
      text: `How many moles are present in ${fmt(mass)} g of ${f}? (${how.split(':')[0]})`,
      correct: mol(n),
      distractors: uniqueDistractors(mol(n), [mol(n * 2), mol(n / 2), mol(n + 1)], () => mol(n + int(r, 2, 5))),
      explanation: `Molar mass $= ${how.split(':')[1].trim()}$ g/mol. Moles $= \\frac{\\text{mass}}{\\text{molar mass}} = \\frac{${fmt(mass)}}{${M}} = ${fmt(n)}$ mol.`
    };
  },
  (r) => {
    const P1 = pick(r, [100, 150, 200]), V1 = pick(r, [20, 30, 40, 60]);
    const factor = pick(r, [2, 0.5, 4]);
    const P2 = P1 * factor;
    const V2 = (P1 * V1) / P2;
    const c = (x: number) => `${fmt(x)} cm³`;
    return {
      topic: 'Kinetic Theory of Matter and Gas Laws', subtopic: "Boyle's law", difficulty: 'medium',
      text: `A gas occupies ${V1} cm³ at a pressure of ${P1} kPa. Find its volume when the pressure changes to ${P2} kPa at constant temperature.`,
      correct: c(V2),
      distractors: uniqueDistractors(c(V2), [c((V1 * P2) / P1), c(V1), c(V2 * 3)], () => c(V2 + int(r, 1, 9))),
      explanation: `Boyle's law: $P_1V_1 = P_2V_2 \\Rightarrow V_2 = \\frac{${P1} \\times ${V1}}{${P2}} = ${fmt(V2)}$ cm³.`
    };
  },
  (r) => {
    const n = pick(r, [0.1, 0.2, 0.5]), V = pick(r, [200, 250, 500]);
    const C = n / (V / 1000);
    const c = (x: number) => `${fmt(x)} mol/dm³`;
    return {
      topic: 'Chemical Combination', subtopic: 'Mole concept', difficulty: 'medium',
      text: `${n} mol of a solute is dissolved in water to make ${V} cm³ of solution. Find the concentration of the solution.`,
      correct: c(C),
      distractors: uniqueDistractors(c(C), [c((n * V) / 1000), c(n), c(C / 2)], () => c(C + int(r, 1, 4))),
      explanation: `Volume $= \\frac{${V}}{1000} = ${fmt(V / 1000)}$ dm³. Concentration $= \\frac{n}{V} = \\frac{${n}}{${fmt(V / 1000)}} = ${fmt(C)}$ mol/dm³.`
    };
  }
];

function generate(subject: string, code: string, gens: Gen[], perGen: number, seed: number): Draft[] {
  const out: Draft[] = [];
  const seen = new Set<string>();
  gens.forEach((g, gi) => {
    const r = mulberry32(seed + gi * 101);
    let made = 0, tries = 0;
    while (made < perGen && tries++ < 60) {
      const d = g(r);
      if (!d || seen.has(d.text) || d.distractors.length < 3) continue;
      seen.add(d.text);
      made++;
      out.push({ ...d, id: `${code}-g${gi + 1}-${made}`, subject, source: 'syllabus' });
    }
  });
  return out;
}

export function buildBuiltInBank(): Question[] {
  const drafts: Draft[] = [
    ...fromRows('Use of English', 'eng', ENGLISH_PASSAGE_ROWS, PASSAGE_LIBRARY, 'p'),
    ...fromRows('Use of English', 'eng', ENGLISH_ROWS),
    ...fromRows('Use of English', 'eng', ENGLISH_PASSAGE2_ROWS, PASSAGE_MARKET, 'q'),
    ...fromRows('Use of English', 'eng', ENGLISH_EXTRA_ROWS, undefined, 'x'),
    ...fromRows('Mathematics', 'mth', MATHS_ROWS),
    ...generate('Mathematics', 'mth', MATHS_GENS, 5, 2027),
    ...fromRows('Physics', 'phy', PHYSICS_ROWS),
    ...generate('Physics', 'phy', PHYSICS_GENS, 5, 3301),
    ...fromRows('Chemistry', 'chm', CHEMISTRY_ROWS),
    ...generate('Chemistry', 'chm', CHEMISTRY_GENS, 5, 4409),
    ...fromRows('Chemistry', 'chm', CHEMISTRY_EXTRA_ROWS, undefined, 'x'),
    ...fromRows('Biology', 'bio', BIOLOGY_ROWS),
    ...fromRows('Biology', 'bio', BIOLOGY_EXTRA_ROWS, undefined, 'x'),
    ...fromRows('Economics', 'eco', ECONOMICS_ROWS),
    ...fromRows('Economics', 'eco', ECONOMICS_EXTRA_ROWS, undefined, 'x'),
    ...fromRows('Government', 'gov', GOVERNMENT_ROWS),
    ...fromRows('Government', 'gov', GOVERNMENT_EXTRA_ROWS, undefined, 'x'),
    ...fromRows('Literature in English', 'lit', LITERATURE_ROWS),
    ...fromRows('Literature in English', 'lit', LITERATURE_EXTRA_ROWS, undefined, 'x'),
    ...fromRows('Geography', 'geo', GEOGRAPHY_ROWS, undefined, 'x'),
    ...fromRows('Commerce', 'cmm', COMMERCE_ROWS, undefined, 'x'),
    ...fromRows('Principles of Accounts', 'acc', ACCOUNTS_ROWS, undefined, 'x'),
    ...fromRows('Christian Religious Studies', 'crs', CRS_ROWS, undefined, 'x'),
    ...fromRows('Islamic Studies', 'irs', IRS_ROWS, undefined, 'x'),
    ...fromRows('Agricultural Science', 'agr', AGRIC_ROWS, undefined, 'x'),
    ...fromRows('History', 'his', HISTORY_ROWS, undefined, 'x'),
    ...fromRows('Civic Education', 'civ', CIVIC_ROWS, undefined, 'x')
  ];
  // Answer positions per subject come from shuffled blocks of [A,B,C,D] so they stay balanced.
  const queues: Record<string, number[]> = {};
  const rnd = mulberry32(911);
  let seed = 0;
  return drafts.map((d) => {
    const q = (queues[d.subject] ??= []);
    if (q.length === 0) {
      const block = [0, 1, 2, 3];
      for (let i = 3; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [block[i], block[j]] = [block[j], block[i]]; }
      q.push(...block);
    }
    return finalise(d, q.shift()!, ++seed);
  });
}
