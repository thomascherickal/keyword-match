import { h, button } from '../core/dom.js';
import { compare } from '../rules/compare.js';
import { skillsFor, mute } from './state.js';
import { evidence } from './evidence.js';
import { choices } from './choices.js';
import { nextSteps } from './next.js';
import { terms } from './terms-view.js';
import { saveForm } from './save.js';

const GROUPS = [
  ['requiredMissing', 'Required and missing', 'bad'], ['requiredFound', 'Required and found', 'good'],
  ['preferredMissing', 'Preferred and missing', 'warn'], ['preferredFound', 'Preferred and found', 'good'],
];

export function resultView(ctx, draft, draw) {
  const skills = skillsFor(ctx.store.data);
  const result = compare(draft.job, draft.resume, skills);
  draft.open ??= new Set();
  const off = async (name) => {
    await mute(ctx, name, 'off');
    draw();
  };
  const skill = (entry, missing) => {
    const details = h('details', { class: 'skill', ontoggle: () => draft.open[details.open ? 'add' : 'delete'](entry.name) },
      h('summary', null, entry.name),
      evidence(entry),
      button('Not a match: switch off', () => off(entry.name)));
    details.open = draft.open.has(entry.name);
    return h('li', null, details, missing && choices(ctx, entry.name, draw));
  };
  return [
    h('section', { class: 'card hero' },
      result.figure === null
        ? h('p', null, 'No figure: no skills from the dictionary were found in this job description. Add your own on the Skills screen, or paste the requirements section.')
        : h('p', { class: 'count' }, h('strong', null, `${result.figure}%`), 'word match'),
      h('p', { class: 'hint' }, "This is a word comparison, not an ATS score or a prediction. Employers' systems differ."),
      h('p', { class: 'hint' }, 'Skills with no "required" or "preferred" signal count as required.')),
    h('div', { class: 'pair' }, GROUPS.map(([key, title, tone]) =>
      h('section', { class: `card group ${tone}`, 'data-group': key },
        h('h2', null, `${title} (${result[key].length})`),
        h('ul', null, result[key].map((e) => skill(e, key.endsWith('Missing'))))))),
    terms(ctx, draft, skills, draw),
    nextSteps(ctx, result),
    saveForm(ctx, draft, result),
  ];
}
