import { EVENT_CONFIG } from "@/config/event";
import type {
  ParticipantDocument,
  PaymentConfig,
  PaymentDocument,
  TeamDocument,
} from "@/types/csuite";

const STORAGE_KEY = "csuite_frontend_mock_db_v2";

export interface MockDatabaseState {
  sequence: number;
  teams: TeamDocument[];
  participants: ParticipantDocument[];
  payments: PaymentDocument[];
  paymentConfig: PaymentConfig;
}

function getSeedState(): MockDatabaseState {
  const now = new Date().toISOString();
  return {
    sequence: 3,
    teams: [
      {
        teamReferenceId: "GWD-TEAM-X7K92",
        memberRegistrationIds: ["CSUITE-2027-0001", "CSUITE-2027-0002"],
        memberCount: 2,
        maximumMembers: 4,
        teamStatus: "Open",
        createdAt: now,
      },
    ],
    participants: [
      {
        registrationId: "CSUITE-2027-0001",
        fullName: "Aarav Reddy",
        email: "aarav.demo@vjit.example",
        collegeName: "Vidya Jyothi Institute of Technology",
        rollNumber: "24911A0501",
        teamReferenceId: "GWD-TEAM-X7K92",
        paymentStatus: "Approved",
        registrationStatus: "Approved",
        createdAt: now,
      },
      {
        registrationId: "CSUITE-2027-0002",
        fullName: "Meera Nair",
        email: "meera.demo@vjit.example",
        collegeName: "Vidya Jyothi Institute of Technology",
        rollNumber: "24911A0502",
        teamReferenceId: "GWD-TEAM-X7K92",
        paymentStatus: "Pending Verification",
        registrationStatus: "Pending Verification",
        createdAt: now,
      },
    ],
    payments: [
      {
        id: "pay-demo-1",
        registrationId: "CSUITE-2027-0001",
        teamReferenceId: "GWD-TEAM-X7K92",
        amount: 299,
        transactionReference: "435109283746",
        screenshotDataUrl: "",
        screenshotFileName: "demo-receipt-01.png",
        paymentStatus: "Approved",
        submittedAt: now,
        verifiedAt: now,
        rejectionReason: null,
      },
      {
        id: "pay-demo-2",
        registrationId: "CSUITE-2027-0002",
        teamReferenceId: "GWD-TEAM-X7K92",
        amount: 299,
        transactionReference: "435109289911",
        screenshotDataUrl: "",
        screenshotFileName: "demo-receipt-02.png",
        paymentStatus: "Pending Verification",
        submittedAt: now,
        verifiedAt: null,
        rejectionReason: null,
      },
    ],
    paymentConfig: {
      qrUrl: EVENT_CONFIG.payment.qrImagePath,
      upiId: EVENT_CONFIG.payment.upiIdPlaceholder,
      recipientName: EVENT_CONFIG.payment.recipientNamePlaceholder,
    },
  };
}

export function loadMockDb(): MockDatabaseState {
  if (typeof window === "undefined") {
    return getSeedState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = getSeedState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as MockDatabaseState;
  } catch {
    return getSeedState();
  }
}

export function saveMockDb(state: MockDatabaseState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors in prototype mode
  }
}

export function resetMockDb(): MockDatabaseState {
  const seed = getSeedState();
  saveMockDb(seed);
  return seed;
}
