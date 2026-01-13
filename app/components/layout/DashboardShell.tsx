"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { Sidebar } from "@/app/components/layout/Sidebar";
import { Navbar } from "@/app/components/layout/Navbar";

type DashboardShellProps = {
  children: ReactNode;
};

export function DashboardShell({ children }: DashboardShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-slate-50">
      <div className="flex">
        <Sidebar
          collapsed={sidebarCollapsed}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <div
          className={`flex min-w-0 flex-1 flex-col md:min-h-dvh ${
            sidebarCollapsed ? "md:pl-20" : "md:pl-72"
          }`}
        >
          <Navbar
            onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
            onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
            sidebarCollapsed={sidebarCollapsed}
          />

          <main className="min-w-0 flex-1 px-4 py-6 md:px-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
