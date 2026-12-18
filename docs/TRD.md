# Technical Requirements Document (TRD) — THE C-SUITE

## 1. Current Phase (Frontend Prototype + Server-Side Admin Auth)
- **Framework:** Next.js 15 (`15.2.9`, App Router), React 19, TypeScript 5
- **Fonts:** `Space Grotesk`, `Inter`, `JetBrains Mono` via `next/font/google`
- **Styling & Animation:** Tailwind CSS v4, Framer Motion 12, Lucide React
- **Validation & Export:** Zod (`src/lib/validation.ts`), SheetJS (`xlsx`)
- **Admin Authentication:** Server-side password verification via `/api/admin/auth/login`, `/api/admin/auth/logout`, `/api/admin/auth/session` using signed HTTP-only cookies (`src/lib/admin-session.ts`) and `ADMIN_PASSWORD` / `ADMIN_SESSION_SECRET` environment variables.
- **Service Abstraction (`src/services/`):**
  - `registration.service.ts`
  - `team.service.ts`
  - `payment.service.ts`
  - `admin.service.ts`
- **State Simulation:** Uses `localStorage` via `src/services/mock-store.ts` to simulate team creation, Reference ID joining (max 4), ₹299 QR payment submission, and admin verification.

## 2. Target Production Architecture (MongoDB)
- **Backend:** Next.js API Routes / Node.js
- **Database:** MongoDB with **Mongoose** ODM
- **Collections:** `Participants`, `Teams`, `Payments`, `AdminUsers`, `RegistrationHistory`
- **Security:** Server-side Zod validation, unique MongoDB indexes (`email`, `registrationId`, `teamReferenceId`, `transactionReference`), private file storage for payment screenshots, and `MONGODB_URI` kept strictly in server-side environment variables.
