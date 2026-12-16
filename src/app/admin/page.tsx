import React from "react";
import {
  isAdminAuthConfigured,
  isCurrentRequestAuthenticated,
} from "@/lib/admin-session";
import { AdminSetupRequired } from "@/components/admin/AdminSetupRequired";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const configured = isAdminAuthConfigured();

  if (!configured) {
    return <AdminSetupRequired />;
  }

  const authenticated = await isCurrentRequestAuthenticated();

  if (!authenticated) {
    return (
      <AdminLoginForm
        configured={true}
        requireUsername={Boolean(process.env.ADMIN_USERNAME?.trim())}
      />
    );
  }

  return <AdminDashboardClient />;
}
