---
lastUpdated: 2026-04-22
currentMilestone: "Milestone 0 - Setup"
currentLesson: "Lesson 0.5 - Prisma setup and database connection basics"
sessionState: "lesson_0_4_complete"
overallProgress: "health_check_verified"
---

# Learning Status

## Current Snapshot

- Current milestone: `Milestone 0 - Setup`
- Current lesson: `Lesson 0.5 - Prisma setup and database connection basics`
- Current state: the backend now runs locally and exposes a dedicated `/health` endpoint for verification
- Resume point: explain what Prisma does between the server and PostgreSQL, then have the user install Prisma and create the first schema setup files

## Completed Lessons

- On `2026-04-22`, the teaching-first workflow and progress tracking system were set up
- On `2026-04-22`, the workflow was updated so Codex teaches first and the user implements by default
- On `2026-04-22`, `Lesson 0.1` was completed by user hands-on practice through creating `apps/web`, `apps/server`, and `prisma`
- On `2026-04-22`, `Lesson 0.2` was completed by user hands-on practice through creating `apps/server/package.json`, `apps/server/tsconfig.json`, and `apps/server/src/index.ts`
- On `2026-04-22`, `Lesson 0.3` was completed by user hands-on practice through building and running the first Express server
- On `2026-04-22`, `Lesson 0.4` was completed by user hands-on practice through adding and verifying the `/health` endpoint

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

## Next Lesson

- What we will build: the first Prisma setup for the backend
- Why it matters: Prisma will become the bridge between Express route handlers and the PostgreSQL database
- Concept focus: ORM basics, Prisma schema purpose, and where database structure is defined
- Practice goal: the user installs Prisma, initializes the base setup, and understands what files Prisma adds
- Done when: the project has the first Prisma setup files and the user can explain Prisma's role in the stack

## Open Questions

- No blocker yet
- Unless the repository reveals a better constraint, keep the planned stack as `React or Next.js + Express + Prisma + PostgreSQL`
