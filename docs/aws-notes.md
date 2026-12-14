# Day 1: AWS account setup notes

## Root user vs IAM user vs role
- **Root user:** the email I signed up with. It has full control of the account,
  including billing and closing it, so I only use it for rare tasks.
- **IAM user:** an identity for me (or a program) with only the permissions
  I give it. I use this for daily work instead of root.
- **Role:** a set of permissions that a service or person assumes temporarily.
  It has no long-term password or keys, so it is safer for things like
  Lambda or EC2 that need to call other AWS services.
- **Policy:** a JSON document that allows or denies actions.
  **Least privilege** means giving only the permissions needed.

## Why I set up MFA
Multi-factor authentication adds a second check (a code from an
authenticator app) on top of the password. If my password leaks,
someone still cannot sign in. I turned it on for [root / my IAM user / both].

## Why I set a budget alert
AWS bills for what is used, and a forgotten resource can keep costing money.
I created a monthly budget of [amount] with email alerts at [50% and 100%]
so I find out early instead of getting a surprise bill.

## Region
I chose [Mumbai (ap-south-1)] because [it is closest to me, so latency is
lower, and I want to keep all my resources in one Region while learning].

## What I did today
- [ ] Created the account and protected the root user
- [ ] Set a budget alert
- [ ] Created an IAM admin user with MFA
- [ ] Installed the AWS CLI
- [ ] Read one AWS-managed policy and one custom policy

## Questions I still have
- [Write one or two things you were unsure about]


## Day 2: EC2 and deploying a Node API

### What I built
A small Express API (`Backend/server.js`) with `/health` and `/invoices`
endpoints, deployed on an EC2 instance in [ap-south-1].

### Key terms
- **EC2:** a virtual server I rent from AWS.
- **AMI:** the template the server starts from. I used [Amazon Linux 2023].
- **Instance type:** the size of the server. I used [t3.micro].
- **Key pair:** a private key file for SSH login. It is never committed to Git.
- **Security group:** a firewall. SSH is open to my IP only, and port 3000
  is open so the API can be reached.
- **pm2:** keeps the Node app running after I close the terminal.

### What I did
1. Wrote the API and tested it locally.
2. Launched the instance and downloaded the key pair.
3. Connected with SSH and installed Node and Git.
4. Cloned my repo and started the API.
5. Opened http://[public-ip]:3000/health and saw the JSON response.

### Problems I hit and how I fixed them
- [Write any real error and what fixed it]

### Cost and safety
- I [stopped / terminated] the instance when I finished.
- The .pem file is in .gitignore.
- SSH is not open to the whole internet.

### What I still want to understand
- [One or two things]