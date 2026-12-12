import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { useApp } from '../state';
import type { Letter, Question, Session } from '../types';
import { finishSession, recordPracticeAnswer, toggleBookmark } from '../lib/sessions';
import { fmtClock } from '../lib/exam';
import { go } from '../lib/router';
import { Button, Icon, Modal, Progress } from '../components/ui';
import { Explanation, Options, QuestionBody } from '../components/QuestionView';
import { OnlineBadge } from '../components/Brand';
import { Calculator } from '../components/Calculator';

export default function Runner({ id }: { id: string }) {
  const [data, setData] = useState<{ s: Session; qs: Question[] } | null | 'missing'>(null);
  useEffect(() => {
    (async () => {
      const s = await db.sessions.get(id);
      if (!s) return setData('missing');
      if (s.status === 'done') return go(`result/${id}`);
      const qs = (await db.questions.bulkGet(s.questionIds)).filter((q): q is Question => !!q);
      setData({ s, qs });
    })();
  }, [id]);
  if (data === null) return <div className="p-6 text-slate-500">Loading…</div>;
  if (data === 'missing') return <div className="p-6">This session no longer exists. <a className="text-accent-700 underline" href="#/home">Go home</a></div>;
  if (!data.qs.length) return <div className="p-6">The questions in this session were removed from the bank. <a className="text-accent-700 underline" href="#/home">Go home</a></div>;
  return data.s.kind === 'mock' ? <MockRunner session={data.s} questions={data.qs} /> : <PracticeRunner session={data.s} questions={data.qs} />;
}

/** Countdown from a stored deadline, so it survives reloads, closing the app and background tabs. Calls onEnd once at zero. */
function useCountdown(endsAt: number | null, onEnd: () => void) {
  const calc = () => (endsAt ? Math.ceil((endsAt - Date.now()) / 1000) : Infinity);
  const [remaining, setRemaining] = useState(calc);
  const ended = useRef(false);
  useEffect(() => {
    if (!endsAt) return;
    const tick = () => {
      const r = Math.ceil((endsAt - Date.now()) / 1000);
      setRemaining(r);
      if (r <= 0 && !ended.current) { ended.current = true; onEnd(); }
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [endsAt, onEnd]);
  return remaining;
}

/** Shows a short notice when 30, 10, 5 and 1 minutes are left. Marks already passed on load are skipped. */
const WARN_AT = [30 * 60, 10 * 60, 5 * 60, 60];
function useTimeWarning(remaining: number, totalSec: number) {
  const [notice, setNotice] = useState<string | null>(null);
  const shown = useRef<Set<number> | null>(null);
  useEffect(() => {
    if (!Number.isFinite(remaining)) return;
    if (!shown.current) shown.current = new Set(WARN_AT.filter((w) => remaining <= w));
    const hit = WARN_AT.find((w) => w < totalSec && remaining <= w && !shown.current!.has(w));
    if (hit === undefined) return;
    WARN_AT.filter((w) => remaining <= w).forEach((w) => shown.current!.add(w));
    const m = Math.round(hit / 60);
    setNotice(`${m} minute${m === 1 ? '' : 's'} left`);
  }, [remaining, totalSec]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 6000);
    return () => clearTimeout(t);
  }, [notice]);
  return notice;
}

function TimeNotice({ text }: { text: string | null }) {
  if (!text) return null;
  return (
    <div role="alert" className="pointer-events-none fixed inset-x-0 top-24 z-40 flex justify-center px-4">
      <div className="flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-navy-900 shadow-lg"><Icon name="clock" className="h-5 w-5" /> {text}</div>
    </div>
  );
}

/* ---------------------------- PRACTICE ---------------------------- */

function PracticeRunner({ session, questions }: { session: Session; questions: Question[] }) {
  const { profile } = useApp();
  const [answers, setAnswers] = useState<Record<string, Letter | null>>(session.answers);
  const [i, setI] = useState(Math.min(session.current, questions.length - 1));
  const [confirm, setConfirm] = useState(false);
  const q = questions[i];
  const bookmarked = useLiveQuery(() => db.bookmarks.get([profile.id, q.id]), [profile.id, q.id]);
  const answered = Object.values(answers).filter(Boolean).length;
  const selected = answers[q.id] ?? null;

  const move = (n: number) => {
    const next = Math.max(0, Math.min(questions.length - 1, n));
    setI(next);
    db.sessions.update(session.id, { current: next });
    window.scrollTo({ top: 0 });
  };
  const choose = async (l: Letter) => {
    if (answers[q.id]) return;
    setAnswers((a) => ({ ...a, [q.id]: l }));
    await recordPracticeAnswer(session, q, l);
  };
  const finishing = useRef(false);
  const finish = useCallback(async () => {
    if (finishing.current) return;
    finishing.current = true;
    await finishSession(session.id);
    go(`result/${session.id}`);
  }, [session.id]);
  const timed = !!session.endsAt;
  const remaining = useCountdown(session.endsAt, finish);
  const notice = useTimeWarning(remaining, session.durationSec);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-2.5">
          <button onClick={() => go('practice')} className="flex items-center gap-1 text-sm font-medium text-navy-700" aria-label="Leave session (progress is saved)"><Icon name="left" className="h-4 w-4" /> Exit</button>
          <div className="min-w-0 truncate text-center text-sm font-semibold text-navy-800">{session.title}</div>
          {timed
            ? <div className={`flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-base font-bold tabular-nums ${remaining <= 60 ? 'bg-red-600 text-white' : 'bg-navy-800 text-white'}`} role="timer" aria-label="Time remaining"><Icon name="clock" className="h-4 w-4" /> {fmtClock(remaining)}</div>
            : <OnlineBadge />}
        </div>
        <Progress value={(answered / questions.length) * 100} className="!rounded-none" />
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-32 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-600">Question {i + 1} of {questions.length}</span>
          <button onClick={() => toggleBookmark(profile.id, q.id)} className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium ${bookmarked ? 'bg-navy-800 text-white' : 'border border-slate-300 bg-white text-navy-800'}`} aria-pressed={!!bookmarked}>
            <Icon name="bookmark" className="h-4 w-4" filled={!!bookmarked} /> {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
          <QuestionBody q={q} />
          <Options q={q} selected={selected} reveal={!!selected} onSelect={choose} disabled={!!selected} />
          {selected && <Explanation q={q} selected={selected} />}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Question navigator">
          {questions.map((x, n) => {
            const a = answers[x.id];
            const tone = !a ? 'border-slate-300 bg-white text-slate-600' : a === x.answer ? 'border-accent-600 bg-accent-600 text-white' : 'border-red-500 bg-red-500 text-white';
            return <button key={x.id} onClick={() => move(n)} className={`h-8 w-8 rounded-lg border text-xs font-semibold ${tone} ${n === i ? 'ring-2 ring-navy-800 ring-offset-1' : ''}`} aria-label={`Question ${n + 1}`}>{n + 1}</button>;
          })}
        </div>
      </main>

      <footer className="safe-bottom fixed inset-x-0 bottom-0 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-3">
          <Button variant="outline" onClick={() => move(i - 1)} disabled={i === 0}><Icon name="left" className="h-4 w-4" /> Previous</Button>
          <div className="flex-1" />
          {i < questions.length - 1 && <Button variant="outline" onClick={() => setConfirm(true)}>Submit</Button>}
          {i < questions.length - 1
            ? <Button onClick={() => move(i + 1)}>Next <Icon name="right" className="h-4 w-4" /></Button>
            : <Button variant="accent" onClick={() => (answered < questions.length ? setConfirm(true) : finish())}>Submit session</Button>}
        </div>
      </footer>

      <TimeNotice text={notice} />
      <Modal open={confirm} onClose={() => setConfirm(false)} title="Submit this practice session?">
        <p className="text-sm text-slate-600">You have answered {answered} of {questions.length} questions.{answered < questions.length ? ' Unanswered questions will be shown with their correct answers in the review.' : ''}</p>
        <div className="mt-4 flex gap-2"><Button variant="outline" className="flex-1" onClick={() => setConfirm(false)}>Keep practising</Button><Button className="flex-1" onClick={finish}>Submit</Button></div>
      </Modal>
    </div>
  );
}

/* ------------------------------ MOCK ------------------------------ */

function MockRunner({ session, questions }: { session: Session; questions: Question[] }) {
  const { profile } = useApp();
  const [answers, setAnswers] = useState<Record<string, Letter | null>>(session.answers);
  const [flags, setFlags] = useState<string[]>(session.flags);
  const [i, setI] = useState(Math.min(session.current, questions.length - 1));
  const [confirm, setConfirm] = useState(false);
  const [saved, setSaved] = useState(true);
  const [calc, setCalc] = useState(false);
  const closeCalc = useCallback(() => setCalc(false), []);
  const submitting = useRef(false);

  const subjects = useMemo(() => session.subjects.filter((s) => questions.some((q) => q.subject === s)), [session.subjects, questions]);
  const q = questions[i];
  const subjQs = useMemo(() => questions.map((x, n) => ({ x, n })).filter(({ x }) => x.subject === q.subject), [questions, q.subject]);
  const posInSubject = subjQs.findIndex(({ n }) => n === i);
  const answeredCount = questions.filter((x) => answers[x.id]).length;

  const persist = useCallback((patch: Partial<Session>) => {
    setSaved(false);
    db.sessions.update(session.id, patch).then(() => setSaved(true));
  }, [session.id]);

  const submit = useCallback(async () => {
    if (submitting.current) return;
    submitting.current = true;
    await finishSession(session.id);
    go(`result/${session.id}`);
  }, [session.id]);

  // accurate countdown: derived from the stored deadline, so it survives reloads and background tabs
  const remaining = useCountdown(session.endsAt, submit);
  const notice = useTimeWarning(remaining, session.durationSec);

  const move = useCallback((n: number) => {
    const next = Math.max(0, Math.min(questions.length - 1, n));
    setI(next);
    persist({ current: next });
  }, [questions.length, persist]);

  const choose = useCallback((l: Letter) => {
    setAnswers((a) => {
      const next = { ...a, [q.id]: l };
      persist({ answers: next });
      return next;
    });
  }, [q.id, persist]);

  const toggleFlag = useCallback(() => {
    setFlags((f) => {
      const next = f.includes(q.id) ? f.filter((x) => x !== q.id) : [...f, q.id];
      persist({ flags: next });
      return next;
    });
  }, [q.id, persist]);

  // CBT-style keyboard shortcuts
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (confirm || e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toUpperCase();
      if (['A', 'B', 'C', 'D'].includes(key)) choose(key as Letter);
      else if (key === 'N' || e.key === 'ArrowRight') move(i + 1);
      else if (key === 'P' || e.key === 'ArrowLeft') move(i - 1);
      else if (key === 'F') toggleFlag();
      else if (key === 'S') setConfirm(true);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [choose, move, toggleFlag, i, confirm]);

  const low = remaining <= 300;
  const flagged = flags.includes(q.id);

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="sticky top-0 z-20 bg-navy-800 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{session.title}</div>
            <div className="text-xs text-navy-100">Candidate: {profile.name} · {saved ? 'All answers saved' : 'Saving…'}</div>
          </div>
          <div className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-lg font-bold tabular-nums ${low ? 'bg-red-600' : 'bg-white/10'}`} role="timer" aria-label="Time remaining">
            <Icon name="clock" className="h-5 w-5" /> {fmtClock(remaining)}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setCalc((c) => !c)} aria-pressed={calc} className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold sm:text-sm ${calc ? 'bg-white text-navy-800' : 'bg-white/10 hover:bg-white/20'}`}>Calculator</button>
            <Button variant="accent" size="sm" onClick={() => setConfirm(true)}>Submit</Button>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
          {subjects.map((s) => {
            const qs = questions.filter((x) => x.subject === s);
            const done = qs.filter((x) => answers[x.id]).length;
            const first = questions.findIndex((x) => x.subject === s);
            return (
              <button key={s} onClick={() => move(first)} className={`shrink-0 rounded-t-lg px-3 py-2 text-xs font-semibold sm:text-sm ${q.subject === s ? 'bg-slate-100 text-navy-800' : 'text-navy-100 hover:bg-white/10'}`}>
                {s} <span className="opacity-70">{done}/{qs.length}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-4 px-4 pb-10 pt-4 lg:grid-cols-[1fr_300px]">
        <section>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-navy-800">{q.subject} · Question {posInSubject + 1} of {subjQs.length}</span>
              <button onClick={toggleFlag} aria-pressed={flagged} className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${flagged ? 'bg-amber-400 text-navy-900' : 'border border-slate-300 text-slate-600'}`}>
                <Icon name="flag" className="h-4 w-4" filled={flagged} /> {flagged ? 'Flagged for review' : 'Flag for review'}
              </button>
            </div>
            <QuestionBody q={q} />
            <Options q={q} selected={answers[q.id] ?? null} reveal={false} onSelect={choose} />
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Button variant="outline" onClick={() => move(i - 1)} disabled={i === 0}><Icon name="left" className="h-4 w-4" /> Previous</Button>
            <div className="flex-1 text-center text-xs text-slate-500">{answeredCount} of {questions.length} answered</div>
            {i < questions.length - 1
              ? <Button onClick={() => move(i + 1)}>Next <Icon name="right" className="h-4 w-4" /></Button>
              : <Button variant="accent" onClick={() => setConfirm(true)}>Finish</Button>}
          </div>
          <p className="mt-3 hidden text-center text-xs text-slate-400 sm:block">Keyboard: A–D select · N next · P previous · F flag · S submit · calculator takes digits and + − * / when open</p>
        </section>

        <aside className="rounded-2xl border border-slate-200 bg-white p-4 lg:sticky lg:top-28 lg:self-start">
          <div className="mb-2 text-sm font-semibold text-navy-800">{q.subject}</div>
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10 lg:grid-cols-6">
            {subjQs.map(({ x, n }, k) => {
              const a = !!answers[x.id], f = flags.includes(x.id);
              const tone = f ? 'border-amber-400 bg-amber-400 text-navy-900' : a ? 'border-navy-800 bg-navy-800 text-white' : 'border-slate-300 bg-white text-slate-600';
              return <button key={x.id} onClick={() => move(n)} className={`h-8 rounded-md border text-xs font-semibold ${tone} ${n === i ? 'ring-2 ring-accent-500 ring-offset-1' : ''}`} aria-label={`Question ${k + 1}${a ? ', answered' : ', unanswered'}${f ? ', flagged' : ''}`}>{k + 1}</button>;
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-600">
            <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-navy-800" /> Answered</span>
            <span className="flex items-center gap-1"><span className="h-3 w-3 rounded border border-slate-300" /> Unanswered</span>
            <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-amber-400" /> Flagged</span>
          </div>
        </aside>
      </main>

      {calc && !confirm && <Calculator onClose={closeCalc} />}

      <TimeNotice text={notice} />
      <Modal open={confirm} onClose={() => setConfirm(false)} title="Submit examination?">
        <div className="space-y-1 text-sm text-slate-600">
          <p>Answered: <b>{answeredCount}</b> of {questions.length}</p>
          <p>Unanswered: <b>{questions.length - answeredCount}</b></p>
          <p>Flagged for review: <b>{flags.length}</b></p>
          <p className="pt-2">Time remaining: <b>{fmtClock(remaining)}</b>. Once submitted, you cannot change your answers.</p>
        </div>
        <div className="mt-4 flex gap-2"><Button variant="outline" className="flex-1" onClick={() => setConfirm(false)}>Go back</Button><Button className="flex-1" onClick={submit}>Yes, submit</Button></div>
      </Modal>
    </div>
  );
}
