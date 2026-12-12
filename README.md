# JAMB Prep – Offline CBT Companion

*Practise. Improve. Excel.*

JAMB Prep is a free, open-source app for practising for the JAMB UTME (Nigeria's
Unified Tertiary Matriculation Examination). It runs completely offline: no account,
no data plan and no internet connection are needed once it is installed. Every
student's progress stays on their own device.

## Features

- **Practice by subject and topic**, with explanations after each answer, untimed or
  timed at exam pace (40 seconds a question)
- **Timed CBT mock exams** in the UTME format: 180 questions in 2 hours, or shorter
  20/40/60/100-question mocks at the same pace, scored per subject out of 100 and in
  total out of 400
- **Exam timer like the real CBT**: a countdown always on screen that keeps running if
  you close the app, turns red in the last 5 minutes, warns you at 30, 10, 5 and 1
  minute left, and submits your answers automatically when time is up
- **On-screen calculator** in mock exams, like the real CBT
- **Past-questions browser** and bookmarks
- **Progress charts** by subject and topic, with a weekly practice target
- **Several students on one device**, each with an optional PIN
- **Back up and restore progress** to a file from **Settings**, for example when moving
  to a new phone
- **Answer review after every mock**, opening on the questions you got wrong, with the
  correct answer and an explanation for each

## Download

Get the latest version from the [Releases page](https://github.com/MHVVD/jamb-prep/releases/latest),
or from the download page on the website: https://jamb-prep-blond.vercel.app/#/download

| Device | File | How to install |
|---|---|---|
| Android phone or tablet | `JAMB-Prep.apk` | Open the file on the phone. If Android asks, allow installs from your browser or file manager, then tap **Install**. |
| Windows PC (no install) | `JAMB-Prep-<version>-portable.exe` | Double-click to run. |
| Windows PC (installer) | `JAMB-Prep-<version>-setup.exe` | Double-click and follow the steps. It adds a Start menu shortcut. |

The Windows files are not code-signed yet, so Windows SmartScreen may say the
publisher is unknown. Choose **More info**, then **Run anyway**.

You can also use it in any modern browser, including iPhone, at
https://jamb-prep-blond.vercel.app. Open it once while online, then choose
**Add to Home Screen** or **Install app**. After that first visit it works offline.

## Getting started

1. Open the app and tap **Add a student**.
2. Enter your name, then pick your three UTME subjects (Use of English is always included),
   your target score and, if you share the device, a PIN.
3. Start with **Practice**, then try a **Mock Exam** when you're ready.


## About the questions

| Label | Meaning | Exam year shown |
|---|---|---|
| **JAMB-style practice** | Original questions written for this app in the JAMB format | none |
| **Syllabus-based revision** | Generated from syllabus topics, with computed answers | none |
| **Verified JAMB past question** | Only questions added to the bank and confirmed as past questions | required |

The app ships **no** official JAMB past questions and never shows an exam year on a
question that isn't a verified past question.

The public apps have no question editor. To build your own copy with the
**Administrator** area (question import and editing, PIN-protected and stored per device),
set `VITE_ENABLE_ADMIN=true` when you build, for example `VITE_ENABLE_ADMIN=true npm run build`.
To add questions for everyone, add them to `src/data/` and open a pull request.

The syllabus is an outline that follows the sections of the JAMB UTME syllabus.
For full learning objectives, see the official syllabus from JAMB.

JAMB Prep is an independent project. It is not affiliated with or endorsed by the
Joint Admissions and Matriculation Board (JAMB).

### Import format (CSV)

`subject, topic, subtopic, year, question, option_a, option_b, option_c, option_d, answer, explanation, difficulty, source, passage, image`

- `source`: `verified`, `jamb-style` or `syllabus`. Give `year` for `verified` questions only.
- Maths: wrap LaTeX in `$...$`, for example `$\sqrt{12}$`. `<i>`, `<b>`, `<sup>` and `<sub>` are allowed.
- `image`: a `data:image/...;base64,` URI, so it works offline.

## Privacy

There are no servers, accounts, analytics or ads. Profiles, answers and progress are
stored only on the device, in the browser's IndexedDB storage. Uninstalling the app
or clearing its data deletes them, so use **Settings → Back up progress** to keep a copy.

## Build it yourself

Requires Node.js 24 or later.

```bash
npm install
npm run dev        # development server
npm test           # unit tests
npm run build      # web app in dist/ (with service worker and manifest)
npm run preview    # serve the built app on http://localhost:4173
```

- **Web app:** serve `dist/` from any static HTTPS host (Vercel, Netlify, GitHub Pages,
  Cloudflare Pages). `deploy-site/` holds a ready-to-serve build with cache headers for
  Netlify (`_headers`) and Vercel (`vercel.json`).
- **Windows:** `npm run dist:win` on Windows builds the portable exe and installer into `release/`.
- **Android:** with the Android SDK and JDK 21 installed, run `npm run android:sync`, then
  `cd android && ./gradlew assembleDebug`.

GitHub Actions builds both apps on every push (`.github/workflows/build-apps.yml`).
Pushing a tag such as `v1.1.0` publishes them to a new GitHub Release.
Release APKs are signed with a key derived from the repository secret
`ANDROID_SIGNING_PHRASE` (see `scripts/derive-signing-key.py`). In a fork, add your own
long random phrase as that secret to sign your builds; without it, pushes get a debug APK
and release tags fail rather than publish an unsigned app. Each signed build also makes
`JAMB-Prep.aab`, a Google Play app bundle signed with the same key (as the Play upload key),
kept as a build artifact rather than a release download.

Built with React, TypeScript, Tailwind CSS, Dexie (IndexedDB), Workbox, Capacitor and Electron.

## Contributing

Bug reports, corrections to questions and new original questions are welcome.
Please open an issue or a pull request. Only add questions you wrote yourself or
have the right to share, and don't label anything as a JAMB past question unless
you can verify it.

## License

[MIT](LICENSE) © 2026 Mahmud Lawal
