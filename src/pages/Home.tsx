import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { useApp } from '../state';
import { useStats } from '../lib/useStats';
import { go } from '../lib/router';
import { Button, Card, Icon, Progress, SectionTitle, Stat } from '../components/ui';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

export function weeklyMessage(done: number, target: number) {
  if (!target) return done ? `You have answered ${done} questions this week. Nice work!` : 'Practise whenever you have free time – every question helps.';
  if (done >= target) return `Weekly target reached – ${done} questions this week. Excellent!`;
  if (done === 0) return 'A fresh week. Whenever you are ready, a short session is a great start.';
  return `${done} of ${target} questions this week. Every session counts – keep going at your own pace.`;
}

export default function Home() {
  const { profile } = useApp();
  const stats = useStats(profile);
  const active = useLiveQuery(() => db.sessions.where({ profileId: profile.id, status: 'in-progress' }).toArray(), [profile.id]);
  if (!stats) return null;

  const latestMock = stats.mocks[stats.mocks.length - 1];
  const recommended = stats.weakTopics.length
    ? stats.weakTopics.slice(0, 4).map((t) => ({ subject: t.subject, topic: t.topic, note: `${t.pct}% so far` }))
    : stats.syllabus
        .filter((t) => profile.subjects.includes(t.subject) && !stats.topics.some((x) => x.subject === t.subject && x.topic === t.topic))
        .sort((a, b) => profile.subjects.indexOf(a.subject) - profile.subjects.indexOf(b.subject) || a.order - b.order)
        .filter((t, i, arr) => arr.findIndex((x) => x.subject === t.subject) === i) // one per subject
        .slice(0, 4)
        .map((t) => ({ subject: t.subject, topic: t.topic, note: 'Not practised yet' }));

  return (
    <div className="space-y-5">
      <section className="rounded-2xl bg-navy-800 p-5 text-white sm:p-6">
        <p className="text-sm text-navy-100">{greeting()},</p>
        <h1 className="text-2xl font-bold sm:text-3xl">{profile.name} 👋</h1>
        <p className="mt-1 text-sm text-navy-100">
          Target score: <span className="font-semibold text-white">{profile.targetScore}/400</span>
          {profile.course && <> · {profile.course}</>}{profile.university && <> at {profile.university}</>}
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Button variant="accent" size="lg" onClick={() => go('practice')}><Icon name="practice" /> START PRACTISING</Button>
          <Button size="lg" className="!bg-white !text-navy-800 hover:!bg-navy-50" onClick={() => go('mock')}><Icon name="exam" /> TAKE A MOCK EXAM</Button>
        </div>
      </section>

      {active && active.length > 0 && (
        <Card className="border-accent-100 bg-accent-50">
          <SectionTitle>Continue where you stopped</SectionTitle>
          <div className="space-y-2">
            {active.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-3">
                <div className="text-sm">
                  <div className="font-medium text-navy-800">{s.title}</div>
                  <div className="text-slate-500">{Object.keys(s.answers).length} of {s.questionIds.length} answered</div>
                </div>
                <Button size="sm" onClick={() => go(`session/${s.id}`)}>Resume</Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Questions attempted" value={stats.totalAttempted} hint={stats.totalAttempted ? `${stats.overall.pct}% correct` : 'Start with a short session'} />
        <Stat label="Latest mock" value={latestMock ? `${latestMock.result!.utmeScore}` : '—'} hint={latestMock ? `out of 400${latestMock.questionIds.length < 180 ? ' · short mock' : ''}` : 'No mock yet'} />
        <Stat label="Syllabus covered" value={`${stats.coveragePct}%`} hint="Topics marked completed" />
        <Stat label="This week" value={stats.thisWeek} hint={profile.weeklyTarget ? `of ${profile.weeklyTarget} target` : 'questions answered'} />
      </div>

      <Card>
        <SectionTitle action={<a href="#/progress" className="text-sm font-medium text-accent-700">Details</a>}>Overall preparation</SectionTitle>
        <Progress value={stats.coveragePct} />
        <p className="mt-2 text-sm text-slate-600">{weeklyMessage(stats.thisWeek, profile.weeklyTarget)}</p>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <SectionTitle>Recently practised</SectionTitle>
          {stats.recentSubjects.length ? (
            <div className="space-y-2">
              {stats.recentSubjects.map((s) => {
                const a = stats.subjects.find((x) => x.subject === s);
                return (
                  <button key={s} onClick={() => go(`practice/s/${s}`)} className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3 py-2.5 text-left hover:border-navy-400">
                    <span className="text-sm font-medium text-navy-800">{s}</span>
                    <span className="text-xs text-slate-500">{a ? `${a.pct}% · ${a.attempted} answered` : ''}</span>
                  </button>
                );
              })}
            </div>
          ) : <p className="text-sm text-slate-500">Your recently practised subjects will appear here.</p>}
        </Card>
        <Card>
          <SectionTitle>Recommended for revision</SectionTitle>
          {recommended.length ? (
            <div className="space-y-2">
              {recommended.map((t) => (
                <button key={t.subject + t.topic} onClick={() => go(`practice/s/${t.subject}/${t.topic}`)} className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 px-3 py-2.5 text-left hover:border-navy-400">
                  <span>
                    <span className="block text-sm font-medium text-navy-800">{t.topic}</span>
                    <span className="block text-xs text-slate-500">{t.subject}</span>
                  </span>
                  <span className="shrink-0 text-xs text-slate-500">{t.note}</span>
                </button>
              ))}
            </div>
          ) : <p className="text-sm text-slate-500">Great – no weak topics detected so far.</p>}
        </Card>
      </div>
    </div>
  );
}
