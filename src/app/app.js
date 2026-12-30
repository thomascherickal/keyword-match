import { sample } from './sample.js';
import { compareScreen } from './compare-screen.js';
import { historyScreen } from './history.js';
import { skillsScreen } from './skills.js';

const common = { id: 'str', updatedAt: 'num', sample: { opt: 'bool' } };

export const app = {
  slug: 'keyword-match',
  name: 'Keyword Match',
  about: 'Compare a job description with your resume and see which required and preferred skills are missing, without your text leaving this device. It goes with Chapters 1 and 4 of RECRUITED.',
  defaults: { remember: false, resume: '' },
  settingsSpec: { remember: 'bool', resume: 'str' },
  collections: {
    skills: { ...common, name: 'str', aliases: 'str' },
    muted: { ...common, name: 'str', kind: { oneOf: ['off', 'ignored'] } },
    answers: { ...common, choice: { oneOf: ['have', 'learning', 'no'] } },
    comparisons: {
      ...common, company: 'str', role: 'str', date: 'str', figure: { opt: 'num' },
      asked: { list: 'str' }, missing: { list: 'str' }, job: { opt: 'str' }, resume: { opt: 'str' },
    },
  },
  labels: { skills: 'your skills', muted: 'switched-off terms', answers: 'answers', comparisons: 'comparisons' },
  sample,
  explain: {
    what: "Keyword Match compares a job description with your resume and shows which required and preferred skills are missing. It runs entirely on your device, so your resume is never uploaded. Saved comparisons build a picture of what employers in your field keep asking for.",
    steps: [
      "Open Compare and paste the job description, then your resume.",
      "Press Compare. Required and preferred skills are split into found and missing.",
      "Open a skill to see the lines behind it, and switch off a false match.",
      "Save the comparison so it appears in History.",
      "Open Skills to see which missing skills come up again and again across jobs.",
    ],
    preview: "history",
  },
  ai: {
    queries: [
      "Which required skills from this job are missing from my resume?",
      "Rewrite one resume bullet to show a missing skill honestly.",
      "Which of my skills match this job best, and how should I lead with them?",
      "Explain the difference between required and preferred skills in a posting.",
      "How do applicant tracking systems read keywords, in plain words?",
      "Suggest a resume summary that fits this job without stuffing keywords.",
      "Which missing skills could I learn quickly, and which would take months?",
      "Are any of my keywords too vague to count? How do I make them specific?",
      "What should I say in a cover note about a skill gap?",
      "Compare my last three comparisons: what keeps coming up as missing?",
    ],
  },
  routes: [
    { path: '', label: 'Compare', render: compareScreen },
    { path: 'history', label: 'History', render: historyScreen },
    { path: 'skills', label: 'Skills', render: skillsScreen },
  ],
};
