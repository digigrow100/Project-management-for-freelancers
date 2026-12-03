import { notFound } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth";
import { getProjects, listAllPayments, listInvoices, listTeamMembers } from "@/lib/store";
import { getEmployeeActivitySummaries } from "@/lib/employeeActivity";
import { getWhatsAppBridgeHealth } from "@/lib/whatsappBridge";
import { AdminDashboardOverview } from "@/components/AdminDashboardOverview";
import { AdminMyWorkTime } from "@/components/AdminMyWorkTime";
import { WhatsAppBridgeAdminCard } from "@/components/WhatsAppBridgeAdminCard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const currentProfile = await getCurrentProfile();
  if (currentProfile?.role !== "admin") notFound();

  const [members, projects, invoices, payments, employeeActivity, whatsappBridgeHealth] = await Promise.all([
    listTeamMembers(),
    getProjects(),
    listInvoices(),
    listAllPayments(),
    getEmployeeActivitySummaries(),
    getWhatsAppBridgeHealth(),
  ]);

  return (
    <div className="flex flex-col gap-7">
      <div>
        <h1 className="text-2xl font-semibold text-neutral-50">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-neutral-500">Projects, clients, payments and team activity.</p>
      </div>
      <AdminMyWorkTime initialSummary={employeeActivity.find((row) => row.employeeId === currentProfile.id) ?? null} />
      <WhatsAppBridgeAdminCard initialHealth={whatsappBridgeHealth} />
      <AdminDashboardOverview
        projects={projects}
        members={members}
        invoices={invoices}
        payments={payments}
        employeeActivity={employeeActivity}
      />
    </div>
  );
}
