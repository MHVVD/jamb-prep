import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import type { Profile } from '../types';
import { computeStats } from './stats';

export function useStats(profile: Profile) {
  return useLiveQuery(async () => {
    const [attempts, sessions, syllabus, progress] = await Promise.all([
      db.attempts.where('profileId').equals(profile.id).toArray(),
      db.sessions.where('profileId').equals(profile.id).toArray(),
      db.syllabus.toArray(),
      db.topicProgress.where('profileId').equals(profile.id).toArray()
    ]);
    return { ...computeStats(profile, attempts, sessions, syllabus, progress), attempts, sessions, syllabus, progress };
  }, [profile.id, profile.subjects.join('|')]);
}
