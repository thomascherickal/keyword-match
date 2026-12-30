import languages from './languages.js';
import frameworks from './frameworks.js';
import data from './data.js';
import cloud from './cloud.js';
import devops from './devops.js';
import ai from './ai.js';
import security from './security.js';
import testing from './testing.js';
import practices from './practices.js';
import tools from './tools.js';

export const SKILLS = [languages, frameworks, data, cloud, devops, ai, security, testing, practices, tools]
  .flatMap(([group, list]) => list.split('; ').map((entry) => {
    const exact = entry.startsWith('=');
    const [name, ...aliases] = entry.slice(exact ? 1 : 0).split('|');
    return { name, aliases, group, exact };
  }));
