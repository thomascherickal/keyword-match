import { describe, it, expect } from 'vitest';
import { compare, figure } from '../../src/rules/compare.js';
import { SKILLS } from '../../src/rules/skills/index.js';

const run = (job, resume) => {
  const r = compare(job, resume, SKILLS);
  const names = (list) => list.map((e) => e.name);
  return { figure: r.figure, rm: names(r.requiredMissing), rf: names(r.requiredFound), pm: names(r.preferredMissing), pf: names(r.preferredFound) };
};
const listed = (r) => [...r.rm, ...r.rf, ...r.pm, ...r.pf];

describe('the worked examples', () => {
  it('4 required with 3 found and 4 preferred with 2 found is 67', () => {
    expect(figure(3, 4, 2, 4)).toBe(67);
  });
  it('2 required with 2 found and none preferred is 100', () => {
    expect(figure(2, 2, 0, 0)).toBe(100);
  });
  it('K8s is Kubernetes', () => {
    expect(run('Must know K8s', 'Ran Kubernetes in production').rf).toEqual(['Kubernetes']);
  });
  it('Java is not JavaScript', () => {
    expect(run('Java required', 'Five years of JavaScript').rm).toEqual(['Java']);
  });
  it('C++ found, C# missing, C not listed', () => {
    const r = run('C++ and C# required', 'C++');
    expect([r.rf, r.rm, listed(r).includes('C')]).toEqual([['C++'], ['C#'], false]);
  });
  it('Go to market is not Go; services in Go and Python are both found', () => {
    expect(listed(run('Help us with our Go to market plan', ''))).toEqual([]);
    expect(run('Services in Go and Python', '').rm).toEqual(['Go', 'Python']);
  });
  it('R&D is not R; Python or R finds both', () => {
    expect(listed(run('Experience in R&D', ''))).toEqual([]);
    expect(run('Python or R', '').rm).toEqual(['Python', 'R']);
  });
  it('"Terraform is a plus" is preferred under Requirements', () => {
    expect(run('Requirements\nTerraform is a plus', '').pm).toEqual(['Terraform']);
  });
  it('ignores PHP in "No PHP experience needed"', () => {
    expect(listed(run('No PHP experience needed', ''))).toEqual([]);
  });
  it('compares two 20,000 character texts in under a second', () => {
    const text = 'Requirements\nMust know Python, Kubernetes, Go, R and C++ to build data pipelines. '.repeat(250).slice(0, 20000);
    const start = performance.now();
    compare(text, text, SKILLS);
    expect(performance.now() - start).toBeLessThan(1000);
  });
});
