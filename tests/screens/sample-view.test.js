import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, $, $$, settle } from './helpers.js';

afterEach(() => vi.useRealTimers());

const texts = (card) => [...card.querySelectorAll('h4, p')].map((p) => p.textContent);

describe('the Sample Data tab', () => {
  it('shows every saved comparison grouped by role family, then adds them all', async () => {
    const ctx = await start('sample-data');
    expect($$('main h2').map((h) => h.textContent)).toEqual(['Comparisons (20)']);
    expect($$('.sample-group h3').map((h) => h.textContent)).toEqual(['Backend, embedded and testing (4)', 'Data and AI (6)', 'Frontend and mobile (3)', 'Infrastructure and security (5)', 'Other roles (2)']);
    expect($$('.sample-card')).toHaveLength(20);
    const example = $$('.sample-card').find((c) => c.textContent.includes('Example Labs'));
    expect(texts(example)).toEqual(['Example Labs, Platform engineer', '12 Jan 2027: 67% word match', 'Asked for: Python, SQL, Kubernetes, AWS, CI/CD, Terraform, Kafka, Grafana', 'Missing: Kubernetes, Terraform, Kafka']);
    $('#sample-add-all').click();
    await settle();
    expect(ctx.store.data.comparisons).toHaveLength(20);
  });
});
