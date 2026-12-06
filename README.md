# User Login | Next.js Authentication Starter

An authentication learning project using Next.js App Router, Clerk and a PostgreSQL user schema defined with Prisma.

## Features
- Clerk provider and sign-in/sign-up route components.
- Authentication middleware.
- Prisma user model with unique Clerk ID and email, optional profile fields and timestamps.
- Reusable shadcn-style UI components.

## Tech stack
Next.js 16, React 19, TypeScript, Clerk, Prisma 7, PostgreSQL and Tailwind CSS.

## Getting started
```bash
git clone https://github.com/himanshuji003/User-login.git
cd User-login
npm install
```
Configure Clerk publishable and secret keys in your local environment. Configure the PostgreSQL connection according to prisma.config.ts. Review the Prisma client generator configuration before generating the client or applying migrations.

Run npm run dev and open http://localhost:3000.

## Structure
- app/(auth): authentication pages
- app/layout.tsx: Clerk provider
- middleware.ts: authentication middleware
- prisma: user schema and migration
- components/ui: reusable UI components

## Current status
This is an early-stage authentication starter. The home page is minimal, and end-to-end user synchronization with PostgreSQL has not been verified.

## Author

[Himanshu Kushwaha](https://github.com/himanshuji003)
