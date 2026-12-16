import React from "react";
import {
  isAdminAuthConfigured,
  isCurrentRequestAuthenticated,
} from "@/lib/admin-session";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const configured = isAdminAuthConfigured();
  const authenticated = configured
    ? await isCurrentRequestAuthenticated()
    : false;

  if (!configured || !authenticated) {
    return (
      <AdminLoginForm
        configured={configured}
        requireUsername={Boolean(process.env.ADMIN_USERNAME?.trim())}
      />
    );
  }

  return <AdminDashboardClient />;
}
