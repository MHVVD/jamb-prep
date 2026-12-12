import type { Letter, Question } from '../types';
import { LETTERS } from '../types';
import RichText from './RichText';
import { Icon, SourceBadge } from './ui';

/** Only allow images that work offline: embedded data URIs or files bundled with the app. */
const safeImage = (src?: string) => !!src && (/^data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,/i.test(src) || /^\/?[\w\-/]+\.(png|jpe?g|gif|webp|svg)$/i.test(src));

export function QuestionBody({ q, number }: { q: Question; number?: number }) {
  return (
    <div className="space-y-3">
      {q.passage && (
        <details className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed text-slate-700" open>
          <summary className="cursor-pointer select-none font-medium text-navy-800">Read the passage</summary>
          <RichText as="div" text={q.passage} className="mt-2 whitespace-pre-line" />
        </details>
      )}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <SourceBadge source={q.source} year={q.year} />
        <span>{q.topic}</span>
      </div>
      <div className="text-base leading-relaxed text-slate-800 sm:text-lg">
        {number !== undefined && <span className="mr-1 font-semibold text-navy-800">{number}.</span>}
        <RichText text={q.text} />
      </div>
      {q.table && q.table.length > 0 && (
        <div className="overflow-x-auto">
          <table className="rich text-sm">
            <tbody>{q.table.map((row, i) => <tr key={i}>{row.map((c, j) => (i === 0 ? <th key={j} className="bg-slate-50"><RichText text={c} /></th> : <td key={j}><RichText text={c} /></td>))}</tr>)}</tbody>
          </table>
        </div>
      )}
      {safeImage(q.image) && <img src={q.image} alt="Diagram for this question" className="max-h-72 rounded-xl border border-slate-200" />}
    </div>
  );
}

type OptState = 'idle' | 'selected' | 'correct' | 'wrong' | 'muted';

export function Options({ q, selected, reveal, onSelect, disabled }: { q: Question; selected: Letter | null; reveal: boolean; onSelect?: (l: Letter) => void; disabled?: boolean }) {
  return (
    <div className="mt-4 grid gap-2.5" role="radiogroup" aria-label="Answer options">
      {LETTERS.map((l) => {
        let st: OptState = selected === l ? 'selected' : 'idle';
        if (reveal) st = l === q.answer ? 'correct' : selected === l ? 'wrong' : 'muted';
        const cls = {
          idle: 'border-slate-200 bg-white hover:border-navy-400',
          selected: 'border-navy-800 bg-navy-50 ring-1 ring-navy-800',
          correct: 'border-accent-600 bg-accent-50 ring-1 ring-accent-600',
          wrong: 'border-red-500 bg-red-50 ring-1 ring-red-500',
          muted: 'border-slate-200 bg-white opacity-70'
        }[st];
        const badge = {
          idle: 'bg-slate-100 text-slate-700', selected: 'bg-navy-800 text-white', correct: 'bg-accent-600 text-white', wrong: 'bg-red-600 text-white', muted: 'bg-slate-100 text-slate-500'
        }[st];
        return (
          <button key={l} type="button" role="radio" aria-checked={selected === l} disabled={disabled}
            onClick={() => onSelect?.(l)}
            className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors disabled:cursor-default ${cls}`}>
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${badge}`}>{l}</span>
            <span className="flex-1 pt-0.5 text-slate-800"><RichText text={q.options[l]} /></span>
            {reveal && l === q.answer && <Icon name="check" className="h-5 w-5 shrink-0 text-accent-600" />}
            {reveal && selected === l && l !== q.answer && <Icon name="x" className="h-5 w-5 shrink-0 text-red-600" />}
          </button>
        );
      })}
    </div>
  );
}

export function Explanation({ q, selected }: { q: Question; selected: Letter | null }) {
  const ok = selected === q.answer;
  return (
    <div className={`mt-4 rounded-xl border p-4 text-sm ${selected === null ? 'border-slate-200 bg-slate-50' : ok ? 'border-accent-100 bg-accent-50' : 'border-red-100 bg-red-50'}`}>
      <div className="mb-1 font-semibold text-navy-800">
        {selected === null ? `Not answered · Correct answer: ${q.answer}` : ok ? 'Correct! ✓' : `Not quite. Correct answer: ${q.answer}`}
      </div>
      <RichText as="div" text={q.explanation} className="leading-relaxed text-slate-700" />
    </div>
  );
}
