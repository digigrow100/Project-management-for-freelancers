"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { ReportPreferences, SeoReport } from "@/lib/types";
import { approveSeoReportAction, generateSeoReportAction, updateSeoReportAction } from "@/lib/actions";
import { ReportPreferencesForm } from "@/components/ReportPreferencesForm";
import { businessDateKey } from "@/lib/date";

export function SeoReportingPanel({
  projectId,
  projectName,
  companyName,
  reports,
  preferences,
}: {
  projectId: string;
  projectName: string;
  companyName: string;
  reports: SeoReport[];
  preferences?: ReportPreferences;
}) {
  const router = useRouter();
  const [period, setPeriod] = useState(businessDateKey().slice(0, 7));
  const [drafts, setDrafts] = useState<Record<string, Partial<Pick<SeoReport, "summary" | "completedWork" | "metricsNotes" | "notes">>>>({});
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function generate() {
    startTransition(async () => {
      await generateSeoReportAction(projectId, period, "monthly");
      setMessage("Report draft ready.");
      router.refresh();
    });
  }

  function save(report: SeoReport) {
    const patch = drafts[report.id];
    if (!patch) return;
    startTransition(async () => {
      await updateSeoReportAction(report.id, projectId, patch);
      setMessage("Report saved.");
      router.refresh();
    });
  }

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-neutral-100">SEO reports</h2>
          <p className="text-sm text-neutral-400">Monthly SEO metrics for {companyName || projectName}.</p>
        </div>
        <div className="flex items-end gap-2">
          <label className="text-xs text-neutral-400">Report month<input type="month" value={period} onChange={(event) => setPeriod(event.target.value)} className="mt-1 block rounded-lg border border-base-700 bg-base-900 px-3 py-2 text-sm text-neutral-100" /></label>
          <button type="button" disabled={pending} onClick={generate} className="rounded-lg bg-accent-500 px-4 py-2 text-sm font-medium text-base-950 disabled:opacity-50">Generate draft</button>
        </div>
      </header>
      {message && <p role="status" className="text-sm text-accent-300">{message}</p>}
      {preferences && <ReportPreferencesForm projectId={projectId} preferences={preferences} />}
      {reports.length === 0 ? <p className="rounded-xl border border-base-700 p-4 text-sm text-neutral-400">No reports yet.</p> : (
        <div className="space-y-4">
          {reports.map((report) => {
            const draft = drafts[report.id] ?? {};
            const fields = [
              ["summary", "Summary", report.summary],
              ["completedWork", "SEO work and keyword movement", report.completedWork],
              ["metricsNotes", "Metrics", report.metricsNotes],
              ["notes", "Additional notes", report.notes],
            ] as const;
            return <article key={report.id} className="space-y-3 rounded-xl border border-base-700 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-medium text-neutral-100">{report.period} · {report.periodType}</h3>
                <span className="text-xs text-neutral-400">{report.approved ? "Approved" : "Draft"}</span>
              </div>
              {fields.map(([key, label, value]) => <label key={key} className="block text-xs font-medium text-neutral-400">{label}
                <textarea rows={key === "summary" ? 2 : 4} value={draft[key] ?? value} onChange={(event) => setDrafts((all) => ({ ...all, [report.id]: { ...all[report.id], [key]: event.target.value } }))} className="mt-1 block w-full rounded-lg border border-base-700 bg-base-900 px-3 py-2 text-sm text-neutral-100" />
              </label>)}
              <div className="flex gap-2">
                <button type="button" disabled={pending || !drafts[report.id]} onClick={() => save(report)} className="rounded-lg border border-base-600 px-3 py-2 text-sm text-neutral-200 disabled:opacity-50">Save edits</button>
                {!report.approved && <button type="button" disabled={pending} onClick={() => startTransition(async () => { await approveSeoReportAction(report.id, projectId); setMessage("Report approved."); router.refresh(); })} className="rounded-lg border border-accent-500/50 px-3 py-2 text-sm text-accent-300 disabled:opacity-50">Approve</button>}
              </div>
            </article>;
          })}
        </div>
      )}
    </section>
  );
}
