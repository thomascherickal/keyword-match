// Sample postings kept with both texts, so Open shows the comparison again. [id, company, role, days ago, job, resume]
export const POSTINGS = [
  ['sample-3', 'Northwind Labs', 'Senior frontend engineer', 3, `Requirements
Strong TypeScript and React.
Experience with Next.js and REST APIs.
You care about accessibility and write unit tests with Jest.

Nice to have
GraphQL, Storybook and Playwright.`, `Rebuilt the checkout in React and TypeScript; conversion up 4%.
Wrote Jest unit tests for the payment forms.
Ran an accessibility audit and fixed 40 WCAG issues.
Built a design system in Storybook used by three teams.`],
  ['sample-4', 'Harbor Analytics', 'Data engineer', 6, `What you'll do
Build data pipelines that feed our warehouse.

Requirements
Python and SQL every day.
Airflow, dbt and Snowflake.
Must have worked with Kafka or another stream.

Bonus points
Spark and Terraform.`, `Moved 30 nightly jobs from cron to Airflow; failures down by half.
Wrote dbt models in SQL on top of Snowflake.
Python scripts for data quality checks.
Built a small Spark job for log parsing.`],
  ['sample-5', 'Kestrel Health', 'Machine learning engineer', 9, `Requirements
Python, PyTorch and scikit-learn.
You have shipped models with MLOps tooling such as MLflow.
Experience with AWS and Docker.

Preferred qualifications
LLMs, RAG and vector databases.
HIPAA experience is a plus.`, `Trained a PyTorch model that cut claim review time by 30%.
Packaged models in Docker and tracked runs in MLflow.
Built a RAG prototype over policy documents with pgvector.
Python and scikit-learn for feature work.`],
  ['sample-6', 'Lumen Cloud', 'Site reliability engineer', 12, `Requirements
Kubernetes, Terraform and Linux.
On-call experience and incident response.
Monitoring with Prometheus and Grafana.

Nice to have
Go, Istio and Argo CD.`, `Ran Kubernetes clusters on Linux for 200 services.
Wrote Terraform modules for three regions.
Set up Prometheus alerts and Grafana dashboards; pages down 35%.
Led incident response for a payments outage.`],
  ['sample-7', 'Orchard Payments', 'Backend engineer', 16, `Requirements
Java and Spring Boot.
PostgreSQL and Redis.
Microservices and API design.
Must know Docker.

Nice to have
Kafka and PCI DSS.`, `Built Spring Boot services in Java handling 2,000 payments a minute.
Tuned PostgreSQL queries; p95 latency from 900 ms to 120 ms.
Added Redis caching for exchange rates.
Split a monolith into four microservices.`],
  ['sample-8', 'Ridgeline Systems', 'Application security engineer', 20, `Requirements
Application security and threat modelling.
OWASP, penetration testing and SAST tools.
Python for automation.

Preferred skills
OAuth, Kubernetes and AWS.`, `Ran threat modelling sessions for 12 product teams.
Found and fixed OWASP top-ten issues in a pentest of our API.
Wrote Python tools to triage SAST findings.
Rolled out OAuth for internal tools.`],
];
