"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Search, ShieldAlert, ArrowRight, Loader2, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatusBadge } from "@/components/StatusBadge";
import { teamService, type TeamOverview } from "@/services/team.service";

export default function TeamSummaryPage() {
  const [query, setQuery] = useState("");
  const [overview, setOverview] = useState<TeamOverview | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTeam = async (ref: string) => {
    const trimmed = ref.trim().toUpperCase();
    if (!trimmed) {
      setError("Please enter a Team Reference ID (e.g., GWD-TEAM-XXXXX).");
      setOverview(null);
      return;
    }

    setLoading(true);
    setError(null);
    setHasSearched(true);
    try {
      const data = await teamService.getTeamOverview(trimmed);
      setOverview(data);
    } catch (err) {
      setOverview(null);
      setError(
        err instanceof Error
          ? err.message
          : "No team found for that Team Reference ID."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const refParam = params.get("ref");
    if (refParam) {
      setQuery(refParam.toUpperCase());
      loadTeam(refParam);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadTeam(query);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="mb-8 border-b border-[#E5E5E5] pb-8 space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              Team Overview
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-[#111111]">
              TEAM SUMMARY.
            </h1>
            <p className="text-sm text-[#777777]">
              Enter a Team Reference ID to view registered member count,
              available slots, and individual registration and payment statuses.
              Private email IDs and roll numbers are not displayed.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="border border-[#E5E5E5] bg-[#F7F7F7] p-3 flex flex-col sm:flex-row gap-3 mb-8"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value.toUpperCase())}
              placeholder="Enter Team Reference ID (e.g., GWD-TEAM-XXXXX)"
              className="flex-1 border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#777777]/60 focus:border-[#C8102E] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-[#C8102E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#A50E26] transition-colors disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              View Team
            </button>
          </form>

          {loading && (
            <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center text-sm text-[#777777]">
              Looking up team details...
            </div>
          )}

          {!loading && error && (
            <div className="mb-8 flex items-start gap-3 border border-[#C8102E] bg-[#C8102E]/5 p-4 text-sm text-[#C8102E]">
              <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && !overview && !hasSearched && (
            <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-10 text-center space-y-4">
              <Users className="h-8 w-8 mx-auto text-[#C8102E]" />
              <div className="space-y-1">
                <h2 className="font-display text-lg font-bold text-[#111111]">
                  No Team Selected
                </h2>
                <p className="text-sm text-[#777777] max-w-md mx-auto">
                  Enter your Team Reference ID above, or{" "}
                  <Link
                    href="/register"
                    className="text-[#C8102E] font-semibold underline"
                  >
                    create a new team
                  </Link>{" "}
                  to generate a Team Reference ID.
                </p>
              </div>
            </div>
          )}

          {!loading && overview && (
            <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777777]">
                    Team Reference ID
                  </p>
                  <h2 className="font-mono text-2xl font-bold text-[#111111] mt-1">
                    {overview.team.teamReferenceId}
                  </h2>
                </div>
                <span
                  className={`border px-4 py-1.5 font-mono text-xs font-bold ${
                    overview.remainingSlots === 0
                      ? "border-[#111111] bg-[#111111] text-white"
                      : "border-[#C8102E] bg-[#C8102E]/10 text-[#C8102E]"
                  }`}
                >
                  {overview.remainingSlots === 0
                    ? "4/4 MEMBERS (TEAM FULL)"
                    : `${overview.registeredCount}/4 MEMBERS`}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#E5E5E5]">
                {[
                  { label: "Registered", value: overview.registeredCount },
                  {
                    label: "Approved Payments",
                    value: overview.approvedPaymentsCount,
                  },
                  {
                    label: "Pending Payments",
                    value: overview.pendingPaymentsCount,
                  },
                  { label: "Available Slots", value: overview.remainingSlots },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="border-r border-b border-[#E5E5E5] p-4 bg-[#F7F7F7]"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#777777]">
                      {s.label}
                    </p>
                    <p className="font-display text-2xl font-bold text-[#111111] mt-1">
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
                {overview.members.map((m, idx) => (
                  <div
                    key={m.registrationId}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-mono text-[#777777]">
                        0{idx + 1} • {m.registrationId}
                      </p>
                      <p className="font-display text-base font-bold text-[#111111]">
                        {m.fullName}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#111111]">
                        {m.registrationStatus}
                      </span>
                      <StatusBadge status={m.paymentStatus} />
                    </div>
                  </div>
                ))}
              </div>

              {overview.remainingSlots > 0 && (
                <div className="flex justify-end">
                  <Link
                    href={`/register?ref=${encodeURIComponent(
                      overview.team.teamReferenceId
                    )}`}
                    className="inline-flex items-center gap-2 bg-[#C8102E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#A50E26] transition-colors"
                  >
                    Join This Team ({overview.remainingSlots} slots available)
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
