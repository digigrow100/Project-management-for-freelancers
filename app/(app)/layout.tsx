import { redirect } from "next/navigation";
import { AdminScreenSharePopup } from "@/components/AdminScreenSharePopup";
import { Sidebar } from "@/components/Sidebar";
import { MobileNav } from "@/components/MobileNav";
import { MobileTopBar } from "@/components/MobileTopBar";
import { WhatsAppChatWidget } from "@/components/WhatsAppChatWidget";
import { ExtensionHealthBanner } from "@/components/ExtensionHealthBanner";
import { getCurrentProfile } from "@/lib/auth";
import {
  countUnseenNotes,
  countUnseenProjects,
} from "@/lib/store";
import { listAccessibleWhatsAppClients } from "@/lib/whatsappBridge";
import { WorkspaceProvider, WorkspaceOnly } from "@/components/WorkspaceProvider";
import {WorkspaceFrame,HostingTopBar} from "@/components/hosting/WorkspaceChrome";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  const isAdmin = profile?.role === "admin";
  const [unseenProjects, unseenNotes, whatsappClients] = await Promise.all([
    profile ? countUnseenProjects(profile.id, isAdmin) : Promise.resolve(0),
    profile ? countUnseenNotes(profile.id) : Promise.resolve(0),
    profile ? listAccessibleWhatsAppClients(profile) : Promise.resolve([]),
  ]);

  return (
    <WorkspaceProvider canAccessHosting={isAdmin}>
    <WorkspaceFrame theme={profile?.themePreference ?? "dark"}>
      <Sidebar
        profile={profile}
        unseenProjects={unseenProjects}
        unseenNotes={unseenNotes}
      />
      <div className="flex-1 md:h-screen md:overflow-y-auto">
        <MobileTopBar />
        <WorkspaceOnly name="hosting"><HostingTopBar name={profile?.name||profile?.email||'Owner'}/></WorkspaceOnly>
        <main className="theme-main min-h-full pb-24 md:pb-0">
          <div className="mx-auto max-w-6xl px-4 py-5 md:px-8 md:py-8">
            <WorkspaceOnly name="team">{profile && <ExtensionHealthBanner />}</WorkspaceOnly>
            {children}
          </div>
        </main>
      </div>
      <WorkspaceOnly name="team">{isAdmin && <AdminScreenSharePopup />}</WorkspaceOnly>
      <MobileNav profile={profile} unseenProjects={unseenProjects} unseenNotes={unseenNotes} />
      <WorkspaceOnly name="team">{profile && <WhatsAppChatWidget initialClients={whatsappClients} isAdmin={isAdmin} />}</WorkspaceOnly>
    </WorkspaceFrame>
    </WorkspaceProvider>
  );
}

