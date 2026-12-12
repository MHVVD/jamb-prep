import { useState, type ChangeEvent } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, createProfile, deleteProfile, MAX_PROFILES } from '../db';
import type { Profile, ProfileId } from '../types';
import { ENGLISH, SUBJECTS } from '../data/syllabus';
import { hashPin } from '../lib/hash';
import { STUDENT_TABLES, dump, parseBackup, restoreTables, stamp } from '../lib/backup';
import { download } from '../lib/router';
import { Button, Card, Field, Icon, Modal, inputCls } from '../components/ui';
import { Logo, OnlineBadge } from '../components/Brand';
import { ADMIN_ENABLED, isPackagedApp } from '../lib/platform';

export function ProfileSelect({ onSelect }: { onSelect: (id: ProfileId) => void }) {
  const profiles = useLiveQuery(() => db.profiles.toArray(), []);
  const [pinFor, setPinFor] = useState<Profile | null>(null);
  const [pin, setPin] = useState('');
  const [err, setErr] = useState('');
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [addErr, setAddErr] = useState('');

  const add = async () => {
    try { const id = await createProfile(newName); setAdding(false); setNewName(''); onSelect(id); }
    catch (e) { setAddErr(e instanceof Error ? e.message : String(e)); }
  };

  const pick = (p: Profile) => {
    if (p.pinHash) { setPinFor(p); setPin(''); setErr(''); }
    else onSelect(p.id);
  };
  const check = async () => {
    if (!pinFor) return;
    if ((await hashPin(pin)) === pinFor.pinHash) onSelect(pinFor.id);
    else { setErr('That PIN is not correct. Try again.'); setPin(''); }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-navy-800 to-navy-900 px-4">
      <div className="mx-auto flex w-full max-w-lg items-center justify-between py-4">
        <Logo light />
        <OnlineBadge />
      </div>
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center pb-16">
        <h1 className="text-3xl font-bold text-white">{profiles && profiles.length === 0 ? 'Welcome to JAMB Prep' : 'Who is studying today?'}</h1>
        <p className="mt-2 text-navy-100">{profiles && profiles.length === 0 ? 'Add a profile to start practising. Everything stays on this device.' : 'Choose your profile to continue.'}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {profiles?.map((p) => (
            <button key={p.id} onClick={() => pick(p)} className="group flex items-center gap-4 rounded-2xl bg-white p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lg">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-800 text-2xl font-bold text-white group-hover:bg-accent-600">{p.name[0]}</span>
              <span className="flex-1">
                <span className="block text-lg font-semibold text-navy-800">{p.name}</span>
                <span className="block text-sm text-slate-500">{p.setupDone ? (p.course ? `${p.course}${p.university ? ' · ' + p.university : ''}` : `Target: ${p.targetScore}`) : 'Tap to set up'}</span>
              </span>
              {p.pinHash && <Icon name="lock" className="h-5 w-5 text-slate-400" />}
            </button>
          ))}
          {profiles && profiles.length < MAX_PROFILES && (
            <button onClick={() => { setAdding(true); setNewName(''); setAddErr(''); }} className="flex items-center gap-4 rounded-2xl border-2 border-dashed border-navy-300 p-5 text-left text-white transition hover:border-white">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-navy-300 text-3xl">+</span>
              <span className="text-lg font-semibold">Add a student</span>
            </button>
          )}
        </div>
        {!isPackagedApp && <a href="#/download" className="mt-8 flex items-center justify-center gap-2 self-center rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"><Icon name="download" className="h-4 w-4" /> Download the Android or Windows app</a>}
        {ADMIN_ENABLED && <a href="#/admin" className="mt-8 self-center text-sm text-navy-200 underline-offset-4 hover:underline">Administrator</a>}
      </div>

      <Modal open={adding} onClose={() => setAdding(false)} title="Add a student">
        <form onSubmit={(e) => { e.preventDefault(); add(); }}>
          <Field label="Name"><input autoFocus className={inputCls} maxLength={40} value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Chidinma" /></Field>
          {addErr && <p className="mt-2 text-sm text-red-600">{addErr}</p>}
          <div className="mt-4 flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setAdding(false)}>Cancel</Button>
            <Button type="submit" className="flex-1" disabled={!newName.trim()}>Add</Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!pinFor} onClose={() => setPinFor(null)} title={`Enter ${pinFor?.name}'s PIN`}>
        <form onSubmit={(e) => { e.preventDefault(); check(); }}>
          <input autoFocus inputMode="numeric" type="password" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} className={`${inputCls} text-center text-2xl tracking-[0.5em]`} aria-label="PIN" />
          {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
          <div className="mt-4 flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setPinFor(null)}>Cancel</Button>
            <Button type="submit" className="flex-1" disabled={pin.length < 4}>Unlock</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function ProfileSetup({ profile, onDone, onCancel }: { profile: Profile; onDone: () => void; onCancel: () => void }) {
  const counts = useLiveQuery(async () => {
    const m: Record<string, number> = {};
    for (const s of SUBJECTS) m[s] = await db.questions.where('subject').equals(s).count();
    return m;
  }, []);
  const [name, setName] = useState(profile.name);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [university, setUniversity] = useState(profile.university);
  const [course, setCourse] = useState(profile.course);
  const [subjects, setSubjects] = useState<string[]>(profile.subjects.filter((s) => s !== ENGLISH));
  const [target, setTarget] = useState(String(profile.targetScore));
  const [weekly, setWeekly] = useState(profile.weeklyTarget);
  const [pin, setPin] = useState('');
  const [removePin, setRemovePin] = useState(false);
  const [err, setErr] = useState('');

  const toggle = (s: string) => setSubjects((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : cur.length < 3 ? [...cur, s] : cur));

  const save = async () => {
    const t = Number(target);
    if (!name.trim()) return setErr('Please enter a name.');
    if (subjects.length !== 3) return setErr('Please choose exactly three subjects in addition to Use of English.');
    if (!Number.isFinite(t) || t < 0 || t > 400) return setErr('Target score must be between 0 and 400.');
    if (pin && (pin.length < 4 || pin.length > 6)) return setErr('PIN must be 4 to 6 digits.');
    const update: Partial<Profile> = {
      name: name.trim().replace(/\s+/g, ' ').slice(0, 40), university: university.trim(), course: course.trim(), subjects: [ENGLISH, ...subjects], targetScore: Math.round(t), weeklyTarget: weekly, setupDone: true
    };
    if (pin) update.pinHash = await hashPin(pin);
    await db.profiles.update(profile.id, update);
    if (removePin && !pin) await db.profiles.update(profile.id, { pinHash: undefined });
    onDone();
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-between"><Logo /><OnlineBadge /></div>
        <h1 className="text-2xl font-bold text-navy-800">{profile.setupDone ? `${profile.name}'s profile` : `Welcome, ${profile.name}!`}</h1>
        <p className="mt-1 text-sm text-slate-500">{profile.setupDone ? 'Update your details at any time.' : "Let's set up your UTME details. This takes less than a minute."}</p>

        <Card className="mt-5 space-y-4">
          <Field label="Name"><input className={inputCls} maxLength={40} value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Intended university"><input className={inputCls} value={university} onChange={(e) => setUniversity(e.target.value)} placeholder="e.g. Ahmadu Bello University" /></Field>
            <Field label="Intended course"><input className={inputCls} value={course} onChange={(e) => setCourse(e.target.value)} placeholder="e.g. Medicine and Surgery" /></Field>
          </div>
          <div>
            <span className="mb-1 block text-sm font-medium text-slate-700">UTME subjects</span>
            <p className="mb-2 text-xs text-slate-500">Use of English is compulsory. Choose three more ({subjects.length}/3 selected).</p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-navy-800 bg-navy-800 px-3.5 py-2 text-sm font-medium text-white">Use of English ✓</span>
              {SUBJECTS.filter((s) => s !== ENGLISH).map((s) => {
                const on = subjects.includes(s);
                const n = counts?.[s] ?? 0;
                return (
                  <button key={s} type="button" onClick={() => toggle(s)} aria-pressed={on} disabled={!on && subjects.length >= 3}
                    className={`rounded-full border px-3.5 py-2 text-sm font-medium transition-colors disabled:opacity-40 ${on ? 'border-accent-600 bg-accent-600 text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-navy-400'}`}>
                    {s}{n === 0 ? ' · no questions yet' : ''}
                  </button>
                );
              })}
            </div>
            {subjects.some((s) => (counts?.[s] ?? 0) === 0) && <p className="mt-2 text-xs text-amber-700">Some selected subjects have no questions yet. They will get questions in a later version of the app.</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Target JAMB score (out of 400)"><input className={inputCls} inputMode="numeric" value={target} onChange={(e) => setTarget(e.target.value.replace(/\D/g, ''))} /></Field>
            <Field label="Weekly practice target (optional)">
              <select className={inputCls} value={weekly} onChange={(e) => setWeekly(Number(e.target.value))}>
                <option value={0}>No weekly target</option>
                <option value={50}>50 questions a week</option>
                <option value={100}>100 questions a week</option>
                <option value={150}>150 questions a week</option>
                {![0, 50, 100, 150].includes(weekly) && <option value={weekly}>{weekly} questions a week</option>}
              </select>
            </Field>
          </div>
          <Field label={profile.pinHash ? 'Change PIN (optional)' : 'Profile PIN (optional)'} hint="4–6 digits. Keeps your records private on a shared device.">
            <input className={inputCls} type="password" inputMode="numeric" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} placeholder={profile.pinHash ? 'Leave blank to keep current PIN' : 'No PIN'} />
          </Field>
          {profile.pinHash && (
            <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={removePin} onChange={(e) => setRemovePin(e.target.checked)} /> Remove my PIN</label>
          )}
          {err && <p className="text-sm text-red-600">{err}</p>}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" onClick={onCancel}>{profile.setupDone ? 'Cancel' : 'Back'}</Button>
            <Button className="flex-1" onClick={save}>{profile.setupDone ? 'Save changes' : 'Start preparing'}</Button>
          </div>
          {profile.setupDone && <BackupSection />}
          {profile.setupDone && (
            <div className="border-t border-slate-200 pt-4">
              {!confirmDelete ? (
                <button type="button" className="text-sm text-red-600 hover:underline" onClick={() => setConfirmDelete(true)}>Delete this profile</button>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm text-red-700">This deletes {profile.name}'s profile and all their practice history on this device. It can't be undone.</p>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setConfirmDelete(false)}>Keep it</Button>
                    <Button variant="danger" onClick={async () => { await deleteProfile(profile.id); try { sessionStorage.removeItem('activeProfile'); } catch { /* ignore */ } location.hash = ''; location.reload(); }}>Delete profile</Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

/** Lets students save all progress on this device to a file and bring it back later or on another device. */
function BackupSection() {
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [pending, setPending] = useState<{ name: string; data: Record<string, unknown[]> } | null>(null);

  const save = async () => {
    setErr(''); setMsg('');
    download(`jamb-prep-progress-${stamp()}.json`, await dump(STUDENT_TABLES));
    setMsg('Backup file saved. Keep it somewhere safe, like your Downloads or a memory card.');
  };
  const choose = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; e.target.value = ''; if (!file) return;
    setErr(''); setMsg('');
    try { setPending({ name: file.name, data: parseBackup(await file.text(), STUDENT_TABLES) }); }
    catch (x) { setErr((x as Error).message); }
  };
  const restore = async () => {
    if (!pending) return;
    await restoreTables(pending.data);
    setPending(null);
    try { sessionStorage.removeItem('activeProfile'); } catch { /* ignore */ }
    location.hash = ''; location.reload();
  };

  return (
    <div className="space-y-2 border-t border-slate-200 pt-4">
      <div className="text-sm font-semibold text-navy-800">Back up progress</div>
      <p className="text-xs text-slate-500">Save every student's progress on this device to a file, or bring it back from one, for example on a new phone.</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={save}><Icon name="download" className="h-4 w-4" /> Save backup file</Button>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-navy-800 hover:bg-slate-50"><Icon name="upload" className="h-4 w-4" /> Restore from file<input type="file" accept=".json,application/json" className="hidden" onChange={choose} /></label>
      </div>
      {msg && <p className="text-xs text-accent-700">{msg}</p>}
      {err && <p className="text-xs text-red-600">{err}</p>}
      <Modal open={!!pending} onClose={() => setPending(null)} title="Restore this backup?">
        {pending && (
          <div className="space-y-3 text-sm text-slate-600">
            <p>Restoring <b>{pending.name}</b> replaces all students and their progress on this device with the ones in the file ({pending.data.profiles?.length ?? 0} student{pending.data.profiles?.length === 1 ? '' : 's'}).</p>
            <div className="flex gap-2"><Button variant="outline" className="flex-1" onClick={() => setPending(null)}>Cancel</Button><Button variant="danger" className="flex-1" onClick={restore}>Restore</Button></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
