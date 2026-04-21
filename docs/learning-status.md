---
lastUpdated: 2026-04-22
currentMilestone: "Milestone 0 - Setup"
currentLesson: "Lesson 0.4 - /health endpoint and local verification"
sessionState: "lesson_0_3_complete"
overallProgress: "express_server_running"
---

# Learning Status

## Current Snapshot

- Current milestone: `Milestone 0 - Setup`
- Current lesson: `Lesson 0.4 - /health endpoint and local verification`
- Current state: the backend now runs locally as an Express server and responds successfully from the root route
- Resume point: explain why `/health` should exist separately from `/`, then have the user add a dedicated health check endpoint and verify it locally

## Completed Lessons

- On `2026-04-22`, the teaching-first workflow and progress tracking system were set up
- On `2026-04-22`, the workflow was updated so Codex teaches first and the user implements by default
- On `2026-04-22`, `Lesson 0.1` was completed by user hands-on practice through creating `apps/web`, `apps/server`, and `prisma`
- On `2026-04-22`, `Lesson 0.2` was completed by user hands-on practice through creating `apps/server/package.json`, `apps/server/tsconfig.json`, and `apps/server/src/index.ts`
- On `2026-04-22`, `Lesson 0.3` was completed by user hands-on practice through building and running the first Express server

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

## Next Lesson

- What we will build: a dedicated `/health` endpoint
- Why it matters: it gives us a stable route for service health checks without mixing that concern with user-facing or learning routes
- Concept focus: endpoint purpose, health check conventions, and why verification routes are separated from normal application routes
- Practice goal: the user adds `GET /health` and verifies that it returns a simple success payload
- Done when: the backend responds successfully from `/health` and the user can explain why it exists separately from `/`

## Open Questions

- No blocker yet
- Unless the repository reveals a better constraint, keep the planned stack as `React or Next.js + Express + Prisma + PostgreSQL`
