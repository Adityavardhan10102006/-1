import { EVENT_CONFIG } from "@/config/event";
import type {
  ParticipantDocument,
  PaymentConfig,
  PaymentDocument,
  TeamDocument,
} from "@/types/csuite";

const STORAGE_KEY = "csuite_frontend_mock_db_v3";

export interface MockDatabaseState {
  sequence: number;
  teams: TeamDocument[];
  participants: ParticipantDocument[];
  payments: PaymentDocument[];
  paymentConfig: PaymentConfig;
}

function getEmptyState(): MockDatabaseState {
  return {
    sequence: 1,
    teams: [],
    participants: [],
    payments: [],
    paymentConfig: {
      qrUrl: EVENT_CONFIG.payment.qrImagePath,
      upiId: EVENT_CONFIG.payment.upiIdPlaceholder,
      recipientName: EVENT_CONFIG.payment.recipientNamePlaceholder,
    },
  };
}

function getDemoSeedState(): MockDatabaseState {
  const now = new Date().toISOString();
  return {
    sequence: 3,
    teams: [
      {
        teamReferenceId: "GWD-TEAM-DEMO1",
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
        fullName: "Demo Participant 1",
        email: "demo1@example.com",
        collegeName: "VJIT Hyderabad",
        rollNumber: "DEMO001",
        teamReferenceId: "GWD-TEAM-DEMO1",
        paymentStatus: "Approved",
        registrationStatus: "Approved",
        createdAt: now,
      },
      {
        registrationId: "CSUITE-2027-0002",
        fullName: "Demo Participant 2",
        email: "demo2@example.com",
        collegeName: "VJIT Hyderabad",
        rollNumber: "DEMO002",
        teamReferenceId: "GWD-TEAM-DEMO1",
        paymentStatus: "Pending Verification",
        registrationStatus: "Pending Verification",
        createdAt: now,
      },
    ],
    payments: [
      {
        id: "pay-demo-1",
        registrationId: "CSUITE-2027-0001",
        teamReferenceId: "GWD-TEAM-DEMO1",
        amount: 299,
        transactionReference: "DEMOUTR000001",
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
        teamReferenceId: "GWD-TEAM-DEMO1",
        amount: 299,
        transactionReference: "DEMOUTR000002",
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
    return getEmptyState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const empty = getEmptyState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(empty));
      return empty;
    }
    return JSON.parse(raw) as MockDatabaseState;
  } catch {
    return getEmptyState();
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

export function loadDemoSeedIntoMockDb(): MockDatabaseState {
  const seed = getDemoSeedState();
  saveMockDb(seed);
  return seed;
}

export function clearMockDb(): MockDatabaseState {
  const empty = getEmptyState();
  saveMockDb(empty);
  return empty;
}
