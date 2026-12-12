import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { useApp } from '../state';
import { FULL_MOCK, SHORT_MOCKS, fmtClock, mockMinutes } from '../lib/exam';
import { planMock, startMock, type MockPlan } from '../lib/sessions';
import { go } from '../lib/router';
import { Button, Card, Empty, Icon, Modal, PageTitle, Pill, SectionTitle } from '../components/ui';

export default function Mock() {
  const { profile } = useApp();
  const [shortN, setShortN] = useState(40);
  const [pending, setPending] = useState<{ total: number; plan: MockPlan[] } | null>(null);
  const active = useLiveQuery(() => db.sessions.where({ profileId: profile.id, status: 'in-progress' }).filter((s) => s.kind === 'mock').toArray(), [profile.id]);
  const history = useLiveQuery(() => db.sessions.where({ profileId: profile.id, kind: 'mock' }).filter((s) => s.status === 'done').reverse().sortBy('finishedAt'), [profile.id]);

  const prepare = async (total: number) => setPending({ total, plan: await planMock(profile, total) });
  const actual = pending ? pending.plan.reduce((a, p) => a + Math.min(p.wanted, p.available), 0) : 0;
  const shortfall = pending?.plan.filter((p) => p.available < p.wanted) ?? [];

  return (
    <div className="space-y-5">
      <PageTitle title="Mock Exam" subtitle="A realistic JAMB CBT simulation. Answers and explanations are revealed only after you submit." />

      {active && active.length > 0 && active.map((s) => (
        <Card key={s.id} className="border-amber-300 bg-amber-50">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm">
              <div className="font-semibold text-navy-800">{s.title} in progress</div>
              <div className="text-slate-600">{Object.values(s.answers).filter(Boolean).length} of {s.questionIds.length} answered · {fmtClock(Math.ceil(((s.endsAt ?? 0) - Date.now()) / 1000))} left</div>
            </div>
            <Button onClick={() => go(`session/${s.id}`)}>Resume exam</Button>
          </div>
        </Card>
      ))}

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-navy-800">Full UTME Mock</h2>
            <p className="text-sm text-slate-500">{FULL_MOCK.total} questions · {FULL_MOCK.minutes} minutes · scored out of 400</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-700">
              {profile.subjects.map((s, i) => <li key={s} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-accent-600" />{s} — {i === 0 ? 60 : 40} questions</li>)}
            </ul>
          </div>
          <Button size="lg" onClick={() => prepare(FULL_MOCK.total)} disabled={!!active?.length}>Start full mock</Button>
        </div>
      </Card>

      <Card>
        <SectionTitle>Shorter mock</SectionTitle>
        <p className="mb-3 text-sm text-slate-500">Same CBT interface and scoring, with Use of English taking about one third of the questions.</p>
        <div className="flex flex-wrap items-center gap-2">
          {SHORT_MOCKS.map((n) => <Pill key={n} active={n === shortN} onClick={() => setShortN(n)}>{n} questions · {mockMinutes(n)} min</Pill>)}
        </div>
        <Button className="mt-4" onClick={() => prepare(shortN)} disabled={!!active?.length}>Start {shortN}-question mock</Button>
        {!!active?.length && <p className="mt-2 text-xs text-slate-500">Finish or submit your current mock before starting a new one.</p>}
      </Card>

      <Card>
        <SectionTitle>How the score is calculated</SectionTitle>
        <p className="text-sm text-slate-600">As in the UTME, each of your four subjects is marked out of 100, so the total is out of 400. Use of English has 60 questions and each other subject 40, so a single English question is worth less than one in another subject. Example: 45/60 in English = 75 marks; 30/40 in Mathematics = 75 marks.</p>
      </Card>

      <div>
        <SectionTitle>Mock history</SectionTitle>
        {!history?.length ? <Empty title="No mock examinations yet">Your results will be saved here.</Empty> : (
          <div className="space-y-2">
            {history.map((s) => (
              <button key={s.id} onClick={() => go(`result/${s.id}`)} className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-navy-400">
                <div>
                  <div className="text-sm font-semibold text-navy-800">{s.title}</div>
                  <div className="text-xs text-slate-500">{new Date(s.finishedAt!).toLocaleString()}</div>
                </div>
                <div className="text-right"><div className="text-xl font-bold text-navy-800">{s.result?.utmeScore}</div><div className="text-xs text-slate-500">/ 400</div></div>
              </button>
            ))}
          </div>
        )}
      </div>

      <Modal open={!!pending} onClose={() => setPending(null)} title="Ready to begin?">
        {pending && (
          <div className="space-y-3 text-sm text-slate-600">
            <p><b>{actual}</b> questions · <b>{mockMinutes(pending.total)} minutes</b>. The timer starts immediately and keeps running even if you close the app. Your answers are saved automatically, and the exam is submitted automatically when time runs out.</p>
            {shortfall.length > 0 && (
              <p className="rounded-xl bg-amber-50 p-3 text-amber-800">
                The question bank does not yet have enough questions for: {shortfall.map((p) => `${p.subject} (${p.available}/${p.wanted})`).join(', ')}. All available questions will be used and each subject is still scored out of 100. Import more questions in Admin for a complete mock.
              </p>
            )}
            <div className="flex gap-2 pt-1">
              <Button variant="outline" className="flex-1" onClick={() => setPending(null)}>Cancel</Button>
              <Button className="flex-1" disabled={!actual} onClick={() => { const t = pending.total; setPending(null); startMock(profile, t); }}>Begin exam</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
