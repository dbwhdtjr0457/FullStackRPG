---
lastUpdated: 2026-04-23
currentMilestone: "Milestone 1 - Auth"
currentLesson: "Lesson 1.1 - User model and auth foundation"
sessionState: "lesson_0_7_complete"
overallProgress: "setup_complete"
---

# Learning Status

## Current Snapshot

- Current milestone: `Milestone 1 - Auth`
- Current lesson: `Lesson 1.1 - User model and auth foundation`
- Current state: the first `User` migration exists, Prisma reports the database schema is up to date, and the server still builds and responds on `/health`
- Resume point: start the auth milestone by connecting the existing `User` model to the first signup flow and the request/response shape it will need

## Completed Lessons

- On `2026-04-22`, the teaching-first workflow and progress tracking system were set up
- On `2026-04-22`, the workflow was updated so Codex teaches first and the user implements by default
- On `2026-04-22`, `Lesson 0.1` was completed by user hands-on practice through creating `apps/web`, `apps/server`, and `prisma`
- On `2026-04-22`, `Lesson 0.2` was completed by user hands-on practice through creating `apps/server/package.json`, `apps/server/tsconfig.json`, and `apps/server/src/index.ts`
- On `2026-04-22`, `Lesson 0.3` was completed by user hands-on practice through building and running the first Express server
- On `2026-04-22`, `Lesson 0.4` was completed by user hands-on practice through adding and verifying the `/health` endpoint
- On `2026-04-22`, `Lesson 0.5` was completed by user hands-on practice through installing Prisma and generating the base setup files
- On `2026-04-22`, `Lesson 0.6` was completed by user hands-on practice through adding the first `User` model to `schema.prisma`
- On `2026-04-23`, `Lesson 0.7` was completed by user hands-on practice through creating and understanding the first `User` migration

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
- A Prisma `model` block is the source definition for an application entity and later maps to a database table
- Attributes like `@id`, `@unique`, and `@default(...)` describe important database constraints and defaults
- Generated Prisma model files are derived artifacts, while `schema.prisma` remains the source of truth
- `prisma migrate dev` turns schema changes into versioned migration files and applies them to the database
- Migration files are shared database history, not throwaway local artifacts
- `validate`, `generate`, and `migrate` serve different roles and should not be mentally grouped as the same kind of command
- `prisma migrate status` is a useful verification step for checking whether local migration history matches the database state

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
- Treat `apps/server/prisma/schema.prisma` as the only file that should be edited for Prisma data modeling
- Use `DIRECT_URL` in `apps/server/prisma.config.ts` for Prisma schema operations against the current PostgreSQL setup

## Next Lesson

- What we will build: the first auth foundation around the existing `User` model
- Why it matters: a browser RPG needs user identity before it can safely attach saved progress, characters, or battle history to the right person
- Concept focus: request body handling, route responsibility, and how API input will map onto the existing user table
- Practice goal: prepare the backend for the first signup flow and understand the data path from HTTP request to persisted user record
- Done when: the server is ready to accept signup input and the user can explain the basic signup flow from request to database

## Open Questions

- No blocker yet
- Unless the repository reveals a better constraint, keep the planned stack as `React or Next.js + Express + Prisma + PostgreSQL`
- Decide in Milestone 1 whether auth should use JWTs or a simpler cookie-based flow for the first implementation
