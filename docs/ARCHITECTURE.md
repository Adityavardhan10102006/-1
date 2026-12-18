# System Architecture — THE C-SUITE

## 1. Frontend Service Layer, Auth Routes & Future MongoDB Integration

```mermaid
flowchart LR
    UI["Next.js Pages (/, /register, /payment, /team, /status, /admin)"] --> SVC["Service Layer (src/services/*)"]
    UI --> AUTH["Admin Auth API (/api/admin/auth/*)"]
    SVC -->|"Current Prototype"| MOCK["mock-store.ts (localStorage)"]
    SVC -.->|"Future Production Swap"| API["Next.js API Routes (/api/*)"]
    API -.->|"Mongoose ODM"| MDB["MongoDB Collections"]
```

## 2. UI Component Architecture
- `src/components/ui/`: Reusable 21st.dev-inspired primitives (`InteractiveGrid`, `SpotlightCard`, `Marquee`, `ScrollProgress`, `ShimmerBadge`, `FloatingCtaDock`).
- `src/components/home/`: Landing page sections (`HeroSection`, `Boardroom3D`, `SectionExperience`, `SectionCompetition`, `SectionEvent`, `SectionSchedule`, `SectionPrize`, `SectionJoin`, `FaqSection`).
- `src/components/admin/`: Server-authenticated admin portal (`AdminDashboardClient`, `AdminLoginForm`, `AdminSetupRequired`).

## 3. Team Reference ID Registration Flow

```mermaid
sequenceDiagram
    participant P1 as Participant 1
    participant P2 as Participants 2..4
    participant APP as /register & /payment
    participant SVC as registration/team/payment services

    P1->>APP: Select CREATE A NEW TEAM + 4 fields
    APP->>SVC: createTeamAndRegister()
    SVC-->>APP: CSUITE-2027-0001 + GWD-TEAM-X7K92 (1/4)
    P2->>APP: Select JOIN AN EXISTING TEAM + GWD-TEAM-X7K92
    APP->>SVC: validateTeamReference() (< 4 members)
    P2->>APP: Submit 4 fields
    SVC-->>APP: CSUITE-2027-0002 (2/4) ... up to (4/4)
    Note over P2,SVC: 5th participant is blocked (4/4 full)
    P1->>APP: Pay ₹299 via QR, enter UTR + screenshot
    APP->>SVC: submitPaymentProof() -> Pending Verification
```
