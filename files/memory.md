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
| 2026-08-08 | Editorial Navbar & Hero Photo Treatment | Implemented sticky backdrop-blur Navbar, live IST clock widget (hydration-safe), scale-x hover link underlines, grayscale-to-color hero photo transition (500ms ease), subtle SVG noise overlay, reduced-motion compliance, and mono Index 0X labels. Pattern inspired by ajitreact.site. |
| 2026-08-08 | 'Recent Builds' & StatsBar Section | Implemented 4-column responsive StatsBar (BASED IN: Ahmedabad, India; EXPERIENCE: 2+ Years; FOCUS: DevOps & Infra; STATUS: Open to roles) and 'Recent builds' showcase with 4 DevOps projects featuring interactive Terminal Mockups and subtle background grid lines. |
| 2026-08-08 | Recent Builds Motion & 3D Depth Upgrade | Added Framer Motion 3D tilt hover (max ±7° rotateX/rotateY, spring stiffness 150, damping 15), cursor-following glare overlay, staggered card entrance (0.12s child stagger, cubic-bezier[0.22, 1, 0.36, 1]), alternating stacked card offsets (odd cards md:translate-y-8 md:rotate-[1deg], straightening to 0° on hover), typewriter terminal command reveal (22ms/char), pulse status dots, and prefers-reduced-motion / touch device guards. |
| 2026-08-08 | Recent Builds Visual & Bento Redesign | Diagnosed & fixed motion tilt execution. Redesigned visual language with glassmorphism backdrop-blur panels (`backdrop-blur-xl`), category top edge accent gradient stripes (Cyan, Purple, Emerald, Amber), behind-card ambient color glow light blobs, macOS terminal inner shadows + blinking cursor block (`▊`), and asymmetric bento-style layout (`lg:col-span-2` side-by-side hero card). Tilt max ±8°, spring stiffness 180, damping 18. |
| 2026-08-08 | Scroll-Pinned Deck Extraction Effect | Replaced 3D tilt with desktop scroll-pinned deck extraction effect (`sectionRef` `h-[280vh]`, `sticky top-0 h-screen overflow-hidden`). All 4 cards start stacked/overlapped at center (`x: 0`, alternating initial rotations ±7°/6°/5°), and sequentially extract left-to-right to row slots (`[-1.5, -0.5, 0.5, 1.5] * CARD_SLOT_WIDTH`). Card 0 starts at opacity 1, cards 1-3 start at opacity 0.35 fading to 1. Mobile/tablet (< lg) falls back to vertical single-column stack with clean fade-in. |
| 2026-08-08 | Fixed useScroll Ref Hydration Error | Fixed runtime error `Target ref is defined but not hydrated` by moving `<section ref={sectionRef} id="projects">` out of conditional JS state (`isDesktop`) into unconditional DOM mounting, using responsive CSS classes (`hidden lg:block` / `block lg:hidden`) for view switching. |
| 2026-08-08 | Tech-Stack Icon Cluster Hero Visual | Replaced terminal-window visuals with tech-stack icon clusters inside rounded-xl tiles (`bg-white/[0.04] border-white/10`, brand colors at 75% opacity rest, 100% + scale-110 on hover). Icons mapped via `react-icons` (Simple Icons + FontAwesome/VSC): PRJ-01 (Linux, Docker, PostgreSQL, Nginx, AWS, Azure, DigitalOcean), PRJ-02 (Grafana, Prometheus, Docker, OpenTelemetry fallback), PRJ-03 (GitLab, Git, GitHub Actions, YAML), PRJ-04 (PostgreSQL, Bash, Linux, Clockify/Cron). Staggered entrance animation (350ms total). |
| 2026-08-08 | Stack & Focus Section (`#stack-focus`) | Built dedicated 'Stack & focus' section (`INDEX 06 — TOOLKIT & FOCUS`), supplementing `EducationAndSkills`. Features an 8-category 3-column grid (Cloud & Hosting, Containers & Orchestration, CI/CD & Version Control, Databases & Caching, Web Servers & Networking, Observability & Monitoring, Scripting & Automation, Platforms / ERP) with outlined tag pills (`border-white/15`), decorative 1px corner brackets (`::before`/`::after` hover expansion), and a bottom 3-column Focus row (`FOCUS — 01` Prod Infra & Incident Response, `FOCUS — 02` CI/CD & Release Automation, `FOCUS — 03` Observability, DBs & Backup Automation). Staggered entrance animations. |
| 2026-08-08 | About & Contact CTA Sections (`#about`, `#contact`) | Added 2-column desktop 'About' profile section (`INDEX 02 — PROFILE`, photo left 40%, bio right 60%, caption bar, social link pills) and closing 'Contact CTA' section (`INDEX 08 — GET IN TOUCH`, 4 decorative corner brackets, large headline, primary 'Get in touch' email button, secondary LinkedIn/GitHub links). Updated all section indices sequentially (Index 01: Hero, 02: About, 03: Projects, 04: Experience, 05: Achievements, 06: Stack & Focus, 07: Education & Skills, 08: Contact). |
| 2026-08-08 | 3-Column Footer & next-themes Dark/Light Toggle | Added 3-column desktop Footer with giant background wordmark (`DAKSH BHAVSAR` text-[14rem] opacity-3%), mailto CTA (`bhavsardaksh03@gmail.com`), availability status pill (`OPEN TO ROLES`), 2-column navigation card, elsewhere/socials card with live IST clock (`Intl.DateTimeFormat` timezone: Asia/Kolkata), and bottom copyright bar. Integrated `next-themes` ThemeProvider and circular Navbar theme toggle button (`FiSun`/`FiMoon` icon swap). Updated `globals.css` with WCAG AA compliant light/dark theme variables (`--background`, `--foreground`, `--primary: #10b981`, `--muted`, `--border`). |
| 2026-08-08 | Rebuilt 3-Accent Footer & Floating Chat FAB | Rebuilt `Footer.tsx` with selective 3-accent color system (`--accent-orange: #ff6b4a` for "LET'S COLLABORATE", clock icon & nav hover; `--accent-green: #10b981` for availability dot; `--accent-blue: #3b82f6` for globe/location icon). Added circular floating chat FAB (`bg-[#ff6b4a] w-14 h-14` bottom-right, smooth-scrolls to `#contact`). 2-column Navigation card (6 active links: Home/Projects/About/Experience/Stack&Focus/Contact). Giant wordmark `DAKSH BHAVSAR` (`text-[13rem]` opacity 3%). |
| 2026-08-08 | Dedicated LetsConnectSpacer Section (~340px) | Added dedicated `LetsConnectSpacer.tsx` section between `ContactCTA.tsx` and `Footer.tsx` (~340px open-canvas height, grid background, top L-shaped corner brackets in `#ff6b4a`, static centered `"LET'S CONNECT"` status pill matching availability pill proportions). |
| 2026-08-08 | Removed Hero Profile Photo & Index 01 Label | Removed the Hero section's profile photo card and "INDEX 01 — HERO" mono label, collapsing the Hero layout to a clean single-column centered presentation. About section profile photo remains intact. |
| 2026-08-08 | Reordered Homepage Sections (Experience before Selected Work) | Reordered homepage sections to Experience → Selected Work (previously Selected Work → Experience), renumbered INDEX labels (INDEX 03 — EXPERIENCE, INDEX 04 — SELECTED WORK), and updated Navbar / Footer anchor ordering. Optimizes for enterprise/traditional recruiters who scan work history before project details. |
| 2026-08-08 | Full-Height Footer & Site-Wide "BHAVSAR DAKSH" Name Order | Converted Footer to a full-viewport-height section (`min-h-screen`, `flex flex-col justify-between`, grid pattern background), fixed background wordmark clipping with fluid `text-[clamp(2.5rem,8.5vw,9.5rem)]` sizing, and audited/corrected name order site-wide to "BHAVSAR DAKSH" (and "Bhavsar Daksh" title case). |
| 2026-08-08 | Reduced ContactCTA Spacer Height | Reduced `LetsConnectSpacer.tsx` height from `h-[280px]/h-[340px]` to `h-[140px]/h-[180px]` (padding `pt-6 sm:pt-8`) to eliminate dead space before the Footer while preserving corner brackets and the `"LET'S CONNECT"` pill. |
| 2026-08-08 | Full-Site Design Consistency Audit | Documented & enforced vertical rhythm scale (`py-20 lg:py-24` section vertical padding across all main sections), normalized H2 section headers (`text-3xl md:text-5xl font-bold tracking-tight`), normalized Mono Index labels (`font-mono text-xs uppercase tracking-widest text-primary/80 mb-3`), removed unnecessary standalone `py-12` divider blocks from `page.tsx`, and documented standards in `files/design.md`. |
| 2026-08-08 | Verbatim Section Background Standardization | Applied identical section background implementation across all 11 homepage sections: base wrapper classes (`relative z-10 bg-background/50 overflow-hidden`) and inner `<SectionBackground />` pattern overlay (`radial-gradient(var(--foreground) 1px, transparent 1px)` + grid lines), eliminating all seams/inconsistencies. |
| 2026-08-08 | Restored Hero Section Content | Restored Hero section heading, role badge, title summary paragraph, and action buttons (`View Experience` scroll-to and `Download Resume` PDF link) with solid `text-foreground` rendering over the approved `<SectionBackground />`. |
| 2026-08-08 | Selected Work / Projects Visibility & Responsive Fix | Added dynamic viewport-width `slotWidth` calculation (`240px` <1280px, `285px` <1536px, `320px` >=1536px) to eliminate horizontal edge clipping on 1024px-1440px desktop viewports, elevated stage z-index (`z-20`), and confirmed fallback list (`block lg:hidden`) for mobile/tablet devices (<1024px). |
| 2026-08-08 | Selected Work Deck Extraction Scroll & Hover Layer Fix | Fixed static card freezing by attaching `useScroll({ target: containerRef })` directly to the `h-[280vh]` scroll track (`<div ref={containerRef}>`), calibrated staggered ranges per card (PRJ-01: `0.05-0.25`, PRJ-02: `0.20-0.40`, PRJ-03: `0.35-0.55`, PRJ-04: `0.50-0.70`), and separated hover effects (`whileHover={{ scale: 1.05, y: -8 }}`) into an inner motion wrapper to eliminate conflict with scroll transforms. |
| 2026-08-08 | Selected Work Card Shell & Per-Index Row Position Fix | Resolved unstyled card 2-4 text overlap bug caused by semi-transparent opacity wash-out (`0.4 -> 1`). Enforced solid `bg-card` shell styling (`bg-card border border-border rounded-2xl shadow-xl`) unconditionally across all 4 cards, ensuring clean initial deck stack (`y: [0, 12, 24, 36]`, `rotate: [-8, 6, -5, 7]`, `scale: [1, 0.96, 0.92, 0.88]`) without text bleed-through, and 4 distinct non-overlapping row slots upon scroll extraction. |
| 2026-08-08 | Selected Work Scroll-Pinning (Sticky 400vh Track) | Expanded container track to `h-[400vh]` with `sticky top-0 h-screen` pinning. Scroll progress locks page flow while 4 cards extract across staggered ranges (PRJ-01: `0.08-0.26`, PRJ-02: `0.24-0.42`, PRJ-03: `0.40-0.58`, PRJ-04: `0.56-0.74`). Added `0.00-0.08` entry buffer and `0.74-1.00` hold buffer for post-settle hover & reading before releasing to the next section. |
| 2026-08-08 | Selected Work CSS Sticky Root Cause Fix | Discovered root cause of scroll-through bug: outer `<section id="projects">` had `overflow-hidden`, which breaks CSS `position: sticky` pinning relative to the window viewport. Removed `overflow-hidden` from outer `<section>`, preserving `overflow-hidden` on the inner `h-screen` sticky stage. |







| 2026-08-08 | Site-Wide SectionBackground Component Standardization | Extracted the theme-aware grid/dot background pattern into a shared `<SectionBackground />` component (`src/components/SectionBackground.tsx`), applied it across all homepage sections (`Hero`, `About`, `StatsBar`, `Experience`, `Projects`, `Achievements`, `StackFocus`, `EducationAndSkills`, `ContactCTA`, `LetsConnectSpacer`, `Footer`), unifying page texture while preserving WCAG AA text and card contrast. |
| 2026-08-08 | Site-Wide Contact Link Update & Vercel Production Deployment | Replaced all placeholder contact links with real values across codebase: Email (`bhavsardaksh07@gmail.com`), LinkedIn (`https://www.linkedin.com/in/bhavsar-daksh-devops/`), and GitHub (`https://github.com/Daksh-2211`). Touched files: `Footer.tsx`, `ContactCTA.tsx`, `About.tsx`, `resume.json`. Verified with `npm run lint` and `npx tsc --noEmit`. Committed (`37e7da4`), pushed to `origin/main`, and deployed to Vercel production: `https://daksh-portfolio-coral.vercel.app`. |
| 2026-08-08 | Profile Headshot Favicon Asset Generation & App Router Wiring | Installed `sharp`, created `scripts/generate-favicons.mjs` to tightly crop face from `public/images/profile.jpg` (crop region: 520x520 at left=140, top=42). Generated full favicon asset suite (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `site.webmanifest`). Placed in both `public/` and `src/app/` for Next.js App Router auto-detection (`src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico`), and updated `metadata.icons` & `metadata.manifest` in `src/app/layout.tsx`. |
| 2026-09-26 | Resume Swap & Motion Interaction Layer Upgrade | 1. Resume Swap: Copied latest `C:\Users\DAKSH\Downloads\Daksh_Bhavsar_Master_DevOps_Resume.pdf` -> `public/Daksh_Bhavsar_Master_DevOps_Resume.pdf` and `public/Daksh_Resume.pdf`. Updated download links in `Hero.tsx` & `ContactCTA.tsx` to point to `/Daksh_Bhavsar_Master_DevOps_Resume.pdf`.<br/>2. Hero Section: Added dynamic terminal typewriter role reveal animation with blinking cursor block (`span.animate-pulse`).<br/>3. Experience Section: Converted static cards into a progressive scroll-linked timeline with vertical filling line (`useScroll` + `scaleY`), animated ring node markers, and top edge glow accents.<br/>4. Stack & Focus Section: Built interactive DevOps Architecture Node Diagram (center node `AWS Cloud` connected to Docker, Terraform, K8s, Jenkins, GitHub Actions, Prometheus, Grafana, Postgres, Nginx, Linux, Helm) with SVG line pulse animation (`ecoBeam`), dimmed non-selected nodes, and info side panel. Added responsive touch-friendly mobile chip bar (<768px) and 3 animated CI/CD release pipeline flow diagrams with sequential directional step highlights.<br/>5. Staggered Entrance & Hover Polish: Applied `whileInView` staggered scroll reveals and `whileHover` border/glow highlights across Projects, Achievements, and Education & Skills tags.<br/>6. Fixed Framer Motion Node Positioning Bug: Wrapped Ring 1 & Ring 2 nodes in absolute-positioned outer divs (`left: calc(50% + x)`, `top: calc(50% + y)`) so Framer Motion's `whileHover` scale matrix transform doesn't override inline polar translate styles and force hovered nodes to jump to `(0,0)` center.<br/>7. Dependencies: No new dependencies added.<br/>8. Known Limitations: None — clean Next.js production build & zero TypeScript errors. |







## Known Constraints / Do-Not-Repeat
- Don't assume Pages Router — App Router `src/app/` is used
- `package.json`/`package-lock.json` show local `M` (modified) — do not blindly overwrite, diff first
- `.gitignore` modified — verify `node_modules`, `.env*`, `.next`, `out` are excluded before committing
- Do not touch component code during infrastructure changes

## Next Actions Queue
1. [x] Dockerize daksh-portfolio with docker-compose (`web-dev` & `web-prod`) and standalone output
2. [x] Wire CI (`.github/workflows/ci.yml`) for lint/build/Docker gate
3. [x] Implement editorial navbar, live IST clock, hero photo treatment, and section index labels
4. [x] Implement 4-column StatsBar and 'Recent builds' project showcase
5. [x] Upgrade Recent Builds showcase with 3D tilt hover, glare overlay, staggered scroll reveal
6. [x] Implement scroll-pinned deck extraction effect (`h-[280vh]` track, sticky container, staggered `useTransform` offsets `[-1.5, -0.5, 0.5, 1.5]`)
7. [x] Replace terminal windows with tech-stack icon clusters (`react-icons` brand icons, staggered scale reveal, dot grid background, brand colors)
8. [x] Build Stack & Focus section (`src/components/sections/StackFocus.tsx`) with 8 categories, outlined tag chips, decorative corner brackets, and 3 Focus callouts
9. [x] Build About section (`src/components/sections/About.tsx`) and Contact CTA section (`src/components/sections/ContactCTA.tsx`) with 4-corner bracket frame and action buttons
10. [x] Build 3-column Footer (`src/components/sections/Footer.tsx`) with giant wordmark & live IST clock, and integrate `next-themes` dark/light mode toggle in Navbar
11. [x] Recreate missing dedicated spacer section `LetsConnectSpacer.tsx` (~340px, top L-brackets, static centered LET'S CONNECT pill) between ContactCTA and Footer
12. [x] Replace placeholder contact links (email, LinkedIn, GitHub) across `Footer.tsx`, `ContactCTA.tsx`, `About.tsx`, `resume.json`, commit, push to git (`37e7da4`), and deploy to Vercel production (`https://daksh-portfolio-coral.vercel.app`)
13. [x] Replace default favicon with face-cropped profile headshot photo (`scripts/generate-favicons.mjs`), generate PNG/ICO/manifest assets, wire Next.js App Router metadata, commit (`db30a47`), push to git, and deploy to Vercel production
14. [x] Complete Resume Swap, Hero terminal typewriter, progressive Experience timeline, interactive DevOps Node Graph, and CI/CD Pipeline Flow Diagrams with mobile fallbacks

## How the Agent Should Use This File
- Read `PRD.md` → what to build
- Read `design.md` → how it should look
- Read `architecture.md` → where code goes + stack rules
- Read/update **this file** every session — log new decisions, mark completed queue items, flag blockers
