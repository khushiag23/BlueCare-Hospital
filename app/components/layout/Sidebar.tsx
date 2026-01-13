"use client";

import type { ReactNode } from "react";
import { cn } from "@/app/lib/utils";
import {
  IconBed,
  IconBuilding,
  IconCalendar,
  IconChart,
  IconClose,
  IconDashboard,
  IconPatients,
  IconSettings,
  IconStethoscope,
} from "@/app/components/icons";

type SidebarItem = {
  label: string;
  icon: ReactNode;
};

const items: SidebarItem[] = [
  { label: "Dashboard", icon: <IconDashboard /> },
  { label: "Patients", icon: <IconPatients /> },
  { label: "Appointments", icon: <IconCalendar /> },
  { label: "Doctors", icon: <IconStethoscope /> },
  { label: "Departments", icon: <IconBuilding /> },
  { label: "Beds & ICU", icon: <IconBed /> },
  { label: "Reports", icon: <IconChart /> },
  { label: "Settings", icon: <IconSettings /> },
];

type SidebarProps = {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

export function Sidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm md:hidden",
          mobileOpen ? "block" : "hidden"
        )}
        aria-hidden="true"
        onClick={onCloseMobile}
      />

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-dvh w-72 border-r border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 md:z-auto md:block",
          collapsed ? "md:w-20" : "md:w-72",
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          "transition-[width,transform] duration-200"
        )}
        aria-label="Sidebar"
      >
        <div className="flex h-full flex-col">
          <div
            className={cn(
              "flex items-center gap-3 px-4 py-4",
              collapsed && "md:justify-center md:px-3"
            )}
          >
            <div className="flex size-10 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <span className="text-sm font-bold">HC</span>
            </div>
            <div className={cn("min-w-0", collapsed && "md:hidden")}>
              <div className="truncate text-sm font-semibold text-slate-900">
                Hospital Admin
              </div>
              <div className="truncate text-xs text-slate-500">Operations</div>
            </div>
            <button
              type="button"
              className="ml-auto inline-flex items-center justify-center rounded-xl p-2 text-slate-500 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 md:hidden"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
            >
              <IconClose />
            </button>
          </div>

          <nav className="flex-1 px-2 pb-4">
            <ul className="space-y-1">
              {items.map((item) => {
                const isActive = item.label === "Dashboard";

                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      className={cn(
                        "group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-medium transition",
                        isActive
                          ? "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                        collapsed && "md:justify-center md:px-3"
                      )}
                    >
                      <span
                        className={cn(
                          "text-slate-500",
                          isActive && "text-brand-700"
                        )}
                      >
                        {item.icon}
                      </span>
                      <span
                        className={cn("truncate", collapsed && "md:hidden")}
                      >
                        {item.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={cn("px-4 pb-4", collapsed && "md:hidden")}>
            <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-inset ring-slate-200">
              <div className="text-xs font-semibold text-slate-900">
                Shift Summary
              </div>
              <div className="mt-1 text-xs text-slate-600">
                OPD peaks at 11:00–13:00. ICU monitoring active.
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
