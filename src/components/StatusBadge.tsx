import React from "react";
import type { PaymentStatus, RegistrationStatus } from "@/types/csuite";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<RegistrationStatus | PaymentStatus, string> = {
  "Registration Submitted":
    "border-[#E5E5E5] bg-[#F7F7F7] text-[#111111]",
  "Pending Payment":
    "border-amber-300 bg-amber-50 text-amber-800",
  "Pending Verification":
    "border-sky-300 bg-sky-50 text-sky-800",
  Approved:
    "border-emerald-300 bg-emerald-50 text-emerald-800",
  Rejected:
    "border-[#C8102E]/40 bg-[#C8102E]/10 text-[#C8102E]",
  "Resubmission Required":
    "border-orange-300 bg-orange-50 text-orange-800",
};

export function StatusBadge({
  status,
}: {
  status: RegistrationStatus | PaymentStatus;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider",
        STATUS_STYLES[status] ?? "border-[#E5E5E5] bg-[#F7F7F7] text-[#111111]"
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
