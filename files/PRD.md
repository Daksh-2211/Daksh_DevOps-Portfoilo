# PRD.md — daksh-portfolio

## 1. Objective
Personal developer portfolio for Daksh (DevOps Engineer) showcasing skills, projects, and contact info to recruiters/clients. Fast, SEO-friendly, deployable as static/SSR on Vercel or self-hosted via Docker/Nginx.

## 2. Target Users
- Recruiters / hiring managers evaluating DevOps/Cloud skills
- Potential freelance/consulting clients
- Peers/network via LinkedIn/GitHub referral

## 3. Core Features (MVP)
| Feature | Priority | Notes |
|---|---|---|
| Hero section (name, role, tagline, CTA) | P0 | Above the fold, fast LCP |
| About Me | P0 | Bio, tech stack icons |
| Projects/Portfolio grid | P0 | Card layout, tags, live/repo links |
| Skills section | P0 | Grouped: Cloud, CI/CD, Containers, IaC, Scripting |
| Experience/Timeline | P1 | Optional vertical timeline |
| Contact section | P0 | Form or mailto + social links |
| Resume download | P1 | PDF in /public |
| Blog (optional) | P2 | MDX-based if added later |

## 4. Non-Functional Requirements
- **Performance:** Lighthouse ≥ 95 (Perf/SEO/Best Practices/Accessibility)
- **Responsiveness:** Mobile-first, breakpoints per Tailwind defaults
- **SEO:** Metadata API (Next.js), OG tags, sitemap.xml, robots.txt
- **Deployment:** CI/CD via `.github/workflows` → Vercel or Docker → AWS (ECS/S3+CloudFront)
- **Accessibility:** WCAG AA minimum
- **Analytics:** Optional Plausible/GA4

## 5. Out of Scope (MVP)
- CMS integration
- Auth/login
- Multi-language i18n

## 6. Success Metrics
- Site loads < 1.5s TTFB on Vercel edge
- Zero critical Lighthouse/accessibility errors
- CI pipeline green on every push to `main`
