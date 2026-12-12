import Dexie, { type Table } from 'dexie';
import type { Attempt, Bookmark, Note, Profile, ProfileId, Question, Session, Setting, SyllabusTopic, TopicProgress } from './types';
import { BANK_VERSION, buildBuiltInBank } from './data/bank';
import { builtInSyllabus, ENGLISH } from './data/syllabus';

export class JambDB extends Dexie {
  profiles!: Table<Profile, string>;
  questions!: Table<Question, string>;
  syllabus!: Table<SyllabusTopic, string>;
  notes!: Table<Note, string>;
  attempts!: Table<Attempt, number>;
  sessions!: Table<Session, string>;
  bookmarks!: Table<Bookmark, [string, string]>;
  topicProgress!: Table<TopicProgress, [string, string, string]>;
  settings!: Table<Setting, string>;

  constructor(name = 'jamb-prep') {
    super(name);
    this.version(1).stores({
      profiles: 'id',
      questions: 'id, subject, [subject+topic], year, source, hash',
      syllabus: 'id, subject',
      notes: 'id, [subject+topic], subject',
      attempts: '++id, profileId, [profileId+questionId], [profileId+at], sessionId',
      sessions: 'id, profileId, [profileId+kind], [profileId+status], status',
      bookmarks: '[profileId+questionId], profileId',
      topicProgress: '[profileId+subject+topic], profileId',
      settings: 'key'
    });
  }
}

export const db = new JambDB();

export const MAX_PROFILES = 12;

/** Adds a student profile on this device and returns its id. */
export async function createProfile(name: string, database: JambDB = db): Promise<ProfileId> {
  const clean = name.trim().replace(/\s+/g, ' ').slice(0, 40);
  if (!clean) throw new Error('Please enter a name.');
  if ((await database.profiles.count()) >= MAX_PROFILES) throw new Error(`This device already has ${MAX_PROFILES} profiles.`);
  const id = `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  await database.profiles.put({
    id, name: clean, university: '', course: '', subjects: [ENGLISH], targetScore: 250, weeklyTarget: 100, setupDone: false
  });
  return id;
}

/** Removes a profile and everything recorded for it on this device. */
export async function deleteProfile(id: ProfileId, database: JambDB = db): Promise<void> {
  await database.transaction('rw', [database.profiles, database.attempts, database.sessions, database.bookmarks, database.topicProgress], async () => {
    await database.attempts.where('profileId').equals(id).delete();
    await database.sessions.where('profileId').equals(id).delete();
    await database.bookmarks.where('profileId').equals(id).delete();
    await database.topicProgress.where('profileId').equals(id).delete();
    await database.profiles.delete(id);
  });
}

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const s = await db.settings.get(key);
  return (s?.value as T) ?? fallback;
}
export async function setSetting(key: string, value: unknown) {
  await db.settings.put({ key, value });
}

/** Seeds built-in questions and the syllabus outline. Safe to call on every start. Students add their own profiles. */
export async function ensureSeed(database: JambDB = db): Promise<void> {
  await database.transaction('rw', [database.questions, database.syllabus, database.settings], async () => {
    const v = ((await database.settings.get('bankVersion'))?.value as number) ?? 0;
    if (v < BANK_VERSION) {
      // respect administrator changes: edited built-ins (builtIn=false) and deleted built-ins are kept as they are
      const edited = new Set((await database.questions.filter((q) => !q.builtIn).primaryKeys()) as string[]);
      const deleted = new Set(((await database.settings.get('deletedBuiltIn'))?.value as string[]) ?? []);
      const bank = buildBuiltInBank().filter((q) => !edited.has(q.id) && !deleted.has(q.id));
      const oldBuiltIn = await database.questions.filter((q) => !!q.builtIn).primaryKeys();
      await database.questions.bulkDelete(oldBuiltIn);
      await database.questions.bulkPut(bank);
      // built-in syllabus never overwrites topics an administrator imported
      const imported = new Set((await database.syllabus.filter((t) => !t.builtIn).primaryKeys()) as string[]);
      await database.syllabus.bulkPut(builtInSyllabus().filter((t) => !imported.has(t.id)));
      await database.settings.put({ key: 'bankVersion', value: BANK_VERSION });
    }
  });
}

export async function requestPersistence() {
  try {
    if (navigator.storage?.persist && !(await navigator.storage.persisted())) await navigator.storage.persist();
  } catch {
    /* not supported */
  }
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
