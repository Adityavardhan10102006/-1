# Planned Backend API Endpoints (Future MongoDB Phase)

In the current frontend phase, `src/services/*.ts` simulates these contracts via `localStorage`. When MongoDB + Mongoose is connected, these Next.js Route Handlers will replace the mock implementations:

| Endpoint | Method | Purpose | Auth |
| :--- | :--- | :--- | :--- |
| `/api/teams/validate?ref=...` | `GET` | Validate `teamReferenceId` exists and `< 4` members | Public |
| `/api/teams/:ref` | `GET` | Return non-sensitive Team Summary (`memberCount`, member names & payment statuses) | Public |
| `/api/register` | `POST` | Create new team or join existing team with 4 fields; enforce max 4 & duplicate checks | Public |
| `/api/payments` | `POST` | Submit `registrationId`, `transactionReference` (UTR), and screenshot for `₹299` | Public |
| `/api/status` | `POST` | Verify `registrationId` + Email/Roll Number and return status | Public |
| `/api/admin/overview` | `GET` | Return analytics, participants, teams, payments | Admin JWT |
| `/api/admin/verify` | `POST` | Approve / Reject / Request Resubmission for a participant payment | Admin JWT |
| `/api/admin/export` | `GET` | Export CSV / XLSX registration sheet | Admin JWT |
