"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  QrCode,
  Download,
  Search,
  CheckCircle2,
  XCircle,
  RotateCcw,
  RefreshCw,
  Upload,
  Building2,
  LogOut,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { cn, formatCurrency, formatDateTime } from "@/lib/utils";
import { adminService, type AdminOverviewData } from "@/services/admin.service";
import { paymentService } from "@/services/payment.service";

type AdminTab = "overview" | "payments" | "participants" | "teams" | "qr-config";

export function AdminDashboardClient() {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const [editingRegId, setEditingRegId] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    onConfirm: () => Promise<void>;
  } | null>(null);

  const [upiId, setUpiId] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [qrMsg, setQrMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    const [overview, cfg] = await Promise.all([
      adminService.getOverview(),
      paymentService.getPaymentConfig(),
    ]);
    setData(overview);
    setUpiId(cfg.upiId);
    setRecipientName(cfg.recipientName);
    setQrUrl(cfg.qrUrl);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const handleVerify = async (
    registrationId: string,
    action: "Approved" | "Rejected" | "Resubmission Required"
  ) => {
    setActionMsg(null);
    try {
      await adminService.verifyParticipantPayment(
        registrationId,
        action,
        reason
      );
      setEditingRegId(null);
      setReason("");
      await loadData();
    } catch (err) {
      setActionMsg(
        err instanceof Error ? err.message : "Failed to update status."
      );
    }
  };

  const handleQrFileUpload = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || "");
      await paymentService.updatePaymentConfig({ qrUrl: dataUrl });
      setQrUrl(dataUrl);
      setQrMsg("Official QR code updated in prototype store.");
    };
    reader.readAsDataURL(file);
  };

  const handleSaveUpiText = async (e: React.FormEvent) => {
    e.preventDefault();
    await paymentService.updatePaymentConfig({ upiId, recipientName });
    setQrMsg("UPI details updated in prototype store.");
  };

  const handleExport = (format: "csv" | "xlsx") => {
    if (!data) return;
    const rows = data.participants.map((p) => {
      const pay = data.payments.find(
        (m) => m.registrationId === p.registrationId
      );
      return {
        "Registration ID": p.registrationId,
        "Team Reference ID": p.teamReferenceId,
        "Full Name": p.fullName,
        "Email ID": p.email,
        "College Name": p.collegeName,
        "Roll Number": p.rollNumber,
        Amount: pay?.amount ?? 299,
        "Transaction Reference": pay?.transactionReference || "",
        "Payment Status": p.paymentStatus,
      };
    });

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "THE C-SUITE");
    XLSX.writeFile(wb, `the-c-suite-registrations.${format}`);
  };

  const participantMap = useMemo(() => {
    return new Map(
      (data?.participants ?? []).map((p) => [p.registrationId, p])
    );
  }, [data?.participants]);

  const filteredParticipants = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (data?.participants ?? []).filter((p) => {
      const matchQ =
        !q ||
        p.fullName.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.collegeName.toLowerCase().includes(q) ||
        p.rollNumber.toLowerCase().includes(q) ||
        p.registrationId.toLowerCase().includes(q) ||
        p.teamReferenceId.toLowerCase().includes(q);
      const matchStatus = !statusFilter || p.paymentStatus === statusFilter;
      return matchQ && matchStatus;
    });
  }, [data?.participants, search, statusFilter]);

  const navItems: { id: AdminTab; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "payments", label: "Payment Verification", icon: CreditCard },
    { id: "participants", label: "Participants", icon: Users },
    { id: "teams", label: "Teams", icon: Building2 },
    { id: "qr-config", label: "QR & Payment Setup", icon: QrCode },
  ];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] flex flex-col lg:flex-row">
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-[#E5E5E5] bg-[#F7F7F7] p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between lg:justify-start gap-3 pb-6 border-b border-[#E5E5E5]">
            <div className="flex items-center gap-3">
              <img src="/gwd-logo.svg" alt="GWD" className="h-7 w-auto" />
              <div>
                <p className="font-display text-xs font-bold tracking-[0.2em] text-[#111111]">
                  THE C-SUITE
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#C8102E]">
                  Admin Portal
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="lg:hidden inline-flex items-center gap-1 border border-[#E5E5E5] bg-[#FFFFFF] px-2.5 py-1.5 text-[10px] font-semibold uppercase text-[#111111]"
            >
              <LogOut className="h-3 w-3" />
              Logout
            </button>
          </div>

          <nav className="mt-6 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors border",
                    active
                      ? "bg-[#C8102E] text-white border-[#C8102E]"
                      : "text-[#777777] border-transparent hover:bg-[#FFFFFF] hover:text-[#111111]"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block space-y-2.5 pt-6 border-t border-[#E5E5E5]">
          <button
            type="button"
            onClick={async () => {
              await adminService.loadDemoData();
              await loadData();
            }}
            className="w-full border border-[#E5E5E5] bg-[#FFFFFF] py-2 text-[11px] font-semibold uppercase tracking-wider text-[#111111] hover:border-[#C8102E] hover:text-[#C8102E] transition"
          >
            Load Demo Data
          </button>
          <button
            type="button"
            onClick={() =>
              setConfirmModal({
                title: "Clear All Simulated Data?",
                message:
                  "This removes all simulated participants, teams, and payment records from local browser storage.",
                confirmLabel: "Clear Data",
                onConfirm: async () => {
                  await adminService.clearAllData();
                  await loadData();
                },
              })
            }
            className="w-full border border-[#E5E5E5] bg-[#FFFFFF] py-2 text-[11px] font-semibold uppercase tracking-wider text-[#777777] hover:text-[#C8102E] hover:border-[#C8102E] transition"
          >
            Clear All Data
          </button>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#111111] py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-[#C8102E] transition"
          >
            <LogOut className="h-3.5 w-3.5" />
            {loggingOut ? "Signing Out..." : "Sign Out"}
          </button>
          <Link
            href="/"
            className="block text-center text-xs font-semibold text-[#777777] hover:text-[#111111] pt-1"
          >
            ← Back to Website
          </Link>
        </div>
      </aside>

      <main className="flex-1 p-5 sm:p-8 overflow-x-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-[#E5E5E5]">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#111111]">
              {tab === "payments"
                ? "Payment Verification"
                : tab === "qr-config"
                ? "QR & Payment Setup"
                : tab}
            </h1>
            <p className="text-xs text-[#777777] mt-1">
              Authenticated Session • Participant &amp; payment records are
              currently simulated locally until MongoDB is connected.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1.5 border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#111111] hover:border-[#111111]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => handleExport("csv")}
              className="inline-flex items-center gap-1.5 border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#111111] hover:border-[#111111]"
            >
              <Download className="h-3.5 w-3.5" />
              CSV
            </button>
            <button
              type="button"
              onClick={() => handleExport("xlsx")}
              className="inline-flex items-center gap-1.5 bg-[#C8102E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A50E26]"
            >
              <Download className="h-3.5 w-3.5" />
              Excel (XLSX)
            </button>
          </div>
        </div>

        {/* OVERVIEW */}
        {tab === "overview" && data && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-t border-l border-[#E5E5E5]">
            {[
              { label: "Total Registrations", value: data.metrics.totalRegistrations },
              { label: "Total Teams", value: data.metrics.totalTeams },
              { label: "Approved Payments", value: data.metrics.approvedRegistrations },
              { label: "Pending Verification", value: data.metrics.pendingVerifications },
              { label: "Rejected Payments", value: data.metrics.rejectedPayments },
              {
                label: "Verified Amount (Simulated)",
                value: formatCurrency(data.metrics.verifiedAmount),
              },
            ].map((s) => (
              <div
                key={s.label}
                className="border-r border-b border-[#E5E5E5] p-6 bg-[#FFFFFF]"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777777]">
                  {s.label}
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-[#111111]">
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* PAYMENT VERIFICATION */}
        {tab === "payments" && data && (
          <div className="space-y-4">
            {actionMsg && (
              <div className="border border-[#C8102E] bg-[#C8102E]/5 p-3 text-xs text-[#C8102E]">
                {actionMsg}
              </div>
            )}

            {data.payments.length === 0 ? (
              <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-10 text-center text-sm text-[#777777]">
                No simulated payment submissions yet. Click &ldquo;Load Demo
                Data&rdquo; in the sidebar to preview verification controls.
              </div>
            ) : null}

            {data.payments.map((pay) => {
              const p = participantMap.get(pay.registrationId);
              const isEditing = editingRegId === pay.registrationId;
              return (
                <div
                  key={pay.id}
                  className="border border-[#E5E5E5] bg-[#FFFFFF] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-5 space-y-2">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={pay.paymentStatus} />
                      <span className="font-mono text-xs text-[#777777]">
                        {pay.registrationId}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#111111]">
                      {p?.fullName || "Participant"} —{" "}
                      {formatCurrency(pay.amount)}
                    </h3>
                    <p className="text-xs text-[#777777]">
                      Team: {pay.teamReferenceId} • {p?.collegeName}
                    </p>
                    <p className="text-xs text-[#111111]">
                      UTR:{" "}
                      <span className="font-mono font-bold">
                        {pay.transactionReference}
                      </span>
                    </p>
                    <p className="text-[11px] text-[#777777]">
                      Submitted: {formatDateTime(pay.submittedAt)}
                    </p>
                    {pay.rejectionReason && (
                      <p className="text-xs text-[#C8102E]">
                        Reason: {pay.rejectionReason}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-4">
                    {pay.screenshotDataUrl ? (
                      <img
                        src={pay.screenshotDataUrl}
                        alt="Uploaded payment proof"
                        className="h-36 w-full object-contain border border-[#E5E5E5] bg-[#F7F7F7]"
                      />
                    ) : (
                      <div className="h-36 border border-dashed border-[#E5E5E5] bg-[#F7F7F7] flex items-center justify-center text-xs text-[#777777]">
                        Demo file: {pay.screenshotFileName}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-3 space-y-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmModal({
                          title: `Approve Payment for ${pay.registrationId}?`,
                          message: `Confirm that you have verified UTR ${pay.transactionReference} (${formatCurrency(
                            pay.amount
                          )}) in the receiving UPI account.`,
                          confirmLabel: "Confirm Approval",
                          onConfirm: async () => {
                            await handleVerify(pay.registrationId, "Approved");
                          },
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Approve Payment
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingRegId(isEditing ? null : pay.registrationId);
                        setReason("");
                      }}
                      className="w-full border border-[#E5E5E5] bg-[#F7F7F7] px-4 py-2.5 text-xs font-semibold text-[#111111] hover:border-[#111111]"
                    >
                      Reject / Resubmit
                    </button>

                    {isEditing && (
                      <div className="space-y-2 pt-2">
                        <textarea
                          rows={2}
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          placeholder="Reason for rejection or resubmission..."
                          className="w-full border border-[#E5E5E5] p-2.5 text-xs text-[#111111] focus:border-[#C8102E] focus:outline-none"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleVerify(pay.registrationId, "Rejected")
                            }
                            className="inline-flex items-center justify-center gap-1 bg-[#C8102E] py-2 text-[11px] font-semibold text-white hover:bg-[#A50E26]"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Reject
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleVerify(
                                pay.registrationId,
                                "Resubmission Required"
                              )
                            }
                            className="inline-flex items-center justify-center gap-1 bg-orange-600 py-2 text-[11px] font-semibold text-white hover:bg-orange-700"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Resubmit
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* PARTICIPANTS */}
        {tab === "participants" && data && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative">
                <Search className="h-4 w-4 text-[#777777] absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email, college, roll number, Reg ID..."
                  className="w-full border border-[#E5E5E5] bg-[#FFFFFF] pl-10 pr-4 py-2.5 text-xs text-[#111111] focus:border-[#C8102E] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2.5 text-xs text-[#111111] focus:border-[#C8102E] focus:outline-none"
              >
                <option value="">All Statuses</option>
                <option value="Pending Payment">Pending Payment</option>
                <option value="Pending Verification">
                  Pending Verification
                </option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
                <option value="Resubmission Required">
                  Resubmission Required
                </option>
              </select>
            </div>

            <div className="overflow-x-auto border border-[#E5E5E5]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#E5E5E5] bg-[#F7F7F7] text-[10px] font-bold uppercase tracking-wider text-[#777777]">
                  <tr>
                    <th className="px-4 py-3.5">Reg ID</th>
                    <th className="px-4 py-3.5">Team Ref</th>
                    <th className="px-4 py-3.5">Full Name</th>
                    <th className="px-4 py-3.5">Email ID</th>
                    <th className="px-4 py-3.5">College</th>
                    <th className="px-4 py-3.5">Roll No</th>
                    <th className="px-4 py-3.5">Payment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5]">
                  {filteredParticipants.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-4 py-10 text-center text-sm text-[#777777]"
                      >
                        No participants found.
                      </td>
                    </tr>
                  ) : (
                    filteredParticipants.map((p) => (
                      <tr key={p.registrationId} className="hover:bg-[#F7F7F7]">
                        <td className="px-4 py-3.5 font-mono font-semibold">
                          {p.registrationId}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-[#C8102E]">
                          {p.teamReferenceId}
                        </td>
                        <td className="px-4 py-3.5 font-semibold">{p.fullName}</td>
                        <td className="px-4 py-3.5 text-[#777777]">{p.email}</td>
                        <td className="px-4 py-3.5 text-[#777777]">
                          {p.collegeName}
                        </td>
                        <td className="px-4 py-3.5 font-mono">{p.rollNumber}</td>
                        <td className="px-4 py-3.5">
                          <StatusBadge status={p.paymentStatus} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TEAMS */}
        {tab === "teams" && data && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.teams.length === 0 ? (
              <div className="md:col-span-2 border border-[#E5E5E5] bg-[#F7F7F7] p-10 text-center text-sm text-[#777777]">
                No teams registered yet.
              </div>
            ) : null}
            {data.teams.map((t) => {
              const members = t.memberRegistrationIds
                .map((id) => participantMap.get(id))
                .filter((p): p is NonNullable<typeof p> => Boolean(p));
              return (
                <div
                  key={t.teamReferenceId}
                  className="border border-[#E5E5E5] bg-[#FFFFFF] p-6 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
                    <span className="font-mono text-base font-bold text-[#111111]">
                      {t.teamReferenceId}
                    </span>
                    <span className="border border-[#C8102E] bg-[#C8102E]/10 px-3 py-1 font-mono text-xs font-bold text-[#C8102E]">
                      {t.memberCount}/4 MEMBERS
                    </span>
                  </div>
                  <div className="space-y-2">
                    {members.map((m) => (
                      <div
                        key={m.registrationId}
                        className="flex items-center justify-between bg-[#F7F7F7] px-3 py-2 text-xs"
                      >
                        <span className="font-semibold text-[#111111]">
                          {m.fullName} ({m.registrationId})
                        </span>
                        <StatusBadge status={m.paymentStatus} />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* QR SETUP */}
        {tab === "qr-config" && (
          <div className="max-w-xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#111111]">
                Official UPI QR Code &amp; Recipient Setup
              </h2>
              <p className="text-xs text-[#777777] mt-1">
                Upload a QR image to preview how it appears on the ₹299 payment
                page.
              </p>
            </div>

            {qrMsg && (
              <div className="border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-800">
                {qrMsg}
              </div>
            )}

            <div>
              {qrUrl ? (
                <img
                  src={qrUrl}
                  alt="Official QR"
                  className="h-44 w-44 border border-[#E5E5E5] p-2 object-contain"
                />
              ) : (
                <div className="h-36 w-44 border border-dashed border-[#E5E5E5] bg-[#F7F7F7] flex items-center justify-center text-xs text-[#777777]">
                  Placeholder QR
                </div>
              )}
            </div>

            <label className="flex items-center gap-3 border border-dashed border-[#E5E5E5] bg-[#F7F7F7] px-4 py-3 cursor-pointer hover:border-[#C8102E]">
              <Upload className="h-4 w-4 text-[#C8102E]" />
              <span className="text-xs font-semibold text-[#111111]">
                Upload / Replace QR Image
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => handleQrFileUpload(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>

            <form onSubmit={handleSaveUpiText} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                  Official UPI ID
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full border border-[#E5E5E5] px-4 py-3 text-sm text-[#111111] focus:border-[#C8102E] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                  Recipient Name
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full border border-[#E5E5E5] px-4 py-3 text-sm text-[#111111] focus:border-[#C8102E] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-[#C8102E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#A50E26]"
              >
                Save UPI Details
              </button>
            </form>
          </div>
        )}
      </main>

      {/* Confirmation Modal */}
      {confirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md border border-[#E5E5E5] bg-[#FFFFFF] p-6 space-y-4 shadow-xl">
            <h2 className="font-display text-lg font-bold text-[#111111]">
              {confirmModal.title}
            </h2>
            <p className="text-sm text-[#777777] leading-relaxed">
              {confirmModal.message}
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="border border-[#E5E5E5] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:border-[#111111]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const fn = confirmModal.onConfirm;
                  setConfirmModal(null);
                  await fn();
                }}
                className="bg-[#C8102E] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A50E26]"
              >
                {confirmModal.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
