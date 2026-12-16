import { EVENT_CONFIG } from "@/config/event";
import { paymentSubmissionSchema } from "@/lib/validation";
import { loadMockDb, saveMockDb } from "@/services/mock-store";
import type { PaymentConfig, PaymentDocument } from "@/types/csuite";

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read screenshot file."));
    reader.readAsDataURL(file);
  });
}

export const paymentService = {
  async getPaymentConfig(): Promise<PaymentConfig> {
    const db = loadMockDb();
    return db.paymentConfig;
  },

  async updatePaymentConfig(
    config: Partial<PaymentConfig>
  ): Promise<PaymentConfig> {
    const db = loadMockDb();
    db.paymentConfig = {
      ...db.paymentConfig,
      ...config,
    };
    saveMockDb(db);
    return db.paymentConfig;
  },

  async submitPaymentProof(params: {
    registrationId: string;
    transactionReference: string;
    screenshotFile: File;
  }): Promise<PaymentDocument> {
    const parsed = paymentSubmissionSchema.safeParse({
      registrationId: params.registrationId,
      transactionReference: params.transactionReference,
    });
    if (!parsed.success) {
      throw new Error(
        parsed.error.issues[0]?.message ||
          "Invalid Registration ID or Transaction ID."
      );
    }

    const allowed: readonly string[] = EVENT_CONFIG.payment.allowedMimeTypes;
    if (!allowed.includes(params.screenshotFile.type)) {
      throw new Error("Only JPG, JPEG, PNG, or PDF files are accepted.");
    }
    const maxBytes = EVENT_CONFIG.payment.maxScreenshotSizeMB * 1024 * 1024;
    if (params.screenshotFile.size > maxBytes) {
      throw new Error(
        `Screenshot exceeds ${EVENT_CONFIG.payment.maxScreenshotSizeMB}MB limit.`
      );
    }

    const db = loadMockDb();
    const participant = db.participants.find(
      (p) =>
        p.registrationId.toUpperCase() ===
        parsed.data.registrationId.toUpperCase()
    );

    if (!participant) {
      throw new Error("No participant found with that Registration ID.");
    }

    if (
      db.payments.some(
        (pay) =>
          pay.transactionReference.toLowerCase() ===
          parsed.data.transactionReference.toLowerCase()
      )
    ) {
      throw new Error(
        "This UPI Transaction ID / UTR has already been submitted."
      );
    }

    const dataUrl = await fileToDataUrl(params.screenshotFile);
    const now = new Date().toISOString();

    const payment: PaymentDocument = {
      id: `pay-${Date.now()}`,
      registrationId: participant.registrationId,
      teamReferenceId: participant.teamReferenceId,
      amount: EVENT_CONFIG.pricing.perParticipant,
      transactionReference: parsed.data.transactionReference,
      screenshotDataUrl: dataUrl,
      screenshotFileName: params.screenshotFile.name,
      paymentStatus: "Pending Verification",
      submittedAt: now,
      verifiedAt: null,
      rejectionReason: null,
    };

    participant.paymentStatus = "Pending Verification";
    participant.registrationStatus = "Pending Verification";

    db.payments.unshift(payment);
    saveMockDb(db);

    return payment;
  },
};
