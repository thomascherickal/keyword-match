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
  routes: [
    { path: '', label: 'Compare', render: compareScreen },
    { path: 'history', label: 'History', render: historyScreen },
    { path: 'skills', label: 'Skills', render: skillsScreen },
  ],
};
