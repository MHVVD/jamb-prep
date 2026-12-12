// Windows desktop wrapper for JAMB Prep. Serves the built app from inside the
// program over a private app:// address, so it runs with no internet at all.
const { app, BrowserWindow, protocol, net, shell, Menu } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const DIST = path.join(__dirname, '..', 'dist');

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }
]);

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 360,
    minHeight: 560,
    backgroundColor: '#f6f7f9',
    title: 'JAMB Prep',
    icon: path.join(__dirname, '..', 'public', 'icons', 'icon-512.png'),
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  // Open any outside link in the normal browser instead of inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith('app://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('app://')) { e.preventDefault(); shell.openExternal(url); }
  });
  win.loadURL('app://jamb/index.html');
  if (process.env.JAMB_SMOKE === '1') smokeTest(win);
}

// Used by the automated build check: blocks every internet request (http, https,
// websockets) while still letting the app read its own files, loads the
// app, and exits 0 only if the home screen rendered.
function smokeTest(win) {
  const { session } = require('electron');
  session.defaultSession.webRequest.onBeforeRequest((d, cb) => cb({ cancel: /^(https?|wss?|ftp):/i.test(d.url) }));
  win.webContents.on('did-finish-load', () => {
    setTimeout(async () => {
      const text = await win.webContents.executeJavaScript('document.body.innerText');
      const ok = text.trim().length > 20;
      console.log('SMOKE', ok ? 'PASS' : 'FAIL', JSON.stringify(text.slice(0, 200)));
      app.exit(ok ? 0 : 1);
    }, 4000);
  });
  setTimeout(() => { console.log('SMOKE FAIL timeout'); app.exit(1); }, 30000);
}

// Keep one window: a second launch focuses the first.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const [w] = BrowserWindow.getAllWindows();
    if (w) { if (w.isMinimized()) w.restore(); w.focus(); }
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    protocol.handle('app', (request) => {
      const { pathname } = new URL(request.url);
      let rel = decodeURIComponent(pathname).replace(/^\/+/, '');
      if (!rel) rel = 'index.html';
      const file = path.normalize(path.join(DIST, rel));
      // Never serve files outside the app folder; unknown paths load the app itself.
      const inside = file.startsWith(DIST + path.sep);
      const target = inside && require('node:fs').existsSync(file) ? file : path.join(DIST, 'index.html');
      return net.fetch(pathToFileURL(target).toString());
    });
    createWindow();
  });

  app.on('window-all-closed', () => app.quit());
}
