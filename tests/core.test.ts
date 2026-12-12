import 'fake-indexeddb/auto';
import { describe, it, expect } from 'vitest';
import { buildBuiltInBank } from '../src/data/bank';
import { builtInSyllabus } from '../src/data/syllabus';
import { mockDistribution, mockMinutes, scoreSession } from '../src/lib/exam';
import { validateQuestions, rowsFromCSV, parseCSV } from '../src/lib/importer';
import { JambDB, ensureSeed, createProfile, deleteProfile } from '../src/db';
import type { Session } from '../src/types';

const bank = buildBuiltInBank();
const topics = new Set(builtInSyllabus().map((t) => t.id));

describe('built-in bank', () => {
  it('every question is well formed', () => {
    for (const q of bank) {
      expect(topics.has(q.subject + '::' + q.topic), `${q.id} topic ${q.topic}`).toBe(true);
      const vals = Object.values(q.options);
      expect(new Set(vals).size, q.id).toBe(4);
      expect(['A', 'B', 'C', 'D']).toContain(q.answer);
      expect(q.year).toBeNull();
      expect(q.source).not.toBe('verified');
      expect(q.explanation.length).toBeGreaterThan(10);
    }
  });
  it('ids and hashes are unique', () => {
    expect(new Set(bank.map((q) => q.id)).size).toBe(bank.length);
    expect(new Set(bank.map((q) => q.hash)).size).toBe(bank.length);
  });
  it('answer positions are balanced', () => {
    const c: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    bank.forEach((q) => c[q.answer]++);
    for (const k of 'ABCD') expect(c[k] / bank.length).toBeGreaterThan(0.2);
  });
  it('is deterministic', () => {
    expect(buildBuiltInBank().map((q) => q.answer + q.id)).toEqual(bank.map((q) => q.answer + q.id));
  });
  it('reports size', () => {
    const per: Record<string, number> = {};
    bank.forEach((q) => (per[q.subject] = (per[q.subject] ?? 0) + 1));
    console.log(bank.length, per);
  });
});

describe('UTME scoring', () => {
  it('full mock distribution is 60/40/40/40 in 120 minutes', () => {
    expect(mockDistribution(['Use of English', 'Mathematics', 'Physics', 'Chemistry'], 180)).toEqual({ 'Use of English': 60, Mathematics: 40, Physics: 40, Chemistry: 40 });
    expect(mockMinutes(180)).toBe(120);
    for (const n of [20, 40, 60, 100]) {
      const d = mockDistribution(['Use of English', 'Mathematics', 'Physics', 'Chemistry'], n);
      expect(Object.values(d).reduce((a, b) => a + b)).toBe(n);
    }
  });
  it('scores each subject out of 100 and totals out of 400', () => {
    const eng = Array.from({ length: 60 }, (_, i) => ({ id: 'e' + i, subject: 'Use of English', answer: 'A' }));
    const mth = Array.from({ length: 40 }, (_, i) => ({ id: 'm' + i, subject: 'Mathematics', answer: 'A' }));
    const qs = new Map([...eng, ...mth].map((q) => [q.id, q as any]));
    const answers: Record<string, any> = {};
    eng.slice(0, 30).forEach((q) => (answers[q.id] = 'A')); // 30/60 → 50
    mth.slice(0, 30).forEach((q) => (answers[q.id] = 'A')); // 30/40 → 75
    mth.slice(30, 35).forEach((q) => (answers[q.id] = 'B'));
    const s: Session = { id: 'x', profileId: 'p-test', kind: 'mock', title: '', subjects: ['Use of English', 'Mathematics'], questionIds: [...qs.keys()], answers, flags: [], current: 0, startedAt: 0, durationSec: 0, endsAt: null, finishedAt: null, status: 'in-progress' };
    const r = scoreSession(s, qs, 60000);
    expect(r.subjects.map((x) => x.score)).toEqual([50, 75]);
    expect(r.utmeScore).toBe(125); // NOT 60/100*400 = 240
    expect(r.wrong).toBe(5);
    expect(r.unanswered).toBe(35);
  });
});

describe('importer', () => {
  const base = { subject: 'Physics', topic: 'Motion', question: 'What is X?', option_a: '1', option_b: '2', option_c: '3', option_d: '4', answer: 'b', explanation: 'Because.' };
  it('accepts valid and rejects false years / duplicates', () => {
    const r = validateQuestions([
      { ...base, source: 'verified', year: '2015' },
      { ...base, source: 'jamb-style', year: '2016', question: 'Other?' },
      { ...base, source: 'verified', question: 'No year?' },
      { ...base, source: 'verified', year: '2015' },
      { ...base, source: 'syllabus', question: 'Same opts', option_d: '1' }
    ], new Set(), topics);
    expect(r.valid.length).toBe(1);
    expect(r.valid[0].answer).toBe('B');
    expect(r.duplicates.length).toBe(1);
    expect(r.errors.map((e) => e.row)).toEqual([2, 3, 5]);
  });
  it('parses CSV with quotes and newlines', () => {
    const rows = parseCSV('a,b\n"x, ""y""","line1\nline2"\n');
    expect(rows).toEqual([['a', 'b'], ['x, "y"', 'line1\nline2']]);
    expect(rowsFromCSV('subject,topic\nPhysics,Motion')[0]).toEqual({ subject: 'Physics', topic: 'Motion' });
  });
});

describe('database seed', () => {
  it('seeds questions and syllabus idempotently, with no built-in profiles', async () => {
    const d = new JambDB('test-' + Math.random());
    await ensureSeed(d);
    await ensureSeed(d);
    expect(await d.profiles.count()).toBe(0);
    expect(await d.questions.count()).toBe(bank.length);
    expect(await d.syllabus.count()).toBe(builtInSyllabus().length);
  });
});

describe('profiles', () => {
  it('adds, names and removes profiles with their records', async () => {
    const d = new JambDB('test-' + Math.random());
    await ensureSeed(d);
    const a = await createProfile('  Ada   Obi ', d);
    const b = await createProfile('Musa', d);
    expect((await d.profiles.get(a))?.name).toBe('Ada Obi');
    expect(await d.profiles.count()).toBe(2);
    await d.bookmarks.put({ profileId: a, questionId: 'q1' } as any);
    await deleteProfile(a, d);
    expect(await d.profiles.get(a)).toBeUndefined();
    expect(await d.bookmarks.where('profileId').equals(a).count()).toBe(0);
    expect(await d.profiles.get(b)).toBeDefined();
    await expect(createProfile('   ', d)).rejects.toThrow();
  });
});

describe('timer pace', () => {
  it('matches the real UTME pace of 40 seconds a question', async () => {
    const { practiceMinutes, SECONDS_PER_QUESTION, mockMinutes } = await import('../src/lib/exam');
    expect(SECONDS_PER_QUESTION).toBe(40);
    expect(practiceMinutes(180)).toBe(120);
    expect(practiceMinutes(20)).toBe(14);
    expect(practiceMinutes(1)).toBe(1);
    expect(mockMinutes(180)).toBe(120);
  });
});
