/** Finds skills in one line of text. Whole terms only, longest first. */
const escape = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function pattern(terms, flags) {
  if (!terms.length) return null;
  const body = [...terms].sort((a, b) => b.length - a.length).map(escape).join('|');
  return new RegExp(`(?<![A-Za-z0-9_&#+.])(?:${body})(?![A-Za-z0-9_&#+])`, flags);
}

export function compile(skills) {
  const exact = new Map();
  const loose = new Map();
  for (const skill of skills) {
    if (skill.exact) exact.set(skill.name, skill.name);
    else loose.set(skill.name.toLowerCase(), skill.name);
    // Aliases ignore case, so "golang" always means Go.
    for (const alias of skill.aliases) loose.set(alias.toLowerCase(), skill.name);
  }
  return { exact, loose, exactRe: pattern([...exact.keys()], 'g'), looseRe: pattern([...loose.keys()], 'gi') };
}

const CUES = /\b(language|languages|python|statistics|sql|programming)\b/i;
const LIST_BEFORE = /(?:[,/|:(]|^\s*[-*•])\s*$/;
const LIST_AFTER = /^\s*[,/|)]/;

/** "Go" and "R" are ordinary words or letters, so they need company. */
function believable(name, line, start, end) {
  const before = line.slice(0, start);
  const after = line.slice(end);
  if ((name === 'C' || name === 'R') && (/[-'’]$/.test(before) || /^[-'’]/.test(after))) return false;
  if (name === 'Go') {
    if (/^\s+to\b/i.test(after)) return false;
    const first = /(^|[.!?])\s*[-*•]?\s*$/.test(before);
    return !first || LIST_AFTER.test(after) || after.trim() === '';
  }
  if (name === 'R') return CUES.test(line) || LIST_BEFORE.test(before) || LIST_AFTER.test(after);
  return true;
}

export function find(line, matcher) {
  const hits = [];
  for (const [re, names, key] of [[matcher.exactRe, matcher.exact, (t) => t], [matcher.looseRe, matcher.loose, (t) => t.toLowerCase()]]) {
    if (!re) continue;
    for (const m of line.matchAll(re)) {
      hits.push({ name: names.get(key(m[0])), start: m.index, end: m.index + m[0].length });
    }
  }
  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  let used = 0;
  return hits.filter((h) => {
    if (h.start < used || !believable(h.name, line, h.start, h.end)) return false;
    used = h.end;
    return true;
  });
}
