/** Splits a job description into sentences labelled required, preferred or general. */
const HEADINGS = [
  ['skip', /^(about (us|the company|our company)|who we are|our (story|values|mission)|benefits|perks( and benefits)?|what we offer|why (join|us).*|compensation.*|equal (employment )?opportunity.*|diversity.*)$/],
  ['preferred', /^((preferred|desired|desirable|bonus|plus)( (skills|qualifications|experience|points))?|nice[- ]to[- ]haves?|pluses)$/],
  ['required', /^((required|minimum|basic) (skills|qualifications|experience|requirements)|requirements|required|must[- ]haves?|what you(['’]ll)? (bring|need)|qualifications|skills)$/],
  ['general', /^(responsibilities|what you(['’]ll| will) do|the role|about (the role|the job|you)|overview|summary|tech stack|description)$/],
];

export function heading(line) {
  const m = line.match(/^[\s#*•-]*([^:]{2,60}?)\**\s*(?::\s*\**(.*))?$/);
  if (!m) return null;
  const title = m[1].trim().toLowerCase();
  const rest = (m[2] ?? '').trim();
  const known = HEADINGS.find(([, re]) => re.test(title));
  if (known) return { label: known[0], rest };
  // An unknown heading, such as "Our team:", ends the section before it.
  return !rest && line.includes(':') && title.split(/\s+/).length <= 5 ? { label: 'general', rest } : null;
}

const PREFERRED = /\b(a plus|nice[- ]to[- ]have|preferred|bonus|desirable)\b/i;
const REQUIRED = /\b(must|required|essential)\b/i;
export const sentences = (line) => line.split(/(?<=[.!?])\s+(?=[A-Z])/);

export function readJob(text) {
  const out = [];
  let section = 'general';
  text.split(/\r?\n/).forEach((line, number) => {
    const head = heading(line.trim());
    if (head) section = head.label;
    const body = head ? head.rest : line;
    if (section === 'skip' || /equal opportunity employer/i.test(body)) return;
    for (const part of sentences(body)) {
      if (!part.trim()) continue;
      const label = PREFERRED.test(part) ? 'preferred' : REQUIRED.test(part) ? 'required' : section;
      out.push({ text: part, line: number, label });
    }
  });
  return out;
}

const DENY = /\b(no|not|without|never)\b|n['’]t\b/i;
const DENY_AFTER = /^[^.;,]*?\b(not|n['’]t) (required|needed|necessary)\b/i;

/** True when the words around a hit say the skill is not wanted. */
export function negated(sentence, hit) {
  const clause = sentence.slice(0, hit.start).split(/;|\bbut\b/i).at(-1);
  return (DENY.test(clause) && !/\bnot only\b/i.test(clause)) || DENY_AFTER.test(sentence.slice(hit.end));
}
