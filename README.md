# THE C-SUITE — Inter-College Business Simulation Website

Official frontend platform for **THE C-SUITE**, organised by **GWD Community** at **Vidya Jyothi Institute of Technology (VJIT), Hyderabad** (6–7 January 2027).

## Visual Identity
- **Cinematic Dark-Executive & GWD Crimson Editorial System**: `#09090B` / `#0C0C0F` auditorium canvas, `#111114` spotlight surfaces, `#C8102E` GWD Crimson accents, `#FFFFFF` display typography, and crisp high-contrast form workflows.
- **Typography**: `Space Grotesk` (headings), `Inter` (body), and `JetBrains Mono` (indices & live telemetry) via `next/font/google`.

## Key Features (Frontend Prototype + Server-Side Admin Auth + MongoDB-Ready Architecture)
- **Cinematic Landing Page (`/`)**:
  - Volumetric spotlight Hero with interactive 3D Boardroom & live countdown.
  - **Opening Capital & Live Simulation HUD**: Interactive `₹1,00,00,000` company terminal across Rounds 1–6 with 5 decision levers (`Price`, `Production`, `Marketing`, `Research`, `Loans`) and live SVG market trajectory chart.
  - **50+ Companies Market Skyline**: Interactive 48-pillar auditorium valuation visualizer with scenario triggers.
  - **Speakers & Internships Stage**: Interactive 5-chair Day 2 guest showcase (`Startup founders`, `TEDx speakers`, `People from T-Hub`, `Community leads`, `Startups that hire`).
  - **Schedule, `₹25,000` Prize Pool, FAQ & Floating CTA Dock**.
- **Individual Team Registration (`/register`)**: Create a new team (`GWD-TEAM-XXXXX`) or join an existing team (supports `?ref=` prefill) up to `4/4 MEMBERS` (5th blocked), using 4 mandatory fields (`Full Name`, `Email ID`, `College Name`, `Roll Number`).
- **Individual QR Payment (`/payment`)**: `₹299` per participant via configurable official UPI QR code, UTR input, and screenshot upload (`Pending Verification`).
- **Team Summary (`/team`)**: Displays registered members and individual payment statuses without exposing private contact details.
- **Status Tracker (`/status`)**: Verified lookup using `Registration ID` + Email ID or Roll Number.
- **Admin Portal (`/admin`)**: Server-side password authentication (`/admin/login`), overview metrics, payment verification, participant/team views, QR setup preview, and CSV/XLSX export.

## Architecture
- `src/components/ui/`: 21st.dev-inspired primitives (`InteractiveGrid`, `SpotlightCard`, `Marquee`, `ScrollProgress`, `ShimmerBadge`, `FloatingCtaDock`).
- `src/services/`: Modular service layer (`registration.service.ts`, `team.service.ts`, `payment.service.ts`, `admin.service.ts`) backed by `mock-store.ts` (`localStorage`) for the frontend prototype, ready for MongoDB + Mongoose API replacement.
- `docs/`: Complete documentation (`PRD.md`, `UI.md`, `TRD.md`, `ARCHITECTURE.md`, `DATABASE.md`, `API.md`, `IMPLEMENTATION_PLAN.md`, `TESTING.md`).

## Running Locally
> **Note:** On Windows, ensure the folder name does not contain `#` (rename `#1` to `the-c-suite`) before running `npm run dev` or `npm run build`.

```bash
npm install
npm run dev
```
