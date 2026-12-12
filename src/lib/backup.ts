import { db } from '../db';

export const BACKUP_APP = 'jamb-prep';
export const STUDENT_TABLES = ['profiles', 'attempts', 'sessions', 'bookmarks', 'topicProgress'] as const;
export const CONTENT_TABLES = ['questions', 'syllabus', 'notes'] as const;

export async function dump(tables: readonly string[]) {
  const data: Record<string, unknown[]> = {};
  for (const t of tables) data[t] = await db.table(t).toArray();
  return JSON.stringify({ app: BACKUP_APP, kind: tables.length > 5 ? 'full' : 'students', exportedAt: new Date().toISOString(), data });
}

export const stamp = () => new Date().toISOString().slice(0, 10);

/** Reads a backup file's text and keeps only the allowed tables. Throws a friendly error otherwise. */
export function parseBackup(text: string, allowed: readonly string[]): Record<string, unknown[]> {
  let parsed: any;
  try { parsed = JSON.parse(text); } catch { throw new Error('This is not a JAMB Prep backup file.'); }
  if (parsed?.app !== BACKUP_APP || typeof parsed.data !== 'object') throw new Error('This is not a JAMB Prep backup file.');
  const data: Record<string, unknown[]> = {};
  for (const [k, v] of Object.entries(parsed.data)) if (allowed.includes(k) && Array.isArray(v)) data[k] = v as unknown[];
  if (!Object.keys(data).length) throw new Error('The backup contains no student records.');
  return data;
}

/** Replaces the given tables on this device with the backup's contents. */
export async function restoreTables(data: Record<string, unknown[]>) {
  const tables = Object.keys(data);
  await db.transaction('rw', tables.map((t) => db.table(t)), async () => {
    for (const t of tables) { await db.table(t).clear(); await db.table(t).bulkPut(data[t]); }
  });
}
