# IlmiSpark — Classroom Studio

A browser-based prototype that helps a teacher organise a fictional class, record baseline mathematics assessments, plan revision and compare reassessment scores.

**Status:** Prototype, not a deployed school information system · [Source](https://github.com/yusufdauda1017/IlmiSpark) · Public demo not yet verified

## Overview

IlmiSpark demonstrates what lightweight, single-device classroom support could look like in an environment with intermittent connectivity. It uses sample fractions topics and fictional learner codes to demonstrate the software workflow, not actual student outcomes.

## Implemented in the source

- Class overview with ten fictional sample learners.
- Learner-code creation and duplicate-code checking.
- Baseline and reassessment score entry.
- Revision activities grouped by topic and saved selections.
- Matched-score comparisons and progress calculations.
- Local browser persistence using IndexedDB.
- JSON backup export and a service-worker caching/fallback mechanism.

No cloud sync, staff accounts or application-level encryption are included. There is no completed React/TypeScript/Tailwind rewrite. Offline reopening, mobile layout, printing and accessibility require further testing.

## Stack

HTML · CSS · Vanilla JavaScript · IndexedDB · Service Workers · Node.js built-in HTTP server

## Code structure

```
index.html     Application shell and navigation
style.css      Layout and presentation
app.js         Rendering, assessment logic, browser storage
sw.js          Asset cache and network-failure fallback
server.cjs     Local development HTTP server
package.json   Local start scripts
Start_IlmiSpark.bat  Windows launcher
```

## Run locally

The main branch has static files at the repository root, but server.cjs currently expects them in public/. As written, npm start launches the server but its asset paths need correcting before the app can be served successfully.

**Temporary local-only workaround:** use a separate disposable local clone and copy the four static files into the expected public/ directory. This does not require changing or publishing the remote branch. Node.js 18+ is required.

```bash
git clone https://github.com/yusufdauda1017/IlmiSpark.git
cd IlmiSpark
mkdir -p public
cp index.html style.css app.js sw.js public/
npm start
```

Windows PowerShell equivalent after cloning and entering the directory:

```powershell
New-Item -ItemType Directory -Force public | Out-Null
Copy-Item index.html,style.css,app.js,sw.js public/
npm start
```

Open http://127.0.0.1:4173 and keep the terminal open. No dependency installation or API credentials are needed. The workaround is based on reading the server source and is not an independently executed test in this audit. To make GitHub Pages publishing reproducible, align the static file layout with the chosen deployment method, then configure and verify Pages. No deployment workflow exists in main at the reviewed revision.

## Five-minute demonstration

1. Start with the sample class and inspect baseline scores.
2. Add a fictional learner code; try a duplicate to check validation.
3. Change one assessment, save, and reload to check persistence.
4. Choose a revision activity.
5. Enter reassessment scores for matching learner/topic pairs and compare results.
6. Export JSON to demonstrate a local backup.

The included sample scenario is not evidence of improved learner attainment. Use only fictional learner identifiers and marks.

## Verification and limitations

The previous project README reports successful JavaScript syntax checks and selected desktop checks (score editing and persistence, revision selection persistence, duplicate learner-code rejection and matched reassessment calculations). These are historical checks reported by the project, not results independently reproduced for this README. Recheck the local server layout, data persistence across reloads, duplicate handling, progress calculation, service-worker cache, offline refresh, mobile/keyboard navigation and print styles. Document actual test results.

Each browser profile, device and origin stores its own records. Clearing site data deletes local records. A backup export is provided; an import UI is not implemented. Accessibility, security, production data protection and teacher validation remain outstanding.

The source and supporting evidence files are included in the repository. Use demonstration-only content when sharing screenshots.
