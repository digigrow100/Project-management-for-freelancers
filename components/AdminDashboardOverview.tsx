"use client";

import Link from "next/link";
import { Banknote, FolderKanban, ReceiptText, Users } from "lucide-react";
import type { EmployeeActivitySummary, Invoice, Payment, Profile, Project } from "@/lib/types";

function money(value: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
  } catch {
    return `${currency} ${Math.round(value).toLocaleString("en-GB")}`;
  }
}

export function AdminDashboardOverview({
  projects,
  members,
  invoices,
  payments,
  employeeActivity,
}: {
  projects: Project[];
  members: Profile[];
  invoices: Invoice[];
  payments: Payment[];
  employeeActivity: EmployeeActivitySummary[];
}) {
  const activeProjects = projects.filter((project) => !project.archived);
  const openInvoices = invoices.filter((invoice) => !["paid", "cancelled"].includes(invoice.status));
  const currency = payments[0]?.currency ?? invoices[0]?.currency ?? "PKR";
  const month = new Date().toISOString().slice(0, 7);
  const received = payments
    .filter((payment) => payment.paidOn.startsWith(month) && payment.currency === currency)
    .reduce((sum, payment) => sum + payment.amount, 0);
  const activeMembers = members.filter((member) => member.role !== "admin");
  const activityByMember = new Map(employeeActivity.map((item) => [item.employeeId, item]));

  return (
    <div className="space-y-5">
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={FolderKanban} label="Active projects" value={String(activeProjects.length)} />
        <Stat icon={Users} label="Team members" value={String(activeMembers.length)} />
        <Stat icon={ReceiptText} label="Open invoices" value={String(openInvoices.length)} />
        <Stat icon={Banknote} label="Received this month" value={money(received, currency)} />
      </section>

      <section className="rounded-xl2 border border-base-700/60 bg-base-850 shadow-card">
        <header className="border-b border-base-700/50 px-4 py-3">
          <h2 className="text-sm font-semibold text-neutral-100">Projects</h2>
          <p className="mt-1 text-xs text-neutral-500">Current client and delivery work.</p>
        </header>
        <div className="divide-y divide-base-700/50">
          {activeProjects.slice(0, 10).map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-base-800/50">
              <span className="truncate text-sm text-neutral-200">{project.name}</span>
              <span className="shrink-0 text-xs capitalize text-neutral-500">{project.type.replaceAll("_", " ")}</span>
            </Link>
          ))}
          {activeProjects.length === 0 && <p className="px-4 py-6 text-sm text-neutral-500">No active projects.</p>}
        </div>
      </section>

      <section className="rounded-xl2 border border-base-700/60 bg-base-850 shadow-card">
        <header className="border-b border-base-700/50 px-4 py-3">
          <h2 className="text-sm font-semibold text-neutral-100">Team activity</h2>
          <p className="mt-1 text-xs text-neutral-500">Latest browser activity from connected team devices.</p>
        </header>
        <div className="divide-y divide-base-700/50">
          {activeMembers.map((member) => {
            const activity = activityByMember.get(member.id);
            return <div key={member.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="truncate text-sm text-neutral-200">{member.name || member.email}</span>
              <span className="shrink-0 text-xs text-neutral-500">{activity?.deviceCount ? activity.status : "No connected device"}</span>
            </div>;
          })}
          {activeMembers.length === 0 && <p className="px-4 py-6 text-sm text-neutral-500">No team members.</p>}
        </div>
      </section>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return <div className="rounded-xl2 border border-base-700/60 bg-base-850 p-4 shadow-card">
    <div className="flex items-center gap-2 text-xs text-neutral-500"><Icon size={15} />{label}</div>
    <p className="mt-2 text-xl font-semibold text-neutral-100">{value}</p>
  </div>;
}
