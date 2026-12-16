import { z } from "zod";

export const participantRegistrationSchema = z.object({
  fullName: z.string().trim().min(2, "Full Name is required (min 2 characters)"),
  email: z.string().trim().email("Enter a valid Email ID"),
  collegeName: z.string().trim().min(2, "College Name is required"),
  rollNumber: z.string().trim().min(2, "Roll Number is required"),
});

export const paymentSubmissionSchema = z.object({
  registrationId: z.string().trim().min(6, "Valid Registration ID is required"),
  transactionReference: z
    .string()
    .trim()
    .min(6, "Enter a valid UPI Transaction ID / UTR (min 6 characters)")
    .max(64, "Transaction ID / UTR is too long"),
});
