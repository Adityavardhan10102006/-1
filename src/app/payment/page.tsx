"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  QrCode,
  ShieldAlert,
  Upload,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatusBadge } from "@/components/StatusBadge";
import { EVENT_CONFIG } from "@/config/event";
import { paymentService } from "@/services/payment.service";
import { registrationService } from "@/services/registration.service";
import type { ParticipantDocument, PaymentConfig } from "@/types/csuite";

function PaymentContent() {
  const searchParams = useSearchParams();
  const initialRegId = searchParams.get("regId") || "";

  const [registrationId, setRegistrationId] = useState(initialRegId);
  const [participant, setParticipant] = useState<ParticipantDocument | null>(
    null
  );
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>({
    qrUrl: EVENT_CONFIG.payment.qrImagePath,
    upiId: EVENT_CONFIG.payment.upiIdPlaceholder,
    recipientName: EVENT_CONFIG.payment.recipientNamePlaceholder,
  });

  const [transactionReference, setTransactionReference] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    paymentService.getPaymentConfig().then(setPaymentConfig);
  }, []);

  useEffect(() => {
    if (registrationId.trim().length >= 6) {
      registrationService
        .getParticipantById(registrationId)
        .then(setParticipant);
    } else {
      setParticipant(null);
    }
  }, [registrationId]);

  const handleFileChange = (selected: File | null) => {
    setFile(selected);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (selected && selected.type.startsWith("image/")) {
      setPreviewUrl(URL.createObjectURL(selected));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(paymentConfig.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!file) {
      setError("Please upload your payment screenshot (JPG, PNG, or PDF).");
      return;
    }

    setSubmitting(true);
    try {
      await paymentService.submitPaymentProof({
        registrationId,
        transactionReference,
        screenshotFile: file,
      });
      const updated = await registrationService.getParticipantById(
        registrationId
      );
      if (updated) setParticipant(updated);
      setConfirmed(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit payment proof."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#777777]/60 focus:border-[#C8102E] focus:outline-none transition-colors";
  const labelClass =
    "block text-[11px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-2";

  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <div className="mb-8 border-b border-[#E5E5E5] pb-8 space-y-3">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#C8102E]">
          Individual UPI QR Payment • ₹{EVENT_CONFIG.pricing.perParticipant}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-[#111111]">
          {confirmed ? "PAYMENT SUBMITTED." : "COMPLETE QR PAYMENT."}
        </h1>
      </div>

      {confirmed && participant ? (
        <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-8 sm:p-10 space-y-6">
          <CheckCircle2 className="h-8 w-8 text-[#C8102E]" />
          <StatusBadge status="Pending Verification" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
            Awaiting Organiser Verification
          </h2>
          <p className="text-sm text-[#777777] leading-relaxed max-w-xl">
            Your simulated payment proof has been submitted and marked as{" "}
            <strong className="text-[#111111]">Pending Verification</strong>.
            Payments are manually verified by the GWD organising team before
            approval.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E5E5E5] pt-6 text-sm">
            <div className="bg-[#F7F7F7] p-4 border border-[#E5E5E5]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#777777]">
                Registration ID
              </p>
              <p className="font-mono font-bold text-[#111111] mt-1">
                {participant.registrationId}
              </p>
            </div>
            <div className="bg-[#F7F7F7] p-4 border border-[#E5E5E5]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#777777]">
                Team Reference ID
              </p>
              <p className="font-mono font-bold text-[#C8102E] mt-1">
                {participant.teamReferenceId}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={`/team?ref=${encodeURIComponent(
                participant.teamReferenceId
              )}`}
              className="inline-flex items-center gap-2 bg-[#C8102E] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#A50E26] transition-colors"
            >
              View Team Summary
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/status"
              className="inline-flex items-center gap-2 border border-[#E5E5E5] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] hover:border-[#111111] transition-colors"
            >
              Check Status
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Official QR Column */}
          <div className="md:col-span-5 border border-[#E5E5E5] bg-[#F7F7F7] p-6 space-y-5">
            <div className="border-b border-[#E5E5E5] pb-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777777]">
                Payable Amount
              </p>
              <p className="font-display text-4xl font-bold text-[#C8102E] mt-1">
                ₹{EVENT_CONFIG.pricing.perParticipant}
              </p>
              <p className="text-xs text-[#777777] mt-1">
                Individual registration fee (₹
                {EVENT_CONFIG.pricing.fullTeamTotal.toLocaleString("en-IN")} for
                a complete four-person team)
              </p>
            </div>

            {participant && (
              <div className="bg-[#FFFFFF] border border-[#E5E5E5] p-4 space-y-1 text-xs">
                <p className="font-bold text-[#111111]">
                  {participant.fullName}
                </p>
                <p className="font-mono text-[#777777]">
                  Reg ID: {participant.registrationId}
                </p>
                <p className="font-mono text-[#C8102E]">
                  Team: {participant.teamReferenceId}
                </p>
              </div>
            )}

            <div className="border border-dashed border-[#E5E5E5] bg-[#FFFFFF] p-5 text-center space-y-3">
              {paymentConfig.qrUrl ? (
                <img
                  src={paymentConfig.qrUrl}
                  alt="Official GWD UPI QR Code"
                  className="mx-auto h-48 w-48 object-contain"
                />
              ) : (
                <div className="mx-auto flex h-44 w-44 flex-col items-center justify-center border border-[#E5E5E5] text-[#777777]">
                  <QrCode className="h-10 w-10 mb-2 text-[#C8102E]" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#111111]">
                    Official UPI QR
                  </span>
                  <span className="text-[10px] text-[#777777] mt-1 px-2">
                    Placeholder — Organisers will upload official QR
                  </span>
                </div>
              )}

              <p className="text-xs font-medium text-[#111111]">
                {paymentConfig.recipientName}
              </p>
              <div className="flex items-center justify-center gap-2">
                <code className="border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-1 text-[11px] text-[#111111]">
                  {paymentConfig.upiId}
                </code>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  aria-label="Copy UPI ID"
                  className="border border-[#E5E5E5] p-1.5 text-[#111111] hover:border-[#C8102E]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#777777] leading-relaxed">
              <li>Scan the official QR code with any UPI app.</li>
              <li>Pay ₹{EVENT_CONFIG.pricing.perParticipant}.</li>
              <li>Enter your UPI Transaction ID / UTR.</li>
              <li>Upload the payment screenshot and submit.</li>
            </ol>
          </div>

          {/* Payment Submission Form */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-7 border border-[#E5E5E5] bg-[#FFFFFF] p-6 sm:p-8 space-y-6"
          >
            {error && (
              <div className="flex items-start gap-3 border border-[#C8102E] bg-[#C8102E]/5 p-4 text-sm text-[#C8102E]">
                <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            <div>
              <label htmlFor="regId" className={labelClass}>
                Personal Registration ID *
              </label>
              <input
                id="regId"
                type="text"
                required
                value={registrationId}
                onChange={(e) => setRegistrationId(e.target.value.toUpperCase())}
                placeholder="e.g., CSUITE-2027-0001"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="utr" className={labelClass}>
                UPI Transaction ID / UTR *
              </label>
              <input
                id="utr"
                type="text"
                required
                value={transactionReference}
                onChange={(e) => setTransactionReference(e.target.value)}
                placeholder="12-digit UTR or UPI Transaction ID"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                Payment Screenshot (JPG, PNG, or PDF — Max{" "}
                {EVENT_CONFIG.payment.maxScreenshotSizeMB}MB) *
              </label>
              <label className="flex flex-col items-center justify-center border border-dashed border-[#E5E5E5] bg-[#F7F7F7] p-6 text-center cursor-pointer hover:border-[#C8102E] transition-colors">
                <Upload className="h-6 w-6 text-[#C8102E] mb-2" />
                <span className="text-xs font-semibold text-[#111111]">
                  {file ? file.name : "Upload Screenshot"}
                </span>
                <span className="text-[11px] text-[#777777] mt-1">
                  JPG, PNG, or PDF up to 5MB
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,application/pdf"
                  onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </label>
              {previewUrl && (
                <div className="mt-3 border border-[#E5E5E5] bg-[#F7F7F7] p-2">
                  <img
                    src={previewUrl}
                    alt="Screenshot preview"
                    className="mx-auto max-h-44 object-contain"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#C8102E] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#A50E26] transition-colors disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting Payment...
                </>
              ) : (
                <>
                  Submit Payment
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default function PaymentPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />
      <main className="flex-1 pt-32 pb-24">
        <Suspense
          fallback={
            <div className="text-center text-[#777777] py-20">
              Loading payment page...
            </div>
          }
        >
          <PaymentContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
