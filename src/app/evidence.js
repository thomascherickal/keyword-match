import { h } from '../core/dom.js';

const line = ({ text, start, end }) => h('li', null, text.slice(0, start), h('mark', null, text.slice(start, end)), text.slice(end));

export const evidence = (entry) => [
  h('h4', null, 'In the job description'),
  h('ul', { class: 'lines' }, entry.job.map(line)),
  h('h4', null, 'In your resume'),
  entry.resume.length ? h('ul', { class: 'lines' }, entry.resume.map(line)) : h('p', null, 'Not found.'),
];
