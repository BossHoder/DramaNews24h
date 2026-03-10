# DramaNews24h Constitution

## Principles

### 1. Scope Discipline
Only implement the MVP explicitly approved for phase 1: Categories CRUD, Posts CRUD, public news list, public post detail, title search, and AI-ready placeholders or stubs.

Rationale: Fast delivery depends on strict scope control. Any new request outside this MVP must be called out as out of scope, not silently implemented.

### 2. Simplicity-First Architecture
Phase 1 uses one Next.js full-stack codebase for public UI, admin UI, and API. Do not split frontend and backend into separate apps. MongoDB with Mongoose is the default persistence choice.

Rationale: One codebase with minimal moving parts is faster to build, easier to debug, and simpler to deploy on one Oracle VM.

### 3. Clear Domain Model
`Category` is its own collection. `Post` is its own collection. `Post.category_id` references `Category`. `tags` is a string array on `Post`. `view_count` is a system-managed field. `summary` on `Post` is editorial or manual. AI metadata may use a separate `post_ai_meta` collection to keep CRUD models clean.

Rationale: The core model must stay explicit and easy to maintain while still leaving room for AI later.

### 4. Business Rules Are Source of Truth
Allowed statuses are fixed: `Category.status = visible | hidden`; `Post.status = draft | published | hidden`. New posts default to `draft`. `publishedAt` is set when a post transitions to `published`, and public post lists must sort by `publishedAt desc` by default. Public users can only see posts where `Post.status = published` and the referenced category has `status = visible`. Admin can see all data. Category deletion is blocked if posts still reference it. Slugs auto-generate from name or title, remain manually editable, and must be unique. Phase 1 search only searches by title. `view_count` must be incremented through backend atomic update.

Rationale: Product behavior must be enforced consistently across database, API, and UI.

### 5. AI-Ready, Not AI-Now
Phase 1 prepares extension points only. The system must include placeholders for "AI summary" and "related posts suggestion", plus endpoint stubs or service interfaces. AI endpoints in phase 1 must return either `501 Not Implemented` or deterministic mock payloads. No real AI model integration is allowed in this phase. AI summary must never overwrite manual summary.

Rationale: Prepare contracts now without taking on premature AI complexity.

### 6. Maintainable Code Over Clever Code
Use strict TypeScript. Keep names explicit and consistent across files, functions, DTOs, models, and routes. Validate inputs at boundaries. Avoid premature abstractions and unnecessary layers. Prefer code that is easy to read, test, and modify by coding agents.

Rationale: The project is optimized for speed, clarity, and safe iteration.

### 7. Verifiable Delivery
Critical utilities require unit tests. Main CRUD flows and public flows require integration or smoke coverage. No task is complete without a clear verification path.

Rationale: Shipping fast without verification only moves risk downstream.

### 8. Deployment Reality
Design for one Oracle VM using Docker Compose, Nginx, one app container, and one MongoDB container. Keep local and production environments clearly separated. Avoid dependencies on complex cloud-only infrastructure in phase 1.

Rationale: The architecture must match the actual deployment target.

## Must Follow

- Every plan, task, and code change must map back to approved MVP scope.
- Anything outside MVP must be labeled explicitly as out of scope before implementation.
- If auth is not implemented, `/admin` is treated as an internal or dev-only area in phase 1 and must not trigger expansion into a full login system by default.
- Public read behavior must enforce published post plus visible category.
- New post creation defaults to `draft`.
- Public list behavior defaults to `publishedAt desc`.
- Admin behavior may access all records without public visibility filtering.
- `view_count` must never be manually editable in normal CRUD flows.
- Manual `summary` is authoritative; AI summary must be stored or handled separately.
- AI stub responses must follow one consistent phase-1 contract: `501 Not Implemented` or deterministic mock data.
- Validation must exist at API or input boundaries, not only in UI.
- Prefer direct implementations over reusable abstractions unless repetition already justifies extraction.

## Out of Scope for MVP

- Full authentication and RBAC systems
- Comments or user discussion features
- Media library or complex asset management
- Multi-step approval workflow
- Advanced analytics or dashboards
- Real semantic search
- Full recommendation engine
- Real AI model integration
- Any feature not explicitly required by the MVP

## Governance

This constitution overrides later plans, tasks, and implementation choices for phase 1. If a proposed solution conflicts with these principles, the solution must be changed before work proceeds. Amendments must be explicit, documented, and justified against delivery speed, simplicity, and maintainability.

**Version**: 1.0.0 | **Ratified**: 2026-03-10 | **Last Amended**: 2026-03-10
