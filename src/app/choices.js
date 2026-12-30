import { h, button } from '../core/dom.js';

const CHOICES = [['have', 'I have this - add it with proof'], ['learning', 'I am learning this - add to my gap list'], ['no', 'I do not have this']];

export function choices(ctx, name, draw) {
  const current = ctx.store.data.answers.find((a) => a.id === name)?.choice;
  const pick = async (choice) => {
    await ctx.store.update((d) => {
      d.answers = [...d.answers.filter((a) => a.id !== name), { id: name, choice, updatedAt: ctx.now() }];
    });
    draw();
  };
  return h('div', { class: 'picks', role: 'group', 'aria-label': `Your answer for ${name}` },
    CHOICES.map(([value, label]) => button(label, () => pick(value), current === value ? 'primary' : '', { 'aria-pressed': String(current === value) })));
}
