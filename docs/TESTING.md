# Testing Strategy — THE C-SUITE

## End-to-End Frontend Journey Checklist
1. Participant 1 selects **CREATE A NEW TEAM**, submits 4 mandatory fields → receives `CSUITE-2027-XXXX` and `GWD-TEAM-XXXXX` (`1/4 MEMBERS`).
2. Participant 2 selects **JOIN AN EXISTING TEAM**, verifies `GWD-TEAM-XXXXX` (`1/4`), submits 4 fields → `2/4 MEMBERS`.
3. Participant 3 joins → `3/4 MEMBERS`.
4. Participant 4 joins → `4/4 MEMBERS`.
5. Participant 5 attempts to join `GWD-TEAM-XXXXX` → **blocked** with `4/4 MEMBERS` full error.
6. Each participant visits `/payment?regId=...`, views `₹299` + official QR placeholder, enters UTR + uploads screenshot → status becomes `Pending Verification`.
7. Team Summary (`/team?ref=...`) reflects all 4 registered participants and their individual payment statuses without exposing emails or roll numbers.
8. Admin UI Preview (`/admin`) approves/rejects payments and exports CSV/XLSX.

## Build Check
- `npx.cmd tsc --noEmit`: **Passed (exit code 0)** after final edits.
