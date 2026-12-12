/** True inside the Android app or the Windows program, false on the website. */
export const isPackagedApp: boolean =
  !!(window as any).Capacitor?.isNativePlatform?.() ||
  location.protocol === 'app:' ||
  navigator.userAgent.includes('Electron');

export const REPO_URL = 'https://github.com/MHVVD/jamb-prep';
export const RELEASES_URL = `${REPO_URL}/releases/latest`;
/** Always the newest Android app: the file name stays the same in every release. */
export const APK_URL = `${REPO_URL}/releases/latest/download/JAMB-Prep.apk`;

/** The browser's "install this web app" prompt, kept so a button can show it later. */
let installPrompt: any = null;
const listeners = new Set<() => void>();
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installPrompt = e;
  listeners.forEach((f) => f());
});
window.addEventListener('appinstalled', () => { installPrompt = null; listeners.forEach((f) => f()); });

export function canInstallWebApp() { return !!installPrompt; }
export function onInstallChange(f: () => void) { listeners.add(f); return () => { listeners.delete(f); }; }
export async function installWebApp() {
  if (!installPrompt) return false;
  installPrompt.prompt();
  const choice = await installPrompt.userChoice.catch(() => null);
  installPrompt = null;
  listeners.forEach((f) => f());
  return choice?.outcome === 'accepted';
}

/** The Administrator area (question-bank editing) is left out of public builds.
 *  Build with VITE_ENABLE_ADMIN=true to include it. */
export const ADMIN_ENABLED: boolean = import.meta.env.VITE_ENABLE_ADMIN === 'true';
