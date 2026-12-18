# UI/UX Design Specification (UI.md) — THE C-SUITE

**Single Source of Truth for Visual Design & User Experience**  
**Brand Direction:** GWD Global (`https://www.gwdglobal.in/`)  
**Theme:** Cinematic Dark-Executive Auditorium & GWD Crimson Editorial System

---

## 1. Colour Palette
| Token | HEX / Value | Usage |
| :--- | :--- | :--- |
| Primary Canvas | `#09090B` | Hero, market skyline, schedule, registration CTA, header & footer |
| Secondary Canvas | `#0C0C0F` | Simulation terminal, speaker stage, prize showcase, FAQ |
| Elevated Surface | `#111114` / `#121217` | Spotlight cards, simulation HUD, stage cards |
| Primary Brand Accent | `#C8102E` | Primary CTAs, floating dock, active company curve/pillar, stage pins |
| Secondary Accent | `#A50E26` | Button hover states |
| Main Text | `#FFFFFF` | Display headings and primary copy on dark surfaces |
| Secondary Text | `rgba(255,255,255,0.68)` | Supporting descriptions, metadata |
| Hairline Borders | `rgba(255,255,255,0.10)` | Section dividers, architectural grid, card borders |
| Inner Form Canvas | `#FFFFFF` / `#F7F7F7` | High-contrast registration, payment, team, status, and admin workflows |

## 2. Typography
- **Headings:** `Space Grotesk` (`next/font/google`), bold, tight tracking (`-0.03em` to `-0.04em`).
- **Body / UI:** `Inter` (`next/font/google`), `14px`–`16px`, `leading-relaxed`.
- **Indices & Telemetry:** `JetBrains Mono` (`next/font/google`), `10px`–`12px` uppercase monospace with wide tracking (`0.18em`–`0.24em`).

## 3. 21st.dev-Inspired UI Primitives (`src/components/ui/`)
- `ScrollProgress`: Fixed top `#C8102E` spring-animated scroll progress bar.
- `InteractiveGrid`: Cursor-reactive architectural grid with subtle GWD Red radial spotlight.
- `SpotlightCard`: Mouse-tracking radial spotlight card supporting both `dark` and `light` variants.
- `Marquee`: Infinite horizontal editorial ticker strip with edge fade masks and pause-on-hover.
- `ShimmerBadge`: Live pulsing status badge for event header metadata.
- `FloatingCtaDock`: Floating crimson bottom pill (`Register now • 6 & 7 January 2027`) appearing on scroll.

## 4. Section Architecture & Storytelling Flow
1. **Hero Section (`HeroSection.tsx` + `Boardroom3D.tsx`)**:
   - Volumetric auditorium stage spotlights, cursor-reactive grid, `THE C-SUITE.` display headline, `"Where every move makes or breaks a business."`, `"Two days. One live market. 50+ teams from 10+ colleges, each running a company of its own."`
   - Rounded crimson `Register now` pill, `See what happens` anchor, live `CountdownTimer`, and interactive 3D Virtual Boardroom with 5 clickable executive chairs.
2. **Event Ticker (`Marquee.tsx`)**:
   - `₹1,00,00,000 OPENING CAPITAL • 6 LIVE SIMULATION ROUNDS • 50+ COMPETING TEAMS • 5 EXECUTIVE CHAIRS • 10–12 STARTUP & T-HUB GUESTS • ₹25,000 PRIZE POOL`.
3. **Opening Capital & Live Simulation HUD (`SectionExperience.tsx`)**:
   - Interactive executive terminal starting at `₹1,00,00,000` virtual cash across Rounds `1`–`6`.
   - Five interactive decision levers (`Price`, `Production`, `Marketing`, `Research`, `Loans`) with sliders, live SVG multi-company market trajectory chart (user's glowing `#C8102E` line vs 22 rival lines), and live `Your place: X of 50+` rank readout.
4. **50+ Companies Move at Once (`SectionCompetition.tsx`)**:
   - Interactive 48-pillar auditorium valuation skyline where the user's company is the glowing `#C8102E` pillar, with scenario triggers (`Live Market`, `Raise Price (Rivals Cut)`, `R&D Breakthrough`, `Demand Surge`), 4-step journey cards, and animated stat counters.
5. **Speakers & Internships Stage (`SectionEvent.tsx`)**:
   - `"These chairs are for people who give internships."` — Interactive 5-chair stage showcase (`Startup founders`, `TEDx speakers`, `People from T-Hub`, `Community leads`, `Startups that hire`) plus verified event facts (`E-Block Seminar Hall, VJIT`, `1st–4th Year, BBA & MBA`, `10–12 Invited Guests`, `Certificates for Every Participant`).
6. **Two Days at the Table (`SectionSchedule.tsx`)**:
   - 2-column spotlight cards for **Day 1 — 6 January 2027** and **Day 2 — 7 January 2027**.
7. **Prizes & Registration (`SectionPrize.tsx`, `SectionJoin.tsx`, `FaqSection.tsx`)**:
   - `₹25,000.` prize pool focal display, 4 perk cards, registration CTA card, and smooth `AnimatePresence` FAQ accordion.
8. **Registration, QR Payment, Team Summary, Status & Admin (`/register`, `/payment`, `/team`, `/status`, `/admin`)**:
   - Individual registration (`Create a New Team` / `Join an Existing Team` with `?ref=` prefill support), 4 mandatory fields, `4/4` max team capacity, `₹299` UPI QR payment, `Pending Verification` status, non-sensitive Team Summary, verified Status lookup, and server-authenticated Admin Portal.
