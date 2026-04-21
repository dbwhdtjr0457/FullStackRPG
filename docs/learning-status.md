---
lastUpdated: 2026-04-22
currentMilestone: "Milestone 0 - Setup"
currentLesson: "Lesson 0.3 - first runnable Express server"
sessionState: "lesson_0_2_complete"
overallProgress: "server_skeleton_initialized"
---

# Learning Status

## Current Snapshot

- Current milestone: `Milestone 0 - Setup`
- Current lesson: `Lesson 0.3 - first runnable Express server`
- Current state: the backend project skeleton now exists with `package.json`, `tsconfig.json`, and `src/index.ts`
- Resume point: explain how a Node.js server starts, then have the user install the first dependencies and write the smallest runnable Express server

## Completed Lessons

- On `2026-04-22`, the teaching-first workflow and progress tracking system were set up
- On `2026-04-22`, the workflow was updated so Codex teaches first and the user implements by default
- On `2026-04-22`, `Lesson 0.1` was completed by user hands-on practice through creating `apps/web`, `apps/server`, and `prisma`
- On `2026-04-22`, `Lesson 0.2` was completed by user hands-on practice through creating `apps/server/package.json`, `apps/server/tsconfig.json`, and `apps/server/src/index.ts`

## Concepts Already Covered

- Keep scope small and portfolio-friendly
- Split milestones into lesson-sized steps
- Explain concepts before implementation
- Keep a separate snapshot file and session log for continuity
- Codex should coach and review, not pre-implement by default
- The learning flow should prioritize user hands-on practice
- Separation of responsibilities between frontend, backend, and database structure
- A backend project needs a package file, TypeScript config, and entry file before it can become a runnable server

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

## Next Lesson

- What we will build: the first runnable Express server
- Why it matters: it turns the backend from a file skeleton into an actual running process that can answer requests
- Concept focus: Node.js process startup, dependencies, scripts, and how Express handles a route
- Practice goal: the user installs the needed packages, adds basic scripts, and writes a minimal server in `src/index.ts`
- Done when: the backend can start locally and return a simple response from one route

## Open Questions

- No blocker yet
- Unless the repository reveals a better constraint, keep the planned stack as `React or Next.js + Express + Prisma + PostgreSQL`
