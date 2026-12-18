"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Plus,
  ShieldAlert,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EVENT_CONFIG } from "@/config/event";
import { cn } from "@/lib/utils";
import { registrationService } from "@/services/registration.service";
import { teamService } from "@/services/team.service";
import type { ParticipantDocument, TeamDocument } from "@/types/csuite";

type Mode = "create" | "join";

export default function RegisterPage() {
  const [mode, setMode] = useState<Mode>("create");

  // Join team lookup state
  const [joinRefInput, setJoinRefInput] = useState("");
  const [validatedTeam, setValidatedTeam] = useState<TeamDocument | null>(null);
  const [validatingTeam, setValidatingTeam] = useState(false);

  // 4 Mandatory Participant Fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [rollNumber, setRollNumber] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [result, setResult] = useState<{
    participant: ParticipantDocument;
    team: TeamDocument;
  } | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const refParam = params.get("ref");
    if (refParam) {
      const normalized = refParam.trim().toUpperCase();
      setMode("join");
      setJoinRefInput(normalized);
      setValidatingTeam(true);
      teamService
        .validateTeamReference(normalized)
        .then((team) => setValidatedTeam(team))
        .catch((err) =>
          setError(
            err instanceof Error ? err.message : "Invalid Team Reference ID."
          )
        )
        .finally(() => setValidatingTeam(false));
    }
  }, []);

  const handleModeSwitch = (next: Mode) => {
    setMode(next);
    setError(null);
    setValidatedTeam(null);
    setJoinRefInput("");
  };

  const handleValidateTeam = async () => {
    setError(null);
    setValidatedTeam(null);
    if (!joinRefInput.trim()) {
      setError("Enter a Team Reference ID (e.g., GWD-TEAM-X7K92).");
      return;
    }
    setValidatingTeam(true);
    try {
      const team = await teamService.validateTeamReference(joinRefInput);
      setValidatedTeam(team);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Invalid Team Reference ID."
      );
    } finally {
      setValidatingTeam(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === "join" && !validatedTeam) {
      setError("Please verify your Team Reference ID first.");
      return;
    }

    setSubmitting(true);
    try {
      const res =
        mode === "create"
          ? await registrationService.createTeamAndRegister({
              fullName,
              email,
              collegeName,
              rollNumber,
            })
          : await registrationService.joinTeamAndRegister(
              validatedTeam!.teamReferenceId,
              {
                fullName,
                email,
                collegeName,
                rollNumber,
              }
            );

      setResult(res);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to complete registration."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyRef = (refId: string) => {
    navigator.clipboard.writeText(refId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass =
    "w-full border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#777777]/60 focus:border-[#C8102E] focus:outline-none transition-colors";
  const labelClass =
    "block text-[11px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-2";

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          {/* Header */}
          <div className="mb-8 border-b border-[#E5E5E5] pb-8 space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              Individual Registration • ₹{EVENT_CONFIG.pricing.perParticipant} / Participant
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-[#111111]">
              {result ? "REGISTRATION CREATED." : "JOIN THE C-SUITE."}
            </h1>
            <p className="text-sm text-[#777777]">
              Teams consist of four participants who register individually using
              a shared Team Reference ID.
            </p>
          </div>

          {/* Step Progress Indicator */}
          <div className="mb-8 grid grid-cols-3 border border-[#E5E5E5] bg-[#FFFFFF]">
            {[
              {
                id: 1,
                label: "01 / Team Mode",
                active: !result && (mode === "create" || !validatedTeam),
                done: Boolean(result) || (mode === "join" && Boolean(validatedTeam)),
              },
              {
                id: 2,
                label: "02 / Your Details",
                active: !result && (mode === "create" || Boolean(validatedTeam)),
                done: Boolean(result),
              },
              {
                id: 3,
                label: "03 / IDs & Payment",
                active: Boolean(result),
                done: false,
              },
            ].map((s) => (
              <div
                key={s.id}
                className={cn(
                  "px-3 py-3 text-center font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] border-r last:border-r-0 border-[#E5E5E5] transition-colors",
                  s.active
                    ? "bg-[#C8102E] text-white"
                    : s.done
                    ? "bg-[#F7F7F7] text-[#111111]"
                    : "text-[#777777]"
                )}
              >
                {s.label}
              </div>
            ))}
          </div>

          {/* Prototype Notice */}
          <div className="mb-8 border border-[#E5E5E5] bg-[#F7F7F7] px-4 py-3 text-xs text-[#777777]">
            <strong className="text-[#111111]">Frontend Prototype:</strong>{" "}
            Registrations are simulated locally in your browser for
            demonstration purposes and are not permanently stored in a remote
            database yet.
          </div>

          {error && (
            <div className="mb-8 flex items-start gap-3 border border-[#C8102E] bg-[#C8102E]/5 p-4 text-sm text-[#C8102E]">
              <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {result ? (
            /* Confirmation & Team Reference ID Screen */
            <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-8 sm:p-10 space-y-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E5] pb-6">
                <div className="space-y-2">
                  <CheckCircle2 className="h-8 w-8 text-[#C8102E]" />
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                    Welcome, {result.participant.fullName}
                  </h2>
                  <p className="text-sm text-[#777777]">
                    Share the Team Reference ID below with your teammates so they
                    can join your team ({result.team.memberCount}/4 MEMBERS).
                  </p>
                </div>
                <span className="border border-[#C8102E] bg-[#C8102E]/10 px-3 py-1 font-mono text-xs font-bold text-[#C8102E] shrink-0">
                  {result.team.memberCount}/4 MEMBERS
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777777]">
                    Personal Registration ID
                  </p>
                  <p className="mt-2 font-mono text-xl font-bold text-[#111111]">
                    {result.participant.registrationId}
                  </p>
                </div>

                <div className="border-2 border-[#C8102E] bg-[#FFFFFF] p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8102E]">
                    Team Reference ID (Share with Teammates)
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <p className="font-mono text-xl font-bold text-[#111111]">
                      {result.team.teamReferenceId}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyRef(result.team.teamReferenceId)
                      }
                      className="inline-flex items-center gap-1.5 bg-[#111111] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white hover:bg-[#C8102E] transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy Reference ID
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E5E5E5] pt-6 flex flex-col sm:flex-row gap-4">
                <Link
                  href={`/payment?regId=${encodeURIComponent(
                    result.participant.registrationId
                  )}`}
                  className="inline-flex items-center justify-center gap-2 bg-[#C8102E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#A50E26] transition-colors"
                >
                  Proceed to ₹299 QR Payment
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/team?ref=${encodeURIComponent(
                    result.team.teamReferenceId
                  )}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#E5E5E5] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] hover:border-[#111111] transition-colors"
                >
                  View Team Summary
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Mode Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#E5E5E5]">
                <button
                  type="button"
                  onClick={() => handleModeSwitch("create")}
                  className={cn(
                    "p-5 text-left flex items-center gap-4 border-b sm:border-b-0 sm:border-r border-[#E5E5E5] transition-colors",
                    mode === "create"
                      ? "bg-[#C8102E] text-white"
                      : "bg-[#FFFFFF] text-[#111111] hover:bg-[#F7F7F7]"
                  )}
                >
                  <Plus className="h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-display text-sm font-bold uppercase tracking-wider">
                      CREATE A NEW TEAM
                    </p>
                    <p
                      className={cn(
                        "text-xs mt-0.5",
                        mode === "create" ? "text-white/80" : "text-[#777777]"
                      )}
                    >
                      Generate a new Team Reference ID (1/4)
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleModeSwitch("join")}
                  className={cn(
                    "p-5 text-left flex items-center gap-4 transition-colors",
                    mode === "join"
                      ? "bg-[#C8102E] text-white"
                      : "bg-[#FFFFFF] text-[#111111] hover:bg-[#F7F7F7]"
                  )}
                >
                  <Users className="h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-display text-sm font-bold uppercase tracking-wider">
                      JOIN AN EXISTING TEAM
                    </p>
                    <p
                      className={cn(
                        "text-xs mt-0.5",
                        mode === "join" ? "text-white/80" : "text-[#777777]"
                      )}
                    >
                      Enter a teammate&apos;s Reference ID
                    </p>
                  </div>
                </button>
              </div>

              {/* Join Team Reference Lookup */}
              {mode === "join" && (
                <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-6 space-y-4">
                  <label className={labelClass}>Team Reference ID *</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={joinRefInput}
                      onChange={(e) => {
                        setJoinRefInput(e.target.value.toUpperCase());
                        setValidatedTeam(null);
                      }}
                      placeholder="e.g., GWD-TEAM-X7K92"
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={handleValidateTeam}
                      disabled={validatingTeam}
                      className="bg-[#111111] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#C8102E] transition-colors shrink-0"
                    >
                      {validatingTeam ? "Checking..." : "Verify Team"}
                    </button>
                  </div>

                  {validatedTeam && (
                    <div className="border border-emerald-300 bg-emerald-50 p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                          Team Verified — Ready to Join
                        </p>
                        <p className="font-mono text-sm font-bold text-[#111111] mt-0.5">
                          Team Reference ID: {validatedTeam.teamReferenceId}
                        </p>
                      </div>
                      <span className="border border-emerald-400 bg-white px-3 py-1 font-mono text-xs font-bold text-emerald-800">
                        Registered Members: {validatedTeam.memberCount}/4
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* 4 Mandatory Fields Form */}
              {(mode === "create" || validatedTeam) && (
                <form
                  onSubmit={handleSubmit}
                  className="border border-[#E5E5E5] bg-[#FFFFFF] p-6 sm:p-10 space-y-6"
                >
                  <div className="border-b border-[#E5E5E5] pb-4 flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold uppercase text-[#111111]">
                      Participant Details
                    </h2>
                    <span className="font-mono text-xs font-bold text-[#C8102E]">
                      {mode === "create"
                        ? "SLOT 1/4"
                        : `SLOT ${(validatedTeam?.memberCount || 0) + 1}/4`}
                    </span>
                  </div>

                  <div>
                    <label htmlFor="fullName" className={labelClass}>
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email ID *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@college.edu"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="collegeName" className={labelClass}>
                      College Name *
                    </label>
                    <input
                      id="collegeName"
                      type="text"
                      required
                      value={collegeName}
                      onChange={(e) => setCollegeName(e.target.value)}
                      placeholder="e.g., Vidya Jyothi Institute of Technology"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="rollNumber" className={labelClass}>
                      Roll Number *
                    </label>
                    <input
                      id="rollNumber"
                      type="text"
                      required
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      placeholder="Enter your college roll number"
                      className={inputClass}
                    />
                  </div>

                  <div className="border-t border-[#E5E5E5] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#777777]">
                      Individual Fee:{" "}
                      <span className="text-[#111111] font-bold">
                        ₹{EVENT_CONFIG.pricing.perParticipant}
                      </span>
                    </p>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 bg-[#C8102E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#A50E26] transition-colors disabled:opacity-50"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Generating ID...
                        </>
                      ) : (
                        <>
                          {mode === "create"
                            ? "Create Team & Continue"
                            : "Join Team & Continue"}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
