import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getSetting, setSetting } from '../db';
import type { Letter, Question } from '../types';
import { SUBJECTS } from '../data/syllabus';
import { hashPin, normalise } from '../lib/hash';
import { CSV_HEADERS, parseNotes, parseSyllabus, rowsFromCSV, rowsFromJSON, toCSV, validateQuestions, type ImportReport, type RawQuestion } from '../lib/importer';
import { download } from '../lib/router';
import { Button, Card, Field, Icon, Modal, PageTitle, Pill, SectionTitle, SourceBadge, inputCls } from '../components/ui';
import { Logo, OnlineBadge } from '../components/Brand';
import RichText from '../components/RichText';

const BACKUP_APP = 'jamb-prep';
const STUDENT_TABLES = ['profiles', 'attempts', 'sessions', 'bookmarks', 'topicProgress'] as const;
const CONTENT_TABLES = ['questions', 'syllabus', 'notes'] as const;

export default function Admin({ onExit }: { onExit: () => void }) {
  const pinHash = useLiveQuery(() => getSetting<string | null>('adminPinHash', null), []);
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState<'questions' | 'import' | 'backup'>('questions');

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5">
          <Logo />
          <div className="flex items-center gap-2"><OnlineBadge /><Button size="sm" variant="outline" onClick={onExit}>Exit admin</Button></div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">
        {pinHash === undefined ? null : !unlocked ? <PinGate pinHash={pinHash} onUnlock={() => setUnlocked(true)} /> : (
          <>
            <PageTitle title="Administrator" subtitle="Manage the question bank, syllabus and backups. Changes are stored on this device." />
            <div className="mb-5 flex flex-wrap gap-2">
              <Pill active={tab === 'questions'} onClick={() => setTab('questions')}>Questions</Pill>
              <Pill active={tab === 'import'} onClick={() => setTab('import')}>Import</Pill>
              <Pill active={tab === 'backup'} onClick={() => setTab('backup')}>Export & backup</Pill>
            </div>
            {tab === 'questions' && <QuestionsTab />}
            {tab === 'import' && <ImportTab />}
            {tab === 'backup' && <BackupTab />}
          </>
        )}
      </main>
    </div>
  );
}

function PinGate({ pinHash, onUnlock }: { pinHash: string | null; onUnlock: () => void }) {
  const [pin, setPin] = useState('');
  const [pin2, setPin2] = useState('');
  const [err, setErr] = useState('');
  const creating = !pinHash;
  const submit = async () => {
    setErr('');
    if (pin.length < 4) return setErr('PIN must be at least 4 digits.');
    if (creating) {
      if (pin !== pin2) return setErr('The two PINs do not match.');
      await setSetting('adminPinHash', await hashPin(pin));
      onUnlock();
    } else if ((await hashPin(pin)) === pinHash) onUnlock();
    else { setErr('Incorrect administrator PIN.'); setPin(''); }
  };
  return (
    <Card className="mx-auto max-w-sm">
      <div className="mb-3 flex items-center gap-2 text-navy-800"><Icon name="lock" /><h1 className="text-lg font-semibold">{creating ? 'Create administrator PIN' : 'Administrator access'}</h1></div>
      {creating && <p className="mb-3 text-sm text-slate-500">This PIN protects question-bank management and backups. Keep it away from students.</p>}
      <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <input autoFocus className={inputCls} type="password" inputMode="numeric" maxLength={8} placeholder="PIN" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} aria-label="Administrator PIN" />
        {creating && <input className={inputCls} type="password" inputMode="numeric" maxLength={8} placeholder="Confirm PIN" value={pin2} onChange={(e) => setPin2(e.target.value.replace(/\D/g, ''))} aria-label="Confirm PIN" />}
        {err && <p className="text-sm text-red-600">{err}</p>}
        <Button type="submit" className="w-full">{creating ? 'Create PIN' : 'Unlock'}</Button>
      </form>
    </Card>
  );
}

/* ------------------------------ Questions ------------------------------ */

function QuestionsTab() {
  const [subject, setSubject] = useState('Use of English');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(25);
  const [editing, setEditing] = useState<Question | 'new' | null>(null);
  const qs = useLiveQuery(() => db.questions.where('subject').equals(subject).toArray(), [subject]);
  const total = useLiveQuery(() => db.questions.count(), []);
  const filtered = useMemo(() => {
    const t = normalise(search);
    return (qs ?? []).filter((q) => !t || normalise(q.text + ' ' + q.topic + ' ' + q.id).includes(t));
  }, [qs, search]);

  const remove = async (q: Question) => {
    if (!confirm('Delete this question permanently? Students\' past results that used it will show it as removed.')) return;
    await db.questions.delete(q.id);
    if (q.builtIn) {
      const del = await getSetting<string[]>('deletedBuiltIn', []);
      await setSetting('deletedBuiltIn', [...new Set([...del, q.id])]);
    }
  };

  return (
    <div className="space-y-4">
      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm text-slate-500">{total} questions in the bank</span>
          <Button size="sm" onClick={() => setEditing('new')}><Icon name="plus" className="h-4 w-4" /> Add question</Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <select className={inputCls} value={subject} onChange={(e) => { setSubject(e.target.value); setLimit(25); }} aria-label="Subject">{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>
          <input className={inputCls} placeholder="Search text, topic or ID…" value={search} onChange={(e) => { setSearch(e.target.value); setLimit(25); }} />
        </div>
      </Card>
      <div className="space-y-2">
        {filtered.slice(0, limit).map((q) => (
          <Card key={q.id} className="!p-4">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-slate-500"><SourceBadge source={q.source} year={q.year} /><span>{q.topic}</span><span className="font-mono">{q.id}</span></div>
                <RichText as="div" text={q.text} className="line-clamp-2 text-sm text-slate-800" />
                <div className="mt-1 text-xs text-slate-500">Answer: {q.answer} · {q.difficulty}</div>
              </div>
              <button className="rounded-lg p-2 text-navy-700 hover:bg-slate-100" onClick={() => setEditing(q)} aria-label="Edit"><Icon name="edit" className="h-4 w-4" /></button>
              <button className="rounded-lg p-2 text-red-600 hover:bg-red-50" onClick={() => remove(q)} aria-label="Delete"><Icon name="trash" className="h-4 w-4" /></button>
            </div>
          </Card>
        ))}
        {filtered.length > limit && <Button variant="outline" className="w-full" onClick={() => setLimit(limit + 25)}>Show more</Button>}
        {filtered.length === 0 && <p className="text-sm text-slate-500">No questions found.</p>}
      </div>
      {editing && <QuestionEditor initial={editing === 'new' ? null : editing} defaultSubject={subject} onClose={() => setEditing(null)} />}
    </div>
  );
}

function QuestionEditor({ initial, defaultSubject, onClose }: { initial: Question | null; defaultSubject: string; onClose: () => void }) {
  const [f, setF] = useState(() => ({
    subject: initial?.subject ?? defaultSubject, topic: initial?.topic ?? '', subtopic: initial?.subtopic ?? '', source: initial?.source ?? 'jamb-style',
    year: initial?.year ? String(initial.year) : '', difficulty: initial?.difficulty ?? 'medium', text: initial?.text ?? '', passage: initial?.passage ?? '',
    A: initial?.options.A ?? '', B: initial?.options.B ?? '', C: initial?.options.C ?? '', D: initial?.options.D ?? '', answer: initial?.answer ?? 'A', explanation: initial?.explanation ?? '', image: initial?.image ?? ''
  }));
  const [errors, setErrors] = useState<string[]>([]);
  const topics = useLiveQuery(() => db.syllabus.where('subject').equals(f.subject).sortBy('order'), [f.subject]);
  const set = (k: keyof typeof f) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const onImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 600_000) { setErrors(['Image is too large – please use an image under 600 KB.']); return; }
    const r = new FileReader();
    r.onload = () => setF((cur) => ({ ...cur, image: String(r.result) }));
    r.readAsDataURL(file);
  };

  const save = async () => {
    const raw: RawQuestion = { subject: f.subject, topic: f.topic, subtopic: f.subtopic, source: f.source, year: f.source === 'verified' ? f.year : '', difficulty: f.difficulty, question: f.text, passage: f.passage, option_a: f.A, option_b: f.B, option_c: f.C, option_d: f.D, answer: f.answer, explanation: f.explanation, image: f.image, id: initial?.id };
    const hashes = new Set((await db.questions.toArray()).filter((q) => q.id !== initial?.id).map((q) => q.hash));
    const known = new Set((await db.syllabus.toArray()).map((t) => t.id));
    const rep = validateQuestions([raw], hashes, known);
    if (rep.errors.length) return setErrors(rep.errors[0].message.split('; '));
    if (rep.duplicates.length) return setErrors(['An identical question already exists in the bank.']);
    const q = { ...rep.valid[0], table: initial?.table, builtIn: false };
    await db.questions.put(q);
    onClose();
  };

  return (
    <Modal open onClose={onClose} title={initial ? 'Edit question' : 'Add question'}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Field label="Subject"><select className={inputCls} value={f.subject} onChange={set('subject')}>{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select></Field>
          <Field label="Difficulty"><select className={inputCls} value={f.difficulty} onChange={set('difficulty')}><option>easy</option><option>medium</option><option>hard</option></select></Field>
        </div>
        <Field label="Topic">
          <input className={inputCls} list="topic-list" value={f.topic} onChange={set('topic')} />
          <datalist id="topic-list">{topics?.map((t) => <option key={t.id} value={t.topic} />)}</datalist>
        </Field>
        <Field label="Subtopic"><input className={inputCls} value={f.subtopic} onChange={set('subtopic')} /></Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Source classification">
            <select className={inputCls} value={f.source} onChange={set('source')}>
              <option value="verified">Verified JAMB past question</option>
              <option value="jamb-style">JAMB-style practice</option>
              <option value="syllabus">Syllabus-based revision</option>
            </select>
          </Field>
          <Field label="Exam year"><input className={inputCls} inputMode="numeric" disabled={f.source !== 'verified'} value={f.source === 'verified' ? f.year : ''} onChange={set('year')} placeholder={f.source === 'verified' ? 'e.g. 2015' : 'Verified only'} /></Field>
        </div>
        {f.source === 'verified' && <p className="text-xs text-amber-700">Only mark a question as verified if you have confirmed it appeared in that year's JAMB examination.</p>}
        <Field label="Question" hint="Use $...$ for maths, e.g. $x^2 + 1$. <i>italic</i> and <b>bold</b> are allowed."><textarea className={inputCls} rows={3} value={f.text} onChange={set('text')} /></Field>
        <Field label="Comprehension passage (optional)"><textarea className={inputCls} rows={2} value={f.passage} onChange={set('passage')} /></Field>
        {(['A', 'B', 'C', 'D'] as Letter[]).map((l) => <Field key={l} label={`Option ${l}`}><input className={inputCls} value={f[l]} onChange={set(l)} /></Field>)}
        <Field label="Correct answer"><select className={inputCls} value={f.answer} onChange={set('answer')}>{['A', 'B', 'C', 'D'].map((l) => <option key={l}>{l}</option>)}</select></Field>
        <Field label="Explanation"><textarea className={inputCls} rows={3} value={f.explanation} onChange={set('explanation')} /></Field>
        <Field label="Diagram image (optional, stored offline)">
          <input type="file" accept="image/*" onChange={onImage} className="text-sm" />
          {f.image && <div className="mt-2 flex items-center gap-2"><img src={f.image} alt="" className="h-16 rounded border" /><Button size="sm" variant="ghost" onClick={() => setF({ ...f, image: '' })}>Remove</Button></div>}
        </Field>
        {errors.length > 0 && <ul className="list-disc rounded-xl bg-red-50 p-3 pl-6 text-sm text-red-700">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}
        <div className="flex gap-2 pt-1"><Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button><Button className="flex-1" onClick={save}>Save</Button></div>
      </div>
    </Modal>
  );
}

/* ------------------------------ Import ------------------------------ */

const TEMPLATE_ROWS = [
  CSV_HEADERS,
  ['Physics', 'Motion', 'Equations of motion', '', 'EXAMPLE – a body starts from rest and accelerates at 2 m/s² for 5 s. Find its final velocity.', '5 m/s', '10 m/s', '7 m/s', '2.5 m/s', 'B', 'v = u + at = 0 + 2 × 5 = 10 m/s.', 'easy', 'jamb-style', '', ''],
  ['Mathematics', 'Number Bases', 'Conversion between bases', '2015', 'EXAMPLE – replace with the exact question text from the verified 2015 paper.', 'option text', 'option text 2', 'option text 3', 'option text 4', 'A', 'Explanation of the correct answer.', 'medium', 'verified', '', '']
];

function readFile(file: File): Promise<string> {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => rej(r.error); r.readAsText(file); });
}

function ImportTab() {
  const [report, setReport] = useState<ImportReport | null>(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const onQuestions = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setMsg(''); setErr(''); setReport(null);
    try {
      const text = await readFile(file);
      const raw = /\.csv$/i.test(file.name) ? rowsFromCSV(text) : rowsFromJSON(text);
      const hashes = new Set((await db.questions.toArray()).map((q) => q.hash));
      const known = new Set((await db.syllabus.toArray()).map((t) => t.id));
      setReport(validateQuestions(raw, hashes, known));
    } catch (x) { setErr(`Could not read the file: ${(x as Error).message}`); }
  };
  const commit = async () => {
    if (!report) return;
    await db.questions.bulkPut(report.valid);
    setMsg(`Imported ${report.valid.length} questions. They are now stored on this device and available offline.`);
    setReport(null);
  };
  const onSyllabus = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; e.target.value = ''; if (!file) return;
    setMsg(''); setErr('');
    try { const t = parseSyllabus(await readFile(file)); await db.syllabus.bulkPut(t); setMsg(`Imported ${t.length} syllabus topics.`); } catch (x) { setErr((x as Error).message); }
  };
  const onNotes = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; e.target.value = ''; if (!file) return;
    setMsg(''); setErr('');
    try { const n = parseNotes(await readFile(file)); await db.notes.bulkPut(n); setMsg(`Imported ${n.length} revision notes.`); } catch (x) { setErr((x as Error).message); }
  };

  return (
    <div className="space-y-4">
      {msg && <p className="rounded-xl bg-accent-50 p-3 text-sm text-accent-700">{msg}</p>}
      {err && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      <Card>
        <SectionTitle>Import questions (JSON or CSV)</SectionTitle>
        <p className="mb-3 text-sm text-slate-600">Every question needs: subject, topic, question, options A–D, answer, explanation and source (<code>verified</code>, <code>jamb-style</code> or <code>syllabus</code>). Only <b>verified</b> questions may have an examination year, and they must have one. Duplicates are skipped automatically.</p>
        <div className="flex flex-wrap gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-navy-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-700"><Icon name="upload" className="h-4 w-4" /> Choose file<input type="file" accept=".json,.csv,application/json,text/csv" className="hidden" onChange={onQuestions} /></label>
          <Button variant="outline" onClick={() => download('jamb-prep-question-template.csv', toCSV(TEMPLATE_ROWS), 'text/csv')}><Icon name="download" className="h-4 w-4" /> CSV template</Button>
          <Button variant="outline" onClick={() => download('jamb-prep-question-template.json', JSON.stringify({ questions: TEMPLATE_ROWS.slice(1).map((r) => Object.fromEntries(CSV_HEADERS.map((h, i) => [h, r[i]]))) }, null, 2))}><Icon name="download" className="h-4 w-4" /> JSON template</Button>
        </div>
        {report && (
          <div className="mt-4 space-y-3 rounded-xl border border-slate-200 p-4 text-sm">
            <div className="flex flex-wrap gap-4"><span><b className="text-accent-700">{report.valid.length}</b> ready to import</span><span><b>{report.duplicates.length}</b> duplicates skipped</span><span><b className="text-red-600">{report.errors.length}</b> with errors</span><span><b>{report.warnings.length}</b> warnings</span></div>
            {report.errors.length > 0 && <details open><summary className="cursor-pointer font-medium text-red-700">Errors (these rows will not be imported)</summary><ul className="mt-1 max-h-48 list-disc overflow-y-auto pl-5 text-red-700">{report.errors.slice(0, 100).map((e) => <li key={e.row}>Row {e.row}: {e.message}</li>)}</ul></details>}
            {report.warnings.length > 0 && <details><summary className="cursor-pointer font-medium text-amber-700">Warnings</summary><ul className="mt-1 max-h-48 list-disc overflow-y-auto pl-5 text-amber-700">{report.warnings.slice(0, 100).map((w) => <li key={w.row}>Row {w.row}: {w.message}</li>)}</ul></details>}
            {report.duplicates.length > 0 && <details><summary className="cursor-pointer font-medium text-slate-700">Duplicates</summary><ul className="mt-1 max-h-48 list-disc overflow-y-auto pl-5 text-slate-600">{report.duplicates.slice(0, 100).map((d) => <li key={d.row}>Row {d.row}: {d.text}</li>)}</ul></details>}
            <div className="flex gap-2"><Button variant="outline" onClick={() => setReport(null)}>Cancel</Button><Button disabled={!report.valid.length} onClick={commit}>Import {report.valid.length} questions</Button></div>
          </div>
        )}
      </Card>
      <Card>
        <SectionTitle>Import official syllabus (JSON)</SectionTitle>
        <p className="mb-3 text-sm text-slate-600">Format: <code>{'[{"subject","section","topic","subtopics":[...],"objectives":[...]}]'}</code>. Use content from the official JAMB IBASS syllabus. Imported topics replace the built-in outline entries with the same subject and topic name.</p>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-slate-50"><Icon name="upload" className="h-4 w-4" /> Choose syllabus file<input type="file" accept=".json,application/json" className="hidden" onChange={onSyllabus} /></label>
      </Card>
      <Card>
        <SectionTitle>Import revision notes (JSON)</SectionTitle>
        <p className="mb-3 text-sm text-slate-600">Format: <code>{'[{"subject","topic","title","content"}]'}</code>. Notes appear under the matching topic in the syllabus view.</p>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-slate-50"><Icon name="upload" className="h-4 w-4" /> Choose notes file<input type="file" accept=".json,application/json" className="hidden" onChange={onNotes} /></label>
      </Card>
    </div>
  );
}

/* ------------------------------ Backup ------------------------------ */

async function dump(tables: readonly string[]) {
  const data: Record<string, unknown[]> = {};
  for (const t of tables) data[t] = await db.table(t).toArray();
  return JSON.stringify({ app: BACKUP_APP, kind: tables.length > 5 ? 'full' : 'students', exportedAt: new Date().toISOString(), data });
}
const stamp = () => new Date().toISOString().slice(0, 10);

function BackupTab() {
  const [storage, setStorage] = useState<{ usage?: number; quota?: number; persisted?: boolean }>({});
  const [pending, setPending] = useState<{ name: string; data: Record<string, unknown[]> } | null>(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [newPin, setNewPin] = useState('');
  useEffect(() => {
    (async () => {
      try { const e = await navigator.storage?.estimate?.(); const p = await navigator.storage?.persisted?.(); setStorage({ usage: e?.usage, quota: e?.quota, persisted: p }); } catch { /* unsupported */ }
    })();
  }, []);

  const exportQuestions = async (fmt: 'json' | 'csv') => {
    const qs = await db.questions.toArray();
    if (fmt === 'json') download(`jamb-prep-questions-${stamp()}.json`, JSON.stringify({ questions: qs.map(({ hash: _h, builtIn: _b, ...q }) => q) }, null, 2));
    else download(`jamb-prep-questions-${stamp()}.csv`, toCSV([CSV_HEADERS, ...qs.map((q) => [q.subject, q.topic, q.subtopic, q.year, q.text, q.options.A, q.options.B, q.options.C, q.options.D, q.answer, q.explanation, q.difficulty, q.source, q.passage, q.image])]), 'text/csv');
  };

  const onRestore = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; e.target.value = ''; if (!file) return;
    setErr(''); setMsg('');
    try {
      const parsed = JSON.parse(await readFile(file));
      if (parsed?.app !== BACKUP_APP || typeof parsed.data !== 'object') throw new Error('This is not a JAMB Prep backup file.');
      const allowed = [...STUDENT_TABLES, ...CONTENT_TABLES, 'settings'];
      const data: Record<string, unknown[]> = {};
      for (const [k, v] of Object.entries(parsed.data)) if (allowed.includes(k) && Array.isArray(v)) data[k] = v;
      if (!Object.keys(data).length) throw new Error('The backup contains no data.');
      setPending({ name: file.name, data });
    } catch (x) { setErr((x as Error).message); }
  };
  const restore = async () => {
    if (!pending) return;
    const tables = Object.keys(pending.data);
    await db.transaction('rw', tables.map((t) => db.table(t)), async () => {
      for (const t of tables) { await db.table(t).clear(); await db.table(t).bulkPut(pending.data[t]); }
    });
    setPending(null);
    setMsg('Backup restored successfully.');
  };
  const changePin = async () => {
    if (newPin.length < 4) return setErr('PIN must be at least 4 digits.');
    await setSetting('adminPinHash', await hashPin(newPin));
    setNewPin(''); setMsg('Administrator PIN changed.');
  };
  const mb = (n?: number) => (n === undefined ? '—' : `${(n / 1048576).toFixed(1)} MB`);

  return (
    <div className="space-y-4">
      {msg && <p className="rounded-xl bg-accent-50 p-3 text-sm text-accent-700">{msg}</p>}
      {err && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      <Card>
        <SectionTitle>Export question bank</SectionTitle>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => exportQuestions('json')}><Icon name="download" className="h-4 w-4" /> Export as JSON</Button>
          <Button variant="outline" onClick={() => exportQuestions('csv')}><Icon name="download" className="h-4 w-4" /> Export as CSV</Button>
        </div>
      </Card>
      <Card>
        <SectionTitle>Back up</SectionTitle>
        <p className="mb-3 text-sm text-slate-600">Save a backup file regularly (e.g. to a memory card or another device) to protect against accidental data loss. Nothing is sent over the internet.</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={async () => download(`jamb-prep-students-${stamp()}.json`, await dump(STUDENT_TABLES))}><Icon name="download" className="h-4 w-4" /> Student records & exam history</Button>
          <Button variant="outline" onClick={async () => download(`jamb-prep-full-backup-${stamp()}.json`, await dump([...STUDENT_TABLES, ...CONTENT_TABLES, 'settings']))}><Icon name="download" className="h-4 w-4" /> Full backup (everything)</Button>
        </div>
      </Card>
      <Card>
        <SectionTitle>Restore from backup</SectionTitle>
        <p className="mb-3 text-sm text-slate-600">Restoring replaces the matching data on this device with the contents of the backup file.</p>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-slate-50"><Icon name="upload" className="h-4 w-4" /> Choose backup file<input type="file" accept=".json,application/json" className="hidden" onChange={onRestore} /></label>
      </Card>
      <Card>
        <SectionTitle>Device storage</SectionTitle>
        <p className="text-sm text-slate-600">Used: {mb(storage.usage)} of {mb(storage.quota)} available · Persistent storage: {storage.persisted ? 'granted ✓' : 'not granted (installing the app usually grants it)'}</p>
      </Card>
      <Card>
        <SectionTitle>Change administrator PIN</SectionTitle>
        <div className="flex gap-2"><input className={`${inputCls} !w-40`} type="password" inputMode="numeric" maxLength={8} value={newPin} onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))} placeholder="New PIN" aria-label="New administrator PIN" /><Button variant="outline" onClick={changePin}>Change PIN</Button></div>
      </Card>

      <Modal open={!!pending} onClose={() => setPending(null)} title="Restore this backup?">
        {pending && (
          <div className="space-y-3 text-sm text-slate-600">
            <p><b>{pending.name}</b> contains:</p>
            <ul className="list-disc pl-5">{Object.entries(pending.data).map(([k, v]) => <li key={k}>{k}: {v.length} records</li>)}</ul>
            <p className="text-amber-700">The current data in these sections will be replaced.</p>
            <div className="flex gap-2"><Button variant="outline" className="flex-1" onClick={() => setPending(null)}>Cancel</Button><Button variant="danger" className="flex-1" onClick={restore}>Restore</Button></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
