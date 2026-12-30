# Keyword Match

See which skills a job asks for that your resume does not show. Free, private and offline.

**Use it:** https://thomascherickal.github.io/keyword-match/

![Keyword Match on a desktop screen](./docs/screenshots/desktop.webp)

## What it is

Keyword Match is a companion to Chapter 1 (count what postings ask for) and Chapter 4 (rewrite your headline and About section) of [RECRUITED](https://thomascherickal.com/recruited). It compares a job description with your resume and shows which required and preferred skills your resume does not mention. It is a word comparison, not an ATS score.

## Features

- Paste two texts, or open .txt and .md files.
- Skills read as Required, Preferred or General, with negative phrases ignored.
- A built-in dictionary of over 500 tech skills and their other names, plus your own terms.
- Four groups of results, each skill traced to the exact lines it came from.
- Honest choices for every gap: you have it, you are learning it, or you do not.
- A gap list to copy, or a CSV that imports into Gap Drill.
- History by company and role, with a count of what repeats across saved postings.

## How to use it

Paste the job description and your resume, then press Compare. Open a skill to see the lines behind it, switch off a false match, or accept other terms it noticed. Save the comparison to build your own picture of what employers ask for.

## Privacy and offline

Your data stays in your browser, and the resume is saved only if you ask. Export and import everything as JSON. There is no sign-in, analytics or cookies. After the first visit it works offline.

## Themes and sample data

Six themes: Dark, Light, Playful, Professional, Artistic and Techno. Professional is the default. Sample postings and history load so you can explore, and you can remove or dismiss them.

## Optional AI assistant

It works only with your own OpenRouter API key, never a subscription. Once used, it talks only to openrouter.ai. The key stays in this browser and is never exported.

## Install

Chrome or Edge: choose Install app. Android: browser menu, then Install app. iPhone or iPad: Share, then Add to Home Screen.

## Tech stack

Plain JavaScript with no build step, IndexedDB storage and a service worker.

## Run and test

```bash
npm install
npm start
npm test
```

`npm test` checks file length, runs unit and integration tests with 100% coverage, then browser tests on desktop, phone and tablet sizes. `npm run mutate` plants faults in the rules and checks a test fails for each.

## Licence

MIT, copyright Thomas Cherickal.

The heading fonts in `styles/fonts/` are bundled with the app and keep their own open licences, listed in `styles/fonts/OFL.txt`.
