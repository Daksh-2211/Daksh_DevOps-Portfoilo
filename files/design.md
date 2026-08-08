# design.md — daksh-portfolio

## 1. Design Language
Minimal, dark-first developer aesthetic. Terminal/DevOps-inspired accents (monospace touches, subtle grid/scanline motifs) without sacrificing readability.

## 2. Color Palette
| Token | Hex | Usage |
|---|---|---|
| `--bg-primary` | #0B0F14 | Base background |
| `--bg-secondary` | #11161C | Card/section bg |
| `--accent` | #22D3EE (cyan) or #22C55E (green) | CTAs, links, highlights |
| `--text-primary` | #F5F7FA | Headings/body |
| `--text-muted` | #94A3B8 | Secondary text |
| `--border` | #1F2937 | Dividers, card borders |

*(Adjust accent to match actual brand choice — confirm before implementation.)*

## 3. Typography
- **Headings:** Inter / Geist Sans (bold, tight tracking)
- **Body:** Inter / system-ui
- **Code/labels:** JetBrains Mono / Geist Mono
- Scale: 12/14/16/20/28/40/56px (Tailwind default type scale)

## 4. Layout
- Max content width: 1200px, centered
- 12-column responsive grid (Tailwind `grid-cols-12`)
- Section vertical rhythm: 96–128px desktop, 64px mobile
- Cards: rounded-xl (12px), 1px border, subtle shadow on hover

## 5. Components
- Navbar: sticky, blur backdrop, active-section highlight
- Project card: image/preview, title, tags, GitHub + live links
- Skill badge: icon + label, grouped by category
- Button: primary (filled accent), secondary (outline)
- Footer: social icons, copyright, "built with" stack

## 6. Motion
- Framer Motion (or CSS transitions) — fade/slide-up on scroll (Intersection Observer)
- Hover: scale 1.02–1.05, 150–200ms ease
- Respect `prefers-reduced-motion`

## 7. Responsive Breakpoints
`sm:640px md:768px lg:1024px xl:1280px` (Tailwind defaults)

## 8. Dark/Light Mode
Dark-first; optional light theme toggle via `next-themes` if added.

## 9. Systemic Spacing & Typography Scale (Strict Standards)
- **Section Vertical Padding:** `py-16 sm:py-20 lg:py-24` across all main sections (`About`, `Experience`, `Projects`, `Achievements`, `StackFocus`, `EducationAndSkills`, `ContactCTA`, `Footer`).
- **Section H2 Headings:** `text-3xl md:text-5xl font-bold tracking-tight`
- **Section Mono Index Labels:** `font-mono text-xs uppercase tracking-widest text-primary/80 mb-3 block`
- **Section Subtext / Secondary Text:** `text-sm sm:text-base text-muted-foreground leading-relaxed`
- **Card Internal Padding:** `p-4 sm:p-5` (or `p-6` for large containers)
- **Divider Spacing:** Unnecessary standalone `py-12` vertical spacing wrappers removed; clean `py-4` or transparent borders used between sections.

