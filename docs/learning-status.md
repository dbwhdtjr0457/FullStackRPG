---
lastUpdated: 2026-04-27
currentMilestone: "Milestone 2 - Character"
currentLesson: "Lesson 2.3 - Character API polish basics"
sessionState: "lesson_2_2_complete"
overallProgress: "lesson_tests_backfilled"
---

# Learning Status

## Current Snapshot

- Current milestone: `Milestone 2 - Character`
- Current lesson: `Lesson 2.3 - Character API polish basics`
- Current state: protected current-character endpoints have been added and verified; authenticated users can create and fetch their own character, unauthenticated requests are rejected, duplicate character creation returns `409`, and each completed lesson from `Lesson 0.1` through `Lesson 2.2` now has its own test file
- Resume point: tighten the character API by validating `name` on creation and converting the JWT `sub` value to a number before using it in Prisma queries; update `npm run test:character` so the test gates that lesson too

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
- On `2026-04-26`, `Lesson 1.5` was completed by user hands-on practice and jointly verified through adding JWT auth middleware and a protected `/me` route
- On `2026-04-26`, `Lesson 2.1` was completed by user hands-on practice through adding and migrating the first `Character` model
- On `2026-04-27`, `Lesson 2.2` was completed by user hands-on practice and Codex verification through adding protected `GET /me/character` and `POST /me/character` routes
- On `2026-04-27`, a reusable `npm run test:character` script was added so the user can rerun the character API checks locally
- On `2026-04-27`, the learning workflow was updated so every lesson-sized implementation step needs a reusable test or verification command that passes before the step is considered complete
- On `2026-04-27`, test files were backfilled for `Lesson 0.1` through `Lesson 2.2`, with `npm run test:lessons` running the full set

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
- Express middleware can sit before protected route logic and reject a request before the route handler runs
- The `Authorization: Bearer ...` header is the simple first transport for sending a JWT back to the API
- `jwt.verify(...)` both checks the signature and returns the trusted identity payload when the token is valid
- `res.locals` can carry request-scoped server data, such as verified auth identity, from middleware to later route handlers
- Strict TypeScript requires explicit types for standalone middleware parameters such as `Request`, `Response`, and `NextFunction`
- A database relation connects two models so one record can belong to another record
- A one-to-one relation can be represented with an optional relation field on one side and a unique foreign key on the other side
- `Character.userId @unique` means a single user cannot have multiple character rows
- Foreign keys let the database enforce ownership links instead of leaving that rule only in application code
- `@updatedAt` lets Prisma refresh a timestamp automatically whenever the row changes
- A protected resource route can use the verified JWT identity to decide which database row belongs to the current user
- `Character.userId` should be queried when looking up the current user's character, because `Character.id` and `User.id` are separate primary keys
- Prisma `connect` links a new record to an already-existing related record through the relation field
- `404 Not Found` is a reasonable first response when the authenticated user does not have a character yet
- `409 Conflict` is a reasonable first response when the authenticated user tries to create a second character
- A small integration test script can verify a backend flow by making real HTTP requests against the local server
- Test data should be unique and cleaned up so repeated local checks do not pollute the database
- Tests are part of the learning contract, not a disposable afterthought; each step should define what passing looks like before coding starts
- A test suite can keep one file per lesson while sharing small helper functions for common HTTP, DB cleanup, and assertion behavior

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
- Store verified JWT identity in `res.locals.auth` for the first protected-route implementation
- Model the first RPG character as a one-to-one optional `User.character` relation
- Store character progression fields directly on `Character` for the first simple MVP slice
- Use `/me/character` as the first current-user character resource endpoint
- Use `npm run test:character` as the first reusable local test command for the character API
- Treat the current lesson's test command as the gate for marking that lesson complete
- Use `npm run test:lessons` to run all completed-lesson tests
- Use `npm run test:lesson -- lesson-x-y` to run one completed-lesson test

## Test Files

- `lesson-0-1-project-structure.test.ts`
- `lesson-0-2-server-baseline.test.ts`
- `lesson-0-3-express-server.test.ts`
- `lesson-0-4-health-endpoint.test.ts`
- `lesson-0-5-prisma-setup.test.ts`
- `lesson-0-6-user-model.test.ts`
- `lesson-0-7-user-migration.test.ts`
- `lesson-1-1-signup-validation.test.ts`
- `lesson-1-2-signup-persistence.test.ts`
- `lesson-1-3-login-verification.test.ts`
- `lesson-1-4-jwt-issuance.test.ts`
- `lesson-1-5-auth-middleware.test.ts`
- `lesson-2-1-character-model.test.ts`
- `lesson-2-2-current-character-api.test.ts`

## Next Lesson

- What we will build: small polish for the current character API before connecting it to a UI
- Why it matters: API routes should fail predictably when clients send incomplete input or when token payload values need conversion
- Concept focus: request validation, converting trusted identity payloads into DB-ready values, and keeping error responses intentional
- Practice goal: update `/me/character` routes so `res.locals.auth.sub` is converted with `Number(...)` and `POST /me/character` returns `400` when `name` is missing or blank
- Test gate: update and run `npm run test:character`; optionally run `npm run test:lessons` before committing
- Done when: build passes, valid create/fetch still work, duplicate create still returns `409`, missing character name returns `400`, and `npm run test:character` passes

## Open Questions

- No blocker yet
- Unless the repository reveals a better constraint, keep the planned stack as `React or Next.js + Express + Prisma + PostgreSQL`
