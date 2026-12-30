import { describe, it, expect, vi, afterEach } from 'vitest';
import { $, byText, click, labelled, type, settle, start, go } from './helpers.js';

afterEach(() => vi.useRealTimers());
const job = () => labelled('Job description');
const resume = () => labelled('Your resume');

describe('terms and sample data', () => {
  it('accepts or ignores other terms', async () => {
    const ctx = await start();
    type(job(), 'We use Zorblat and Quux. Our team likes Zorblat and Quux');
    type(resume(), 'x');
    click('Compare');
    byText('Accept').click();
    await settle();
    byText('Ignore').click();
    await settle();
    expect([ctx.store.data.skills.length, ctx.store.data.muted.length]).toEqual([1, 1]);
    expect(byText('Accept')).toBeUndefined();
  });
  it('drops the sample texts with the sample data', async () => {
    const ctx = await start('', { sample: true });
    click('Remove sample data');
    await settle();
    go(ctx, '');
    expect(job().value).toBe('');
  });
});
