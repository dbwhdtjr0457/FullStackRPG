---
lastUpdated: 2026-04-22
currentMilestone: "Milestone 0 - Setup"
currentLesson: "Lesson 0.2 - minimal Express server and request flow"
sessionState: "lesson_0_1_complete"
overallProgress: "structure_initialized"
---

# Learning Status

## Current Snapshot

- Current milestone: `Milestone 0 - Setup`
- Current lesson: `Lesson 0.2 - minimal Express server and request flow`
- Current state: the top-level project folders were created by the user and the structure lesson is complete
- Resume point: explain what a backend server entry point is, then have the user initialize the first server files inside `apps/server`

## Completed Lessons

- On `2026-04-22`, the teaching-first workflow and progress tracking system were set up
- On `2026-04-22`, the workflow was updated so Codex teaches first and the user implements by default
- On `2026-04-22`, `Lesson 0.1` was completed by user hands-on practice through creating `apps/web`, `apps/server`, and `prisma`

## Concepts Already Covered

- Keep scope small and portfolio-friendly
- Split milestones into lesson-sized steps
- Explain concepts before implementation
- Keep a separate snapshot file and session log for continuity
- Codex should coach and review, not pre-implement by default
- The learning flow should prioritize user hands-on practice
- Separation of responsibilities between frontend, backend, and database structure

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

## Next Lesson

- What we will build: the first backend server entry point inside `apps/server`
- Why it matters: it gives the backend a clear starting point and helps explain how requests are handled
- Concept focus: what a Node.js server process is, what an entry file does, and how Express will fit in later
- Practice goal: the user initializes the minimal backend package and server source structure
- Done when: `apps/server` has a clear starting file layout ready for the first runnable server

## Open Questions

- No blocker yet
- Unless the repository reveals a better constraint, keep the planned stack as `React or Next.js + Express + Prisma + PostgreSQL`
