import { dateStamp } from '../core/files.js';
import { POSTINGS } from './sample-postings.js';
import { POSTING_RESULTS } from './sample-results.js';
import { HISTORY } from './sample-history.js';

const JOB = `Requirements
Must know Python, SQL and Kubernetes.
Experience with AWS and CI/CD.
Terraform is a plus.

Nice to have
Kafka and Grafana dashboards.
No PHP experience needed.`;
const RESUME = `Built Python services that cut report time from 2 hours to 9 minutes.
Wrote SQL for the finance team.
Deployed to AWS with GitHub Actions and continuous integration.
Set up Grafana alerts.`;
const DAY = 86400000;

export function sample(now) {
  const tag = { updatedAt: now, sample: true };
  const saved = (id, company, role, date, figure, asked, missing, texts = {}) =>
    ({ id, company, role, date, figure, asked, missing, ...texts, ...tag });
  const ago = (days) => dateStamp(now - days * DAY);
  return {
    comparisons: [
      saved('sample-1', 'Example Labs', 'Platform engineer', '2027-01-12', 67,
        ['Python', 'SQL', 'Kubernetes', 'AWS', 'CI/CD', 'Terraform', 'Kafka', 'Grafana'], ['Kubernetes', 'Terraform', 'Kafka'], { job: JOB, resume: RESUME }),
      saved('sample-2', 'Acme Data', 'Backend engineer', '2027-01-08', 60, ['Python', 'SQL', 'Docker', 'Kubernetes'], ['Docker', 'Kubernetes']),
      ...POSTINGS.map(([id, company, role, days, job, resume]) => saved(id, company, role, ago(days), ...POSTING_RESULTS[id], { job, resume })),
      ...HISTORY.map(([id, company, role, days, ...rest]) => saved(id, company, role, ago(days), ...rest)),
    ],
  };
}
