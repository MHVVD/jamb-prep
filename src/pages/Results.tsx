import { useEffect, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { useApp } from '../state';
import type { Question } from '../types';
import { fmtDuration } from '../lib/exam';
import { startPractice, toggleBookmark } from '../lib/sessions';
import { go } from '../lib/router';
import { Button, Card, Icon, PageTitle, Pill, Progress, Stat } from '../components/ui';
import { Explanation, Options, QuestionBody } from '../components/QuestionView';

type Filter = 'all' | 'wrong' | 'unanswered' | 'correct';

export default function Results({ id }: { id: string }) {
  const { profile } = useApp();
  const data = useLiveQuery(async () => {
    const s = await db.sessions.get(id);
    if (!s || s.profileId !== profile.id) return null;
    const qs = (await db.questions.bulkGet(s.questionIds)).filter((q): q is Question => !!q);
    const bms = new Set((await db.bookmarks.where('profileId').equals(profile.id).toArray()).map((b) => b.questionId));
    return { s, qs, bms };
  }, [id, profile.id]);
  const [filter, setFilter] = useState<Filter | null>(null);
  const [limit, setLimit] = useState(20);
  const reviewRef = useRef<HTMLDivElement>(null);
  // Open the review on what needs attention: wrong answers first, then unanswered ones.
  useEffect(() => {
    if (!data || filter !== null || !data.s.result) return;
    const r0 = data.s.result;
    setFilter(r0.wrong ? 'wrong' : r0.unanswered ? 'unanswered' : 'all');
  }, [data, filter]);

  if (data === undefined) return null;
  if (data === null || !data.s.result) return <p className="text-slate-600">Result not found. <a href="#/home" className="text-accent-700 underline">Go home</a></p>;
  const { s, qs, bms } = data;
  const r = s.result!;
  const isMock = s.kind === 'mock';
  const wrongQs = qs.filter((q) => s.answers[q.id] && s.answers[q.id] !== q.answer);
  const retryQs = qs.filter((q) => s.answers[q.id] !== q.answer);
  const toFix = r.wrong + r.unanswered;
  const showReview = (f: Filter) => { setFilter(f); setLimit(20); setTimeout(() => reviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0); };
  const shown = qs.filter((q) => {
    const a = s.answers[q.id];
    return filter === 'all' || filter === null || (filter === 'wrong' && a && a !== q.answer) || (filter === 'unanswered' && !a) || (filter === 'correct' && a === q.answer);
  });

  const message = r.percent >= 70 ? 'Excellent work!' : r.percent >= 50 ? 'Good effort – you are on the right track.' : 'Every attempt teaches you something. Review the explanations below.';

  return (
    <div className="space-y-5">
      <PageTitle title={isMock ? 'Examination result' : 'Practice result'} subtitle={`${s.title} · ${new Date(s.finishedAt!).toLocaleString()}`} />

      <Card className="text-center">
        {isMock ? (
          <>
            <div className="text-sm font-medium text-slate-500">UTME score</div>
            <div className="text-5xl font-bold text-navy-800">{r.utmeScore}<span className="text-2xl text-slate-400">/400</span></div>
            <div className="mt-1 text-sm text-slate-500">Target: {profile.targetScore} · {r.utmeScore! >= profile.targetScore ? 'Target reached! 🎉' : `${profile.targetScore - r.utmeScore!} marks to your target`}</div>
          </>
        ) : (
          <>
            <div className="text-sm font-medium text-slate-500">Score</div>
            <div className="text-5xl font-bold text-navy-800">{r.percent}%</div>
            <div className="mt-1 text-sm text-slate-500">{r.correct} of {r.total} correct</div>
          </>
        )}
        <p className="mt-2 text-sm text-accent-700">{message}</p>
        {toFix > 0 && (
          <Button variant="accent" className="mt-4" onClick={() => showReview(r.wrong ? 'wrong' : 'unanswered')}>
            See what you got wrong ({r.wrong} wrong{r.unanswered ? `, ${r.unanswered} unanswered` : ''})
          </Button>
        )}
      </Card>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Correct" value={r.correct} />
        <Stat label="Incorrect" value={r.wrong} />
        <Stat label="Unanswered" value={r.unanswered} />
        <Stat label="Time taken" value={fmtDuration(r.timeTakenSec)} hint={isMock ? `of ${Math.round(s.durationSec / 60)} min` : undefined} />
      </div>

      {r.subjects.length > 0 && (
        <Card>
          <h2 className="mb-3 text-base font-semibold text-navy-800">{isMock ? 'Subject scores (each out of 100)' : 'By subject'}</h2>
          <div className="space-y-3">
            {r.subjects.map((x) => (
              <div key={x.subject}>
                <div className="mb-1 flex justify-between text-sm"><span className="font-medium text-slate-700">{x.subject}</span><span className="text-slate-600">{isMock ? <b className="text-navy-800">{x.score}</b> : `${x.score}%`} · {x.correct}/{x.total} correct</span></div>
                <Progress value={x.score} tone="navy" />
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="flex flex-wrap gap-2">
        {retryQs.length > 0 && <Button onClick={() => startPractice(profile.id, retryQs, `Retry: ${s.title}`)}><Icon name="retry" className="h-4 w-4" /> Retry {wrongQs.length ? 'incorrect' : 'unanswered'} questions ({retryQs.length})</Button>}
        <Button variant="outline" onClick={() => go(isMock ? 'mock' : 'practice')}>{isMock ? 'Back to mock exams' : 'Practise again'}</Button>
        <Button variant="ghost" onClick={() => go('home')}>Home</Button>
      </div>

      <div ref={reviewRef} className="scroll-mt-20">
        <h2 className="mb-1 text-base font-semibold text-navy-800">Answer review</h2>
        <p className="mb-3 text-sm text-slate-500">Each question shows your answer, the correct answer and why.</p>
        <div className="mb-3 flex flex-wrap gap-2">
          <Pill active={filter === 'all'} onClick={() => showReview('all')}>All ({qs.length})</Pill>
          <Pill active={filter === 'wrong'} onClick={() => showReview('wrong')}>Incorrect ({r.wrong})</Pill>
          <Pill active={filter === 'unanswered'} onClick={() => showReview('unanswered')}>Unanswered ({r.unanswered})</Pill>
          <Pill active={filter === 'correct'} onClick={() => showReview('correct')}>Correct ({r.correct})</Pill>
        </div>
        <div className="space-y-3">
          {shown.slice(0, limit).map((q) => (
            <Card key={q.id}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-500">Question {s.questionIds.indexOf(q.id) + 1} · {q.subject}</span>
                <button onClick={() => toggleBookmark(profile.id, q.id)} className="text-navy-800" aria-label={bms.has(q.id) ? 'Remove bookmark' : 'Bookmark'} aria-pressed={bms.has(q.id)}><Icon name="bookmark" filled={bms.has(q.id)} /></button>
              </div>
              <QuestionBody q={q} />
              <Options q={q} selected={s.answers[q.id] ?? null} reveal disabled />
              <p className="mt-3 text-sm"><span className="text-slate-500">Your answer:</span> <b className={s.answers[q.id] === q.answer ? 'text-accent-700' : 'text-red-600'}>{s.answers[q.id] ?? 'none'}</b> <span className="text-slate-500">· Correct answer:</span> <b className="text-accent-700">{q.answer}</b></p>
              <Explanation q={q} selected={s.answers[q.id] ?? null} />
            </Card>
          ))}
          {shown.length > limit && <Button variant="outline" className="w-full" onClick={() => setLimit(limit + 20)}>Show more ({shown.length - limit} remaining)</Button>}
          {shown.length === 0 && <p className="text-sm text-slate-500">Nothing to show for this filter.</p>}
        </div>
      </div>
    </div>
  );
}
