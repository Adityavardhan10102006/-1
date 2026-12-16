import {
  clearMockDb,
  loadDemoSeedIntoMockDb,
  loadMockDb,
  saveMockDb,
} from "@/services/mock-store";
import type {
  ParticipantDocument,
  PaymentDocument,
  PaymentStatus,
  TeamDocument,
} from "@/types/csuite";

export interface AdminOverviewData {
  metrics: {
    totalRegistrations: number;
    totalTeams: number;
    approvedRegistrations: number;
    pendingVerifications: number;
    rejectedPayments: number;
    verifiedAmount: number;
  };
  participants: ParticipantDocument[];
  teams: TeamDocument[];
  payments: PaymentDocument[];
}

export const adminService = {
  async getOverview(): Promise<AdminOverviewData> {
    const db = loadMockDb();
    const metrics = {
      totalRegistrations: db.participants.length,
      totalTeams: db.teams.length,
      approvedRegistrations: db.participants.filter(
        (p) => p.paymentStatus === "Approved"
      ).length,
      pendingVerifications: db.participants.filter(
        (p) => p.paymentStatus === "Pending Verification"
      ).length,
      rejectedPayments: db.participants.filter(
        (p) => p.paymentStatus === "Rejected"
      ).length,
      verifiedAmount: db.payments
        .filter((p) => p.paymentStatus === "Approved")
        .reduce((sum, p) => sum + p.amount, 0),
    };

    return {
      metrics,
      participants: db.participants,
      teams: db.teams,
      payments: db.payments,
    };
  },

  async verifyParticipantPayment(
    registrationId: string,
    action: Extract<
      PaymentStatus,
      "Approved" | "Rejected" | "Resubmission Required"
    >,
    reason?: string
  ): Promise<void> {
    if (
      (action === "Rejected" || action === "Resubmission Required") &&
      (!reason || reason.trim().length < 3)
    ) {
      throw new Error("Please enter a reason for rejection or resubmission.");
    }

    const db = loadMockDb();
    const participant = db.participants.find(
      (p) => p.registrationId === registrationId
    );
    if (!participant) {
      throw new Error("Participant not found.");
    }

    const now = new Date().toISOString();
    participant.paymentStatus = action;
    participant.registrationStatus = action;

    for (const pay of db.payments) {
      if (pay.registrationId === registrationId) {
        pay.paymentStatus = action;
        pay.verifiedAt = now;
        pay.rejectionReason =
          action === "Approved" ? null : reason?.trim() || null;
      }
    }

    saveMockDb(db);
  },

  async loadDemoData(): Promise<void> {
    loadDemoSeedIntoMockDb();
  },

  async clearAllData(): Promise<void> {
    clearMockDb();
  },
};
