export const EVENT_CONFIG = {
  eventName: "THE C-SUITE",
  tagline: "Where every move makes or breaks a business.",
  subtitle:
    "A two-day inter-college business simulation where strategy meets competition.",
  organiser: "GWD Community",
  institution: "Vidya Jyothi Institute of Technology (VJIT), Hyderabad",
  shortLocation: "VJIT, Hyderabad",
  datesDisplay: "6–7 January 2027",
  eventStartISO: "2027-01-06T09:00:00+05:30",
  venue: "E-Block Seminar Hall, VJIT",
  eligibility:
    "Students from 1st to 4th year, including BBA and MBA colleges.",
  targetScale: "50+ teams, approximately 200 students",
  guestSpeakers: "10–12 invited guests as speakers and panellists",
  registrationDeadlineDisplay: "To be finalised by GWD Organising Team",

  pricing: {
    perParticipant: 299,
    fullTeamTotal: 1196,
    currencySymbol: "₹",
    maxTeamSize: 4,
  },

  prizePool: {
    amountDisplay: "₹25,000",
    numericAmount: 25000,
    note: "Prize pool may increase depending on sponsorships.",
  },

  payment: {
    upiIdPlaceholder: "Official UPI ID will be updated here once supplied",
    recipientNamePlaceholder: "GWD Community, VJIT (Official recipient to be confirmed)",
    qrImagePath: null as string | null,
    maxScreenshotSizeMB: 5,
    allowedMimeTypes: ["image/jpeg", "image/jpg", "image/png", "application/pdf"],
  },

  contact: {
    notice: "Contact details will be announced shortly.",
    officialEmail: null as string | null,
    officialPhone: null as string | null,
  },
} as const;
