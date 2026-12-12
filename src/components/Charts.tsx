import { useState } from 'react';

export interface Point { label: string; value: number; detail?: string }

/** Single-series line chart: 2px line, 8px markers, recessive grid, hover/tap tooltip, optional table view. */
export function LineChart({ points, max, unit = '', title }: { points: Point[]; max: number; unit?: string; title: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const W = 600, H = 220, L = 40, R = 16, T = 16, B = 30;
  const x = (i: number) => (points.length <= 1 ? L + (W - L - R) / 2 : L + (i * (W - L - R)) / (points.length - 1));
  const y = (v: number) => T + (1 - v / max) * (H - T - B);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * max));
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.value)}`).join(' ');
  const h = hover !== null ? points[hover] : null;

  return (
    <div>
      <div className="mb-1 flex justify-end">
        <button className="text-xs font-medium text-navy-700 underline-offset-2 hover:underline" onClick={() => setTable(!table)}>{table ? 'Show chart' : 'Show as table'}</button>
      </div>
      {table ? (
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs uppercase text-slate-500"><th className="py-1">Session</th><th className="text-right">{title}</th></tr></thead>
          <tbody>{points.map((p, i) => <tr key={i} className="border-t border-slate-100"><td className="py-1.5">{p.detail ?? p.label}</td><td className="text-right font-medium">{p.value}{unit}</td></tr>)}</tbody>
        </table>
      ) : (
        <div className="relative">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${title} over time`} onMouseLeave={() => setHover(null)}>
            {ticks.map((t) => (
              <g key={t}>
                <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#e2e8f0" strokeWidth={1} />
                <text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#64748b">{t}</text>
              </g>
            ))}
            {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />}
            <path d={path} fill="none" stroke="#1a2a4f" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
            {points.map((p, i) => (
              <g key={i}>
                <circle cx={x(i)} cy={y(p.value)} r={hover === i ? 6 : 4.5} fill="#1a2a4f" stroke="#fff" strokeWidth={2} />
                <rect x={x(i) - 14} y={T} width={28} height={H - T - B} fill="transparent" onMouseEnter={() => setHover(i)} onClick={() => setHover(i)} onFocus={() => setHover(i)} tabIndex={0} aria-label={`${p.detail ?? p.label}: ${p.value}${unit}`} />
              </g>
            ))}
            {points.map((p, i) => (points.length <= 8 || i === 0 || i === points.length - 1 || i % Math.ceil(points.length / 6) === 0) && (
              <text key={'l' + i} x={x(i)} y={H - 10} textAnchor="middle" fontSize="11" fill="#64748b">{p.label}</text>
            ))}
          </svg>
          {h && (
            <div className="pointer-events-none absolute top-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs shadow-sm" style={{ left: `${(x(hover!) / W) * 100}%`, transform: 'translateX(-50%)' }}>
              <div className="font-semibold text-navy-800">{h.value}{unit}</div>
              <div className="text-slate-500">{h.detail ?? h.label}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** Single-series vertical bars (e.g. questions answered per week). */
export function BarChart({ points, unit = '', target }: { points: Point[]; unit?: string; target?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, target ?? 0, ...points.map((p) => p.value));
  return (
    <div className="relative">
      <div className="relative flex h-36 items-end gap-1.5" onMouseLeave={() => setHover(null)}>
        {points.map((p, i) => (
          <button key={i} className="group relative flex h-full flex-1 flex-col justify-end" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onClick={() => setHover(i)} aria-label={`${p.detail ?? p.label}: ${p.value}${unit}`}>
            <div className={`w-full rounded-t ${hover === i ? 'bg-navy-700' : 'bg-navy-400'}`} style={{ height: `${(p.value / max) * 100}%`, minHeight: p.value ? 4 : 0 }} />
          </button>
        ))}
        {target ? <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-accent-600" style={{ bottom: `${(target / max) * 100}%` }} /> : null}
      </div>
      <div className="mt-1 flex gap-1.5">{points.map((p, i) => <div key={i} className="flex-1 truncate text-center text-[10px] text-slate-500">{p.label}</div>)}</div>
      {hover !== null && (
        <div className="mt-2 text-center text-xs text-slate-600"><b className="text-navy-800">{points[hover].value}{unit}</b> · {points[hover].detail ?? points[hover].label}</div>
      )}
      {target ? <div className="mt-1 text-[11px] text-accent-700">- - - weekly target ({target})</div> : null}
    </div>
  );
}
