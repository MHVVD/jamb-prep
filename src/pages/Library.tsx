import { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { useApp } from '../state';
import type { Question, SourceType } from '../types';
import { normalise } from '../lib/hash';
import { startPractice, toggleBookmark } from '../lib/sessions';
import { Button, Card, Empty, Icon, PageTitle, inputCls, sourceLabel } from '../components/ui';
import { Explanation, Options, QuestionBody } from '../components/QuestionView';

export default function Library() {
  const { profile } = useApp();
  const [subject, setSubject] = useState(profile.subjects[0]);
  const [year, setYear] = useState('all');
  const [topic, setTopic] = useState('');
  const [source, setSource] = useState<'' | SourceType>('');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(15);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  const subjectsWithQs = useLiveQuery(async () => {
    const keys = (await db.questions.orderBy('subject').uniqueKeys()) as string[];
    return [...new Set([...profile.subjects, ...keys])];
  }, [profile.subjects.join('|')]);
  const pool = useLiveQuery(() => db.questions.where('subject').equals(subject).toArray(), [subject]);
  const bms = useLiveQuery(async () => new Set((await db.bookmarks.where('profileId').equals(profile.id).toArray()).map((b) => b.questionId)), [profile.id]);

  const years = useMemo(() => [...new Set((pool ?? []).filter((q) => q.year).map((q) => q.year!))].sort((a, b) => b - a), [pool]);
  const yearFiltered = useMemo(() => (pool ?? []).filter((q) => (year === 'all' ? true : year === 'none' ? !q.year : q.year === Number(year))), [pool, year]);
  const topics = useMemo(() => [...new Set(yearFiltered.map((q) => q.topic))].sort(), [yearFiltered]);
  const filtered = useMemo(() => {
    const term = normalise(search);
    return yearFiltered.filter((q) => (!topic || q.topic === topic) && (!source || q.source === source) &&
      (!term || normalise(q.text + ' ' + Object.values(q.options).join(' ') + ' ' + q.topic + ' ' + q.subtopic).includes(term)))
      .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.topic.localeCompare(b.topic));
  }, [yearFiltered, topic, source, search]);
  const counts = useMemo(() => {
    const c = { verified: 0, 'jamb-style': 0, syllabus: 0 } as Record<SourceType, number>;
    (pool ?? []).forEach((q) => c[q.source]++);
    return c;
  }, [pool]);

  const reset = () => setLimit(15);
  const reveal = (id: string) => setRevealed((r) => { const n = new Set(r); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <div className="space-y-5">
      <PageTitle title="Past Questions" subtitle="Browse by subject → examination year → topic. Search, filter and practise." />

      <Card className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <select className={inputCls} value={subject} onChange={(e) => { setSubject(e.target.value); setYear('all'); setTopic(''); reset(); }} aria-label="Subject">
            {subjectsWithQs?.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select className={inputCls} value={year} onChange={(e) => { setYear(e.target.value); setTopic(''); reset(); }} aria-label="Examination year">
            <option value="all">All years</option>
            {years.map((y) => <option key={y} value={y}>{y} (verified)</option>)}
            <option value="none">No exam year (practice questions)</option>
          </select>
          <select className={inputCls} value={topic} onChange={(e) => { setTopic(e.target.value); reset(); }} aria-label="Topic">
            <option value="">All topics</option>
            {topics.map((t) => <option key={t}>{t}</option>)}
          </select>
          <select className={inputCls} value={source} onChange={(e) => { setSource(e.target.value as SourceType | ''); reset(); }} aria-label="Question type">
            <option value="">All question types</option>
            <option value="verified">Verified JAMB past questions ({counts.verified})</option>
            <option value="jamb-style">JAMB-style practice ({counts['jamb-style']})</option>
            <option value="syllabus">Syllabus-based revision ({counts.syllabus})</option>
          </select>
        </div>
        <div className="relative">
          <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input className={`${inputCls} pl-9`} placeholder="Search questions, options or topics…" value={search} onChange={(e) => { setSearch(e.target.value); reset(); }} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm text-slate-500">{filtered.length} question{filtered.length === 1 ? '' : 's'}</span>
          <Button size="sm" disabled={!filtered.length} onClick={() => startPractice(profile.id, filtered, `${subject}${year !== 'all' && year !== 'none' ? ' ' + year : ''}${topic ? ': ' + topic : ''} (library)`, 40)}>Practise these{filtered.length > 40 ? ' (40 at random)' : ''}</Button>
        </div>
      </Card>

      {counts.verified === 0 && (pool?.length ?? 0) > 0 && (
        <p className="rounded-xl border border-navy-100 bg-navy-50 p-3 text-xs text-navy-800">
          No verified JAMB past questions have been imported for {subject} yet. The questions below are <b>{sourceLabel('jamb-style')}</b> and <b>{sourceLabel('syllabus')}</b> questions written for this app – they are not official JAMB questions and carry no examination year. Verified past questions can be added by the administrator.
        </p>
      )}

      {pool && pool.length === 0 && <Empty title={`No questions for ${subject} yet`}>The administrator can import a question bank from the Admin page.</Empty>}

      <div className="space-y-3">
        {filtered.slice(0, limit).map((q: Question) => {
          const open = revealed.has(q.id);
          return (
            <Card key={q.id}>
              <div className="mb-1 flex justify-end">
                <button onClick={() => toggleBookmark(profile.id, q.id)} className="text-navy-800" aria-label={bms?.has(q.id) ? 'Remove bookmark' : 'Bookmark'} aria-pressed={!!bms?.has(q.id)}><Icon name="bookmark" filled={!!bms?.has(q.id)} /></button>
              </div>
              <QuestionBody q={q} />
              <Options q={q} selected={null} reveal={open} disabled />
              {open && <Explanation q={q} selected={q.answer} />}
              <Button size="sm" variant="ghost" className="mt-2" onClick={() => reveal(q.id)}>{open ? 'Hide answer' : 'Show answer & explanation'}</Button>
            </Card>
          );
        })}
        {filtered.length > limit && <Button variant="outline" className="w-full" onClick={() => setLimit(limit + 15)}>Show more ({filtered.length - limit} remaining)</Button>}
      </div>
    </div>
  );
}
