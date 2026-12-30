const quote = (v) => `"${v.replaceAll('"', '""')}"`;

export const gapCsv = (names) =>
  ['front,back,tags', ...names.map((n) => `${quote(`What is ${n}, and when would you use it?`)},,${quote(n)}`)].join('\n');

export const gapText = (required, preferred) =>
  [['Required and missing', required], ['Preferred and missing', preferred]]
    .filter(([, list]) => list.length)
    .map(([title, list]) => `${title}:\n${list.map((n) => `- ${n}`).join('\n')}`)
    .join('\n\n');

/** How many saved postings asked for each skill. */
export function repeats(comparisons) {
  const counts = new Map();
  for (const c of comparisons) for (const name of new Set(c.asked)) counts.set(name, (counts.get(name) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
