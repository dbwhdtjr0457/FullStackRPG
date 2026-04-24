---
lastUpdated: 2026-04-24
currentMilestone: "Milestone 1 - Auth"
currentLesson: "Lesson 1.5 - JWT auth middleware basics"
sessionState: "lesson_1_4_complete"
overallProgress: "jwt_issuance_ready"
---

# Learning Status

## Current Snapshot

- Current milestone: `Milestone 1 - Auth`
- Current lesson: `Lesson 1.5 - JWT auth middleware basics`
- Current state: the login route still verifies credentials correctly, now returns a signed JWT on success, keeps `401` for invalid credentials, and still responds on `/health`
- Resume point: read the JWT from an `Authorization` header, verify it with `JWT_SECRET`, and attach current-user identity to protected requests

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
- On `2026-04-23`, `Lesson 1.1` was completed by user hands-on practice through adding the first JSON signup route and request validation flow
- On `2026-04-23`, `Lesson 1.2` was completed by user hands-on practice through persisting signup data with Prisma and hashing the password before storage
- On `2026-04-24`, `Lesson 1.3` was completed by user hands-on practice through verifying login credentials against stored password hashes
- On `2026-04-24`, `Lesson 1.4` was completed by user hands-on practice through issuing the first JWT from a successful login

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
- `express.json()` is required before Express can reliably read JSON request bodies from `req.body`
- A route can be useful before it reaches the database if it already defines the API contract and failure/success response shape
- Returning `400 Bad Request` for missing required fields is part of making an API predictable to clients
- Prisma's generated client in this project is imported from `src/generated/prisma`, not from the default `@prisma/client` runtime entry
- Prisma 7's driver adapter flow can require constructing `PrismaClient` with an adapter such as `PrismaPg`
- Application runtime code may need its own `dotenv` loading even when Prisma CLI config already imports `dotenv/config`
- A signup route should store `passwordHash`, never the raw password string
- `409 Conflict` is an appropriate response when a unique field such as email is already taken
- Login verification reuses the stored salt from `passwordHash` and hashes the submitted password again before comparing
- `401 Unauthorized` is a better fit than separate user-not-found and wrong-password messages when validating credentials
- A login response should return safe user fields only and continue hiding `passwordHash`
- A JWT is a signed token, not an encrypted container, so payloads should avoid sensitive data
- A successful login can return both safe user info and a signed JWT for later authenticated requests
- Common JWT payload fields such as `sub`, `iat`, and `exp` are enough for the first authentication flow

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
- Use `PrismaPg` with `DATABASE_URL` in application runtime code for the current PostgreSQL connection path
- Use JWTs as the first auth transport so protected-route logic can be taught with explicit request headers before cookie handling
- Keep `JWT_SECRET` in `apps/server/.env` and sign the first login token with a one-hour expiry

## Next Lesson

- What we will build: the first middleware that verifies a Bearer token
- Why it matters: a token only becomes useful once protected routes can read it and trust the identity inside it
- Concept focus: `Authorization: Bearer ...` parsing, JWT verification, and attaching auth data onto the request object
- Practice goal: create a reusable middleware that rejects missing or invalid tokens before protected logic runs
- Done when: a protected route can reject unauthenticated requests with `401` and accept a valid JWT by reading the identity from the verified token

## Open Questions

- No blocker yet
- Unless the repository reveals a better constraint, keep the planned stack as `React or Next.js + Express + Prisma + PostgreSQL`
