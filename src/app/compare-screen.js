import { h, fill, button, field } from '../core/dom.js';
import { autosaver } from '../ui/autosave.js';
import { emptyState } from '../ui/empty.js';
import { draftFor } from './state.js';
import { resultView } from './result.js';

export function compareScreen(ctx) {
  const draft = draftFor(ctx);
  const out = h('div', { class: 'stack result', tabindex: '-1' });
  const draw = () => fill(out, draft.done && resultView(ctx, draft, draw));
  const keep = () => ctx.store.update((d) => {
    d.settings.resume = d.settings.remember ? draft.resume : '';
  });
  const saver = autosaver(ctx, keep);
  const box = (key, label, hint) => {
    const area = h('textarea', {
      rows: 10, value: draft[key], spellcheck: 'false',
      oninput: () => {
        draft[key] = area.value;
        draft.sample = false;
        if (key === 'resume' && ctx.store.data.settings.remember) saver.touch();
      },
    });
    const file = h('input', {
      type: 'file', accept: '.txt,.md,text/plain,text/markdown',
      onchange: async () => {
        if (!file.files[0]) return;
        area.value = await file.files[0].text();
        area.dispatchEvent(new Event('input'));
      },
    });
    return h('section', { class: `card box ${key}` }, field(label, area, hint), field(`Or open a text file for the ${key === 'job' ? 'job' : 'resume'}`, file));
  };
  const remember = h('input', {
    type: 'checkbox', checked: ctx.store.data.settings.remember,
    onchange: async () => {
      await ctx.store.update((d) => { d.settings.remember = remember.checked; });
      await keep();
    },
  });
  const run = () => {
    if (!draft.job.trim() || !draft.resume.trim()) return ctx.toast('Paste both texts first.');
    draft.done = true;
    draw();
    out.focus();
    return ctx.announce('Comparison ready.');
  };
  draw();
  const untouched = !ctx.store.data.comparisons.length && !draft.job && !draft.done;
  return [
    h('h1', null, 'Compare'),
    h('div', { class: 'pair' },
      box('job', 'Job description', 'For a PDF or Word file, open it, select all, copy, then paste here.'),
      h('div', { class: 'stack' },
        box('resume', 'Your resume', 'Your resume never leaves this device.'),
        h('label', { class: 'check' }, remember, ' Remember my resume on this device'))),
    button('Compare', run, 'primary big'),
    out,
    untouched && emptyState(ctx, 'Two pastes and one click', 'Every finding is traced to a line of your text. Nothing is sent anywhere.',
      'Start pasting', () => ctx.win.document.querySelector('textarea').focus()),
  ];
}
