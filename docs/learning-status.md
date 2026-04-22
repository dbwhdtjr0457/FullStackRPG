---
lastUpdated: 2026-04-22
currentMilestone: "Milestone 0 - Setup"
currentLesson: "Lesson 0.6 - Prisma schema anatomy and first User model draft"
sessionState: "lesson_0_5_complete"
overallProgress: "prisma_initialized"
---

# Learning Status

## Current Snapshot

- Current milestone: `Milestone 0 - Setup`
- Current lesson: `Lesson 0.6 - Prisma schema anatomy and first User model draft`
- Current state: Prisma is installed in `apps/server`, the base schema/config/env files exist, and `prisma validate` plus `prisma generate` succeed
- Resume point: explain the `generator`, `datasource`, and `model` blocks in `schema.prisma`, then have the user add the first `User` model

## Completed Lessons

- On `2026-04-22`, the teaching-first workflow and progress tracking system were set up
- On `2026-04-22`, the workflow was updated so Codex teaches first and the user implements by default
- On `2026-04-22`, `Lesson 0.1` was completed by user hands-on practice through creating `apps/web`, `apps/server`, and `prisma`
- On `2026-04-22`, `Lesson 0.2` was completed by user hands-on practice through creating `apps/server/package.json`, `apps/server/tsconfig.json`, and `apps/server/src/index.ts`
- On `2026-04-22`, `Lesson 0.3` was completed by user hands-on practice through building and running the first Express server
- On `2026-04-22`, `Lesson 0.4` was completed by user hands-on practice through adding and verifying the `/health` endpoint
- On `2026-04-22`, `Lesson 0.5` was completed by user hands-on practice through installing Prisma and generating the base setup files

## Concepts Already Covered

- Keep scope small and portfolio-friendly
- Split milestones into lesson-sized steps
- Explain concepts before implementation
- Keep a separate snapshot file and session log for continuity
- Codex should coach and review, not pre-implement by default
- The learning flow should prioritize user hands-on practice
- Separation of responsibilities between frontend, backend, and database structure
- A backend project needs a package file, TypeScript config, and entry file before it can become a runnable server
- A Node.js backend becomes a real service only when a process starts listening on a port
- Express routes map an HTTP method and path to a handler function
- `build`, `start`, and local request checks are part of verifying a backend step
- A health check endpoint should stay simple and separate from normal application routes
- A backend step is more trustworthy when a dedicated verification route responds successfully
- Prisma setup creates a schema file, config file, and environment variable template
- `prisma validate` checks schema correctness and `prisma generate` creates the Prisma Client code used by the app

## Key Decisions

- Use `AGENT.md` for collaboration and teaching rules
- Use `plan.md` for roadmap and lesson ordering
- Use this file as the single source of truth for the latest state
- Use `docs/learning-log.md` as the append-only history of sessions
- Update tracking docs automatically whenever meaningful progress is made
- Default to user implementation, with Codex giving explanation, exercises, review, and debugging help
- Only let Codex write lesson code when explicitly requested
- Create git commits automatically for verified, self-contained completed steps
- Use `apps/web`, `apps/server`, and `prisma` as the initial top-level project structure
- Use `apps/server/package.json`, `apps/server/tsconfig.json`, and `apps/server/src/index.ts` as the minimal backend starting layout
- Use Express as the first server framework for the backend learning flow
- Keep generated server artifacts out of git with a root `.gitignore`
- Use `/health` as the dedicated local service verification route
- Keep the active Prisma setup inside `apps/server`
- Keep Prisma environment variables out of git with `apps/server/.gitignore`
- Generate Prisma Client into `apps/server/src/generated/prisma`

## Next Lesson

- What we will build: the first `User` model in `schema.prisma`
- Why it matters: it is the first real description of application data and the starting point for auth-related persistence
- Concept focus: `generator`, `datasource`, and `model` blocks, plus what `DATABASE_URL` means
- Practice goal: the user adds a minimal `User` model and verifies the schema with Prisma
- Done when: `schema.prisma` contains a valid first `User` model and the user can explain each top-level Prisma block

## Open Questions

- No blocker yet
- Unless the repository reveals a better constraint, keep the planned stack as `React or Next.js + Express + Prisma + PostgreSQL`
