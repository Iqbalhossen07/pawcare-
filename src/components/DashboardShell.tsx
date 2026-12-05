"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

export interface SidebarNavItem {
  label: string;
  icon: string;
  href?: string;
  key?: string;
}

interface DashboardShellProps {
  userName: string;
  roleLabel: string;
  navItems: SidebarNavItem[];
  activeKey?: string;
  onSelectKey?: (key: string) => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  showDonateCta?: boolean;
  children: React.ReactNode;
}

const ROLE_SWITCHER_LINKS = [
  { label: "General User", href: "/dashboard/user" },
  { label: "Rescuer", href: "/dashboard/rescuer" },
  { label: "Volunteer", href: "/dashboard/volunteer" },
  { label: "Veterinarian", href: "/dashboard/vet" },
  { label: "Rehab Center", href: "/dashboard/rehab" },
  { label: "Admin (Users)", href: "/dashboard/admin" },
  { label: "Admin (Rescue Cases)", href: "/dashboard/admin/rescue-cases" },
  { label: "Admin (Adoptions)", href: "/dashboard/admin/adoptions" },
  { label: "Admin (Donations)", href: "/dashboard/admin/donations" },
];

function SidebarNavList({
  navItems,
  activeKey,
  onSelectKey,
  onCloseMobile,
}: {
  navItems: SidebarNavItem[];
  activeKey?: string;
  onSelectKey?: (key: string) => void;
  onCloseMobile: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const view = searchParams.get("view");
  const fullPath = view ? `${pathname}?view=${view}` : pathname;

  return (
    <nav className="mt-6 px-4 space-y-2">
      {navItems.map((item) => {
        const isActive = item.href ? fullPath === item.href : activeKey === item.key;

        const isOverview = item.label === "Overview";
        const content = (
          <>
            {isOverview ? (
              <svg
                viewBox="0 0 24 24"
                className="size-[22px] shrink-0"
                aria-hidden="true"
              >
                <rect x="2" y="12" width="4" height="9" rx="1" fill="#facc15" />
                <rect x="8" y="8" width="4" height="13" rx="1" fill="#4ade80" />
                <rect x="14" y="4" width="4" height="17" rx="1" fill="#38bdf8" />
                <rect x="20" y="10" width="2.5" height="11" rx="1" fill="#fb923c" />
              </svg>
            ) : (
              <img
                src={item.icon}
                alt=""
                className="size-[24px] shrink-0 object-contain"
              />
            )}
            <span className="text-[16px] xl:text-[17px] font-medium whitespace-nowrap">
              {item.label}
            </span>
          </>
        );

        if (item.href) {
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onCloseMobile}
              className={`flex items-center gap-3.5 rounded-[8px] px-4 py-2.5 transition-colors ${
                isActive
                  ? "bg-[#315e4f] text-white font-semibold"
                  : "text-white/90 hover:bg-[#315e4f]/60"
              }`}
            >
              {content}
            </Link>
          );
        }

        return (
          <button
            key={item.label}
            type="button"
            onClick={() => {
              if (item.key && onSelectKey) onSelectKey(item.key);
              onCloseMobile();
            }}
            className={`flex w-full items-center gap-3.5 rounded-[8px] px-4 py-2.5 text-left transition-colors cursor-pointer ${
              isActive
                ? "bg-[#315e4f] text-white font-semibold"
                : "text-white/90 hover:bg-[#315e4f]/60"
            }`}
          >
            {content}
          </button>
        );
      })}
    </nav>
  );
}

export default function DashboardShell({
  userName,
  roleLabel,
  navItems,
  activeKey,
  onSelectKey,
  searchQuery = "",
  onSearchChange,
  showDonateCta = false,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#f5f1e6] text-[#26332b]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Deep Forest Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[290px] xl:w-[318px] bg-[#174638] text-white flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="px-4 pt-3 pb-2 border-b border-white/15 flex items-center justify-between">
            <Link href="/" className="block w-[230px]">
              <img
                src="/assets/1f50f.png"
                alt="PawCare Logo"
                className="h-[82px] w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-white/80 hover:text-white p-2"
            >
              ✕
            </button>
          </div>

          <Suspense fallback={<div className="mt-6 px-4 space-y-2" />}>
            <SidebarNavList
              navItems={navItems}
              activeKey={activeKey}
              onSelectKey={onSelectKey}
              onCloseMobile={() => setSidebarOpen(false)}
            />
          </Suspense>
        </div>

        <div className="p-4 border-t border-white/15 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-3.5 rounded-[8px] px-4 py-2 text-[15px] text-white/80 hover:bg-[#315e4f]/50"
          >
            <span>←</span>
            <span>Public Website</span>
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-3.5 rounded-[8px] px-4 py-2.5 text-[18px] font-medium text-white hover:bg-[#315e4f]/60"
          >
            <img src="/assets/eaea0.svg" alt="" className="size-[26px]" />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top White Header */}
        <header className="h-[88px] bg-white px-4 sm:px-8 flex items-center justify-between gap-4 border-b border-[#e5eae2]">
          <div className="flex items-center gap-3 flex-1 max-w-2xl">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#174638] hover:bg-[#eaf0e7]"
              aria-label="Open sidebar"
            >
              <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Cream Search Pill */}
            <div className="flex h-[44px] w-full items-center justify-between rounded-[12px] bg-[#f5f1e6] px-4">
              <div className="flex items-center gap-3 flex-1">
                <img src="/assets/2aedc.svg" alt="" className="size-[20px]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  placeholder="Search"
                  className="w-full bg-transparent text-[16px] font-medium text-black outline-none placeholder:text-black/75"
                />
              </div>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((p) => !p)}
                  aria-label="Notifications"
                  className="p-1 hover:opacity-75 cursor-pointer"
                >
                  <img src="/assets/c7c5c.svg" alt="" className="size-[20px]" />
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-3 w-72 rounded-xl border border-[#a8bda5] bg-white p-4 shadow-xl z-50 text-xs space-y-2">
                    <p className="font-semibold text-[#174638] text-sm">
                      Recent Notifications
                    </p>
                    <div className="rounded-lg bg-[#eaf0e7] p-2.5 text-[#26332b]">
                      Case #PC-1048 moved to Under Treatment.
                    </div>
                    <div className="rounded-lg bg-[#f5f1e6] p-2.5 text-[#26332b]">
                      New adoption request received for Dana.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Role Switcher + User Avatar */}
          <div className="flex items-center gap-3 sm:gap-5">
            <select
              aria-label="Switch dashboard view"
              value={pathname}
              onChange={(e) => router.push(e.target.value)}
              className="hidden md:block h-9 shrink-0 whitespace-nowrap rounded-lg border border-[#a8bda5] bg-[#eaf0e7] px-3 pr-7 text-xs font-semibold text-[#174638] outline-none cursor-pointer"
            >
              {ROLE_SWITCHER_LINKS.map((link) => (
                <option key={link.href} value={link.href}>
                  {link.label}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-3">
              <div className="flex size-[40px] items-center justify-center rounded-full bg-[#cfe0cb]">
                <img src="/assets/4c1b8.svg" alt="" className="size-[20px]" />
              </div>
              <div className="hidden sm:block leading-tight">
                <p className="text-[16px] font-medium text-[#174638] whitespace-nowrap">
                  {userName}
                </p>
                <p className="text-[11px] text-[#6b7280]">{roleLabel}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-5 sm:p-8 space-y-7 max-w-[1440px] w-full mx-auto">
          {children}

          {/* Shared Bottom Banner */}
          <div className="rounded-[16px] bg-[#eaf0e7] px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <img
                src="/assets/0ebad.svg"
                alt=""
                className="size-[52px] shrink-0"
              />
              <div>
                <h3 className="text-[22px] sm:text-[25px] font-semibold text-[#174638]">
                  Together for a Kinder World
                </h3>
                <p className="text-[15px] sm:text-[17px] font-semibold text-[#6b7280]">
                  Your support helps give animals a second chance
                </p>
              </div>
            </div>
            {showDonateCta && (
              <Link
                href="/donate"
                className="inline-flex h-[48px] min-w-[200px] items-center justify-center rounded-[12px] bg-[#174638] px-8 text-[16px] font-semibold text-white hover:bg-[#234b36] transition-colors"
              >
                Donate Now
              </Link>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
