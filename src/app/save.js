import { h, field } from '../core/dom.js';
import { newId, dateStamp } from '../core/files.js';

export function saveForm(ctx, draft, result) {
  const company = h('input', { maxlength: 80 });
  const role = h('input', { maxlength: 80 });
  const texts = h('input', { type: 'checkbox' });
  const save = async (event) => {
    event.preventDefault();
    if (!company.value.trim() && !role.value.trim()) return ctx.toast('Add a company or a role first.');
    const missing = [...result.requiredMissing, ...result.preferredMissing].map((e) => e.name);
    const asked = [...missing, ...[...result.requiredFound, ...result.preferredFound].map((e) => e.name)];
    await ctx.store.update((d) => d.comparisons.push({
      id: newId(), company: company.value.trim(), role: role.value.trim(), date: dateStamp(ctx.now()),
      figure: result.figure, asked, missing, updatedAt: ctx.now(),
      ...(texts.checked ? { job: draft.job, resume: draft.resume } : {}),
    }));
    return ctx.toast('Saved to History.');
  };
  return h('form', { class: 'card', onsubmit: save }, h('h2', null, 'Save this comparison'),
    h('div', { class: 'grid' }, field('Company', company), field('Role', role)),
    h('label', { class: 'check' }, texts, ' Also keep both texts'),
    h('button', { type: 'submit', class: 'btn primary' }, 'Save'));
}
