import { useEffect, useState } from 'react';
import { calcKeyFromKeyboard, initialCalc, pressCalc, type CalcKey } from '../lib/calculator';
import { Icon } from './ui';

const ROWS: CalcKey[][] = [
  ['C', '⌫', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['±', '0', '.', '='],
];

/** Floating basic calculator for mock exams, like the one on the JAMB CBT screen. */
export function Calculator({ onClose }: { onClose: () => void }) {
  const [s, setS] = useState(initialCalc);
  const press = (k: CalcKey) => setS((st) => pressCalc(st, k));

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') { onClose(); return; }
      const c = calcKeyFromKeyboard(e.key);
      if (c) { e.preventDefault(); e.stopImmediatePropagation(); press(c); }
    };
    // capture phase, so digits typed for the calculator never reach other shortcuts
    window.addEventListener('keydown', k, true);
    return () => window.removeEventListener('keydown', k, true);
  }, [onClose]);

  return (
    <div role="dialog" aria-label="Calculator" className="fixed bottom-4 right-4 z-40 w-64 rounded-2xl border border-slate-300 bg-white p-3 shadow-xl">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-semibold text-navy-800">Calculator</span>
        <button onClick={onClose} aria-label="Close calculator" className="rounded-full p-1 text-slate-500 hover:bg-slate-100"><Icon name="x" className="h-4 w-4" /></button>
      </div>
      <div className="mb-2 rounded-lg bg-slate-100 px-3 py-2 text-right font-mono text-2xl tabular-nums text-navy-900" aria-live="polite">
        <div className="h-4 text-xs text-slate-500">{s.acc !== null && s.op ? `${s.acc} ${s.op}` : ''}</div>
        <div className="truncate">{s.display}</div>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        <button onClick={() => press('√')} className="col-span-4 h-9 rounded-lg border border-slate-300 text-sm font-semibold text-navy-800 hover:bg-slate-50">√ square root</button>
        {ROWS.flat().map((k) => {
          const op = ['÷', '×', '−', '+', '='].includes(k);
          const fn = ['C', '⌫', '%', '±'].includes(k);
          return (
            <button key={k} onClick={() => press(k)} aria-label={k === '⌫' ? 'Backspace' : k === 'C' ? 'Clear' : k === '±' ? 'Change sign' : k}
              className={`h-11 rounded-lg text-lg font-semibold ${op ? 'bg-navy-800 text-white hover:bg-navy-900' : fn ? 'bg-slate-200 text-navy-800 hover:bg-slate-300' : 'border border-slate-200 bg-white text-navy-900 hover:bg-slate-50'}`}>
              {k}
            </button>
          );
        })}
      </div>
    </div>
  );
}
