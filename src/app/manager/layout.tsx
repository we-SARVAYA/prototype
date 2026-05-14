import type { ReactNode } from "react";
import { ManagerSidebar } from "@/components/admin/manager-sidebar";
import { ManagerTopbar } from "@/components/admin/manager-topbar";
import { ViewSwitcher } from "@/components/view-switcher";

export default function ManagerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-secondary/30">
      <ManagerSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <ManagerTopbar />
        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
      <ViewSwitcher />
    </div>
  );
}
