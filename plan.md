# plan.md

## Project

Small Full-Stack Browser RPG for Backend Learning

## Purpose

Build a small single-player RPG in order to learn backend fundamentals as a frontend-focused developer.

This is both:

- a playable portfolio project
- a structured backend learning vehicle

---

## Learning Workflow

This project should be built as guided lessons.
The goal is not only to finish features, but to understand the backend ideas behind them.
The default style should be user implementation with Codex acting as teacher, reviewer, and helper.

For each milestone or sub-task:

- say what we are building now
- explain why it exists in the product
- explain the core concept in plain language
- define the test that will prove the step is complete
- define a small hands-on exercise for the user
- let the user implement first
- verify the result locally by running the test after the user attempt
- recap what was learned and define the next step

Rules:

- prefer lesson-sized steps over large milestone jumps
- usually introduce only one or two new backend concepts per step
- keep the repository runnable after each lesson
- keep a runnable test or verification command for each lesson-sized implementation step
- treat the relevant test passing as the gate for completing the lesson
- prefer reusable tests over one-off manual checks, especially for API routes and game logic
- for persistent API tests, use unique test data and clean it up after the run
- connect theory directly to routes, schema, DB state, and files
- update this plan when the learning sequence changes
- do not let Codex pre-implement lesson code unless explicitly requested

Frontend UI handling:

- routine frontend layout, styling, and form wiring are not the main learning focus for this project
- Codex may implement those frontend UI details directly when they support the current backend/API lesson
- frontend explanations should focus on the backend-facing parts: API contracts, request/response shape, auth token handling, browser storage, and error states
- the user can still ask to implement or adjust frontend pieces manually whenever they want practice there

---

## Lesson Test Gate

Every lesson-sized implementation step should include a small test plan before the user begins coding.
The test can start simple, but it should be runnable again later.

Default expectations:

- lesson tests live in `tests/lesson-tests` at the repository root
- backend API lessons should add or update an integration test that calls the local server
- schema and migration lessons should include Prisma validation, migration status, generation, or a focused DB check
- pure helper/game-logic lessons should prefer unit-style tests for the function being introduced
- frontend lessons should include a focused UI or browser verification when a real UI exists
- each new test command should be listed in `package.json` when practical
- each test should cover at least the main success path and one meaningful failure or edge path
- tests that create database rows should use unique data and clean it up

A learning step is complete only when:

- the user-facing implementation is done
- the matching test or verification command exists
- the matching test or verification command passes locally
- the passed command is recorded in `docs/learning-status.md` or `docs/learning-log.md`

Manual `curl` checks are acceptable as temporary scaffolding, but they should be turned into a reusable script before the lesson is considered complete whenever that is practical.

Current commands:

- `npm run test:lessons`: run every lesson test that has been defined so far
- `npm run test:lesson -- lesson-1-5`: run one lesson test by id
- in-progress red lesson tests can be marked `pending`; they still run by id, but `test:lessons` skips them until completion

---

## Progress Tracking

Use lightweight shared docs so future sessions can resume quickly without rereading everything.

Files:

- `docs/learning-status.md`: the latest snapshot and single source of truth
- `docs/learning-log.md`: append-only history of sessions and decisions
- `plan.md`: roadmap, lesson order, and milestone scope

Operating rule:

- at the start of a session, read `docs/learning-status.md` first
- use `plan.md` to understand the larger roadmap
- use `docs/learning-log.md` only for recent context or decision history
- after each meaningful lesson or state change, update the status file and append a short log entry
- record which test command gates the current lesson and which command passed for completed lessons
- record whether the last step was explained only, user-implemented, jointly debugged, or Codex-demonstrated
- create a git commit automatically when a verified, self-contained implementation step is complete

The goal is to keep documentation useful but low-friction.

---

## Core Learning Goals

Through this project, learn and practice:

- Node.js backend basics
- Express routing
- REST API design
- PostgreSQL basics
- Prisma schema/model/migration flow
- authentication
- request validation
- server-side game logic
- persistence and save/load
- deployment basics

---

## Product Vision

A small browser RPG where a logged-in user can:

- create or own a character
- fight simple enemies
- earn gold or rewards
- equip or store items
- save progress
- continue later

The game should be simple, clean, and finishable.

---

## MVP

### Must Have

- user signup
- user login
- authenticated session or token flow
- player character data
- character stat display
- one battle flow
- server-calculated battle result
- reward gain
- save/load progress from DB

### Nice to Have

- equipment
- inventory
- shop
- rankings
- battle history
- daily reward

### Not Now

- multiplayer
- websocket combat
- matchmaking
- complex AI
- large content pipeline
- procedural world generation

---

## Domain Model (Initial)

Initial entities may include:

- User
- Character
- Item
- InventoryItem
- BattleRecord

Possible minimal relations:

- one User has one Character
- one Character has many InventoryItems
- one BattleRecord belongs to one Character

This may be simplified further if needed.

---

## Milestones

Each milestone below defines the destination, not a single coding session.
Do not try to finish an entire milestone in one step.

For each milestone, split the work into lesson-sized slices with:

- lesson goal
- concept focus
- implementation practice
- test or verification command
- acceptance check

## Milestone 0 - Setup

Goal:
Get the repository into a clean runnable state.

Tasks:

- initialize frontend and backend structure
- configure TypeScript
- configure Express server
- configure Prisma + PostgreSQL connection
- define env variables
- create initial README
- create initial health check endpoint

Acceptance:

- app runs locally
- backend connects to DB
- `/health` returns success

---

## Milestone 1 - Auth

Goal:
Support basic account creation and login.

Tasks:

- User model
- signup API
- login API
- password hashing
- JWT or cookie auth
- auth middleware
- current user endpoint

Acceptance:

- a user can sign up
- a user can log in
- protected endpoints reject unauthenticated access
- current user info can be retrieved

Backend concepts learned:

- HTTP status codes
- auth flow
- middleware
- hashing
- protected routes

---

## Milestone 2 - Character

Goal:
Create and persist player character data.

Tasks:

- Character model
- create character endpoint or auto-create on signup
- get current character endpoint
- character stat structure
- simple character screen on frontend

Acceptance:

- logged-in user can retrieve character data
- character persists in DB
- frontend displays character state

Backend concepts learned:

- DB relations
- resource ownership
- API modeling

---

## Milestone 3 - Battle

Goal:
Implement one minimal battle loop.

Tasks:

- define enemy data
- create battle request flow
- resolve battle on server
- calculate damage, hp change, win/loss
- return battle result payload
- save battle record

Acceptance:

- player can trigger a battle
- server decides result
- rewards are returned only from server calculation
- battle result is stored if needed

Backend concepts learned:

- business logic on server
- trust boundaries
- mutation endpoints
- persistence of results

---

## Milestone 4 - Reward and Progression

Goal:
Let battles affect persistent progression.

Tasks:

- gold reward
- experience or level system (optional minimal)
- inventory or equipment introduction
- update character after battle
- prevent invalid reward claims from client

Acceptance:

- victory changes player state in DB
- rewards persist after refresh
- invalid client-side reward manipulation is rejected by design

Backend concepts learned:

- state mutation
- transactional thinking
- persistence design

---

## Milestone 5 - Inventory / Shop

Goal:
Add one simple progression system beyond battle.

Tasks:

- item model
- inventory relation
- shop or item reward flow
- equip item endpoint
- frontend inventory/shop UI

Acceptance:

- user can acquire item
- item is stored persistently
- equip action updates player state correctly

Backend concepts learned:

- relational data
- validation
- update logic
- ownership checks

---

## Milestone 6 - Polish and Deployment

Goal:
Make the project presentable and runnable by others.

Tasks:

- improve error handling
- add loading/error UI states
- clean up docs
- write setup instructions
- deploy frontend
- deploy backend
- connect production DB
- finalize portfolio description

Acceptance:

- another person can access the app
- README explains setup and architecture
- core loop is playable
- project is presentable

Backend concepts learned:

- environment separation
- deployment flow
- operational basics

---

## Suggested Build Order

1. Health check
2. Auth
3. Character persistence
4. Battle endpoint
5. Reward persistence
6. Inventory or shop
7. Deployment
8. Optional extras

---

## Suggested Lesson Order

Use smaller lessons inside the build order above.
Recommended early sequence:

1. project structure and folder responsibilities
2. backend package and entry file structure
3. first runnable Express server
4. `/health` endpoint and basic local run flow
5. Prisma setup and generated files
6. Prisma schema anatomy and first `User` model draft
7. `User` model migration flow
8. signup endpoint and password hashing
9. login endpoint and token or cookie auth
10. auth middleware and protected route behavior
11. current user endpoint
12. `Character` model and `User` to `Character` relation
13. battle request and server-side battle resolution

For each lesson, explicitly cover:

- what we are building
- why it matters
- key concept explanation
- hands-on implementation
- local verification
- short recap

---

## First Playable Slice

Build the first end-to-end slice as early as possible:

- signup/login
- fetch character
- click battle
- receive result
- gain gold
- refresh and still see updated gold

This is the first major success point.

---

## Acceptance Standard

Before moving to the next milestone:

- feature works locally
- API behavior is understandable
- DB state is correct
- `docs/learning-status.md` reflects the current learning state
- `docs/learning-log.md` captures major progress or decisions
- meaningful completed steps have been committed when appropriate
- docs are updated if needed
- scope has not ballooned

---

## Current Focus

Start with Milestone 0 in guided lessons:

- Lesson 0.1: project structure and why each folder exists
- Lesson 0.2: backend package and entry file structure
- Lesson 0.3: first runnable Express server
- Lesson 0.4: `/health` endpoint and local verification
- Lesson 0.5: Prisma setup and generated files
- Lesson 0.6: Prisma schema anatomy and first `User` model draft
- Lesson 0.7: `User` model migration flow
- Lesson 1.1: `User` model and auth foundation
- Lesson 1.2: signup persistence and password safety
- Lesson 1.3: login credential verification
- Lesson 1.4: JWT issuance basics
- Lesson 1.5: JWT auth middleware basics

---

## Immediate Next Lessons

- explain the intended project structure
- initialize the backend package and starter files
- make the first Express server runnable
- implement `/health`
- verify the server locally
- initialize Prisma and understand the generated files
- draft the first `User` model
- create the first migration for `User`
- define the first signup request/response flow
- persist a user safely with hashed password
- verify login credentials against the stored password hash
- issue the first JWT from successful login
- verify JWTs from an Authorization header in middleware
