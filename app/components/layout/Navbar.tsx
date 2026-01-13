"use client";

import { cn } from "@/app/lib/utils";
import {
  IconBell,
  IconChevronDown,
  IconMenu,
  IconSearch,
} from "@/app/components/icons";
import { useId, useState } from "react";

type NavbarProps = {
  onOpenMobileSidebar: () => void;
  onToggleCollapse: () => void;
  sidebarCollapsed: boolean;
};

export function Navbar({
  onOpenMobileSidebar,
  onToggleCollapse,
  sidebarCollapsed,
}: NavbarProps) {
  const searchId = useId();
  const [openUserMenu, setOpenUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="flex items-center gap-3 px-4 py-3 md:px-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 md:hidden"
            onClick={onOpenMobileSidebar}
            aria-label="Open sidebar"
          >
            <IconMenu />
          </button>

          <button
            type="button"
            className="hidden items-center justify-center rounded-xl p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 md:inline-flex"
            onClick={onToggleCollapse}
            aria-label={
              sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
            }
          >
            <IconMenu />
          </button>

          <div className="hidden md:block">
            <div className="text-sm font-semibold text-slate-900">
              BlueCare Hospital
            </div>
            <div className="text-xs text-slate-500">Admin Dashboard</div>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="relative w-full max-w-xl">
            <label htmlFor={searchId} className="sr-only">
              Search
            </label>
            <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              <IconSearch />
            </div>
            <input
              id={searchId}
              type="search"
              placeholder="Search patients, doctors, departments..."
              className="w-full rounded-2xl border border-slate-200 bg-white px-11 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-100"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="relative inline-flex items-center justify-center rounded-xl p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            aria-label="Notifications"
          >
            <IconBell />
            <span className="absolute right-2 top-2 inline-flex size-2 rounded-full bg-brand-500" />
          </button>

          <div className="relative">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-700 shadow-sm hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
              aria-haspopup="menu"
              aria-expanded={openUserMenu}
              onClick={() => setOpenUserMenu((v) => !v)}
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-brand-50 text-xs font-bold text-brand-700 ring-1 ring-inset ring-brand-100">
                SA
              </span>
              <span className="hidden max-w-[10rem] truncate md:inline">
                Super Admin
              </span>
              <span className="text-slate-400">
                <IconChevronDown />
              </span>
            </button>

            <div
              className={cn(
                "absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card",
                openUserMenu ? "block" : "hidden"
              )}
              role="menu"
              aria-label="User menu"
            >
              <div className="px-4 py-3">
                <div className="text-sm font-semibold text-slate-900">
                  Super Admin
                </div>
                <div className="text-xs text-slate-500">
                  admin@bluecare.example
                </div>
              </div>
              <div className="h-px bg-slate-200" />
              <button
                type="button"
                className="block w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                role="menuitem"
              >
                Profile
              </button>
              <button
                type="button"
                className="block w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                role="menuitem"
              >
                Preferences
              </button>
              <button
                type="button"
                className="block w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                role="menuitem"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
