import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { isHostingPortalHost } from "@/lib/hosting/portalHost";
import { getCurrentProfile } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const profile = await getCurrentProfile();
  if (profile?.role === "admin" && isHostingPortalHost((await headers()).get("host"))) {
    redirect("/hosting");
  }
  if (!profile) redirect("/client");
  if (profile.role === "admin") redirect("/admin");
  redirect("/projects");
}
