# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Vite-based vanilla JavaScript single-page app for Senior Java Backend interview preparation. UI strings are Vietnamese. No framework or linter. Browser regression tests live in scripts/tests/.

## Commands

```bash
npm install          # install deps
npm run dev          # vite dev server (HMR)
npm run build        # production build → dist/
npm run preview      # serve the built bundle
```

See README.md for content validation and browser test commands. Type checking is not configured.

## Architecture

### Data model

The question bank is a static tree defined in `src/data/questions.js`:

```
questionsData.cards[]            // top-level "Thẻ" (cards)
  ├── id: 'card_N'
  ├── type: 'questions' | 'guide'   // 'guide' cards are skipped in flashcard mode
  └── sections[]
        ├── id: 'cN_sM'             // e.g. 'c1_s3'
        └── questions[]
              └── id: 'cN_sM_qK'    // e.g. 'c1_s3_q12'
```

Metadata (`totalQuestions`, `totalSections`) is computed at the bottom of `questions.js` after the cards are declared — keep that computation block in sync if the shape changes.

### Answer storage — two layers

Answers live in two places. **Always understand both before editing answer-related code.**

1. **On-disk defaults** — `src/data/answers/{questionId}.md` (one markdown file per question). These are loaded via Vite's `import.meta.glob('../data/answers/**/*.md', { query: '?raw', import: 'default' })` in `src/utils/default-answers.js`, reached via storage. Files are lazy-loaded as raw text; the question ID is used as the filename. Adding a new question means creating both the entry in `questions.js` **and** the matching `.md` file.

2. **User edits** — saved in `localStorage` under `interview_prep_answers` (keyed by question ID). When a user edits and saves, the entry in localStorage **shadows the on-disk default** (`getAnswer` checks localStorage first, then falls back to the glob loader). There is no merge — once edited, the on-disk file is no longer read for that question until the localStorage entry is removed.

All localStorage keys use the `interview_prep_` prefix (`progress`, `answers`, `settings`, `stats`). The `storage` object in `src/utils/storage.js` is the single I/O choke point — go through it rather than touching `localStorage` directly.

### Rendering and navigation

- `src/main.js` coordinates the hash routes (home, topic, question and cross-topic review queue), reading position, history restoration and responsive mobile drawer.
- `src/components/answer-viewer.js` is the shared summary/detail renderer for articles, flashcards and editor previews. `src/utils/markdown-parser.js` uses marked, DOMPurify, highlight.js, KaTeX and lazily loaded Mermaid. Reuse the viewer rather than parsing or injecting saved Markdown independently.
- `src/components/dialog.js` manages the shared native dialog and its keyboard lifecycle. Source writes belong in `src/utils/storage.js`; subscribers update progress or saved answers through its success events.
- `vite.config.js` installs the dev/build search-index plugin in `scripts/search-index.mjs`. Full-text search loads that static index in a worker, keeps it off the startup path, and replaces default search text for IDs edited locally.

### Build and release

`npm ci`, `npm run validate:content`, `npm run build`, then `npm run preview`. The workflow deploys the generated `dist/` directory under the Pages-provided base path. The default local base is `/cv/`; use hash links behind either base. See README.md and docs/redesign-qa/ for usage, tests and measurements.
