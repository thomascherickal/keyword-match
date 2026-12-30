# Keyword Match

See which skills a job asks for that your resume does not show. Free, private and offline.

**Use it:** https://thomascherickal.github.io/keyword-match/

![Keyword Match on a desktop screen](./docs/screenshots/desktop.webp)

## What it does

Compares a job description with your resume using a built-in dictionary, traces every finding to a line of text, and counts which skills repeat across saved postings. It is a word comparison, not an ATS score.

## Run it

```bash
npm start
```

## Test it

```bash
npm install
```

```bash
npm test
```

`npm test` checks file length, runs unit and integration tests with 100% coverage, then browser tests on desktop, phone and tablet sizes. `npm run mutate` plants faults in the rules and checks a test fails for each.

## Privacy

Everything stays in your browser. No accounts, analytics, cookies or AI, and no network requests except for the app's own files.

## Licence

MIT, copyright Thomas Cherickal.

The heading fonts in `styles/fonts/` are bundled with the app and keep their own open licences, listed in `styles/fonts/OFL.txt`.
