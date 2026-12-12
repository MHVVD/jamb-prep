import type { Attempt, Profile, Question, Session, SyllabusTopic, TopicProgress } from '../types';

export interface Acc { attempted: number; correct: number; pct: number }
const acc = (attempted: number, correct: number): Acc => ({ attempted, correct, pct: attempted ? Math.round((correct / attempted) * 100) : 0 });

export function startOfWeek(d = new Date()): number {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  const day = (x.getDay() + 6) % 7; // Monday = 0
  x.setDate(x.getDate() - day);
  return x.getTime();
}

export function dayKey(t: number): string {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function computeStats(profile: Profile, attempts: Attempt[], sessions: Session[], syllabus: SyllabusTopic[], progress: TopicProgress[]) {
  const practice = attempts.filter((a) => a.mode === 'practice');
  const bySubject = new Map<string, { a: number; c: number }>();
  const byTopic = new Map<string, { subject: string; topic: string; a: number; c: number }>();
  for (const t of attempts) {
    const s = bySubject.get(t.subject) ?? { a: 0, c: 0 };
    s.a++; if (t.correct) s.c++;
    bySubject.set(t.subject, s);
    const k = t.subject + '::' + t.topic;
    const tp = byTopic.get(k) ?? { subject: t.subject, topic: t.topic, a: 0, c: 0 };
    tp.a++; if (t.correct) tp.c++;
    byTopic.set(k, tp);
  }
  const subjects = profile.subjects.map((s) => ({ subject: s, ...acc(bySubject.get(s)?.a ?? 0, bySubject.get(s)?.c ?? 0) }));
  const ranked = subjects.filter((s) => s.attempted >= 5).sort((a, b) => b.pct - a.pct);
  const topics = [...byTopic.values()].map((t) => ({ subject: t.subject, topic: t.topic, ...acc(t.a, t.c) }));
  const weakTopics = topics.filter((t) => t.attempted >= 3 && t.pct < 60 && profile.subjects.includes(t.subject)).sort((a, b) => a.pct - b.pct || b.attempted - a.attempted);

  const mocks = sessions.filter((s) => s.kind === 'mock' && s.status === 'done' && s.result).sort((a, b) => (a.finishedAt ?? 0) - (b.finishedAt ?? 0));
  const practices = sessions.filter((s) => s.kind === 'practice' && s.status === 'done' && s.result).sort((a, b) => (a.finishedAt ?? 0) - (b.finishedAt ?? 0));

  // syllabus coverage for this student's subjects
  const mine = syllabus.filter((t) => profile.subjects.includes(t.subject));
  const prog = new Map(progress.map((p) => [p.subject + '::' + p.topic, p.status]));
  const coverage = profile.subjects.map((s) => {
    const ts = mine.filter((t) => t.subject === s);
    const done = ts.filter((t) => prog.has(s + '::' + t.topic)).length;
    const mastered = ts.filter((t) => prog.get(s + '::' + t.topic) === 'mastered').length;
    return { subject: s, total: ts.length, done, mastered, pct: ts.length ? Math.round((done / ts.length) * 100) : 0 };
  });
  const covTotal = coverage.reduce((a, c) => a + c.total, 0);
  const covDone = coverage.reduce((a, c) => a + c.done, 0);

  // latest result per question → wrong list
  const latest = new Map<string, Attempt>();
  for (const t of attempts) { const p = latest.get(t.questionId); if (!p || p.at <= t.at) latest.set(t.questionId, t); }
  const wrongIds = [...latest.values()].filter((t) => !t.correct).map((t) => t.questionId);

  const weekStart = startOfWeek();
  const thisWeek = attempts.filter((a) => a.at >= weekStart).length;

  const recentSubjects: string[] = [];
  for (const t of [...attempts].sort((a, b) => b.at - a.at)) {
    if (!recentSubjects.includes(t.subject)) recentSubjects.push(t.subject);
    if (recentSubjects.length >= 3) break;
  }

  // Recommendations – only from recorded answers.
  const recommendations: string[] = [];
  for (const s of subjects) {
    if (s.attempted < 10) continue;
    const weak = weakTopics.filter((t) => t.subject === s.subject).slice(0, 2).map((t) => t.topic);
    if (s.pct < 50) {
      recommendations.push(`You scored ${s.pct}% in ${s.subject}. ${weak.length ? `Consider revising ${weak.join(' and ')} before your next mock examination.` : 'Consider a topic-by-topic revision before your next mock examination.'}`);
    } else if (s.pct < 70 && weak.length) {
      recommendations.push(`You are doing fairly well in ${s.subject} (${s.pct}%). Revising ${weak.join(' and ')} could lift your score further.`);
    } else if (s.pct >= 70) {
      recommendations.push(`Great work in ${s.subject} (${s.pct}%). Keep it fresh with a mixed practice session now and then.`);
    }
  }

  return {
    totalAttempted: attempts.length,
    practiceAttempted: practice.length,
    practiceAccuracy: acc(practice.length, practice.filter((p) => p.correct).length),
    overall: acc(attempts.length, attempts.filter((p) => p.correct).length),
    subjects,
    strongest: ranked.slice(0, 1),
    weakest: ranked.length > 1 ? ranked.slice(-1) : [],
    topics,
    weakTopics,
    mocks,
    practices,
    coverage,
    coveragePct: covTotal ? Math.round((covDone / covTotal) * 100) : 0,
    wrongIds,
    thisWeek,
    recentSubjects,
    recommendations
  };
}

export type Stats = ReturnType<typeof computeStats>;

/** Topic frequency from VERIFIED past questions only. */
export function topicFrequency(questions: Question[], subject: string) {
  const verified = questions.filter((q) => q.subject === subject && q.source === 'verified' && q.year);
  const map = new Map<string, { topic: string; count: number; years: Set<number> }>();
  for (const q of verified) {
    const m = map.get(q.topic) ?? { topic: q.topic, count: 0, years: new Set<number>() };
    m.count++;
    m.years.add(q.year!);
    map.set(q.topic, m);
  }
  const allYears = new Set(verified.map((q) => q.year!));
  const rows = [...map.values()].map((m) => {
    const yearShare = allYears.size ? m.years.size / allYears.size : 0;
    const level = yearShare >= 0.75 ? 'Very High' : yearShare >= 0.5 ? 'High' : yearShare >= 0.25 ? 'Moderate' : 'Low';
    return { topic: m.topic, count: m.count, years: m.years.size, level };
  }).sort((a, b) => b.years - a.years || b.count - a.count);
  return { rows, verifiedCount: verified.length, years: [...allYears].sort() };
}
