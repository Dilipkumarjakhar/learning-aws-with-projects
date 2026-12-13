\# Day 1: AWS account setup notes



\## Root user vs IAM user vs role

\- \*\*Root user:\*\* the email I signed up with. It has full control of the account,

&#x20; including billing and closing it, so I only use it for rare tasks.

\- \*\*IAM user:\*\* an identity for me (or a program) with only the permissions

&#x20; I give it. I use this for daily work instead of root.

\- \*\*Role:\*\* a set of permissions that a service or person assumes temporarily.

&#x20; It has no long-term password or keys, so it is safer for things like

&#x20; Lambda or EC2 that need to call other AWS services.

\- \*\*Policy:\*\* a JSON document that allows or denies actions.

&#x20; \*\*Least privilege\*\* means giving only the permissions needed.



\## Why I set up MFA

Multi-factor authentication adds a second check (a code from an

authenticator app) on top of the password. If my password leaks,

someone still cannot sign in. I turned it on for \[root / my IAM user / both].



\## Why I set a budget alert

AWS bills for what is used, and a forgotten resource can keep costing money.

I created a monthly budget of \[amount] with email alerts at \[50% and 100%]

so I find out early instead of getting a surprise bill.



\## Region

I chose \[Mumbai (ap-south-1)] because \[it is closest to me, so latency is

lower, and I want to keep all my resources in one Region while learning].



\## What I did today

\- \[ ] Created the account and protected the root user

\- \[ ] Set a budget alert

\- \[ ] Created an IAM admin user with MFA

\- \[ ] Installed the AWS CLI

\- \[ ] Read one AWS-managed policy and one custom policy



\## Questions I still have

\- \[Write one or two things you were unsure about]

