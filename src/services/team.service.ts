import { loadMockDb } from "@/services/mock-store";
import type { PaymentStatus, RegistrationStatus, TeamDocument } from "@/types/csuite";

export interface TeamMemberSummary {
  registrationId: string;
  fullName: string;
  registrationStatus: RegistrationStatus;
  paymentStatus: PaymentStatus;
}

export interface TeamOverview {
  team: TeamDocument;
  members: TeamMemberSummary[];
  registeredCount: number;
  approvedPaymentsCount: number;
  pendingPaymentsCount: number;
  remainingSlots: number;
}

export const teamService = {
  async validateTeamReference(teamReferenceId: string): Promise<TeamDocument> {
    const db = loadMockDb();
    const normRef = teamReferenceId.trim().toUpperCase();
    const team = db.teams.find((t) => t.teamReferenceId === normRef);

    if (!team) {
      throw new Error("Invalid Team Reference ID. No matching team found.");
    }
    if (team.memberCount >= team.maximumMembers) {
      throw new Error(
        `Team ${team.teamReferenceId} is already full (4/4 MEMBERS).`
      );
    }
    return team;
  },

  async getTeamOverview(teamReferenceId: string): Promise<TeamOverview> {
    const db = loadMockDb();
    const normRef = teamReferenceId.trim().toUpperCase();
    const team = db.teams.find((t) => t.teamReferenceId === normRef);

    if (!team) {
      throw new Error("Team Reference ID not found.");
    }

    // Only expose non-sensitive fields (name, reg ID, status) — never email/rollNumber
    const members: TeamMemberSummary[] = team.memberRegistrationIds
      .map((regId) => db.participants.find((p) => p.registrationId === regId))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map((p) => ({
        registrationId: p.registrationId,
        fullName: p.fullName,
        registrationStatus: p.registrationStatus,
        paymentStatus: p.paymentStatus,
      }));

    const approvedPaymentsCount = members.filter(
      (m) => m.paymentStatus === "Approved"
    ).length;
    const pendingPaymentsCount = members.filter(
      (m) =>
        m.paymentStatus === "Pending Payment" ||
        m.paymentStatus === "Pending Verification"
    ).length;

    return {
      team,
      members,
      registeredCount: members.length,
      approvedPaymentsCount,
      pendingPaymentsCount,
      remainingSlots: Math.max(0, team.maximumMembers - members.length),
    };
  },
};
