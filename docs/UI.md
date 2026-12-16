# UI/UX Design Specification (UI.md) — THE C-SUITE

**Single Source of Truth for Visual Design & User Experience**  
**Brand Direction:** GWD Global (`https://www.gwdglobal.in/`)  
**Theme:** White & Red Editorial System  

---

## 1. Colour Palette
| Token | HEX | Usage |
| :--- | :--- | :--- |
| Primary Background | `#FFFFFF` | Dominant page canvas |
| Secondary Background | `#F7F7F7` | Alternating editorial bands, summary cards |
| Primary Brand Accent | `#C8102E` | Primary CTAs, section indices, active chair/decision highlights |
| Secondary Accent | `#A50E26` | Button hover states |
| Main Text | `#111111` | Display headings, primary copy |
| Secondary Text | `#777777` | Supporting descriptions, metadata |
| Hairline Borders | `#E5E5E5` | Section dividers, architectural grid, input borders |

## 2. Typography
- **Headings:** `Space Grotesk`, bold, tight tracking (`-0.03em` to `-0.04em`).
- **Body / UI:** `Inter`, `14px`–`16px`, `leading-relaxed`.
- **Indices:** `10px`–`12px` uppercase monospace with wide tracking (`0.2em`–`0.3em`).

## 3. Section Architecture & Storytelling Flow
1. **Hero Section (`HeroSection.tsx` + `Boardroom3D.tsx`)**:
   - Content: `GWD Community presents`, `THE C-SUITE.`, tagline `"Where every move makes or breaks a business."`, `6–7 January 2027`, `VJIT, Hyderabad`, `₹299 per participant`, `Register Now` & `Explore the Experience` buttons, and live `CountdownTimer`.
   - Visual: Interactive 3D virtual boardroom featuring a circular business table, 5 executive chairs, central corporate core, and subtle mouse-driven camera tilt, with an automatic lightweight 2D fallback for reduced-motion / low-power devices.
2. **The C-Suite Experience (`SectionExperience.tsx`) — "Five chairs. Five calls."**:
   - Interactive panels for the five interconnected business decision areas (explicitly not competition rounds):
     1. **Production** — *How many do you make?*
     2. **Pricing** — *What do you charge?*
     3. **Loans** — *How much do you borrow?*
     4. **Research** — *Where do you invest?*
     5. **Marketing** — *How do you grow?*
3. **How the Simulation Works (`SectionCompetition.tsx`)**:
   - Visual simulation journey diagram showing how teams compete in a shared virtual business market across **six live simulation rounds**, observing results after each round.
4. **Two Days at the Table (`SectionSchedule.tsx`)**:
   - Clean 2-column editorial layout for **Day 1 — 6 January 2027** and **Day 2 — 7 January 2027** (no invented timings).
5. **Prizes, Opportunities & Event Information (`SectionPrize.tsx`, `SectionEvent.tsx`)**:
   - `₹25,000` prize pool focal point (noting potential increase through sponsorships), certificates for every participant, networking, speaker/panellist interaction, and verified event facts (`E-Block Seminar Hall, VJIT`, `1st to 4th year including BBA & MBA`, `4 participants/team`, `50+ teams`).
6. **Registration, QR Payment, Team Summary & Status (`/register`, `/payment`, `/team`, `/status`)**:
   - Individual registration (`Create a New Team` / `Join an Existing Team`), 4 mandatory fields (`Full Name`, `Email ID`, `College Name`, `Roll Number`), unique `CSUITE-2027-XXXX` + `GWD-TEAM-XXXXX` IDs, `4/4` max team capacity, `₹299` UPI QR payment with configurable placeholder, `Pending Verification` status, and non-sensitive Team Summary.
7. **FAQ, Contact & Admin UI Preview (`FaqSection.tsx`, `Footer.tsx`, `/admin`)**:
   - Clean FAQ accordion, placeholder contact info, and clearly labelled simulated Admin UI Preview.
