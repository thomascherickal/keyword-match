import { describe, it, expect, vi, afterEach } from 'vitest';
import { $, $$, byText, click, labelled, type, settle, start, go } from './helpers.js';

afterEach(() => vi.useRealTimers());
const submit = () => $('form').dispatchEvent(new Event('submit', { cancelable: true }));

describe('history and skills', () => {
  it('saves with and without the texts', async () => {
    const ctx = await start();
    type(labelled('Job description'), 'Java required');
    type(labelled('Your resume'), 'none');
    type(labelled('Job description'), 'Java required. SQL required.');
    type(labelled('Your resume'), 'SQL');
    click('Compare');
    submit();
    expect($('.toasts').textContent).toContain('Add a company or a role first.');
    type(labelled('Company'), 'Acme');
    submit();
    await settle();
    $$('form input[type=checkbox]')[0].click();
    submit();
    await settle();
    expect(ctx.store.data.comparisons.map((c) => c.job)).toEqual([undefined, 'Java required. SQL required.']);
    go(ctx, 'history');
    expect($('.repeats').textContent).toBe('Java2 of 2SQL2 of 2');
    click('Open');
    go(ctx, '');
    expect(labelled('Job description').value).toBe('Java required. SQL required.');
  });
  it('deletes with undo and shows odd records', async () => {
    const ctx = await start('history');
    click('Compare a posting');
    go(ctx, 'history');
    await ctx.store.update((d) => d.comparisons.push({ id: '1', company: '', role: 'Dev', date: '2027-01-01', asked: [], missing: [], updatedAt: 1 }));
    ctx.rerender();
    expect($('.saved').textContent).toContain('No figure');
    expect($('.saved').textContent).toContain('Nothing missing.');
    byText('Delete').click();
    await settle();
    expect(ctx.store.data.comparisons).toHaveLength(0);
    $('.toasts button').click();
    await settle();
    expect(ctx.store.data.comparisons).toHaveLength(1);
  });
  it('adds and removes your own skills and brings muted ones back', async () => {
    const ctx = await start('skills');
    submit();
    type(labelled('Name'), 'Zorblat');
    submit();
    await settle();
    type(labelled('Name'), 'Quux');
    type(labelled('Other names'), 'qx, ');
    submit();
    await settle();
    expect($('main').textContent).toContain('Quux (qx,)');
    await ctx.store.update((d) => d.muted.push({ id: 'm', name: 'Java', kind: 'off', updatedAt: 1 }));
    ctx.rerender();
    click('Bring back');
    await settle();
    byText('Remove').click();
    await settle();
    expect([ctx.store.data.skills.length, ctx.store.data.muted.length]).toEqual([1, 0]);
    go(ctx, '');
    type(labelled('Job description'), 'Must know qx');
    type(labelled('Your resume'), 'Quux');
    click('Compare');
    expect($('.count').textContent).toBe('100%word match');
  });
});
