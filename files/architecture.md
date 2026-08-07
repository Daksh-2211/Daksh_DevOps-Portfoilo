# architecture.md — daksh-portfolio

## 1. Stack (detected from repo)
- **Framework:** Next.js (App Router, `next.config.ts` → TS config)
- **Language:** TypeScript
- **Linting:** ESLint (`eslint.config.mjs`, flat config)
- **Styling:** PostCSS pipeline (`postcss.config.mjs`) — assume Tailwind CSS; confirm `tailwind.config.*` presence
- **Package manager:** npm (`package-lock.json`)
- **CI/CD:** GitHub Actions (`.github/` present — confirm workflow files)
- **Build output:** `.next/standalone` (Node server standalone build for Docker and containerized deployments)

## 2. Folder Structure (target convention)
```
src/
├── app/                 # App Router pages/layouts
│   ├── layout.tsx
│   ├── page.tsx         # Home
│   ├── projects/
│   └── api/             # Route handlers (contact form, etc.)
├── components/
│   ├── ui/               # Buttons, cards, badges (atomic)
│   └── sections/          # Hero, About, Projects, Skills, Contact
├── lib/                  # Utils, constants, data fetching
├── data/                  # projects.json / skills.ts (static content)
├── styles/                # globals.css, tailwind layer overrides
└── types/                 # shared TS types
public/
├── images/
└── resume.pdf
```

## 3. Data Flow
- Content (projects, skills, experience) sourced from static TS/JSON files in `src/data/` — no CMS/DB for MVP.
- Contact form → Next.js Route Handler (`src/app/api/contact/route.ts`) → email provider (Resend/SendGrid) or serverless mailto fallback.

## 4. Deployment
- **Primary / Docker:** Multi-stage Docker container (`Dockerfile`) running Next.js standalone Node server on port 3000 (`docker compose`).
- **Cloud (DevOps):** ECR / ECS Fargate or AWS App Runner behind ALB/CloudFront.
- **CI Pipeline (`.github/workflows/ci.yml`):**
  1. Lint (`eslint`) + type-check (`tsc --noEmit`)
  2. Build Next.js (`next build`)
  3. Docker build gate (`docker build`)

## 5. Environment & Config
- `.env.local` for secrets (contact form API key, analytics ID) — never commit
- `next.config.ts`: `output: "standalone"`

## 6. Architecture Status & Resolved Items
- [x] Tailwind CSS v4 configured via `@import "tailwindcss";` in `src/app/globals.css`
- [x] App Router verified (`src/app/`)
- [x] Switched from static export (`output: "export"`) to standalone Node server mode (`output: "standalone"`) with Docker containerization
- [ ] Contact form backend integration (serverless route handler vs mailto client API)
