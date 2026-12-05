"use client";

import Link from "next/link";
import { useState } from "react";
import DashboardShell, { type SidebarNavItem } from "@/components/DashboardShell";
import KpiCard from "@/components/KpiCard";
import { RESCUE_CASES } from "@/data/mockData";

const USER_NAV: SidebarNavItem[] = [
  { key: "overview", label: "Overview", icon: "/assets/09355.svg" },
  { key: "reports", label: "My Reports", icon: "/assets/47d11.svg" },
  { key: "track", label: "Track My Cases", icon: "/assets/ea480.svg" },
  { key: "adoptions", label: "Adoption Requests", icon: "/assets/42ad8.svg" },
  { key: "notifications", label: "Notifications", icon: "/assets/e04ab.svg" },
  { key: "settings", label: "Settings", icon: "/assets/ac294.svg" },
  { key: "donations", label: "My Donations", icon: "/assets/264df.svg" },
  { key: "profile", label: "My Profile", icon: "/assets/53185.svg" },
];

const CASE_STAGES = [
  "Reported",
  "Verified",
  "Rescued",
  "Treatment",
  "Rehab",
  "Adoption",
];

const RECENT_ACTIVITIES = [
  { text: "You donated ৳1,000", time: "2 Hours Ago", icon: "/assets/ca0ca.svg" },
  {
    text: "Your report #PC-1048 is now under treatment",
    time: "3 Hours Ago",
    icon: "/assets/b8a94.svg",
  },
  {
    text: "New Adoption request for Bella",
    time: "5 Hours Ago",
    icon: "/assets/0f6ff.svg",
  },
  {
    text: "Case #PC-1047 is verified",
    time: "21 Days Ago",
    icon: "/assets/d4378.svg",
  },
];

const STATUS_BADGE: Record<string, string> = {
  "Under Treatment": "bg-[#dff5d4] text-black",
  Verified: "bg-[#c2cff2] text-black",
  Rescued: "bg-[#dff5d4] text-black",
};

export default function GeneralUserDashboard() {
  const [activeKey, setActiveKey] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCaseId, setActiveCaseId] = useState("#PC-1048");

  const filteredReports = RESCUE_CASES.filter(
    (c) =>
      !searchQuery.trim() ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeCase =
    RESCUE_CASES.find((c) => c.id === activeCaseId) || RESCUE_CASES[0];

  return (
    <DashboardShell
      userName="Kim Taehyung"
      roleLabel="General User"
      navItems={USER_NAV}
      activeKey={activeKey}
      onSelectKey={setActiveKey}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      showDonateCta
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[30px] sm:text-[36px] font-semibold text-[#174638]">
            Welcome back, Kim Taehyung!
          </h1>
          <p className="mt-1 font-[var(--font-inter)] text-[18px] text-[#6b7280]">
            Here&apos;s an overview of your animal rescue activities.
          </p>
        </div>
        <Link
          href="/report"
          className="inline-flex h-10 items-center justify-center rounded-[10px] bg-[#234b36] px-5 text-sm font-semibold text-white hover:bg-[#174638]"
        >
          + New Rescue Report
        </Link>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <KpiCard value={3} label="My Reports" tone="sage" onClick={() => setActiveKey("reports")} />
        <KpiCard value={1} label="Active Cases" tone="sand" onClick={() => setActiveKey("track")} />
        <KpiCard value={2} label="Adoption Requests" tone="mint" onClick={() => setActiveKey("adoptions")} />
        <KpiCard value={1} label="My Donations" tone="cream" onClick={() => setActiveKey("donations")} />
      </div>

      {/* 3-Column Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Reports */}
        <section className="lg:col-span-4 rounded-[16px] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[22px] font-semibold text-black">Recent Reports</h2>
            <button
              type="button"
              onClick={() => setActiveKey("reports")}
              className="flex items-center gap-1.5 text-[15px] text-black hover:text-[#174638] cursor-pointer"
            >
              <span>View all</span>
              <img src="/assets/79681.svg" alt="" className="size-[18px]" />
            </button>
          </div>

          <div className="space-y-3">
            {filteredReports.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveCaseId(item.id)}
                className={`flex w-full items-center gap-3.5 rounded-[12px] border p-2.5 text-left transition-colors cursor-pointer ${
                  activeCase.id === item.id
                    ? "border-[#234b36] bg-[#eaf0e7]/40"
                    : "border-[#eaf0e7] bg-white hover:bg-[#f8f6ef]"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.id}
                  className="h-[88px] w-[124px] shrink-0 rounded-[12px] object-cover"
                />
                <div className="min-w-0 space-y-1.5">
                  <p className="text-[15px] font-medium text-black">
                    Case {item.id}
                  </p>
                  <p className="flex items-center gap-1 text-[13px] text-black">
                    <img src="/assets/df2bb.svg" alt="" className="size-[16px]" />
                    <span>{item.location}</span>
                  </p>
                  <span
                    className={`inline-block rounded-[16px] px-3 py-1 text-[12px] font-medium ${
                      STATUS_BADGE[item.status] || "bg-[#eaf0e7]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Active Rescue Case */}
        <section className="lg:col-span-4 rounded-[16px] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[20px] xl:text-[22px] font-semibold text-black whitespace-nowrap">
              Active Rescue Case
            </h2>
            <Link
              href="/report"
              className="flex shrink-0 items-center gap-1.5 text-[14px] text-black hover:text-[#174638] whitespace-nowrap"
            >
              <span>View all</span>
              <img src="/assets/79681.svg" alt="" className="size-[18px]" />
            </Link>
          </div>

          <div className="relative h-[198px] w-full overflow-hidden rounded-[16px] border border-[#eaf0e7]">
            <img
              src="/assets/845eb.png"
              alt="Active rescue puppy"
              className="size-full object-cover"
            />
            <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-[10px] bg-[#f5f5f5]/95 px-3 py-1 text-[12px] font-medium text-[#174638] shadow-xs">
              <img src="/assets/aa91b.svg" alt="" className="size-[15px]" />
              {activeCase.status}
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-[15px] font-medium text-black">
              Case {activeCase.id}
            </p>
            <p className="flex items-center gap-1 text-[14px] text-black">
              <img src="/assets/2bf40.svg" alt="" className="size-[16px]" />
              <span>{activeCase.location}</span>
            </p>
            <p className="text-[12px] font-medium text-[#6b7280]">
              {activeCase.description}
            </p>
          </div>

          {/* 6-step Progress Timeline */}
          <div className="pt-2">
            <div className="relative flex items-center justify-between">
              <div className="absolute left-2 right-2 top-[8px] h-[2px] bg-[#d1d5db]" />
              <div
                className="absolute left-2 top-[8px] h-[2px] bg-[#174638] transition-all"
                style={{ width: `${(activeCase.stepIndex / 5) * 92}%` }}
              />
              {CASE_STAGES.map((stage, idx) => {
                const done = idx <= activeCase.stepIndex;
                return (
                  <div key={stage} className="relative z-10 flex flex-col items-center gap-1">
                    <span
                      className={`flex size-[16px] items-center justify-center rounded-full text-[9px] font-bold ${
                        done
                          ? "bg-[#174638] text-white"
                          : "bg-[#d1d5db] text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                    <span className="text-[9px] text-black">{stage}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Recent Activities */}
        <section className="lg:col-span-4 rounded-[16px] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[22px] font-semibold text-black">
              Recent Activities
            </h2>
            <button
              type="button"
              onClick={() => setActiveKey("notifications")}
              className="flex items-center gap-1.5 text-[15px] text-black hover:text-[#174638] cursor-pointer"
            >
              <span>View all</span>
              <img src="/assets/b82c3.svg" alt="" className="size-[18px]" />
            </button>
          </div>

          <div className="relative pl-6 space-y-6 pt-2">
            <div className="absolute left-[9px] top-4 bottom-4 w-px bg-[#a8bda5]" />
            {RECENT_ACTIVITIES.map((act) => (
              <div key={act.text} className="relative flex items-start gap-3">
                <span className="absolute -left-6 top-1 flex size-[18px] items-center justify-center rounded-full bg-[#174638] border-2 border-white" />
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#eaf0e7]">
                  <img src={act.icon} alt="" className="size-[18px]" />
                </div>
                <div>
                  <p className="text-[14px] text-black leading-snug">{act.text}</p>
                  <p className="text-[12px] text-[#6b7280]">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
