import { lazy, Suspense, useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, ensureSeed, requestPersistence } from './db';
import { Ctx } from './state';
import type { ProfileId } from './types';
import { go, useHash } from './lib/router';
import { Icon } from './components/ui';
import { Logo, OnlineBadge } from './components/Brand';
import { ProfileSelect, ProfileSetup } from './pages/Profiles';
import Home from './pages/Home';
import Practice from './pages/Practice';
import Mock from './pages/Mock';
import Library from './pages/Library';
import ProgressPage from './pages/Progress';
import Runner from './pages/Runner';
import Results from './pages/Results';
import Download from './pages/Download';
import { ADMIN_ENABLED, isPackagedApp } from './lib/platform';

// Inlined check so public builds leave the admin code out entirely.
const Admin = import.meta.env.VITE_ENABLE_ADMIN === 'true' ? lazy(() => import('./pages/Admin')) : null;

const NAV = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'practice', label: 'Practice', icon: 'practice' },
  { key: 'mock', label: 'Mock Exam', icon: 'exam' },
  { key: 'library', label: 'Past Questions', icon: 'library' },
  { key: 'progress', label: 'My Progress', icon: 'progress' }
];

function readActive(): ProfileId | null {
  try { return (sessionStorage.getItem('activeProfile') as ProfileId) || null; } catch { return null; }
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [activeId, setActiveId] = useState<ProfileId | null>(readActive);
  const route = useHash();
  const profile = useLiveQuery(() => (activeId ? db.profiles.get(activeId) : undefined), [activeId]);

  useEffect(() => {
    ensureSeed().then(() => { setReady(true); requestPersistence(); }).catch((e) => setError(String(e)));
  }, []);

  const choose = (id: ProfileId | null) => {
    try { id ? sessionStorage.setItem('activeProfile', id) : sessionStorage.removeItem('activeProfile'); } catch { /* ignore */ }
    setActiveId(id);
    if (id) go('home');
  };

  if (error) return <div className="p-6 text-red-700">Could not open local storage: {error}. Please make sure the browser is not in private mode.</div>;
  if (!ready) return <div className="flex min-h-screen items-center justify-center text-slate-500">Loading JAMB Prep…</div>;

  const page = route[0];
  if (page === 'admin' && ADMIN_ENABLED && Admin) return <Suspense fallback={null}><Admin onExit={() => go(activeId ? 'home' : '')} /></Suspense>;
  if (page === 'download') return <Download onBack={() => go(activeId ? 'home' : '')} />;
  if (!activeId || !profile) return <ProfileSelect onSelect={choose} />;
  if (!profile.setupDone || page === 'setup') return <ProfileSetup profile={profile} onDone={() => go('home')} onCancel={profile.setupDone ? () => go('home') : () => choose(null)} />;

  const ctx = { profile, signOut: () => choose(null) };
  if (page === 'session') return <Ctx.Provider value={ctx}><Runner id={route[1]} /></Ctx.Provider>;

  const content = (() => {
    switch (page) {
      case 'practice': return <Practice route={route} />;
      case 'mock': return <Mock />;
      case 'library': return <Library />;
      case 'progress': return <ProgressPage />;
      case 'result': return <Results id={route[1]} />;
      default: return <Home />;
    }
  })();
  const activeNav = page === 'result' ? 'progress' : NAV.some((n) => n.key === page) ? page : 'home';

  return (
    <Ctx.Provider value={ctx}>
      <div className="min-h-screen lg:flex">
        {/* Sidebar (large screens) */}
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-navy-800 p-4 lg:flex">
          <Logo light />
          <nav className="mt-8 flex flex-col gap-1">
            {NAV.map((n) => (
              <a key={n.key} href={`#/${n.key}`} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${activeNav === n.key ? 'bg-white/10 text-white' : 'text-navy-100 hover:bg-white/5'}`}>
                <Icon name={n.icon} /> {n.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto space-y-2 text-xs text-navy-200">
            {!isPackagedApp && <a href="#/download" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-navy-100 hover:bg-white/5"><Icon name="download" className="h-4 w-4" /> Get the app</a>}
            <div>All data is stored on this device.</div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2.5">
              <div className="lg:hidden"><Logo /></div>
              <div className="hidden text-sm text-slate-500 lg:block">Hi, <span className="font-semibold text-navy-800">{profile.name}</span></div>
              <div className="flex items-center gap-1.5">
                <OnlineBadge />
                <button onClick={() => choose(null)} className="flex items-center gap-1.5 rounded-full border border-slate-200 py-1 pl-1 pr-2.5 text-sm font-medium text-navy-800 hover:bg-slate-50" title="Switch student">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-800 text-xs text-white">{profile.name[0]}</span>
                  <Icon name="swap" className="h-4 w-4" />
                </button>
                <a href="#/setup" className="rounded-full p-2 text-slate-500 hover:bg-slate-100" title="My profile & settings" aria-label="My profile & settings"><Icon name="settings" /></a>
              </div>
            </div>
          </header>
          <main className="mx-auto max-w-5xl px-4 pb-28 pt-5 lg:pb-10">{content}</main>
        </div>

        {/* Bottom nav (mobile/tablet) */}
        <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white lg:hidden">
          {NAV.map((n) => (
            <a key={n.key} href={`#/${n.key}`} className={`flex flex-col items-center gap-0.5 py-2 text-[10.5px] font-medium ${activeNav === n.key ? 'text-navy-800' : 'text-slate-400'}`}>
              <Icon name={n.icon} className={`h-5 w-5 ${activeNav === n.key ? 'text-accent-600' : ''}`} />
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </Ctx.Provider>
  );
}
