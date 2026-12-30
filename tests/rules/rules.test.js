import { describe, it, expect } from 'vitest';
import { compare, figure, active } from '../../src/rules/compare.js';
import { compile, find } from '../../src/rules/match.js';
import { heading, readJob, negated } from '../../src/rules/job.js';
import { otherTerms } from '../../src/rules/terms.js';
import { gapCsv, gapText, repeats } from '../../src/rules/gaps.js';
import { SKILLS } from '../../src/rules/skills/index.js';

const matcher = compile(SKILLS);
const names = (line) => find(line, matcher).map((h) => h.name);

describe('matching', () => {
  it('ships more than 300 skills in ten groups with no duplicate names', () => {
    expect(new Set(SKILLS.map((s) => s.name)).size).toBe(SKILLS.length);
    expect(SKILLS.length).toBeGreaterThan(300);
    expect(new Set(SKILLS.map((s) => s.group)).size).toBe(10);
  });
  it('matches whole terms, longest first, in any case', () => {
    expect(names('Node.js, .NET, F# and postgres with golang and CI/CD')).toEqual(['Node.js', '.NET', 'F#', 'PostgreSQL', 'Go', 'CI/CD']);
    expect(names('React Native')).toEqual(['React Native']);
    expect(names('Plan C-level go goes rust')).toEqual(['Rust']);
  });
  it('keeps C out of C++, C# and CI/CD even with those switched off', () => {
    expect(find('C++ C# CI/CD', compile([{ name: 'C', aliases: [], exact: true }]))).toEqual([]);
  });
  it('reads Go and R only in the right company', () => {
    expect(names('Go beyond.')).toEqual([]);
    expect(names('We ship. Go further.')).toEqual([]);
    expect(names('Go, Rust')).toEqual(['Go', 'Rust']);
    expect(names('- Go')).toEqual(['Go']);
    expect(names('John R. Smith')).toEqual([]);
    expect(names('R-squared')).toEqual([]);
    expect(names('Skills: R')).toEqual(['R']);
    expect(names('R, Julia')).toEqual(['R', 'Julia']);
    expect(names('the R language')).toEqual(['R']);
  });
  it('copes with an empty or one-sided dictionary', () => {
    expect(find('Go', compile([]))).toEqual([]);
    const both = compile([{ name: 'R', aliases: [], exact: true }, { name: 'R Studio', aliases: [] }]);
    expect(find('R Studio', both).map((h) => h.name)).toEqual(['R Studio']);
    expect(find('abc', compile([{ name: 'abc', aliases: [] }]))).toHaveLength(1);
  });
});

describe('reading the job', () => {
  it('knows headings, inline headings and unknown ones', () => {
    expect(heading('## Nice to have:').label).toBe('preferred');
    expect(heading('Requirements: Java')).toEqual({ label: 'required', rest: 'Java' });
    expect(heading('Our team:').label).toBe('general');
    expect(heading('We use Java.')).toBeNull();
    expect(heading('')).toBeNull();
  });
  it('labels sentences and skips company sections', () => {
    const job = 'About us\nWe love Java.\nBenefits\nSnacks\nResponsibilities\nYou write SQL. Docker is essential.\nWe are an equal opportunity employer.';
    expect(readJob(job).map((p) => [p.text, p.label])).toEqual([['You write SQL.', 'general'], ['Docker is essential.', 'required']]);
  });
  it('hears a negative', () => {
    const no = (s, word) => negated(s, { start: s.indexOf(word), end: s.indexOf(word) + word.length });
    expect(no('We do not use PHP', 'PHP')).toBe(true);
    expect(no("We don't use PHP", 'PHP')).toBe(true);
    expect(no('PHP is not required', 'PHP')).toBe(true);
    expect(no('No Java; PHP', 'PHP')).toBe(false);
    expect(no('Not only PHP', 'PHP')).toBe(false);
  });
});

describe('result and extras', () => {
  it('has no figure with no skills, and required wins', () => {
    expect(figure(0, 0, 0, 0)).toBeNull();
    const r = compare('Nice to have\nJava\nRequirements\nJava', 'none', SKILLS);
    expect([r.requiredMissing.length, r.preferredMissing.length]).toEqual([1, 0]);
    expect(active(SKILLS, [{ kind: 'off', name: 'Java' }, { kind: 'ignored', name: 'SQL' }])).toHaveLength(SKILLS.length - 1);
  });
  it('lists repeated capitalised terms only', () => {
    const job = 'We use Zorblat daily.\nOur Zorblat team. We meet Quux Cloud at Quux Cloud. Once Only. Python Python\nSkip Me and Skip Me';
    expect(otherTerms(job, SKILLS, ['skip me'])).toEqual(['Zorblat', 'Quux Cloud']);
  });
  it('writes the gap list and counts repeats', () => {
    expect(gapCsv(['Go', 'a"b'])).toBe('front,back,tags\n"What is Go, and when would you use it?",,"Go"\n"What is a""b, and when would you use it?",,"a""b"');
    expect(gapText(['Go'], [])).toBe('Required and missing:\n- Go');
    expect(repeats([{ asked: ['b', 'a', 'a'] }, { asked: ['b', 'c'] }])).toEqual([['b', 2], ['a', 1], ['c', 1]]);
  });
});
