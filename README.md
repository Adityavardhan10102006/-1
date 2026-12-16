# THE C-SUITE — Inter-College Business Simulation Website

Official frontend platform for **THE C-SUITE**, organised by **GWD Community** at **Vidya Jyothi Institute of Technology (VJIT), Hyderabad** (6–7 January 2027).

## Visual Identity
- **White & Red GWD Global Editorial System**: `#FFFFFF` primary canvas, `#F7F7F7` secondary sections, `#C8102E` GWD Red accents, `#111111` typography, `#E5E5E5` hairline borders.
- **Typography**: `Space Grotesk` (headings) & `Inter` (body).

## Key Features (Frontend Prototype + MongoDB-Ready Architecture)
- **Editorial Landing Page (`/`)**: Hero with countdown, `01` About, `02` Experience (Pricing, Production, Marketing, Research, Finance), `03` Competition, `04` Schedule, `05` Prize Pool (`₹25,000`), `06` Registration CTA, `07` FAQ & Contact.
- **Individual Team Registration (`/register`)**: Create a new team (`GWD-TEAM-XXXXX`) or join an existing team up to `4/4 MEMBERS` (5th blocked), using 4 mandatory fields (`Full Name`, `Email ID`, `College Name`, `Roll Number`).
- **Individual QR Payment (`/payment`)**: `₹299` per participant via configurable official UPI QR code, UTR input, and screenshot upload (`Pending Verification`).
- **Team Summary (`/team`)**: Displays registered members and individual payment statuses without exposing private contact details.
- **Status Tracker (`/status`)**: Verified lookup using `Registration ID` + Email ID or Roll Number.
- **Admin UI Preview (`/admin`)**: Overview metrics, payment verification, participant/team views, QR setup preview, and CSV/XLSX export.

## Architecture
- `src/services/`: Modular service layer (`registration.service.ts`, `team.service.ts`, `payment.service.ts`, `admin.service.ts`) backed by `mock-store.ts` (`localStorage`) for the frontend prototype, ready for MongoDB + Mongoose API replacement.
- `docs/`: Complete documentation (`PRD.md`, `UI.md`, `TRD.md`, `ARCHITECTURE.md`, `DATABASE.md`, `API.md`, `IMPLEMENTATION_PLAN.md`, `TESTING.md`).

## Running Locally
> **Note:** On Windows, ensure the folder name does not contain `#` (rename `#1` to `the-c-suite`) before running `npm run dev` or `npm run build`.

```bash
npm install
npm run dev
```
