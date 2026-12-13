# aws-invoice-platform

An invoice platform on AWS: a React frontend, a Node.js API, and an event-driven backend that processes invoice status changes, plus an AI agent that triages invoice errors.

> Status: work in progress. Tick the checklist below as you build, and replace every [bracket] with real details.

## Architecture

[Add an architecture diagram here: React on S3 + CloudFront -> API Gateway -> Lambda -> SQS (with dead-letter queue) -> Lambda workers -> DynamoDB, with SNS notifications and CloudWatch for logs, metrics and alarms.]

## Tech stack

- Frontend: React, hosted on S3 and CloudFront
- API: Node.js/Express, Lambda, API Gateway
- Data: DynamoDB
- Events: SQS (with dead-letter queue), SNS
- Infrastructure as code: Terraform
- CI/CD: GitHub Actions
- Observability: CloudWatch logs, metrics, dashboard and alarms
- AI agent: Python, DeepSeek API, Secrets Manager
- Tests: Jest

## Security

- No keys in code. Secrets live in AWS Secrets Manager or SSM Parameter Store.
- Least-privilege IAM roles for every service.
- Dependabot enabled. Threat model in `docs/security.md`.

## Results

Fill these in with real numbers as you measure them.

| Measure | Result |
| --- | --- |
| Events processed within 5 seconds | [x%] |
| Load test: requests per second | [x] |
| Median / p95 latency | [x ms / x ms] |
| Agent test cases passing | [x of x] |

## 28-day checklist

### Week 1: foundations and hosting
- [ ] Day 1: IAM basics, budget alert, MFA. Notes in `docs/aws-notes.md`
- [ ] Day 2: Deploy the Node/Express API on EC2
- [ ] Day 3: Host the React build on S3 with CloudFront
- [ ] Day 4: Move invoice data to DynamoDB
- [ ] Day 5: IAM role for the app (no keys), least-privilege policy
- [ ] Day 6: CloudWatch log group and basic alarms
- [ ] Day 7: README and architecture diagram

### Week 2: serverless and event-driven
- [ ] Day 8: First Lambda: "invoice status changed"
- [ ] Day 9: API Gateway endpoint in front of it
- [ ] Day 10: SQS queue with dead-letter queue
- [ ] Day 11: SNS notification when an invoice is marked Paid
- [ ] Day 12: Retries and idempotency
- [ ] Day 13: Jest unit tests for handlers and retry logic
- [ ] Day 14: Event flow diagram in the README

### Week 3: CI/CD, infrastructure as code, observability
- [ ] Day 15: GitHub Actions runs tests on every push
- [ ] Day 16: Workflow deploys the frontend to S3
- [ ] Day 17: Terraform for S3 and DynamoDB
- [ ] Day 18: Terraform for Lambda, SQS and IAM roles
- [ ] Day 19: Structured JSON logs and custom CloudWatch metrics
- [ ] Day 20: CloudWatch dashboard and alarms (add a screenshot)
- [ ] Day 21: "Operating this system": SLIs and SLOs

### Week 4: agent, security, polish
- [ ] Day 22: Triage agent in Lambda behind API Gateway
- [ ] Day 23: API key moved to Secrets Manager
- [ ] Day 24: Output schema validation, "needs human review" path, audit log
- [ ] Day 25: 20+ agent test cases and a reported pass rate
- [ ] Day 26: Dependabot, least-privilege review, `docs/security.md`
- [ ] Day 27: Load test, record real numbers in the Results table
- [ ] Day 28: Finish README, demo GIF, pin the repo on your profile

## Commit habits

- Commit as you work, with clear messages (for example "Add DLQ for invoice events").
- Use a branch and pull request for each feature, even when working alone.
- Never commit AWS keys, API keys or `.env` files. Keep them in `.gitignore`.

## What I learned

[Write 5 to 8 lines at the end: trade-offs you made, what failed, what you would change.]
