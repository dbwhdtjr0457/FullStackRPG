# Learning Log

This file is append-only.
Use it to record each meaningful learning session in a compact format.

## 2026-04-22 - Session 001

### Goal

- establish a teaching-first workflow
- make progress tracking easy for future Codex sessions

### What Changed

- updated `AGENT.md` so lessons follow `build -> why -> concept -> practice -> verify -> recap`
- updated `plan.md` so milestones are treated as lesson sequences rather than single work sessions
- added `docs/learning-status.md` as the current-state snapshot
- added `docs/learning-log.md` as the session history

### What We Learned

- the project should be resumed from a small snapshot file, not by rereading the whole roadmap every time
- automatic doc updates should happen at lesson boundaries so they do not interrupt the main learning flow

### Current Resume Point

- next start from `Lesson 0.1 - project structure and folder responsibilities`

## 2026-04-22 - Session 002

### Goal

- complete `Lesson 0.1`
- establish the initial project folder layout

### What Changed

- created `apps/web` for the future frontend app
- created `apps/server` for the future backend API
- created `prisma` for schema and migrations
- added `docs/project-structure.md` to explain why each folder exists
- updated `docs/learning-status.md` to move the project to `Lesson 0.2`

### What We Learned

- project structure is an early form of architecture, even before any code exists
- separating responsibilities now makes later backend lessons easier to understand

### Current Resume Point

- next start from `Lesson 0.2 - minimal Express server and request flow`

## 2026-04-22 - Session 003

### Goal

- complete `Lesson 0.2`
- create the first runnable backend server

### What Changed

- initialized `apps/server/package.json`
- installed `express`, `typescript`, `tsx`, `@types/node`, and `@types/express`
- added `apps/server/tsconfig.json`
- added `apps/server/src/index.ts` as the backend entry point
- added a root `.gitignore` for server dependencies and build output
- verified the server with `npm run build`, `npm run start`, and `curl http://localhost:3001`
- updated `docs/learning-status.md` to move the project to `Lesson 0.3`

### What We Learned

- a backend server starts from a single entry file that creates the app and starts listening on a port
- Express route handlers are just functions attached to an HTTP method and path
- local verification should include both build success and an actual request/response check

### Current Resume Point

- next start from `Lesson 0.3 - health endpoint and local verification`

## 2026-04-22 - Session 004

### Goal

- reset the repo to a true hands-on starting point
- switch the learning mode from Codex-led implementation to user-led practice

### What Changed

- removed the Codex-created practice scaffolding in `apps/` and `prisma/`
- removed the generated structure doc and `.gitignore` that were part of the Codex-led implementation pass
- reset `docs/learning-status.md` so the project resumes from `Lesson 0.1`
- updated `AGENT.md` and `plan.md` so Codex explains, assigns exercises, reviews, and only codes when explicitly asked

### What We Learned

- there is a real difference between seeing a solution and learning by implementing it directly
- the default workflow should protect hands-on practice instead of replacing it

### Current Resume Point

- next start from `Lesson 0.1 - project structure and folder responsibilities`

## 2026-04-22 - Session 005

### Goal

- make completed implementation steps commit automatically

### What Changed

- updated `AGENT.md` with an explicit automatic git commit policy
- updated `plan.md` so the workflow includes automatic commits for verified, self-contained steps
- updated `docs/learning-status.md` to record auto-commit as a project workflow decision

### What We Learned

- automatic commits need clear guardrails so they capture completed work without bundling partial or unrelated changes

### Current Resume Point

- next start from `Lesson 0.1 - project structure and folder responsibilities`

## 2026-04-22 - Session 006

### Goal

- complete `Lesson 0.1` through user hands-on practice

### What Changed

- verified that the user created `apps/web`, `apps/server`, and `prisma`
- updated `docs/learning-status.md` to move the project to `Lesson 0.2`

### Step Type

- user-implemented

### What We Learned

- even before writing app code, choosing folder responsibilities is an important architectural decision
- separating frontend, backend, and database structure early reduces confusion in later lessons

### Current Resume Point

- next start from `Lesson 0.2 - minimal Express server and request flow`

## 2026-04-22 - Session 007

### Goal

- complete `Lesson 0.2` through user hands-on practice

### What Changed

- verified that the user created `apps/server/package.json`
- verified that the user created `apps/server/tsconfig.json`
- verified that the user created `apps/server/src/index.ts`
- updated `docs/learning-status.md` to move the project to `Lesson 0.3`
- refined the lesson sequence in `plan.md` so a runnable Express server comes before the dedicated health endpoint lesson

### Step Type

- user-implemented

### What We Learned

- a backend server project needs basic configuration files before real runtime code can make sense
- separating file setup from server runtime setup makes the learning steps easier to digest

### Current Resume Point

- next start from `Lesson 0.3 - first runnable Express server`

## 2026-04-22 - Session 008

### Goal

- complete `Lesson 0.3` through user hands-on practice

### What Changed

- verified that the user installed the first backend dependencies in `apps/server`
- verified that the user updated `apps/server/package.json` scripts
- verified that the user filled `apps/server/tsconfig.json`
- verified that the user wrote the first runnable Express server in `apps/server/src/index.ts`
- verified the step with `npm run build`, `npm run start`, and `curl http://localhost:3001`
- updated `docs/learning-status.md` to move the project to `Lesson 0.4`
- added a root `.gitignore` for generated server artifacts

### Step Type

- user-implemented

### What We Learned

- a backend server is only meaningful once a running process listens for requests and returns a response
- local verification should include build success, process startup, and a real HTTP response check

### Current Resume Point

- next start from `Lesson 0.4 - /health endpoint and local verification`

## 2026-04-22 - Session 009

### Goal

- complete `Lesson 0.4` through user hands-on practice

### What Changed

- verified that the user added `GET /health` in `apps/server/src/index.ts`
- verified the step with `npm run build`, `npm run start`, and `curl http://localhost:3001/health`
- updated `docs/learning-status.md` to move the project to `Lesson 0.5`

### Step Type

- user-implemented

### What We Learned

- health check routes should stay simple, predictable, and separate from general application routes
- backend verification is clearer when there is a dedicated endpoint whose only job is to confirm service health

### Current Resume Point

- next start from `Lesson 0.5 - Prisma setup and database connection basics`

## 2026-04-22 - Session 010

### Goal

- complete `Lesson 0.5` through user hands-on practice

### What Changed

- verified that the user installed `prisma` and `@prisma/client` in `apps/server`
- verified that the user initialized Prisma with PostgreSQL settings
- verified the generated files `apps/server/prisma/schema.prisma`, `apps/server/prisma.config.ts`, and `apps/server/.env`
- verified the step with `npx prisma validate` and `npx prisma generate`
- updated `docs/learning-status.md` to move the project to `Lesson 0.6`
- refined `plan.md` so the next Prisma step is learning the schema blocks and drafting the first model

### Step Type

- user-implemented

### What We Learned

- Prisma setup is not just a package install; it establishes the schema, config, environment variable shape, and generated client flow
- there is a useful difference between initializing Prisma and actually defining the first application model

### Current Resume Point

- next start from `Lesson 0.6 - Prisma schema anatomy and first User model draft`

## 2026-04-22 - Session 011

### Goal

- complete `Lesson 0.6` through user hands-on practice

### What Changed

- verified that the user added the first `User` model to `apps/server/prisma/schema.prisma`
- verified the step with `npx prisma validate` and `npx prisma generate`
- updated `docs/learning-status.md` to move the project to `Lesson 0.7`
- refreshed `plan.md` current focus so the next step is the first migration flow

### Step Type

- user-implemented

### What We Learned

- `schema.prisma` is the source of truth for Prisma data modeling, while generated files are outputs
- defining a model and turning that model into a real database table are separate learning steps

### Current Resume Point

- next start from `Lesson 0.7 - User model migration flow`

## 2026-04-23 - Session 012

### Goal

- complete `Lesson 0.7` through user hands-on practice

### What Changed

- verified that the user created the first migration files in `apps/server/prisma/migrations`
- verified the migration step with `npx prisma validate`, `npx prisma generate`, and `npx prisma migrate status`
- verified the repository still works with `npm run build`, `npm run start`, and `curl http://localhost:3001/health`
- updated `docs/learning-status.md` to move the project to `Lesson 1.1`

### Step Type

- user-implemented

### What We Learned

- `schema.prisma` describes the intended data model, while migration files record the concrete SQL history that moves the database toward that model
- `generate` creates application-side Prisma tooling, but only migration commands change the database structure
- a setup milestone is more trustworthy when both database status and application health are verified before moving on

### Current Resume Point

- next start from `Lesson 1.1 - User model and auth foundation`

## 2026-04-23 - Session 013

### Goal

- complete `Lesson 1.1` through user hands-on practice

### What Changed

- verified that the user added `express.json()` and the first `POST /auth/signup` route in `apps/server/src/index.ts`
- verified the step with `npm run build`
- verified API behavior with `POST /auth/signup` returning `400` for missing fields and `201` for valid input
- verified the server still responds on `GET /health`
- updated `docs/learning-status.md` to move the project to `Lesson 1.2`

### Step Type

- user-implemented

### What We Learned

- request body parsing must be enabled explicitly before JSON input is available in Express handlers
- a useful first auth step is defining the request and response contract before adding database persistence
- input validation at the route boundary prevents bad requests from leaking deeper into the backend flow

### Current Resume Point

- next start from `Lesson 1.2 - Signup persistence and password safety`

## 2026-04-23 - Session 014

### Goal

- complete `Lesson 1.2` through user hands-on practice

### What Changed

- verified that the user connected the signup route to Prisma using the generated client and PostgreSQL adapter
- verified that the user loads environment variables in application runtime before creating the Prisma client
- verified the step with `npm run build`
- verified API behavior with `POST /auth/signup` returning `400` for missing fields, `201` for a new user, and `409` for a duplicate email
- verified directly from PostgreSQL that the created user record stores `passwordHash` instead of a plain password
- updated `docs/learning-status.md` to move the project to `Lesson 1.3`

### Step Type

- user-implemented

### What We Learned

- a Prisma schema and generated client are not enough by themselves; application runtime code must also construct the client with the correct connection setup
- password safety starts at account creation time, not later in the auth flow
- login can be taught as a separate lesson once signup persistence and hashing are already trustworthy

### Current Resume Point

- next start from `Lesson 1.3 - Login credential verification`

## 2026-04-24 - Session 015

### Goal

- complete `Lesson 1.3` through user hands-on practice

### What Changed

- verified that the user added a `verifyPassword` helper and the first `POST /auth/login` route in `apps/server/src/index.ts`
- verified the step with `npm run build`
- verified API behavior with `POST /auth/login` returning `400` for missing fields, `200` for valid credentials, and `401` for both wrong-password and missing-user cases
- verified the login checks against a freshly created signup user while the server still responded on `GET /health`
- updated `docs/learning-status.md` to move the project to `Lesson 1.4`

### Step Type

- user-implemented

### What We Learned

- password verification is not a plain string comparison; the server must reuse the stored salt and recompute the hash
- a login route should avoid leaking whether the email or the password was the incorrect part of the credentials
- once signup and login verification are both working, the next auth step naturally becomes carrying identity across future requests

### Current Resume Point

- next start from `Lesson 1.4 - JWT issuance basics`

## 2026-04-24 - Session 016

### Goal

- complete `Lesson 1.4` through user hands-on practice

### What Changed

- verified that the user added `jsonwebtoken` dependencies and a `JWT_SECRET` environment variable
- verified that the user updated `POST /auth/login` to sign and return a JWT after successful credential verification
- verified the step with `npm run build`
- verified API behavior with `POST /auth/login` still returning `400` for missing fields, `401` for invalid credentials, and now returning a `token` on success
- verified the returned token signature with `JWT_SECRET` and confirmed the payload only contains safe identity fields plus standard JWT timestamps
- updated `docs/learning-status.md` to move the project to `Lesson 1.5`

### Step Type

- user-implemented

### What We Learned

- login verification and token issuance are separate concerns, even when they happen in the same route
- a JWT is useful because the server can later verify its signature without storing separate session state
- signing a token is only the beginning; the next step is teaching the backend how to read and trust that token on protected routes

### Current Resume Point

- next start from `Lesson 1.5 - JWT auth middleware basics`

## 2026-04-26 - Session 017

### Goal

- complete `Lesson 1.5` through user hands-on practice and verification

### What Changed

- verified that the user added a reusable `requireAuth` middleware in `apps/server/src/index.ts`
- verified that the user added the protected `GET /me` route
- confirmed the strict TypeScript middleware typing issue was resolved by using `Request`, `Response`, and `NextFunction`
- verified the step with `npm run build`
- verified API behavior with `/health` returning `200`, `/me` returning `401` without a token, `/me` returning `401` for an invalid token, and `/me` returning `200` with a valid login JWT
- updated `docs/learning-status.md` to move the project to `Milestone 2`

### Step Type

- user-implemented, jointly verified

### What We Learned

- JWT issuance and JWT verification are separate halves of the auth flow
- middleware protects routes by checking a request before the route handler runs
- `Authorization: Bearer ...` is the first simple way for a client to send a token back to the server
- `res.locals` can carry verified request-specific data from middleware into protected handlers

### Current Resume Point

- next start from `Lesson 2.1 - Character model and ownership basics`

## 2026-04-26 - Session 018

### Goal

- complete `Lesson 2.1` through user hands-on practice

### What Changed

- verified that the user added a `Character` model to `apps/server/prisma/schema.prisma`
- verified that `User` now has an optional one-to-one `character` relation
- verified that `Character.userId` is unique, so one user can own at most one character
- verified the generated migration creates the `Character` table, unique index, and foreign key
- verified the step with `npx prisma validate`, `npx prisma migrate status`, `npx prisma generate`, and `npm run build`
- updated `docs/learning-status.md` to move the project to `Lesson 2.2`

### Step Type

- user-implemented, Codex-verified

### What We Learned

- authentication identifies the player, but character data stores the player's game state
- database relations are how persistent game data stays connected to the owning user
- `@unique` on a foreign key is the important rule that turns this into a one-to-one relationship
- migration SQL is the concrete database history produced from the Prisma schema change

### Current Resume Point

- next start from `Lesson 2.2 - Current character API basics`

## 2026-04-27 - Session 019

### Goal

- verify `Lesson 2.2` after the user added current-character API routes

### What Changed

- verified that the user added protected `GET /me/character` and `POST /me/character` routes in `apps/server/src/index.ts`
- verified the step with `npm run build`
- started the server and verified API behavior with a fresh signup/login flow
- confirmed `/me/character` returns `401` without a token and with an invalid token
- confirmed authenticated character lookup returns `404` before creation
- confirmed authenticated character creation succeeds and persists a character connected to the current user
- confirmed authenticated lookup returns the created character after creation
- confirmed duplicate character creation returns `409`
- updated `docs/learning-status.md` to move the project to `Lesson 2.3`

### Step Type

- user-implemented, Codex-verified

### What We Learned

- current-user routes should derive ownership from the verified auth payload, not from client-submitted user ids
- `Character.userId` is the lookup field for the logged-in user's character
- Prisma `connect` can attach a new character to the already-existing user that owns it

### Current Resume Point

- next start from `Lesson 2.3 - Character API polish basics`

## 2026-04-27 - Session 020

### Goal

- add a reusable local test script for the current character API

### What Changed

- added `apps/server/scripts/test-character-api.ts`
- added a temporary character API test command to `apps/server/package.json`
- the script checks health, auth rejection, signup, login, character creation, character lookup, duplicate character rejection, and test data cleanup
- updated `docs/learning-status.md`

### Step Type

- Codex-demonstrated utility code

### What We Learned

- an integration test can exercise the same API flow a frontend will use
- generated test emails help avoid conflicts across repeated runs
- cleanup is part of a useful local test because the database is persistent

### Current Resume Point

- next start from `Lesson 2.3 - Character API polish basics`

## 2026-04-27 - Session 021

### Goal

- update the project workflow so each learning step has a reusable test gate

### What Changed

- updated `AGENT.md` to require defining or updating a test before each lesson-sized implementation step is completed
- updated `plan.md` with a `Lesson Test Gate` section and progress-tracking expectations for test commands
- updated `docs/learning-status.md` so `Lesson 2.3` explicitly gates completion on the character API test command

### Step Type

- workflow update

### What We Learned

- tests should become part of the learning loop instead of disposable verification artifacts
- a lesson is more concrete when its completion test is known before implementation starts

### Current Resume Point

- next start from `Lesson 2.3 - Character API polish basics`; update the character API and make the lesson test cover the new validation behavior

## 2026-04-27 - Session 022

### Goal

- backfill one test file for each completed lesson so previous steps match the new test-gate workflow

### What Changed

- replaced the one-off `apps/server/scripts/test-character-api.ts` with a lesson-based test suite under `apps/server/scripts/lesson-tests`
- added one `.test.ts` file for each completed lesson from `Lesson 0.1` through `Lesson 2.2`
- added shared helpers for lesson assertions, HTTP requests, test server startup, auth flows, and database cleanup
- added `npm run test:lessons` and `npm run test:lesson -- lesson-x-y`
- updated `plan.md` and `docs/learning-status.md` with the new commands and test inventory
- verified the full suite with `npm run test:lessons`
- verified the current character API lesson with `npm run test:lesson -- lesson-2-2`

### Step Type

- Codex-demonstrated test infrastructure

### What We Learned

- tests can be lesson-shaped without duplicating all setup code
- integration tests can start the local server automatically when one is not already running
- persistent API tests should keep cleaning up their test users and characters

### Current Resume Point

- next start from `Lesson 2.3 - Character API polish basics`; update `lesson-2-2-current-character-api.test.ts` or add a `Lesson 2.3` test file when adding character API validation

## 2026-04-27 - Session 023

### Goal

- remove the character-specific test alias so tests are run consistently by lesson id

### What Changed

- removed the character-specific test alias from `apps/server/package.json`
- updated current workflow docs to use `npm run test:lesson -- lesson-x-y` for single-lesson tests
- updated the `Lesson 2.3` resume point to call for a lesson-specific test instead of a character-specific shortcut

### Step Type

- workflow cleanup

### What We Learned

- even convenient aliases can make one feature look special when the project is trying to teach a consistent lesson-based testing habit

### Current Resume Point

- next start from `Lesson 2.3 - Character API polish basics`; add or update a `Lesson 2.3` test and run it with `npm run test:lesson -- lesson-2-3`

## 2026-04-27 - Session 024

### Goal

- start `Lesson 2.3` by adding the lesson test gate before implementation

### What Changed

- added `apps/server/scripts/lesson-tests/lesson-2-3-character-api-validation.test.ts`
- registered `lesson-2-3` in the lesson test runner
- verified `npm run build` still passes
- ran `npm run test:lesson -- lesson-2-3` and confirmed it fails before implementation, starting the lesson in the red state

### Step Type

- test-first lesson setup

### What We Learned

- the lesson test now defines the next behavior: convert JWT `sub` with `Number(...)`, reject missing names with `400`, reject blank names with `400`, and keep valid character creation working

### Current Resume Point

- user should update `apps/server/src/index.ts` for `Lesson 2.3`, then run `npm run test:lesson -- lesson-2-3`

## 2026-04-27 - Session 025

### Goal

- complete `Lesson 2.3` through user hands-on practice and verification

### What Changed

- verified that `/me/character` routes now convert `res.locals.auth.sub` with `Number(...)`
- verified that `POST /me/character` returns `400` when `name` is missing
- verified that `POST /me/character` returns `400` when `name` is blank
- verified that valid character creation still works
- hardened the lesson test runner so each server-based lesson gets a fresh server lifecycle
- verified the step with `npm run build`, `npm run test:lesson -- lesson-2-3`, and `npm run test:lessons`
- updated `docs/learning-status.md` to move the project to `Lesson 2.4`

### Step Type

- user-implemented, Codex-verified

### What We Learned

- request validation protects the database from incomplete or meaningless values
- values from JWT payloads should be converted into the type expected by DB queries
- lesson tests are easier to trust when the test runner controls server startup and shutdown predictably

### Current Resume Point

- next start from `Lesson 2.4 - Web character screen setup`

## 2026-04-27 - Session 026

### Goal

- start `Lesson 2.4` by adding the frontend lesson test gate before implementation

### What Changed

- added `apps/server/scripts/lesson-tests/lesson-2-4-web-character-screen-setup.test.ts`
- registered `lesson-2-4` in the lesson test runner
- added repo-level test helpers for checking frontend files and running commands outside `apps/server`
- verified `npm run build` still passes
- ran `npm run test:lesson -- lesson-2-4` and confirmed it fails before implementation because `apps/web/package.json` does not exist yet

### Step Type

- test-first lesson setup

### What We Learned

- the frontend baseline needs its own runnable test gate before UI work begins
- the test defines the expected first web shape: React + Vite files, a `Character` placeholder, and a passing `npm run build` inside `apps/web`

### Current Resume Point

- user should create the minimal React + Vite baseline in `apps/web`, then run `npm run test:lesson -- lesson-2-4` from `apps/server`

## 2026-04-27 - Session 027

### Goal

- move lesson tests out of `apps/server` and into the repository root

### What Changed

- moved lesson tests from `apps/server/scripts/lesson-tests` to `tests/lesson-tests`
- added a root `package.json` with `npm run test:lessons` and `npm run test:lesson -- lesson-x-y`
- removed lesson test scripts from `apps/server/package.json`
- updated test helpers so repo paths and server paths are resolved from the repository root
- marked the in-progress `lesson-2-4` test as pending so full-suite runs skip red lesson gates until completion
- updated current progress docs so test commands are run from the repository root

### Step Type

- test infrastructure cleanup

### What We Learned

- once tests cover multiple app packages, they belong at the repository boundary rather than inside one app
- app-specific packages should keep their own build/start scripts, while cross-app lesson tests should be run from the root

### Current Resume Point

- continue `Lesson 2.4`; update `apps/web/src/App.tsx` so it includes a `Character` placeholder, then run `npm run test:lesson -- lesson-2-4` from the repository root

## 2026-04-27 - Session 028

### Goal

- complete `Lesson 2.4` through user hands-on practice and verification

### What Changed

- verified that the user created a React + Vite baseline in `apps/web`
- verified that `apps/web/src/App.tsx` now includes a `Character` placeholder
- marked `lesson-2-4` as no longer pending
- verified the step with `npm run test:lesson -- lesson-2-4`
- updated `docs/learning-status.md` to move the project to `Lesson 2.5`

### Step Type

- user-implemented, Codex-verified

### What We Learned

- frontend baseline setup gives the backend API a browser client to connect to
- a small placeholder screen can be enough to establish the next vertical slice without overbuilding UI too early

### Current Resume Point

- next start from `Lesson 2.5 - Web auth API flow setup`

## 2026-04-27 - Session 029

### Goal

- start `Lesson 2.5` by adding the frontend auth API lesson test gate before implementation

### What Changed

- added `tests/lesson-tests/lesson-2-5-web-auth-api-flow.test.ts`
- registered `lesson-2-5` in the lesson test runner
- marked `lesson-2-5` as pending so `npm run test:lessons` continues to cover completed lessons only
- defined the expected first web auth shape: an API helper with `signup` and `login`, an email/password form, token state, API error handling, and a passing web build

### Step Type

- test-first lesson setup

### What We Learned

- the frontend should centralize backend calls in a small API helper before the character screen starts depending on authenticated requests
- the web app needs a JWT available in browser state before it can call protected character endpoints

### Current Resume Point

- user should create `apps/web/src/api.ts`, update `apps/web/src/App.tsx`, then run `npm run test:lesson -- lesson-2-5`

## 2026-04-27 - Session 030

### Goal

- complete `Lesson 2.5` with Codex-led frontend UI implementation and update the future learning workflow

### What Changed

- kept the user's `apps/web/src/api.ts` direction and added typed auth response handling
- updated `apps/web/src/App.tsx` with a signup/login panel that stores the login token in `localStorage`
- replaced the Vite starter styling with a small RPG-themed auth/character shell
- added lightweight CORS handling in `apps/server/src/index.ts` so browser requests from the Vite dev server can reach the Express API
- marked `lesson-2-5` as no longer pending
- updated `AGENT.md`, `plan.md`, and `docs/learning-status.md` so routine frontend UI work is Codex-led by default while backend/API concepts remain the learning focus
- verified the step with `npm run test:lesson -- lesson-2-5`, `apps/server npm run build`, and `apps/web npm run build`

### Step Type

- Codex-implemented frontend UI, backend-facing concept explained

### What We Learned

- `VITE_` environment variables are the Vite-supported way to expose browser-safe config to frontend code
- a browser app running on a different local port needs CORS permission from the API server
- the frontend can save the login JWT in browser state or local storage so protected API calls can use it later

### Current Resume Point

- next start from `Lesson 2.6 - Web current character API flow`

## 2026-04-27 - Session 031

### Goal

- start `Lesson 2.6` by adding the protected current-character web API test gate before implementation

### What Changed

- added `tests/lesson-tests/lesson-2-6-web-current-character-api-flow.test.ts`
- registered `lesson-2-6` in the lesson test runner
- marked `lesson-2-6` as pending so `npm run test:lessons` continues to cover completed lessons only
- defined the expected next web/API shape: a `Character` response type, `getCurrentCharacter(token)`, `Authorization: Bearer ...`, `404` as a missing-character state, and app state that stores the loaded character

### Step Type

- test-first lesson setup

### What We Learned

- protected browser requests use the same `Authorization: Bearer <token>` contract that backend integration tests used earlier
- `404` from `/me/character` should become a normal UI state because a logged-in user may not have created a character yet

### Current Resume Point

- user should update `apps/web/src/api.ts` and `apps/web/src/App.tsx`, then run `npm run test:lesson -- lesson-2-6`

## 2026-04-27 - Session 032

### Goal

- complete `Lesson 2.6` by verifying the user's current-character API helper and connecting the UI state

### What Changed

- verified the user's `Character` response type and `getCurrentCharacter(token)` helper in `apps/web/src/api.ts`
- connected `apps/web/src/App.tsx` to call `getCurrentCharacter(token)` when auth state changes
- added UI states for loading, loaded character data, and the normal `404` "no character yet" case
- marked `lesson-2-6` as no longer pending
- verified the step with `npm run test:lesson -- lesson-2-6` and `apps/web npm run build`

### Step Type

- user-implemented API helper, Codex-implemented frontend UI connection

### What We Learned

- the browser uses the same `Authorization: Bearer <token>` contract as the backend tests
- a missing current character is not a broken auth state; it is the next product state the UI should guide the player through

### Current Resume Point

- next start from `Lesson 2.7 - Web character creation flow`

## 2026-04-27 - Session 033

### Goal

- start `Lesson 2.7` by adding the protected web character creation test gate before implementation

### What Changed

- added `tests/lesson-tests/lesson-2-7-web-character-creation-flow.test.ts`
- registered `lesson-2-7` in the lesson test runner
- marked `lesson-2-7` as pending so `npm run test:lessons` continues to cover completed lessons only
- defined the expected next web/API shape: `createCharacter(token, name)`, protected `POST /me/character`, JSON request body, non-OK response handling, and app state that stores the newly created character

### Step Type

- test-first lesson setup

### What We Learned

- character creation is a protected mutation: it changes persisted server state, so it needs both the JWT header and a JSON request body
- after a successful mutation, the screen should update from "no character yet" to the created character without needing a page refresh

### Current Resume Point

- user should update `apps/web/src/api.ts` with `createCharacter(token, name)`; Codex can handle the UI connection after the API helper is ready

## 2026-04-27 - Session 034

### Goal

- complete `Lesson 2.7` by verifying the user's character creation API helper and connecting the missing-character UI state

### What Changed

- verified the user's `createCharacter(token, name)` helper in `apps/web/src/api.ts`
- connected `apps/web/src/App.tsx` to show a character name input when the user is logged in but has no character
- after creation, the UI stores the created character in state and clears the name input
- marked `lesson-2-7` as no longer pending
- verified the step with `npm run test:lesson -- lesson-2-7` and `apps/web npm run build`

### Step Type

- user-implemented API helper, Codex-implemented frontend UI connection

### What We Learned

- protected `POST` requests combine the Bearer token header with a JSON request body
- after a successful creation request, the UI should move from "no character yet" to the server-created character state

### Current Resume Point

- next start from `Lesson 2.8 - Character screen polish and auth state`
