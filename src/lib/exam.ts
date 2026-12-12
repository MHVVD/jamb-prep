import type { Letter, Question, Session, SessionResult, SubjectScore } from '../types';
import { ENGLISH } from '../data/syllabus';

export const FULL_MOCK = { total: 180, minutes: 120 };
/** The real UTME pace: 120 minutes for 180 questions = 40 seconds a question. */
export const SECONDS_PER_QUESTION = (FULL_MOCK.minutes * 60) / FULL_MOCK.total;
/** Minutes for a timed practice of n questions at the real pace (at least 1). */
export function practiceMinutes(n: number): number {
  return Math.max(1, Math.ceil((n * SECONDS_PER_QUESTION) / 60));
}
export const SHORT_MOCKS = [20, 40, 60, 100];

/**
 * UTME structure: Use of English 60 questions, the other three subjects 40 each.
 * Shorter mocks keep the same proportions (English ≈ one third).
 */
export function mockDistribution(subjects: string[], total: number): Record<string, number> {
  const out: Record<string, number> = {};
  const others = subjects.filter((s) => s !== ENGLISH);
  if (total === FULL_MOCK.total) {
    out[ENGLISH] = 60;
    others.forEach((s) => (out[s] = 40));
    return out;
  }
  const eng = Math.round(total / 3);
  out[ENGLISH] = eng;
  const rest = total - eng;
  others.forEach((s, i) => (out[s] = Math.floor(rest / others.length) + (i < rest % others.length ? 1 : 0)));
  return out;
}

export function mockMinutes(total: number): number {
  return total === FULL_MOCK.total ? FULL_MOCK.minutes : Math.max(10, Math.round((FULL_MOCK.minutes * total) / FULL_MOCK.total));
}

export function shuffle<T>(arr: T[], rnd: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Pick `count` questions, favouring ones the student has seen least.
 * Comprehension questions sharing a passage are kept together and in order.
 */
export function pickQuestions(pool: Question[], count: number, seenCount: Map<string, number> = new Map()): Question[] {
  const ranked = shuffle(pool).sort((a, b) => (seenCount.get(a.id) ?? 0) - (seenCount.get(b.id) ?? 0));
  const chosen = ranked.slice(0, Math.min(count, ranked.length));
  const withPassage = chosen.filter((q) => q.passage).sort((a, b) => a.id.localeCompare(b.id));
  const plain = chosen.filter((q) => !q.passage);
  return [...withPassage, ...plain];
}

export function scoreSession(session: Session, questions: Map<string, Question>, finishedAt: number): SessionResult {
  const per = new Map<string, SubjectScore>();
  let correct = 0, wrong = 0, unanswered = 0;
  for (const id of session.questionIds) {
    const q = questions.get(id);
    if (!q) continue;
    const s = per.get(q.subject) ?? { subject: q.subject, total: 0, correct: 0, wrong: 0, unanswered: 0, score: 0 };
    s.total++;
    const a: Letter | null = session.answers[id] ?? null;
    if (a === null) { s.unanswered++; unanswered++; }
    else if (a === q.answer) { s.correct++; correct++; }
    else { s.wrong++; wrong++; }
    per.set(q.subject, s);
  }
  // Each UTME subject is marked out of 100 (English: 60 questions → 100 marks; others: 40 → 100).
  const subjects = [...per.values()].map((s) => ({ ...s, score: s.total ? Math.round((s.correct / s.total) * 100) : 0 }));
  subjects.sort((a, b) => (a.subject === ENGLISH ? -1 : b.subject === ENGLISH ? 1 : session.subjects.indexOf(a.subject) - session.subjects.indexOf(b.subject)));
  const total = correct + wrong + unanswered;
  const result: SessionResult = {
    correct, wrong, unanswered, total,
    percent: total ? Math.round((correct / total) * 100) : 0,
    subjects,
    timeTakenSec: Math.max(0, Math.round((finishedAt - session.startedAt) / 1000))
  };
  if (session.kind === 'mock') result.utmeScore = subjects.reduce((sum, s) => sum + s.score, 0);
  return result;
}

export function fmtDuration(sec: number): string {
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h ? `${h}h ${m}m` : m ? `${m}m ${s}s` : `${s}s`;
}

export function fmtClock(sec: number): string {
  const s = Math.max(0, sec);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h ? `${h}:${pad(m)}:${pad(ss)}` : `${pad(m)}:${pad(ss)}`;
}
