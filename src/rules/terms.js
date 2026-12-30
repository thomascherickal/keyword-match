import { compile, find } from './match.js';
import { readJob } from './job.js';

const COMMON = new Set('a about all also an and any are as at be bonus but by can candidate company description do experience for from have if in is it job must nice of on or our plus preferred required requirements responsibilities role skills so strong team that the their they this to us we what who will with work you your'.split(' '));

/** Capitalised phrases that repeat and are not in the dictionary. */
export function otherTerms(job, skills, ignored = []) {
  const matcher = compile(skills);
  const skip = new Set(ignored.map((t) => t.toLowerCase()));
  const counts = new Map();
  for (const { text } of readJob(job)) {
    let rest = text;
    for (const hit of find(text, matcher)) rest = rest.slice(0, hit.start) + ' '.repeat(hit.end - hit.start) + rest.slice(hit.end);
    for (const m of rest.matchAll(/[A-Z][A-Za-z0-9]+(?: [A-Z][A-Za-z0-9]+)*/g)) {
      const words = m[0].split(' ').filter((w) => !COMMON.has(w.toLowerCase()));
      const term = words.join(' ');
      // A lone capital at the start of a sentence is usually just grammar.
      const opening = /^[\s#*•-]*$/.test(rest.slice(0, m.index));
      if (!term || (opening && m[0] === term && words.length === 1) || skip.has(term.toLowerCase())) continue;
      counts.set(term, (counts.get(term) ?? 0) + 1);
    }
  }
  return [...counts].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([term]) => term);
}
