---
lastUpdated: 2026-04-22
currentMilestone: "Milestone 0 - Setup"
currentLesson: "Lesson 0.1 - project structure and folder responsibilities"
sessionState: "ready_to_start"
overallProgress: "planning_complete"
---

# Learning Status

## Current Snapshot

- Current milestone: `Milestone 0 - Setup`
- Current lesson: `Lesson 0.1 - project structure and folder responsibilities`
- Current state: implementation scaffolding was reset so learning can restart with user hands-on practice
- Resume point: begin by discussing the project folder structure, then let the user create the first folders directly

## Completed Lessons

- On `2026-04-22`, the teaching-first workflow and progress tracking system were set up
- On `2026-04-22`, the workflow was updated so Codex teaches first and the user implements by default

## Concepts Already Covered

- Keep scope small and portfolio-friendly
- Split milestones into lesson-sized steps
- Explain concepts before implementation
- Keep a separate snapshot file and session log for continuity
- Codex should coach and review, not pre-implement by default
- The learning flow should prioritize user hands-on practice

## Key Decisions

- Use `AGENT.md` for collaboration and teaching rules
- Use `plan.md` for roadmap and lesson ordering
- Use this file as the single source of truth for the latest state
- Use `docs/learning-log.md` as the append-only history of sessions
- Update tracking docs automatically whenever meaningful progress is made
- Default to user implementation, with Codex giving explanation, exercises, review, and debugging help
- Only let Codex write lesson code when explicitly requested
- Create git commits automatically for verified, self-contained completed steps

## Next Lesson

- What we will build: the initial project folder structure
- Why it matters: a clear structure makes later backend lessons easier to understand and organize
- Concept focus: separation of responsibilities between frontend, backend, database schema, and docs
- Practice goal: the user creates the first folders after understanding why each one exists
- Done when: the user can explain the role of each top-level folder and create the basic structure directly

## Open Questions

- No blocker yet
- Unless the repository reveals a better constraint, keep the planned stack as `React or Next.js + Express + Prisma + PostgreSQL`
