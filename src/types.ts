export type Letter = 'A' | 'B' | 'C' | 'D';
export const LETTERS: Letter[] = ['A', 'B', 'C', 'D'];

/** verified = confirmed past JAMB question (must carry a year); jamb-style = original JAMB-format question; syllabus = syllabus-based revision question */
export type SourceType = 'verified' | 'jamb-style' | 'syllabus';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type ProfileId = string;

export interface Question {
  id: string;
  subject: string;
  topic: string;
  subtopic: string;
  year: number | null;
  text: string;
  options: Record<Letter, string>;
  answer: Letter;
  explanation: string;
  difficulty: Difficulty;
  source: SourceType;
  passage?: string;
  table?: string[][];
  image?: string;
  hash: string;
  builtIn?: boolean;
}

export interface Profile {
  id: ProfileId;
  name: string;
  university: string;
  course: string;
  subjects: string[]; // 4 subjects, Use of English first
  targetScore: number;
  pinHash?: string;
  weeklyTarget: number; // 0 = no target
  setupDone: boolean;
}

export interface Attempt {
  id?: number;
  profileId: ProfileId;
  questionId: string;
  subject: string;
  topic: string;
  selected: Letter | null;
  correct: boolean;
  mode: 'practice' | 'mock';
  sessionId: string;
  at: number;
}

export interface SubjectScore {
  subject: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  score: number; // scaled to 100
}

export interface SessionResult {
  correct: number;
  wrong: number;
  unanswered: number;
  total: number;
  percent: number;
  utmeScore?: number; // out of 400 for mocks
  subjects: SubjectScore[];
  timeTakenSec: number;
}

export interface Session {
  id: string;
  profileId: ProfileId;
  kind: 'practice' | 'mock';
  title: string;
  subjects: string[];
  questionIds: string[];
  answers: Record<string, Letter | null>;
  flags: string[];
  current: number;
  startedAt: number;
  durationSec: number; // 0 = untimed
  endsAt: number | null;
  finishedAt: number | null;
  status: 'in-progress' | 'done';
  result?: SessionResult;
}

export interface Bookmark {
  profileId: ProfileId;
  questionId: string;
  at: number;
}

export interface TopicProgress {
  profileId: ProfileId;
  subject: string;
  topic: string;
  status: 'completed' | 'mastered';
  at: number;
}

export interface SyllabusTopic {
  id: string; // subject::topic
  subject: string;
  section: string;
  topic: string;
  subtopics: string[];
  objectives: string[];
  order: number;
  builtIn?: boolean;
}

export interface Note {
  id: string;
  subject: string;
  topic: string;
  title: string;
  content: string;
}

export interface Setting {
  key: string;
  value: unknown;
}
