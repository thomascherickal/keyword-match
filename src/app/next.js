import { h, button } from '../core/dom.js';
import { download, copyText } from '../core/files.js';
import { gapCsv, gapText } from '../rules/gaps.js';

const STEPS = ['Name it the way the posting does.', 'Put it in a line with a result.', 'Be ready to defend it in an interview.'];

export function nextSteps(ctx, result) {
  const answer = (name) => ctx.store.data.answers.find((a) => a.id === name)?.choice;
  const names = (list) => list.map((e) => e.name);
  const missing = [...result.requiredMissing, ...result.preferredMissing];
  const have = names(missing).filter((n) => answer(n) === 'have');
  const gaps = (list) => names(list).filter((n) => answer(n) !== 'have' && answer(n) !== 'no');
  const learning = names(missing).filter((n) => answer(n) === 'learning');
  const copy = async () => {
    const ok = await copyText(gapText(gaps(result.requiredMissing), gaps(result.preferredMissing)));
    ctx.toast(ok === false ? 'Copying is blocked in this browser.' : 'Gap list copied.');
  };
  return h('section', { class: 'card' }, h('h2', null, 'What to do next'),
    have.map((name) => h('fieldset', null, h('legend', null, name),
      STEPS.map((step) => h('label', { class: 'check' }, h('input', { type: 'checkbox' }), ` ${step}`)))),
    h('p', null, learning.length ? `On your gap list: ${learning.join(', ')}.` : 'Mark a skill "I am learning this" to put it on your gap list.'),
    h('div', { class: 'row' },
      button('Copy the gap list', copy),
      learning.length > 0 && button('Download CSV for Gap Drill', () => download('gap-list.csv', gapCsv(learning), 'text/csv'), 'primary')));
}
