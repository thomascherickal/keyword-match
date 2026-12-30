import { SKILLS } from '../rules/skills/index.js';
import { active } from '../rules/compare.js';
import { newId } from '../core/files.js';

/** The dictionary plus the person's own skills, minus the ones switched off. */
export function skillsFor({ skills, muted }) {
  const own = skills.map((s) => ({ name: s.name, aliases: s.aliases.split(',').map((a) => a.trim()).filter(Boolean), exact: false }));
  return active([...SKILLS, ...own], muted);
}

/** What is typed in the two boxes, kept while moving between screens. */
export function draftFor(ctx) {
  const { comparisons, settings } = ctx.store.data;
  const example = comparisons.find((c) => c.sample && c.job);
  const typed = ctx.draft && (ctx.draft.job || ctx.draft.resume);
  if (example && !typed) ctx.draft = { job: example.job, resume: example.resume, done: true, sample: true };
  // The made-up texts leave with the sample data.
  if (!example && ctx.draft?.sample) ctx.draft = null;
  ctx.draft ??= { job: '', resume: settings.remember ? settings.resume : '', done: false };
  return ctx.draft;
}

export const addSkill = (ctx, name, aliases = '') =>
  ctx.store.update((d) => d.skills.push({ id: newId(), name, aliases, updatedAt: ctx.now() }));

export const mute = (ctx, name, kind) =>
  ctx.store.update((d) => d.muted.push({ id: newId(), name, kind, updatedAt: ctx.now() }));
