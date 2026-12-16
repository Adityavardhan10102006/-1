export const EVENT_CONFIG = {
  eventName: "THE C-SUITE",
  tagline: "THINK LIKE A CEO. COMPETE LIKE A CORPORATION.",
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
    currencySymbol: "₹",
    maxTeamSize: 4,
  },

  prizePool: {
    amountDisplay: "₹25,000",
    numericAmount: 25000,
    note: "Prize pool may increase depending on sponsorships.",
  },

  payment: {
    upiIdPlaceholder: "OFFICIAL_UPI_ID_TO_BE_PROVIDED@upi",
    recipientNamePlaceholder: "GWD Community, VJIT (To be confirmed)",
    qrImagePath: null as string | null,
    maxScreenshotSizeMB: 5,
    allowedMimeTypes: ["image/jpeg", "image/jpg", "image/png", "application/pdf"],
  },

  contact: {
    emailPlaceholder: "csuite.gwd@vjit-placeholder.org",
    phonePlaceholder: "+91 [ORGANISER CONTACT TO BE PROVIDED]",
    socials: {
      instagram: "#instagram-placeholder",
      linkedin: "#linkedin-placeholder",
    },
  },
} as const;
