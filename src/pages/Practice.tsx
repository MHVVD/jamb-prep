import { useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { useApp } from '../state';
import { useStats } from '../lib/useStats';
import { startPractice } from '../lib/sessions';
import { practiceMinutes } from '../lib/exam';
import { topicFrequency } from '../lib/stats';
import { go } from '../lib/router';
import { Button, Card, Empty, Icon, PageTitle, Pill, Progress, SectionTitle, inputCls } from '../components/ui';
import RichText from '../components/RichText';
import type { TopicProgress } from '../types';

const COUNTS = [10, 20, 30, 40];

export default function Practice({ route }: { route: string[] }) {
  if (route[1] === 'syllabus') return <SyllabusView subject={route[2]} />;
  return <PracticeHome initialSubject={route[1] === 's' ? route[2] : undefined} initialTopic={route[1] === 's' ? route[3] : undefined} />;
}

function PracticeHome({ initialSubject, initialTopic }: { initialSubject?: string; initialTopic?: string }) {
  const { profile } = useApp();
  const stats = useStats(profile);
  const [subject, setSubject] = useState(initialSubject && profile.subjects.includes(initialSubject) ? initialSubject : profile.subjects[0]);
  const [topic, setTopic] = useState(initialTopic ?? '');
  const [count, setCount] = useState(20);
  const [timed, setTimed] = useState(false);
  useEffect(() => { if (initialSubject) { setSubject(initialSubject); setTopic(initialTopic ?? ''); } }, [initialSubject, initialTopic]);

  const pool = useLiveQuery(() => db.questions.where('subject').equals(subject).toArray(), [subject]);
  const bookmarks = useLiveQuery(() => db.bookmarks.where('profileId').equals(profile.id).toArray(), [profile.id]);
  const inProgress = useLiveQuery(() => db.sessions.where({ profileId: profile.id, status: 'in-progress' }).filter((s) => s.kind === 'practice').toArray(), [profile.id]);
  const [freqSubject, setFreqSubject] = useState(profile.subjects[0]);
  const freqPool = useLiveQuery(() => db.questions.where('subject').equals(freqSubject).toArray(), [freqSubject]);
  const freq = useMemo(() => (freqPool ? topicFrequency(freqPool, freqSubject) : null), [freqPool, freqSubject]);

  const topics = useMemo(() => {
    const m = new Map<string, number>();
    pool?.forEach((q) => m.set(q.topic, (m.get(q.topic) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [pool]);
  const available = pool ? (topic ? pool.filter((q) => q.topic === topic) : pool) : [];
  const isWeekend = [0, 6].includes(new Date().getDay());

  const start = () => startPractice(profile.id, available, topic ? `${subject}: ${topic}` : `${subject} practice`, count, timed);
  const startList = async (ids: string[], title: string) => {
    const qs = (await db.questions.bulkGet(ids)).filter((q): q is NonNullable<typeof q> => !!q);
    startPractice(profile.id, qs, title);
  };
  const weekendChallenge = async () => {
    const all = (await Promise.all(profile.subjects.map((s) => db.questions.where('subject').equals(s).toArray()))).flat();
    startPractice(profile.id, all, 'Weekend challenge (mixed subjects)', 30);
  };

  return (
    <div className="space-y-5">
      <PageTitle title="Practice" subtitle="Instant feedback and explanations after every answer." />

      {inProgress && inProgress.length > 0 && (
        <Card className="border-accent-100 bg-accent-50">
          {inProgress.map((s) => (
            <div key={s.id} className="flex items-center justify-between gap-3 py-1">
              <span className="text-sm"><span className="font-medium text-navy-800">{s.title}</span> <span className="text-slate-500">· {Object.keys(s.answers).length}/{s.questionIds.length}</span></span>
              <div className="flex gap-2">
                <Button size="sm" variant="ghost" onClick={() => db.sessions.delete(s.id)}>Discard</Button>
                <Button size="sm" onClick={() => go(`session/${s.id}`)}>Resume</Button>
              </div>
            </div>
          ))}
        </Card>
      )}

      <Card>
        <SectionTitle>Start a practice session</SectionTitle>
        <div className="space-y-4">
          <div>
            <div className="mb-2 text-sm font-medium text-slate-700">Subject</div>
            <div className="flex flex-wrap gap-2">
              {profile.subjects.map((s) => <Pill key={s} active={s === subject} onClick={() => { setSubject(s); setTopic(''); }}>{s}</Pill>)}
            </div>
          </div>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Topic (optional)</span>
            <select className={inputCls} value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="">All topics ({pool?.length ?? 0} questions)</option>
              {topics.map(([t, n]) => <option key={t} value={t}>{t} ({n})</option>)}
            </select>
          </label>
          <div>
            <div className="mb-2 text-sm font-medium text-slate-700">Number of questions</div>
            <div className="flex flex-wrap gap-2">{COUNTS.map((c) => <Pill key={c} active={c === count} onClick={() => setCount(c)}>{c}</Pill>)}</div>
          </div>
          <div>
            <div className="mb-2 text-sm font-medium text-slate-700">Timer</div>
            <div className="flex flex-wrap gap-2">
              <Pill active={!timed} onClick={() => setTimed(false)}>Untimed</Pill>
              <Pill active={timed} onClick={() => setTimed(true)}>Timed · {practiceMinutes(Math.min(count, available.length || count))} min</Pill>
            </div>
            {timed && <p className="mt-2 text-xs text-slate-500">Exam pace: 40 seconds a question, the same as the real UTME (180 questions in 2 hours). The session is submitted automatically when time runs out.</p>}
          </div>
          {available.length === 0 ? (
            <p className="text-sm text-amber-700">No questions are available for {subject} yet. An administrator can import them from the Admin page.</p>
          ) : available.length < count ? (
            <p className="text-sm text-slate-500">Only {available.length} questions are available here, so the session will include all of them.</p>
          ) : null}
          <Button size="lg" className="w-full sm:w-auto" disabled={!available.length} onClick={start}>Start practice</Button>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <QuickCard icon="retry" title="Review incorrect" desc={`${stats?.wrongIds.length ?? 0} question${stats?.wrongIds.length === 1 ? '' : 's'} to retry`} disabled={!stats?.wrongIds.length} onClick={() => startList(stats!.wrongIds, 'Review: incorrectly answered')} />
        <QuickCard icon="bookmark" title="Bookmarked" desc={`${bookmarks?.length ?? 0} saved question${bookmarks?.length === 1 ? '' : 's'}`} disabled={!bookmarks?.length} onClick={() => startList(bookmarks!.map((b) => b.questionId), 'Bookmarked questions')} />
        <QuickCard icon="star" title={isWeekend ? "It's the weekend! Optional challenge" : 'Weekend challenge'} desc="30 mixed questions from your subjects – optional, anytime" highlight={isWeekend} onClick={weekendChallenge} />
      </div>

      <Card>
        <SectionTitle>Study by syllabus</SectionTitle>
        <p className="mb-3 text-sm text-slate-500">Browse topics, practise them one by one and mark them completed or mastered.</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {profile.subjects.map((s) => {
            const c = stats?.coverage.find((x) => x.subject === s);
            return (
              <button key={s} onClick={() => go(`practice/syllabus/${s}`)} className="rounded-xl border border-slate-200 p-3 text-left hover:border-navy-400">
                <div className="flex items-center justify-between text-sm"><span className="font-medium text-navy-800">{s}</span><span className="text-slate-500">{c ? `${c.done}/${c.total}` : ''}</span></div>
                <Progress value={c?.pct ?? 0} className="mt-2" />
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <SectionTitle>Frequently tested topics</SectionTitle>
        <div className="mb-3 flex flex-wrap gap-2">{profile.subjects.map((s) => <Pill key={s} active={s === freqSubject} onClick={() => setFreqSubject(s)}>{s}</Pill>)}</div>
        {!freq || freq.verifiedCount === 0 ? (
          <Empty title="No verified past questions for this subject yet">
            Frequency analysis only uses <b>verified</b> JAMB past questions with their examination years, so it never guesses. Once your administrator imports verified past questions, the analysis appears here.
          </Empty>
        ) : (
          <>
            <p className="mb-3 text-xs text-slate-500">Based on {freq.verifiedCount} verified questions from {freq.years.length} examination year{freq.years.length > 1 ? 's' : ''} ({freq.years[0]}–{freq.years[freq.years.length - 1]}).</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-left text-xs uppercase text-slate-500"><th className="py-2">Topic</th><th>Frequency</th><th className="text-right">Questions</th><th className="text-right">Years</th></tr></thead>
                <tbody>
                  {freq.rows.map((r) => (
                    <tr key={r.topic} className="border-t border-slate-100">
                      <td className="py-2 pr-2"><button className="text-left font-medium text-navy-800 hover:underline" onClick={() => go(`practice/s/${freqSubject}/${r.topic}`)}>{r.topic}</button></td>
                      <td><FreqBadge level={r.level} /></td>
                      <td className="text-right">{r.count}</td>
                      <td className="text-right">{r.years}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        <p className="mt-3 text-xs text-slate-500">Past frequency does not guarantee that a topic will appear in a future examination. Cover the complete syllabus, and use this list to help prioritise.</p>
      </Card>
    </div>
  );
}

function FreqBadge({ level }: { level: string }) {
  const tone = level === 'Very High' ? 'bg-navy-800 text-white' : level === 'High' ? 'bg-navy-100 text-navy-800' : level === 'Moderate' ? 'bg-slate-100 text-slate-700' : 'bg-white text-slate-500 border border-slate-200';
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tone}`}>{level}</span>;
}

function QuickCard({ icon, title, desc, onClick, disabled, highlight }: { icon: string; title: string; desc: string; onClick: () => void; disabled?: boolean; highlight?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition disabled:opacity-50 ${highlight ? 'border-accent-500 bg-accent-50' : 'border-slate-200 bg-white hover:border-navy-400'}`}>
      <span className="rounded-xl bg-navy-50 p-2 text-navy-800"><Icon name={icon} /></span>
      <span><span className="block text-sm font-semibold text-navy-800">{title}</span><span className="block text-xs text-slate-500">{desc}</span></span>
    </button>
  );
}

function SyllabusView({ subject }: { subject: string }) {
  const { profile } = useApp();
  const topics = useLiveQuery(() => db.syllabus.where('subject').equals(subject).sortBy('order'), [subject]);
  const questions = useLiveQuery(() => db.questions.where('subject').equals(subject).toArray(), [subject]);
  const notes = useLiveQuery(() => db.notes.where('subject').equals(subject).toArray(), [subject]);
  const progress = useLiveQuery(() => db.topicProgress.where('profileId').equals(profile.id).filter((p) => p.subject === subject).toArray(), [profile.id, subject]);
  const attempts = useLiveQuery(() => db.attempts.where('profileId').equals(profile.id).filter((a) => a.subject === subject).toArray(), [profile.id, subject]);
  const [open, setOpen] = useState<string | null>(null);
  if (!topics) return null;

  const status = new Map(progress?.map((p) => [p.topic, p.status]));
  const sections = [...new Set(topics.map((t) => t.section))];
  const done = topics.filter((t) => status.has(t.topic)).length;
  const hasObjectives = topics.some((t) => t.objectives.length);

  const setStatus = async (topic: string, s: TopicProgress['status'] | null) => {
    const key: [string, string, string] = [profile.id, subject, topic];
    if (s === null) await db.topicProgress.delete(key);
    else await db.topicProgress.put({ profileId: profile.id, subject, topic, status: s, at: Date.now() });
  };

  return (
    <div className="space-y-5">
      <button onClick={() => go('practice')} className="flex items-center gap-1 text-sm font-medium text-navy-700"><Icon name="left" className="h-4 w-4" /> Practice</button>
      <PageTitle title={`${subject} syllabus`} subtitle={`${done} of ${topics.length} topics completed`} />
      <Progress value={topics.length ? (done / topics.length) * 100 : 0} />
      {!hasObjectives && <p className="text-xs text-slate-500">Topic outline follows the sections of the JAMB UTME syllabus. Detailed learning objectives appear here once the official syllabus is imported from the JAMB IBASS portal.</p>}
      {topics.length === 0 && <Empty title="No syllabus content for this subject yet">Your administrator can import it from the Admin page.</Empty>}
      {sections.map((sec) => (
        <div key={sec}>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">{sec}</h2>
          <div className="space-y-2">
            {topics.filter((t) => t.section === sec).map((t) => {
              const qs = questions?.filter((q) => q.topic === t.topic) ?? [];
              const at = attempts?.filter((a) => a.topic === t.topic) ?? [];
              const pct = at.length ? Math.round((at.filter((a) => a.correct).length / at.length) * 100) : null;
              const st = status.get(t.topic);
              const tNotes = notes?.filter((n) => n.topic === t.topic) ?? [];
              const isOpen = open === t.topic;
              return (
                <Card key={t.id} className="!p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <button className="flex-1 text-left" onClick={() => setOpen(isOpen ? null : t.topic)} aria-expanded={isOpen}>
                      <div className="flex items-center gap-2 font-medium text-navy-800">
                        {st && <span className={`flex h-5 w-5 items-center justify-center rounded-full ${st === 'mastered' ? 'bg-accent-600' : 'bg-navy-700'} text-white`}><Icon name={st === 'mastered' ? 'star' : 'check'} className="h-3 w-3" /></span>}
                        {t.topic}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">{qs.length} questions{pct !== null ? ` · ${pct}% correct (${at.length} answered)` : ''}{st ? ` · ${st === 'mastered' ? 'Mastered' : 'Completed'}` : ''}</div>
                    </button>
                    <Button size="sm" variant="outline" disabled={!qs.length} onClick={() => startPractice(profile.id, qs, `${subject}: ${t.topic}`, 10)}>Practise</Button>
                  </div>
                  {isOpen && (
                    <div className="mt-3 space-y-3 border-t border-slate-100 pt-3 text-sm">
                      {t.subtopics.length > 0 && <div><div className="mb-1 text-xs font-semibold uppercase text-slate-500">Subtopics</div><div className="flex flex-wrap gap-1.5">{t.subtopics.map((s) => <span key={s} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">{s}</span>)}</div></div>}
                      {t.objectives.length > 0 && <div><div className="mb-1 text-xs font-semibold uppercase text-slate-500">Objectives – candidates should be able to:</div><ul className="list-disc space-y-0.5 pl-5 text-slate-700">{t.objectives.map((o) => <li key={o}>{o}</li>)}</ul></div>}
                      {tNotes.map((n) => <div key={n.id} className="rounded-xl bg-slate-50 p-3"><div className="mb-1 font-medium text-navy-800">{n.title}</div><RichText as="div" text={n.content} className="text-slate-700" /></div>)}
                      <div className="flex flex-wrap gap-2">
                        <Button size="sm" variant={st === 'completed' ? 'primary' : 'outline'} onClick={() => setStatus(t.topic, st === 'completed' ? null : 'completed')}><Icon name="check" className="h-4 w-4" /> {st === 'completed' ? 'Completed' : 'Mark completed'}</Button>
                        <Button size="sm" variant={st === 'mastered' ? 'accent' : 'outline'} onClick={() => setStatus(t.topic, st === 'mastered' ? null : 'mastered')}><Icon name="star" className="h-4 w-4" /> {st === 'mastered' ? 'Mastered' : 'Mark mastered'}</Button>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
