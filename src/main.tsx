import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import 'katex/dist/katex.min.css';
import './index.css';
import { registerSW } from 'virtual:pwa-register';
import App from './App';

// The Android app and the Windows program carry every file inside them, so they
// need no service worker. Only the website version registers one.
const isPackagedApp =
  !!(window as any).Capacitor?.isNativePlatform?.() ||
  location.protocol === 'app:' ||
  navigator.userAgent.includes('Electron');
if (!isPackagedApp) registerSW({ immediate: true });

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
