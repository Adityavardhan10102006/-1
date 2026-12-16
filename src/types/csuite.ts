export type RegistrationStatus =
  | "Registration Submitted"
  | "Pending Payment"
  | "Pending Verification"
  | "Approved"
  | "Rejected"
  | "Resubmission Required";

export type PaymentStatus =
  | "Pending Payment"
  | "Pending Verification"
  | "Approved"
  | "Rejected"
  | "Resubmission Required";

export interface ParticipantDocument {
  registrationId: string;
  fullName: string;
  email: string;
  collegeName: string;
  rollNumber: string;
  teamReferenceId: string;
  paymentStatus: PaymentStatus;
  registrationStatus: RegistrationStatus;
  createdAt: string;
}

export interface TeamDocument {
  teamReferenceId: string;
  memberRegistrationIds: string[];
  memberCount: number;
  maximumMembers: 4;
  teamStatus: "Open" | "Full";
  createdAt: string;
}

export interface PaymentDocument {
  id: string;
  registrationId: string;
  teamReferenceId: string;
  amount: number;
  transactionReference: string;
  screenshotDataUrl: string;
  screenshotFileName: string;
  paymentStatus: PaymentStatus;
  submittedAt: string;
  verifiedAt: string | null;
  rejectionReason: string | null;
}

export interface PaymentConfig {
  qrUrl: string | null;
  upiId: string;
  recipientName: string;
}

export interface RegistrationInput {
  fullName: string;
  email: string;
  collegeName: string;
  rollNumber: string;
}
