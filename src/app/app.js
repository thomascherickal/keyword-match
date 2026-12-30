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
