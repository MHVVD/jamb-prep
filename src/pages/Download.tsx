import { useEffect, useState, type ReactNode } from 'react';
import { Logo } from '../components/Brand';
import { Button, Icon } from '../components/ui';
import { APK_URL, RELEASES_URL, REPO_URL, canInstallWebApp, installWebApp, isPackagedApp, onInstallChange } from '../lib/platform';

const linkBtn = 'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-base font-semibold transition-colors';

function Option({ title, desc, children, steps }: { title: string; desc: string; children: ReactNode; steps?: string[] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h2 className="text-lg font-bold text-navy-800">{title}</h2>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">{children}</div>
      {steps && (
        <ol className="mt-4 list-decimal space-y-1 pl-5 text-sm text-slate-600">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      )}
    </section>
  );
}

export default function Download({ onBack }: { onBack: () => void }) {
  const [canInstall, setCanInstall] = useState(canInstallWebApp);
  useEffect(() => onInstallChange(() => setCanInstall(canInstallWebApp())), []);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-gradient-to-b from-navy-800 to-navy-900 px-4 pb-10 pt-4 text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Logo light />
          <button onClick={onBack} className="text-sm font-medium text-navy-100 hover:text-white">Open the app</button>
        </div>
        <div className="mx-auto mt-8 max-w-3xl">
          <h1 className="text-2xl font-bold sm:text-3xl">Get JAMB Prep</h1>
          <p className="mt-2 max-w-xl text-navy-100">Free JAMB UTME practice and timed CBT mock exams. It works without internet once installed, and everything stays on your device.</p>
        </div>
      </header>

      <main className="mx-auto -mt-6 max-w-3xl space-y-4 px-4 pb-12">
        <Option title="Android phone or tablet" desc="Download the app file (about 4 MB) and install it."
          steps={['Tap Download for Android and open the file when it finishes.', 'If your phone asks, allow your browser to install apps, then tap Install.', 'Open JAMB Prep and add a student to start.']}>
          <a href={APK_URL} className={`${linkBtn} bg-accent-600 text-white hover:bg-accent-700`}><Icon name="download" className="h-5 w-5" /> Download for Android</a>
        </Option>

        <Option title="Windows PC" desc="Choose the installer, or the portable version that runs without installing (about 120 MB)."
          steps={['On the download page, pick JAMB-Prep-…-setup.exe (installer) or JAMB-Prep-…-portable.exe.', 'If Windows shows "Windows protected your PC", tap More info, then Run anyway.']}>
          <a href={RELEASES_URL} target="_blank" rel="noopener" className={`${linkBtn} bg-navy-800 text-white hover:bg-navy-700`}><Icon name="download" className="h-5 w-5" /> Download for Windows</a>
        </Option>

        {!isPackagedApp && (
          <Option title="Use it in your browser" desc="No download needed. After the first visit it also works offline in this browser.">
            <a href="#/" className={`${linkBtn} border border-slate-300 bg-white text-navy-800 hover:bg-slate-50`}>Open in browser</a>
            {canInstall && <Button size="lg" variant="outline" onClick={() => installWebApp()}>Add to this device</Button>}
          </Option>
        )}

        <p className="pt-2 text-center text-sm text-slate-500">
          Free and open source under the MIT licence. <a className="text-accent-700 underline" href={REPO_URL} target="_blank" rel="noopener">Source code and all versions</a> · <a className="text-accent-700 underline" href="/privacy.html">Privacy</a>
          <br />JAMB Prep is not affiliated with JAMB.
        </p>
      </main>
    </div>
  );
}
