import { useState } from 'react';
import { db } from '../db';
import { useApp } from '../state';
import { useStats } from '../lib/useStats';
import { dayKey, startOfWeek } from '../lib/stats';
import { go } from '../lib/router';
import { Button, Card, Empty, PageTitle, Pill, Progress, SectionTitle, Stat, inputCls } from '../components/ui';
import { BarChart, LineChart } from '../components/Charts';
import { weeklyMessage } from './Home';

const WEEK = 7 * 864e5;

export default function ProgressPage() {
  const { profile } = useApp();
  const stats = useStats(profile);
  const [custom, setCustom] = useState('');
  if (!stats) return null;

  const setTarget = (n: number) => db.profiles.update(profile.id, { weeklyTarget: n });
  const wk = startOfWeek();
  const weeks = Array.from({ length: 8 }, (_, i) => {
    const start = wk - (7 - i) * WEEK;
    const n = stats.attempts.filter((a) => a.at >= start && a.at < start + WEEK).length;
    const d = new Date(start);
    return { label: i === 7 ? 'This wk' : `${d.getDate()}/${d.getMonth() + 1}`, value: n, detail: `Week of ${d.toLocaleDateString()}` };
  });
  const days = new Map<string, { n: number; c: number }>();
  for (const a of stats.attempts) { const k = dayKey(a.at); const v = days.get(k) ?? { n: 0, c: 0 }; v.n++; if (a.correct) v.c++; days.set(k, v); }
  const activity = [...days.entries()].sort((a, b) => b[0].localeCompare(a[0])).slice(0, 14);
  const weeklySessions = [...stats.practices, ...stats.mocks].filter((s) => (s.finishedAt ?? 0) >= wk).length;

  const pct = profile.weeklyTarget ? Math.min(100, (stats.thisWeek / profile.weeklyTarget) * 100) : 0;
  const lastMocks = stats.mocks.slice(-12);
  const lastPractice = stats.practices.slice(-15);

  return (
    <div className="space-y-5">
      <PageTitle title="My Progress" subtitle="Everything here comes from your own recorded answers." />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Questions attempted" value={stats.totalAttempted} />
        <Stat label="Practice accuracy" value={stats.practiceAccuracy.attempted ? `${stats.practiceAccuracy.pct}%` : '—'} hint={`${stats.practiceAccuracy.attempted} practice answers`} />
        <Stat label="Mock exams" value={stats.mocks.length} hint={stats.mocks.length ? `Best: ${Math.max(...stats.mocks.map((m) => m.result!.utmeScore!))}/400` : undefined} />
        <Stat label="Syllabus completed" value={`${stats.coveragePct}%`} />
      </div>

      <Card>
        <SectionTitle>This week</SectionTitle>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="text-3xl font-bold text-navy-800">{stats.thisWeek}{profile.weeklyTarget ? <span className="text-lg text-slate-400"> / {profile.weeklyTarget}</span> : null}</div>
          <div className="text-sm text-slate-500">{weeklySessions} session{weeklySessions === 1 ? '' : 's'} completed this week</div>
        </div>
        {profile.weeklyTarget > 0 && <Progress value={pct} className="mt-3" />}
        <p className="mt-2 text-sm text-slate-600">{weeklyMessage(stats.thisWeek, profile.weeklyTarget)}</p>
        <div className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase text-slate-500">Optional weekly target</div>
          <div className="flex flex-wrap items-center gap-2">
            {[0, 50, 100, 150].map((n) => <Pill key={n} active={profile.weeklyTarget === n} onClick={() => setTarget(n)}>{n ? n : 'No target'}</Pill>)}
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const n = Number(custom); if (n > 0 && n <= 2000) { setTarget(Math.round(n)); setCustom(''); } }}>
              <input className={`${inputCls} !w-24 !py-2`} inputMode="numeric" placeholder="Custom" value={custom} onChange={(e) => setCustom(e.target.value.replace(/\D/g, ''))} aria-label="Custom weekly target" />
              <Button size="sm" variant="outline" type="submit" disabled={!custom}>Set</Button>
            </form>
          </div>
        </div>
      </Card>

      <Card>
        <SectionTitle>Activity history</SectionTitle>
        <BarChart points={weeks} target={profile.weeklyTarget || undefined} unit=" questions" />
        {activity.length > 0 ? (
          <div className="mt-4 divide-y divide-slate-100 text-sm">
            {activity.map(([k, v]) => (
              <div key={k} className="flex justify-between py-2"><span className="text-slate-700">{new Date(k + 'T00:00').toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}</span><span className="text-slate-500">{v.n} questions · {Math.round((v.c / v.n) * 100)}% correct</span></div>
            ))}
          </div>
        ) : <p className="mt-3 text-sm text-slate-500">Your practice days will be listed here.</p>}
      </Card>

      <Card>
        <SectionTitle>Mock examination scores</SectionTitle>
        {lastMocks.length ? (
          <>
            <LineChart title="Score /400" max={400} points={lastMocks.map((m, i) => ({ label: `#${stats.mocks.length - lastMocks.length + i + 1}`, value: m.result!.utmeScore!, detail: `${m.title} · ${new Date(m.finishedAt!).toLocaleDateString()}` }))} />
            <div className="mt-3 space-y-1.5">
              {[...stats.mocks].reverse().slice(0, 5).map((m) => (
                <button key={m.id} onClick={() => go(`result/${m.id}`)} className="flex w-full justify-between rounded-lg px-2 py-1.5 text-left text-sm hover:bg-slate-50">
                  <span className="text-slate-700">{new Date(m.finishedAt!).toLocaleDateString()} · {m.title}</span><span className="font-semibold text-navy-800">{m.result!.utmeScore}/400</span>
                </button>
              ))}
            </div>
          </>
        ) : <Empty title="No mock examinations yet">Take a mock exam to see your score trend.</Empty>}
      </Card>

      <Card>
        <SectionTitle>Practice accuracy</SectionTitle>
        {lastPractice.length >= 2 ? (
          <LineChart title="Accuracy" unit="%" max={100} points={lastPractice.map((p, i) => ({ label: `#${stats.practices.length - lastPractice.length + i + 1}`, value: p.result!.percent, detail: `${p.title} · ${new Date(p.finishedAt!).toLocaleDateString()}` }))} />
        ) : <p className="text-sm text-slate-500">Complete at least two practice sessions to see your improvement over time.</p>}
      </Card>

      <Card>
        <SectionTitle>Subject performance</SectionTitle>
        <div className="space-y-3">
          {stats.subjects.map((s) => (
            <div key={s.subject}>
              <div className="mb-1 flex justify-between text-sm"><span className="font-medium text-slate-700">{s.subject}</span><span className="text-slate-500">{s.attempted ? `${s.pct}% · ${s.attempted} answered` : 'Not attempted yet'}</span></div>
              <Progress value={s.pct} tone="navy" />
            </div>
          ))}
        </div>
        {(stats.strongest.length > 0 || stats.weakest.length > 0) && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {stats.strongest[0] && <div className="rounded-xl bg-accent-50 p-3 text-sm"><div className="text-xs font-semibold uppercase text-accent-700">Strongest subject</div><div className="font-semibold text-navy-800">{stats.strongest[0].subject} · {stats.strongest[0].pct}%</div></div>}
            {stats.weakest[0] && stats.weakest[0].subject !== stats.strongest[0]?.subject && <div className="rounded-xl bg-slate-100 p-3 text-sm"><div className="text-xs font-semibold uppercase text-slate-600">Needs most attention</div><div className="font-semibold text-navy-800">{stats.weakest[0].subject} · {stats.weakest[0].pct}%</div></div>}
          </div>
        )}
        <p className="mt-2 text-xs text-slate-500">Strongest/weakest subjects appear once you have answered at least 5 questions in a subject.</p>
      </Card>

      <Card>
        <SectionTitle>Revision recommendations</SectionTitle>
        {stats.recommendations.length ? (
          <ul className="space-y-2 text-sm text-slate-700">{stats.recommendations.map((r) => <li key={r} className="rounded-xl bg-slate-50 p-3">{r}</li>)}</ul>
        ) : <p className="text-sm text-slate-500">Answer at least 10 questions in a subject to get personalised recommendations.</p>}
        {stats.weakTopics.length > 0 && (
          <>
            <div className="mb-2 mt-4 text-xs font-semibold uppercase text-slate-500">Topics requiring revision</div>
            <div className="space-y-1.5">
              {stats.weakTopics.slice(0, 8).map((t) => (
                <button key={t.subject + t.topic} onClick={() => go(`practice/s/${t.subject}/${t.topic}`)} className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-sm hover:border-navy-400">
                  <span><span className="font-medium text-navy-800">{t.topic}</span> <span className="text-slate-500">· {t.subject}</span></span>
                  <span className="text-slate-500">{t.pct}% of {t.attempted}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </Card>

      <Card>
        <SectionTitle>Syllabus completion</SectionTitle>
        <div className="space-y-3">
          {stats.coverage.map((c) => (
            <button key={c.subject} onClick={() => go(`practice/syllabus/${c.subject}`)} className="block w-full text-left">
              <div className="mb-1 flex justify-between text-sm"><span className="font-medium text-slate-700">{c.subject}</span><span className="text-slate-500">{c.done}/{c.total} completed · {c.mastered} mastered</span></div>
              <Progress value={c.pct} />
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
