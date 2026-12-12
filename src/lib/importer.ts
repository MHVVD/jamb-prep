import type { Difficulty, Letter, Note, Question, SourceType, SyllabusTopic } from '../types';
import { SUBJECTS } from '../data/syllabus';
import { questionHash } from './hash';

/** RFC-4180-ish CSV parser (quotes, escaped quotes, newlines inside quotes). */
export function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], field = '', q = false;
  const t = text.replace(/^﻿/, '');
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) {
      if (c === '"') { if (t[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && t[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((f) => f.trim() !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((f) => f.trim() !== '')) rows.push(row);
  return rows;
}

export function toCSV(rows: (string | number | null | undefined)[][]): string {
  return rows.map((r) => r.map((v) => {
    const s = v == null ? '' : String(v);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }).join(',')).join('\n');
}

export const CSV_HEADERS = ['subject', 'topic', 'subtopic', 'year', 'question', 'option_a', 'option_b', 'option_c', 'option_d', 'answer', 'explanation', 'difficulty', 'source', 'passage', 'image'];

const SOURCE_ALIASES: Record<string, SourceType> = {
  verified: 'verified', 'verified jamb past question': 'verified', 'past question': 'verified', past: 'verified',
  'jamb-style': 'jamb-style', 'jamb style': 'jamb-style', practice: 'jamb-style', 'jamb-style practice question': 'jamb-style',
  syllabus: 'syllabus', 'syllabus-based': 'syllabus', revision: 'syllabus', 'syllabus-based revision question': 'syllabus'
};

export interface RawQuestion {
  subject?: unknown; topic?: unknown; subtopic?: unknown; year?: unknown; question?: unknown; text?: unknown;
  options?: unknown; option_a?: unknown; option_b?: unknown; option_c?: unknown; option_d?: unknown;
  answer?: unknown; explanation?: unknown; difficulty?: unknown; source?: unknown; passage?: unknown; image?: unknown; table?: unknown; id?: unknown;
}

export interface ImportReport {
  valid: Question[];
  errors: { row: number; message: string }[];
  duplicates: { row: number; text: string }[];
  warnings: { row: number; message: string }[];
}

const str = (v: unknown) => (v == null ? '' : String(v).trim());

function canonicalSubject(s: string): string | null {
  const low = s.toLowerCase();
  const alias: Record<string, string> = { english: 'Use of English', 'english language': 'Use of English', maths: 'Mathematics', literature: 'Literature in English', crs: 'Christian Religious Studies', irs: 'Islamic Studies', accounting: 'Principles of Accounts', 'agric': 'Agricultural Science' };
  if (alias[low]) return alias[low];
  return SUBJECTS.find((x) => x.toLowerCase() === low) ?? null;
}

export function rowsFromCSV(text: string): RawQuestion[] {
  const rows = parseCSV(text);
  if (!rows.length) return [];
  const header = rows[0].map((h) => h.trim().toLowerCase().replace(/\s+/g, '_'));
  return rows.slice(1).map((r) => {
    const o: Record<string, string> = {};
    header.forEach((h, i) => (o[h] = r[i] ?? ''));
    return o as RawQuestion;
  });
}

export function rowsFromJSON(text: string): RawQuestion[] {
  const data = JSON.parse(text);
  const arr = Array.isArray(data) ? data : Array.isArray(data?.questions) ? data.questions : null;
  if (!arr) throw new Error('JSON must be an array of questions or an object with a "questions" array.');
  return arr;
}

/**
 * Validate raw rows. `existingHashes` lets us reject duplicates already in the bank.
 * Rules that protect integrity:
 *  - only VERIFIED questions may carry an examination year (no false years on generated questions);
 *  - VERIFIED questions MUST carry a plausible year.
 */
export function validateQuestions(raw: RawQuestion[], existingHashes: Set<string>, knownTopics: Set<string>): ImportReport {
  const report: ImportReport = { valid: [], errors: [], duplicates: [], warnings: [] };
  const seen = new Set<string>();
  const thisYear = new Date().getFullYear();
  raw.forEach((r, i) => {
    const row = i + 1;
    const errs: string[] = [];
    const subject = canonicalSubject(str(r.subject));
    if (!subject) errs.push(`unknown subject "${str(r.subject)}"`);
    const topic = str(r.topic);
    if (!topic) errs.push('topic is required');
    const text = str(r.question ?? r.text);
    if (!text) errs.push('question text is required');
    let opts: Record<Letter, string>;
    if (r.options && typeof r.options === 'object') {
      const o = r.options as Record<string, unknown>;
      opts = Array.isArray(o) ? { A: str(o[0]), B: str(o[1]), C: str(o[2]), D: str(o[3]) } : { A: str(o.A ?? o.a), B: str(o.B ?? o.b), C: str(o.C ?? o.c), D: str(o.D ?? o.d) };
    } else opts = { A: str(r.option_a), B: str(r.option_b), C: str(r.option_c), D: str(r.option_d) };
    (['A', 'B', 'C', 'D'] as Letter[]).forEach((k) => { if (!opts[k]) errs.push(`option ${k} is required`); });
    const vals = Object.values(opts).map((v) => v.toLowerCase());
    if (vals.every(Boolean) && new Set(vals).size < 4) errs.push('options must all be different');
    const answer = str(r.answer).toUpperCase() as Letter;
    if (!['A', 'B', 'C', 'D'].includes(answer)) errs.push('answer must be A, B, C or D');
    const explanation = str(r.explanation);
    if (!explanation) errs.push('explanation is required');
    const sourceRaw = str(r.source).toLowerCase();
    const source = SOURCE_ALIASES[sourceRaw];
    if (!source) errs.push(`source must be "verified", "jamb-style" or "syllabus" (got "${str(r.source)}")`);
    const yStr = str(r.year);
    const year = yStr ? Number(yStr) : null;
    if (yStr && (!Number.isInteger(year) || year! < 1978 || year! > thisYear)) errs.push(`invalid year "${yStr}"`);
    if (source === 'verified' && !year) errs.push('verified past questions must include the examination year');
    if (source && source !== 'verified' && year) errs.push('only verified past questions may carry an examination year');
    const diffRaw = str(r.difficulty).toLowerCase();
    const difficulty: Difficulty = (['easy', 'medium', 'hard'].includes(diffRaw) ? diffRaw : 'medium') as Difficulty;
    if (errs.length) { report.errors.push({ row, message: errs.join('; ') }); return; }

    const hash = questionHash(subject!, text, opts);
    if (existingHashes.has(hash) || seen.has(hash)) { report.duplicates.push({ row, text: text.slice(0, 80) }); return; }
    seen.add(hash);
    if (!knownTopics.has(subject + '::' + topic)) report.warnings.push({ row, message: `topic "${topic}" is not in the ${subject} syllabus outline` });
    let table: string[][] | undefined;
    if (Array.isArray(r.table)) table = (r.table as unknown[]).map((row) => (Array.isArray(row) ? row.map(str) : [str(row)]));
    report.valid.push({
      id: str(r.id) || 'imp-' + hash + '-' + Math.random().toString(36).slice(2, 6),
      subject: subject!, topic, subtopic: str(r.subtopic) || topic, year: source === 'verified' ? year : null,
      text, options: opts, answer, explanation, difficulty, source: source!,
      passage: str(r.passage) || undefined, image: str(r.image) || undefined, table, hash
    });
  });
  return report;
}

export function parseSyllabus(text: string): SyllabusTopic[] {
  const data = JSON.parse(text);
  const arr = Array.isArray(data) ? data : data?.topics;
  if (!Array.isArray(arr)) throw new Error('Syllabus JSON must be an array of topics or {"topics": [...]}.');
  return arr.map((t: Record<string, unknown>, i: number) => {
    const subject = canonicalSubject(str(t.subject));
    const topic = str(t.topic);
    if (!subject || !topic) throw new Error(`Topic ${i + 1}: subject and topic are required.`);
    const list = (v: unknown) => (Array.isArray(v) ? v.map(str).filter(Boolean) : str(v) ? str(v).split(';').map((x) => x.trim()) : []);
    return { id: `${subject}::${topic}`, subject, section: str(t.section) || 'General', topic, subtopics: list(t.subtopics), objectives: list(t.objectives), order: Number(t.order ?? i), builtIn: false };
  });
}

export function parseNotes(text: string): Note[] {
  const data = JSON.parse(text);
  const arr = Array.isArray(data) ? data : data?.notes;
  if (!Array.isArray(arr)) throw new Error('Notes JSON must be an array or {"notes": [...]}.');
  return arr.map((n: Record<string, unknown>, i: number) => {
    const subject = canonicalSubject(str(n.subject));
    if (!subject || !str(n.topic) || !str(n.content)) throw new Error(`Note ${i + 1}: subject, topic and content are required.`);
    return { id: str(n.id) || `${subject}::${str(n.topic)}::${i}`, subject, topic: str(n.topic), title: str(n.title) || str(n.topic), content: str(n.content) };
  });
}
