"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ShieldAlert, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatusBadge } from "@/components/StatusBadge";
import { registrationService } from "@/services/registration.service";
import type { ParticipantDocument, RegistrationStatus, TeamDocument } from "@/types/csuite";

const STATUS_GUIDANCE: Record<RegistrationStatus, string> = {
  "Registration Submitted":
    "Your details are saved. Please complete the ₹299 UPI QR payment.",
  "Pending Payment":
    "Your registration is saved, but your ₹299 payment proof has not been submitted yet.",
  "Pending Verification":
    "Your UTR and screenshot are submitted and awaiting manual verification by GWD organisers.",
  Approved:
    "Your payment is verified and your seat for THE C-SUITE is confirmed.",
  Rejected:
    "Your payment submission was rejected. Review the note below or contact GWD organisers.",
  "Resubmission Required":
    "Please re-upload a clearer payment screenshot or corrected UTR number.",
};

export default function StatusPage() {
  const [registrationId, setRegistrationId] = useState("");
  const [verification, setVerification] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    participant: ParticipantDocument;
    team: TeamDocument | null;
    latestRejectionReason: string | null;
  } | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    try {
      const data = await registrationService.lookupStatus(
        registrationId,
        verification
      );
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to verify registration."
      );
    }
  };

  const inputClass =
    "w-full border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#777777]/60 focus:border-[#C8102E] focus:outline-none";

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="mb-8 border-b border-[#E5E5E5] pb-8 space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              Registration Status
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-[#111111]">
              CHECK YOUR STATUS.
            </h1>
            <p className="text-sm text-[#777777]">
              Enter your Registration ID along with your registered Email ID or
              Roll Number to verify and view your status. (Demo:{" "}
              <code className="font-mono text-[#111111]">CSUITE-2027-0001</code>{" "}
              +{" "}
              <code className="font-mono text-[#111111]">24911A0501</code>)
            </p>
          </div>

          <form
            onSubmit={handleLookup}
            className="border border-[#E5E5E5] bg-[#F7F7F7] p-6 space-y-4 mb-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-1.5">
                  Registration ID *
                </label>
                <input
                  type="text"
                  required
                  value={registrationId}
                  onChange={(e) =>
                    setRegistrationId(e.target.value.toUpperCase())
                  }
                  placeholder="CSUITE-2027-0001"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-1.5">
                  Registered Email ID or Roll Number *
                </label>
                <input
                  type="text"
                  required
                  value={verification}
                  onChange={(e) => setVerification(e.target.value)}
                  placeholder="Email or Roll Number"
                  className={inputClass}
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#C8102E] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#A50E26] transition-colors"
            >
              <Search className="h-4 w-4" />
              Check Registration Status
            </button>
          </form>

          {error && (
            <div className="mb-8 flex items-start gap-3 border border-[#C8102E] bg-[#C8102E]/5 p-4 text-sm text-[#C8102E]">
              <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {result && (
            <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-5">
                <div>
                  <p className="font-mono text-xs font-bold text-[#C8102E]">
                    {result.participant.registrationId}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#111111] mt-1">
                    {result.participant.fullName}
                  </h2>
                  <p className="text-sm text-[#777777]">
                    {result.participant.collegeName} • Team:{" "}
                    <span className="font-mono text-[#111111]">
                      {result.participant.teamReferenceId}
                    </span>
                  </p>
                </div>
                <StatusBadge status={result.participant.registrationStatus} />
              </div>

              <div className="bg-[#F7F7F7] border border-[#E5E5E5] p-4 text-sm text-[#111111]">
                {STATUS_GUIDANCE[result.participant.registrationStatus]}
              </div>

              {result.latestRejectionReason && (
                <div className="border border-[#C8102E] bg-[#C8102E]/5 p-4 text-sm text-[#C8102E]">
                  <strong>Organiser Note:</strong>{" "}
                  {result.latestRejectionReason}
                </div>
              )}

              <div className="flex flex-wrap gap-4 pt-2">
                {(result.participant.registrationStatus === "Pending Payment" ||
                  result.participant.registrationStatus ===
                    "Resubmission Required") && (
                  <Link
                    href={`/payment?regId=${encodeURIComponent(
                      result.participant.registrationId
                    )}`}
                    className="inline-flex items-center gap-2 bg-[#C8102E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#A50E26]"
                  >
                    Complete / Re-submit Payment
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                <Link
                  href={`/team?ref=${encodeURIComponent(
                    result.participant.teamReferenceId
                  )}`}
                  className="inline-flex items-center gap-2 border border-[#E5E5E5] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] hover:border-[#111111]"
                >
                  View Team Summary
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
