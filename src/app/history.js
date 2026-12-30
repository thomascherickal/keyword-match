import { h, button } from '../core/dom.js';
import { emptyState } from '../ui/empty.js';
import { repeats } from '../rules/gaps.js';

export function historyScreen(ctx) {
  const list = [...ctx.store.data.comparisons].sort((a, b) => b.date.localeCompare(a.date));
  if (!list.length) {
    return [h('h1', null, 'History'), emptyState(ctx, 'Nothing saved yet',
      'Save a comparison to see which skills repeat across postings.', 'Compare a posting', () => ctx.go(''))];
  }
  const open = (c) => {
    ctx.draft = { job: c.job, resume: c.resume, done: true };
    ctx.go('');
  };
  const drop = async (c) => {
    await ctx.store.update((d) => { d.comparisons = d.comparisons.filter((x) => x.id !== c.id); });
    ctx.toast('Comparison deleted.', async () => {
      await ctx.store.update((d) => d.comparisons.push(c));
      ctx.rerender();
    });
    ctx.rerender();
  };
  return [
    h('h1', null, 'History'),
    h('section', { class: 'card' }, h('h2', null, 'What repeats'),
      h('p', { class: 'hint' }, `Postings that asked for each skill, out of ${list.length} saved.`),
      h('ol', { class: 'repeats' }, repeats(list).map(([name, n]) => h('li', null, h('span', null, name), h('strong', null, `${n} of ${list.length}`))))),
    h('ul', { class: 'saved' }, list.map((c) => h('li', { class: 'card' },
      h('h2', null, [c.company, c.role].filter(Boolean).join(', ')),
      h('p', null, `${c.date}. ${c.figure === undefined || c.figure === null ? 'No figure' : `${c.figure}% word match`}.`),
      h('p', null, c.missing.length ? `Missing: ${c.missing.join(', ')}` : 'Nothing missing.'),
      h('div', { class: 'row' }, c.job && button('Open', () => open(c)), button('Delete', () => drop(c), 'danger'))))),
  ];
}
