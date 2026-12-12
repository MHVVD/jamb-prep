import { db, uid } from '../db';
import type { Letter, Profile, ProfileId, Question, Session } from '../types';
import { mockDistribution, mockMinutes, pickQuestions, practiceMinutes, scoreSession } from './exam';
import { go } from './router';

async function seenCounts(profileId: ProfileId) {
  const m = new Map<string, number>();
  await db.attempts.where('profileId').equals(profileId).each((a) => m.set(a.questionId, (m.get(a.questionId) ?? 0) + 1));
  return m;
}

export async function startPractice(profileId: ProfileId, questions: Question[], title: string, count?: number, timed = false) {
  const chosen = count ? pickQuestions(questions, count, await seenCounts(profileId)) : questions;
  if (!chosen.length) return;
  const now = Date.now();
  const durationSec = timed ? practiceMinutes(chosen.length) * 60 : 0;
  const s: Session = {
    id: uid(), profileId, kind: 'practice', title,
    subjects: [...new Set(chosen.map((q) => q.subject))],
    questionIds: chosen.map((q) => q.id), answers: {}, flags: [], current: 0,
    startedAt: now, durationSec, endsAt: timed ? now + durationSec * 1000 : null, finishedAt: null, status: 'in-progress'
  };
  await db.sessions.put(s);
  go(`session/${s.id}`);
}

export interface MockPlan { subject: string; wanted: number; available: number }

export async function planMock(profile: Profile, total: number): Promise<MockPlan[]> {
  const dist = mockDistribution(profile.subjects, total);
  return Promise.all(profile.subjects.map(async (s) => ({ subject: s, wanted: dist[s] ?? 0, available: await db.questions.where('subject').equals(s).count() })));
}

export async function startMock(profile: Profile, total: number) {
  const plan = await planMock(profile, total);
  const seen = await seenCounts(profile.id);
  const ids: string[] = [];
  for (const p of plan) {
    const pool = await db.questions.where('subject').equals(p.subject).toArray();
    ids.push(...pickQuestions(pool, p.wanted, seen).map((q) => q.id));
  }
  if (!ids.length) return;
  const minutes = mockMinutes(total);
  const now = Date.now();
  const s: Session = {
    id: uid(), profileId: profile.id, kind: 'mock',
    title: total === 180 ? 'Full UTME Mock (180 questions)' : `Short Mock (${ids.length} questions)`,
    subjects: profile.subjects, questionIds: ids, answers: {}, flags: [], current: 0,
    startedAt: now, durationSec: minutes * 60, endsAt: now + minutes * 60_000, finishedAt: null, status: 'in-progress'
  };
  await db.sessions.put(s);
  go(`session/${s.id}`);
}

/** Practice: record an attempt the moment an answer is chosen (immediate feedback). */
export async function recordPracticeAnswer(s: Session, q: Question, letter: Letter) {
  await db.transaction('rw', db.sessions, db.attempts, async () => {
    const fresh = await db.sessions.get(s.id);
    if (!fresh || fresh.answers[q.id]) return;
    fresh.answers[q.id] = letter;
    await db.sessions.put(fresh);
    await db.attempts.add({ profileId: s.profileId, questionId: q.id, subject: q.subject, topic: q.topic, selected: letter, correct: letter === q.answer, mode: 'practice', sessionId: s.id, at: Date.now() });
  });
}

export async function finishSession(id: string): Promise<Session | undefined> {
  return db.transaction('rw', db.sessions, db.attempts, db.questions, async () => {
    const s = await db.sessions.get(id);
    if (!s || s.status === 'done') return s;
    const qs = new Map((await db.questions.bulkGet(s.questionIds)).filter(Boolean).map((q) => [q!.id, q!]));
    // a mock that ran out of time is stamped at its deadline, not when the app was reopened
    const finishedAt = s.endsAt ? Math.min(Date.now(), s.endsAt) : Date.now();
    s.result = scoreSession(s, qs, finishedAt);
    s.status = 'done';
    s.finishedAt = finishedAt;
    if (s.kind === 'mock') {
      const rows = s.questionIds.filter((qid) => s.answers[qid] && qs.get(qid)).map((qid) => {
        const q = qs.get(qid)!;
        return { profileId: s.profileId, questionId: qid, subject: q.subject, topic: q.topic, selected: s.answers[qid]!, correct: s.answers[qid] === q.answer, mode: 'mock' as const, sessionId: s.id, at: finishedAt };
      });
      await db.attempts.bulkAdd(rows);
    }
    await db.sessions.put(s);
    return s;
  });
}

export async function toggleBookmark(profileId: ProfileId, questionId: string) {
  const key: [string, string] = [profileId, questionId];
  if (await db.bookmarks.get(key)) await db.bookmarks.delete(key);
  else await db.bookmarks.put({ profileId, questionId, at: Date.now() });
}
