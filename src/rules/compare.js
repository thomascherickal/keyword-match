import { compile, find } from './match.js';
import { readJob, negated } from './job.js';

export const figure = (rf, rt, pf, pt) =>
  rt + pt === 0 ? null : Math.floor((100 * (2 * rf + pf)) / (2 * rt + pt) + 0.5);

export const active = (skills, muted) => {
  const off = new Set(muted.filter((m) => m.kind === 'off').map((m) => m.name));
  return skills.filter((s) => !off.has(s.name));
};

export function compare(job, resume, skills) {
  const matcher = compile(skills);
  const found = new Map();
  const note = (name) => found.get(name) ?? found.set(name, { name, labels: new Set(), job: [], resume: [] }).get(name);
  for (const part of readJob(job)) {
    for (const hit of find(part.text, matcher)) {
      if (negated(part.text, hit)) continue;
      const entry = note(hit.name);
      entry.labels.add(part.label);
      entry.job.push({ text: part.text, start: hit.start, end: hit.end });
    }
  }
  for (const line of resume.split(/\r?\n/)) {
    for (const hit of find(line, matcher)) {
      found.get(hit.name)?.resume.push({ text: line, start: hit.start, end: hit.end });
    }
  }
  const groups = { requiredMissing: [], requiredFound: [], preferredMissing: [], preferredFound: [] };
  for (const entry of [...found.values()].sort((a, b) => a.name.localeCompare(b.name))) {
    // General counts as required, and required wins over preferred.
    const kind = entry.labels.has('required') || entry.labels.has('general') ? 'required' : 'preferred';
    groups[`${kind}${entry.resume.length ? 'Found' : 'Missing'}`].push(entry);
  }
  const { requiredMissing: rm, requiredFound: rf, preferredMissing: pm, preferredFound: pf } = groups;
  return { ...groups, figure: figure(rf.length, rf.length + rm.length, pf.length, pf.length + pm.length) };
}
