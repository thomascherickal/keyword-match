import { h, button } from '../core/dom.js';
import { otherTerms } from '../rules/terms.js';
import { addSkill, mute } from './state.js';

export function terms(ctx, draft, skills, draw) {
  const found = otherTerms(draft.job, skills, ctx.store.data.muted.map((m) => m.name));
  if (!found.length) return null;
  const then = (action) => async () => {
    await action();
    draw();
  };
  return h('section', { class: 'card' }, h('h2', null, 'Other terms we noticed'),
    h('p', { class: 'hint' }, 'These do not affect the figure unless you accept them.'),
    h('ul', { class: 'terms' }, found.map((term) => h('li', null, h('span', null, term),
      button('Accept', then(() => addSkill(ctx, term))),
      button('Ignore', then(() => mute(ctx, term, 'ignored')))))));
}
