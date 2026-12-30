import { h, button, field } from '../core/dom.js';
import { SKILLS } from '../rules/skills/index.js';
import { addSkill } from './state.js';

export function skillsScreen(ctx) {
  const { skills, muted } = ctx.store.data;
  const name = h('input', { maxlength: 60 });
  const aliases = h('input', { maxlength: 200 });
  const add = async (event) => {
    event.preventDefault();
    if (!name.value.trim()) return;
    await addSkill(ctx, name.value.trim(), aliases.value.trim());
    ctx.rerender();
  };
  const drop = async (kind, id) => {
    await ctx.store.update((d) => { d[kind] = d[kind].filter((r) => r.id !== id); });
    ctx.rerender();
  };
  const rows = (kind, records, label, action) => h('ul', { class: 'terms' }, records.map((r) =>
    h('li', null, h('span', null, label(r)), button(action, () => drop(kind, r.id)))));
  return [
    h('h1', null, 'Skills'),
    h('p', { class: 'lead' }, `The dictionary has ${SKILLS.length} skills. Add your own, or bring back one you switched off.`),
    h('form', { class: 'card', onsubmit: add }, h('h2', null, 'Add a skill'),
      field('Name', name), field('Other names', aliases, 'Separate them with commas.'),
      h('button', { type: 'submit', class: 'btn primary' }, 'Add skill')),
    h('section', { class: 'card' }, h('h2', null, 'Your skills'),
      skills.length ? rows('skills', skills, (s) => (s.aliases ? `${s.name} (${s.aliases})` : s.name), 'Remove') : h('p', null, 'None yet.')),
    h('section', { class: 'card' }, h('h2', null, 'Switched off and ignored'),
      muted.length ? rows('muted', muted, (m) => m.name, 'Bring back') : h('p', null, 'Nothing is switched off.')),
  ];
}
