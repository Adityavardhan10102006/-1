# Testing Strategy — THE C-SUITE

## End-to-End Frontend Journey Checklist
1. **Landing Page Interactive Features (`/`)**:
   - Hero 3D Boardroom chairs cycle/select cleanly; countdown displays days/hours/minutes/seconds to `6 January 2027`.
   - Live Simulation Terminal HUD updates cash (`₹1,00,00,000` opening), rank (`1–50+`), and SVG trajectory chart when adjusting `Price`, `Production`, `Marketing`, `Research`, `Loans`, or clicking **Simulate Next Round**.
   - 50-Company Market Skyline animates all pillars across scenarios (`Live Market`, `Raise Price`, `R&D Breakthrough`, `Demand Surge`).
   - 5-Chair Stage Showcase switches guest details (`Startup founders`, `TEDx speakers`, `People from T-Hub`, `Community leads`, `Startups that hire`).
   - Floating bottom CTA dock appears on scroll and routes to `/register`.
2. **Team Registration (`/register`)**:
   - Participant 1 selects **CREATE A NEW TEAM**, submits 4 mandatory fields → receives `CSUITE-2027-XXXX` and `GWD-TEAM-XXXXX` (`1/4 MEMBERS`).
   - Participants 2–4 select **JOIN AN EXISTING TEAM** (or open `/register?ref=GWD-TEAM-XXXXX`), verify team, submit 4 fields → `2/4`, `3/4`, `4/4 MEMBERS`.
   - Participant 5 attempts to join `GWD-TEAM-XXXXX` → **blocked** with `4/4 MEMBERS` full error.
3. **Payment, Team Summary, Status & Admin**:
   - `/payment?regId=...`: ₹299 + QR, UTR + screenshot upload → `Pending Verification`.
   - `/team?ref=...`: Shows registered count, payment counts, and non-sensitive member statuses + "Join This Team" link when `< 4` members.
   - `/status`: Verified lookup using `Registration ID` + Email/Roll Number.
   - `/admin`: Server-side password login, payment approval/rejection, QR config, and CSV/XLSX export.

## Build & Type Check
- `.\node_modules\.bin\tsc.cmd --noEmit`: **Passed (exit code 0)**.
- Note: On Windows, run `next build` from a folder path without `#` (rename `#1` to `the-c-suite`) to avoid Webpack's `#` path bug.
