# memory.md — daksh-portfolio (Agent Context)

> Persistent context file for AI coding agents (Antigravity/Gemini). Update after every significant session so the agent doesn't re-derive decisions or repeat mistakes.

## Project Snapshot
- **Owner:** Daksh — DevOps Engineer, Gujarat, India
- **Repo:** daksh-portfolio
- **Stack:** Next.js + TypeScript + ESLint + PostCSS (Tailwind assumed) + npm
- **Status:** Initial scaffold exists (`src/`, `public/`, config files); content/sections not yet confirmed built

## Conventions (enforce every session)
- TypeScript strict mode — no `any` unless justified with comment
- Functional components only, no class components
- Tailwind utility classes; no inline styles unless dynamic
- File naming: kebab-case for files, PascalCase for component exports
- Commit style: Conventional Commits (`feat:`, `fix:`, `chore:`)
- Never hardcode secrets — use `.env.local`

## Decisions Log
| Date | Decision | Reason |
|---|---|---|
| 2026-08-07 | Tailwind CSS v4 verified | Configured via `@import "tailwindcss";` & `@theme` in `globals.css` |
| 2026-08-07 | Switched static export (`export`) → `output: "standalone"` Node server mode | Enables Docker containerization with multi-stage production builds and standard Next.js features |
| 2026-08-07 | Added Docker Compose local dev & prod setup | Added `Dockerfile`, `Dockerfile.dev`, `docker-compose.yml` (`web-dev` & `web-prod` services), `.dockerignore` |
| 2026-08-07 | Updated CI pipeline with Docker gate | Added `.github/workflows/ci.yml` to lint, type-check, build Next.js, and build Docker image |

## Known Constraints / Do-Not-Repeat
- Don't assume Pages Router — App Router `src/app/` is used
- `package.json`/`package-lock.json` show local `M` (modified) — do not blindly overwrite, diff first
- `.gitignore` modified — verify `node_modules`, `.env*`, `.next`, `out` are excluded before committing
- Do not touch component code during infrastructure changes

## Next Actions Queue
1. [x] Dockerize daksh-portfolio with docker-compose (`web-dev` & `web-prod`) and standalone output
2. [x] Wire CI (`.github/workflows/ci.yml`) for lint/build/Docker gate
3. Build & organize UI sections in priority order per `PRD.md` (Hero, About, Projects, Skills, Contact)
4. Confirm design tokens with owner before hardcoding UI components

## How the Agent Should Use This File
- Read `PRD.md` → what to build
- Read `design.md` → how it should look
- Read `architecture.md` → where code goes + stack rules
- Read/update **this file** every session — log new decisions, mark completed queue items, flag blockers
