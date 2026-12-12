<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Commits and deploys: read before every commit

Vercel runs on the Hobby plan and builds only commits from the account owner. On Dec 11, 2026 a commit authored as support@iogai.com was BLOCKED and the site change did not go live until it was redeployed.

1. Before the first commit in any session, run:
   `git config user.name "iogai"` and `git config user.email "iogai.url@gmail.com"`
2. Never commit as support@iogai.com or any other address.
3. After every push, confirm the Vercel deployment is Ready, then open the live page and check the change is there. A change is not done until the live site shows it.
4. Public text on iogai.com and igorogai.com must match: prices, warranty, service area, phone.
