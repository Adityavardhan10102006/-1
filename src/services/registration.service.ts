import { participantRegistrationSchema } from "@/lib/validation";
import { loadMockDb, saveMockDb } from "@/services/mock-store";
import type { ParticipantDocument, RegistrationInput, TeamDocument } from "@/types/csuite";

function generateTeamReferenceId(existing: TeamDocument[]): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let candidate = "";
  do {
    let suffix = "";
    for (let i = 0; i < 5; i++) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    candidate = `GWD-TEAM-${suffix}`;
  } while (existing.some((t) => t.teamReferenceId === candidate));
  return candidate;
}

function generateRegistrationId(seq: number): string {
  return `CSUITE-2027-${String(seq).padStart(4, "0")}`;
}

export interface CreateOrJoinResult {
  participant: ParticipantDocument;
  team: TeamDocument;
}

export const registrationService = {
  async createTeamAndRegister(
    input: RegistrationInput
  ): Promise<CreateOrJoinResult> {
    const parsed = participantRegistrationSchema.safeParse(input);
    if (!parsed.success) {
      throw new Error(
        parsed.error.issues[0]?.message || "Please complete all required fields."
      );
    }

    const db = loadMockDb();
    const { fullName, email, collegeName, rollNumber } = parsed.data;
    const normEmail = email.toLowerCase();

    if (db.participants.some((p) => p.email.toLowerCase() === normEmail)) {
      throw new Error("A participant with this Email ID is already registered.");
    }
    if (
      db.participants.some(
        (p) =>
          p.rollNumber.toLowerCase() === rollNumber.toLowerCase() &&
          p.collegeName.toLowerCase() === collegeName.toLowerCase()
      )
    ) {
      throw new Error(
        "A participant with this Roll Number at this college is already registered."
      );
    }

    const regId = generateRegistrationId(db.sequence);
    const teamRefId = generateTeamReferenceId(db.teams);
    const now = new Date().toISOString();

    const team: TeamDocument = {
      teamReferenceId: teamRefId,
      memberRegistrationIds: [regId],
      memberCount: 1,
      maximumMembers: 4,
      teamStatus: "Open",
      createdAt: now,
    };

    const participant: ParticipantDocument = {
      registrationId: regId,
      fullName,
      email: normEmail,
      collegeName,
      rollNumber,
      teamReferenceId: teamRefId,
      paymentStatus: "Pending Payment",
      registrationStatus: "Pending Payment",
      createdAt: now,
    };

    db.sequence += 1;
    db.teams.unshift(team);
    db.participants.unshift(participant);
    saveMockDb(db);

    return { participant, team };
  },

  async joinTeamAndRegister(
    teamReferenceId: string,
    input: RegistrationInput
  ): Promise<CreateOrJoinResult> {
    const parsed = participantRegistrationSchema.safeParse(input);
    if (!parsed.success) {
      throw new Error(
        parsed.error.issues[0]?.message || "Please complete all required fields."
      );
    }

    const db = loadMockDb();
    const normRef = teamReferenceId.trim().toUpperCase();
    const team = db.teams.find((t) => t.teamReferenceId === normRef);

    if (!team) {
      throw new Error("Invalid Team Reference ID. Please verify and try again.");
    }
    if (team.memberCount >= team.maximumMembers) {
      throw new Error(
        `Team ${team.teamReferenceId} is already full (4/4 MEMBERS). No fifth participant can join.`
      );
    }

    const { fullName, email, collegeName, rollNumber } = parsed.data;
    const normEmail = email.toLowerCase();

    if (db.participants.some((p) => p.email.toLowerCase() === normEmail)) {
      throw new Error("A participant with this Email ID is already registered.");
    }
    if (
      db.participants.some(
        (p) =>
          p.rollNumber.toLowerCase() === rollNumber.toLowerCase() &&
          p.collegeName.toLowerCase() === collegeName.toLowerCase()
      )
    ) {
      throw new Error(
        "A participant with this Roll Number at this college is already registered."
      );
    }

    const regId = generateRegistrationId(db.sequence);
    const now = new Date().toISOString();

    const participant: ParticipantDocument = {
      registrationId: regId,
      fullName,
      email: normEmail,
      collegeName,
      rollNumber,
      teamReferenceId: team.teamReferenceId,
      paymentStatus: "Pending Payment",
      registrationStatus: "Pending Payment",
      createdAt: now,
    };

    team.memberRegistrationIds.push(regId);
    team.memberCount = team.memberRegistrationIds.length;
    team.teamStatus = team.memberCount >= 4 ? "Full" : "Open";

    db.sequence += 1;
    db.participants.unshift(participant);
    saveMockDb(db);

    return { participant, team };
  },

  async lookupStatus(
    registrationId: string,
    verificationValue: string
  ): Promise<{
    participant: ParticipantDocument;
    team: TeamDocument | null;
    latestRejectionReason: string | null;
  }> {
    const db = loadMockDb();
    const normId = registrationId.trim().toUpperCase();
    const normVerify = verificationValue.trim().toLowerCase();

    const participant = db.participants.find(
      (p) => p.registrationId.toUpperCase() === normId
    );
    if (!participant) {
      throw new Error("No registration found for that Registration ID.");
    }

    const matchesEmail = participant.email.toLowerCase() === normVerify;
    const matchesRoll = participant.rollNumber.toLowerCase() === normVerify;
    if (!matchesEmail && !matchesRoll) {
      throw new Error(
        "Verification failed. Enter the registered Email ID or Roll Number for this Registration ID."
      );
    }

    const team =
      db.teams.find((t) => t.teamReferenceId === participant.teamReferenceId) ??
      null;
    const payment = db.payments.find(
      (pay) => pay.registrationId === participant.registrationId
    );

    return {
      participant,
      team,
      latestRejectionReason: payment?.rejectionReason ?? null,
    };
  },

  async getParticipantById(
    registrationId: string
  ): Promise<ParticipantDocument | null> {
    const db = loadMockDb();
    return (
      db.participants.find(
        (p) => p.registrationId.toUpperCase() === registrationId.trim().toUpperCase()
      ) ?? null
    );
  },
};
