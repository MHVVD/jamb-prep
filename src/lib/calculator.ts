/**
 * A basic four-function calculator, like the one on the JAMB CBT screen.
 * Pure state machine (no eval) so it can be unit-tested.
 */
export type CalcOp = '+' | '−' | '×' | '÷';
export type CalcKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '.' | CalcOp | '=' | 'C' | '⌫' | '±' | '%' | '√';

export interface CalcState {
  display: string;
  acc: number | null;
  op: CalcOp | null;
  /** true when the next digit starts a new number */
  fresh: boolean;
  error: boolean;
}

export const initialCalc: CalcState = { display: '0', acc: null, op: null, fresh: true, error: false };

const MAX_DIGITS = 12;

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return 'Error';
  if (Object.is(n, -0)) n = 0;
  const abs = Math.abs(n);
  if (abs !== 0 && (abs >= 1e12 || abs < 1e-9)) return n.toExponential(6).replace(/\.?0+e/, 'e');
  return String(parseFloat(n.toPrecision(MAX_DIGITS)));
}

function apply(a: number, op: CalcOp, b: number): number {
  switch (op) {
    case '+': return a + b;
    case '−': return a - b;
    case '×': return a * b;
    case '÷': return b === 0 ? NaN : a / b;
  }
}

function result(state: CalcState, n: number, extra: Partial<CalcState> = {}): CalcState {
  if (!Number.isFinite(n)) return { ...initialCalc, display: 'Error', error: true };
  return { ...state, display: formatNumber(n), fresh: true, error: false, ...extra };
}

export function pressCalc(state: CalcState, key: CalcKey): CalcState {
  if (key === 'C') return initialCalc;
  if (state.error) state = initialCalc;
  const cur = parseFloat(state.display);

  if (/^[0-9]$/.test(key)) {
    if (state.fresh) return { ...state, display: key, fresh: false };
    if (state.display.replace(/[-.]/g, '').length >= MAX_DIGITS) return state;
    return { ...state, display: state.display === '0' ? key : state.display + key };
  }
  switch (key) {
    case '.':
      if (state.fresh) return { ...state, display: '0.', fresh: false };
      return state.display.includes('.') ? state : { ...state, display: state.display + '.' };
    case '⌫':
      if (state.fresh) return state;
      return { ...state, display: state.display.length > 1 && state.display !== '-0' ? state.display.slice(0, -1).replace(/^-$/, '0') : '0' };
    case '±':
      if (state.display === '0') return state;
      return { ...state, display: state.display.startsWith('-') ? state.display.slice(1) : '-' + state.display };
    case '√':
      return cur < 0 ? { ...initialCalc, display: 'Error', error: true } : result(state, Math.sqrt(cur));
    case '%':
      // 50 + 10 % → 50 + 5 (percentage of the first number for + and −); otherwise divide by 100
      return result(state, state.acc !== null && (state.op === '+' || state.op === '−') ? (state.acc * cur) / 100 : cur / 100);
    case '=':
      if (state.op === null || state.acc === null) return { ...state, fresh: true };
      return result(state, apply(state.acc, state.op, cur), { acc: null, op: null });
    default: {
      // an operator
      const op = key as CalcOp;
      if (state.op !== null && state.acc !== null && !state.fresh) {
        const n = apply(state.acc, state.op, cur);
        if (!Number.isFinite(n)) return { ...initialCalc, display: 'Error', error: true };
        return { ...state, display: formatNumber(n), acc: n, op, fresh: true };
      }
      return { ...state, acc: state.op !== null && state.fresh && state.acc !== null ? state.acc : cur, op, fresh: true };
    }
  }
}

/** Maps a physical key to a calculator key. Letters are left alone because A–D answer questions. */
export function calcKeyFromKeyboard(key: string): CalcKey | null {
  if (/^[0-9]$/.test(key) || key === '.') return key as CalcKey;
  const map: Record<string, CalcKey> = { '+': '+', '-': '−', '*': '×', '/': '÷', '=': '=', Enter: '=', Backspace: '⌫', Delete: 'C', '%': '%' };
  return map[key] ?? null;
}
