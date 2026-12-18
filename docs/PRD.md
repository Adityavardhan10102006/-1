# Product Requirements Document (PRD) — THE C-SUITE

**Project:** THE C-SUITE — Inter-College Business Simulation Event  
**Organiser:** GWD Community, Vidya Jyothi Institute of Technology (VJIT), Hyderabad  
**Event Dates:** 6–7 January 2027 | **Venue:** E-Block Seminar Hall, VJIT  

---

## 1. Project Overview
**THE C-SUITE** (*"Where every move makes or breaks a business."*) is a two-day inter-college business simulation for teams of four (target: 50+ teams from 10+ colleges, 1st–4th year including BBA/MBA colleges, with 10–12 invited guests from startups, T-Hub, and communities) at **E-Block Seminar Hall, VJIT, Hyderabad** on **6–7 January 2027**.

## 2. Core Workflows
1. **Interactive Landing & Simulation Preview (`/`):**
   - Cinematic dark-executive auditorium hero with live countdown, 3D boardroom chair selector, interactive `₹1,00,00,000` Live Simulation Terminal HUD (Rounds 1–6 across `Price`, `Production`, `Marketing`, `Research`, `Loans`), 50-company valuation skyline, Day 2 speakers & internships stage showcase, schedule, `₹25,000` prize pool, and FAQ.
2. **Individual Team Registration via Team Reference ID (`/register`):**
   - **Participant 1 (`CREATE A NEW TEAM`):** Submits 4 mandatory fields (`Full Name`, `Email ID`, `College Name`, `Roll Number`) → receives personal `Registration ID` (`CSUITE-2027-XXXX`) and `Team Reference ID` (`GWD-TEAM-XXXXX`) with a **Copy Reference ID** button.
   - **Participants 2–4 (`JOIN AN EXISTING TEAM`):** Enter the `Team Reference ID` (or arrive via `/register?ref=GWD-TEAM-XXXXX` from `/team`) → system validates team exists and `< 4` members → participant submits the same 4 fields → receives their own `Registration ID` and joins the team (`2/4`, `3/4`, `4/4 MEMBERS`).
   - **Capacity Enforcement:** 5th participant is blocked.
3. **Individual UPI QR Payment (`/payment`):**
   - Each participant pays **₹299** separately via the configurable official UPI QR code, enters **UPI Transaction ID / UTR**, uploads a **payment screenshot**, and submits → status becomes `Pending Verification` (never auto-approved).
4. **Team Summary (`/team`) & Status Tracking (`/status`):**
   - `/team` shows `Team Reference ID`, `Members: X/4`, approved/pending payment counts, and member statuses without exposing private emails or roll numbers, plus a direct "Join This Team" link when slots remain.
   - `/status` verifies `Registration ID` + registered Email or Roll Number before showing status (`Registration Submitted`, `Pending Payment`, `Pending Verification`, `Approved`, `Rejected`, `Resubmission Required`).
5. **Admin Portal (`/admin` & `/admin/login`):**
   - Server-side password authentication (`ADMIN_PASSWORD` + signed HTTP-only cookie + rate limiting), overview metrics, payment proof verification (Approve / Reject / Request Resubmission), participant & team views, QR configuration preview, and CSV/XLSX export.
