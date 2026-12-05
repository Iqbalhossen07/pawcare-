"use client";

import { useState } from "react";
import DashboardShell, { type SidebarNavItem } from "@/components/DashboardShell";
import KpiCard from "@/components/KpiCard";
import { RESCUE_CASES, type RescueCase } from "@/data/mockData";

const RESCUER_NAV: SidebarNavItem[] = [
  { key: "overview", label: "Overview", icon: "/assets/09355.svg" },
  { key: "assigned", label: "Assigned Cases", icon: "/assets/47d11.svg" },
  { key: "details", label: "Rescue Details", icon: "/assets/ea480.svg" },
  { key: "update", label: "Update Rescue Status", icon: "/assets/42ad8.svg" },
  { key: "notifications", label: "Notifications", icon: "/assets/e04ab.svg" },
  { key: "settings", label: "Settings", icon: "/assets/ac294.svg" },
  { key: "profile", label: "My Profile", icon: "/assets/53185.svg" },
];

const RESCUER_STEPS = ["Reported", "Verified", "Rescued", "Completed"];

export default function RescuerDashboard() {
  const [activeKey, setActiveKey] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [cases, setCases] = useState<RescueCase[]>([
    { ...RESCUE_CASES[0], priority: "High", status: "In Progress", stepIndex: 2 },
    { ...RESCUE_CASES[1], priority: "Medium", status: "Pending", stepIndex: 1 },
    { ...RESCUE_CASES[2], priority: "Low", status: "Pending", stepIndex: 1 },
  ]);
  const [selectedId, setSelectedId] = useState("#PC-1048");
  const [nextStatus, setNextStatus] = useState<RescueCase["status"]>("In Progress");
  const [notes, setNotes] = useState("");
  const [savedBanner, setSavedBanner] = useState("");

  const activeCase = cases.find((c) => c.id === selectedId) || cases[0];

  const filtered = cases.filter(
    (c) =>
      !searchQuery.trim() ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpdateStatus = (e: React.FormEvent) => {
    e.preventDefault();
    const stepMap: Record<string, number> = {
      Pending: 1,
      "In Progress": 2,
      Rescued: 2,
      Completed: 3,
    };
    setCases((prev) =>
      prev.map((c) =>
        c.id === activeCase.id
          ? {
              ...c,
              status: nextStatus,
              description: notes.trim() ? notes.trim() : c.description,
              stepIndex: stepMap[nextStatus] ?? c.stepIndex,
            }
          : c
      )
    );
    setSavedBanner(`Updated ${activeCase.id} to "${nextStatus}"`);
    setNotes("");
    setTimeout(() => setSavedBanner(""), 3000);
  };

  return (
    <DashboardShell
      userName="Jeon Jungkook"
      roleLabel="Rescuer"
      navItems={RESCUER_NAV}
      activeKey={activeKey}
      onSelectKey={setActiveKey}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div>
        <h1 className="text-[30px] sm:text-[36px] font-semibold text-[#174638]">
          Rescuer Dashboard
        </h1>
        <p className="mt-1 font-[var(--font-inter)] text-[18px] text-[#6b7280]">
          Manage your assigned rescue cases and track rescue activities.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <KpiCard value={cases.length} label="Assigned Cases" tone="sage" />
        <KpiCard
          value={cases.filter((c) => c.status === "Pending").length}
          label="Pending Rescues"
          tone="sand"
        />
        <KpiCard value={2} label="Rescued Animals" tone="mint" />
        <KpiCard
          value={cases.filter((c) => c.status === "Completed").length || 1}
          label="Completed Cases"
          tone="cream"
        />
      </div>

      {/* Main 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Reports */}
        <section className="lg:col-span-6 rounded-[16px] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[24px] font-semibold text-black">Recent Reports</h2>
            <span className="flex items-center gap-1 text-[16px] text-black">
              View all <img src="/assets/79681.svg" alt="" className="size-[18px]" />
            </span>
          </div>

          <div className="space-y-3">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setNextStatus(item.status);
                }}
                className={`flex w-full items-center gap-4 rounded-[12px] border p-3 text-left transition-colors cursor-pointer ${
                  activeCase.id === item.id
                    ? "border-[#174638] bg-[#eaf0e7]/40"
                    : "border-[#eaf0e7] bg-white hover:bg-[#f8f6ef]"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.id}
                  className="h-[90px] w-[134px] shrink-0 rounded-[14px] object-cover"
                />
                <div className="space-y-1">
                  <p className="text-[15px] font-medium text-black">Case {item.id}</p>
                  <p className="flex items-center gap-1 text-[14px] text-[#6b7280]">
                    <img src="/assets/3eecb.svg" alt="" className="size-[16px]" />
                    <span>{item.location}</span>
                  </p>
                  <p className="text-[12px] text-black">Priority: {item.priority}</p>
                  <p className="text-[12px] text-black">Status: {item.status}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Rescue Activity & Status Form */}
        <section className="lg:col-span-6 rounded-[16px] bg-white p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[24px] font-semibold text-black">Rescue Activity</h2>
            <span className="flex items-center gap-1 text-[16px] text-black">
              View all <img src="/assets/79681.svg" alt="" className="size-[18px]" />
            </span>
          </div>

          <div className="rounded-[12px] border border-[#eaf0e7] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[15px] font-semibold text-black">
                Case {activeCase.id}
              </p>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#dff5d4] px-3 py-0.5 text-xs font-medium text-[#174638]">
                  {activeCase.status}
                </span>
                <span className="text-sm text-black">{activeCase.location}</span>
              </div>
            </div>
            <p className="text-[12px] font-medium text-[#6b7280]">
              {activeCase.description}
            </p>

            {/* 4-Step Rescue Tracker */}
            <div className="relative flex items-center justify-between pt-2">
              <div className="absolute left-3 right-3 top-[16px] h-[2px] bg-[#d1d5db]" />
              <div
                className="absolute left-3 top-[16px] h-[2px] bg-[#174638] transition-all"
                style={{ width: `${(activeCase.stepIndex / 3) * 92}%` }}
              />
              {RESCUER_STEPS.map((step, idx) => {
                const done = idx <= activeCase.stepIndex;
                return (
                  <div key={step} className="relative z-10 flex flex-col items-center gap-1">
                    <span
                      className={`flex size-[16px] items-center justify-center rounded-full text-[9px] font-bold ${
                        done ? "bg-[#174638] text-white" : "bg-[#d1d5db] text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                    <span className="text-[10px] text-black">{step}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Update Rescue Status Form */}
          <form onSubmit={handleUpdateStatus} className="space-y-4">
            <h3 className="text-[15px] font-semibold text-black">
              Update Rescue Status
            </h3>

            <div>
              <label className="block text-[12px] text-[#6b7280] mb-1">
                Select Status
              </label>
              <select
                value={nextStatus}
                onChange={(e) => setNextStatus(e.target.value as RescueCase["status"])}
                className="h-[40px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-3 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.12)] outline-none"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Rescued">Rescued</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-[12px] text-[#6b7280] mb-1">
                Rescue Notes
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Enter rescue activity details..."
                className="h-[40px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-3 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.12)] outline-none placeholder:text-[#6b7280]"
              />
            </div>

            {savedBanner && (
              <p className="text-xs font-semibold text-[#174638] bg-[#eaf0e7] px-3 py-2 rounded-lg">
                {savedBanner}
              </p>
            )}

            <button
              type="submit"
              className="h-[42px] w-full rounded-[16px] bg-[#174638] text-[16px] font-semibold text-white hover:bg-[#234b36] transition-colors cursor-pointer"
            >
              Update Status
            </button>
          </form>
        </section>
      </div>
    </DashboardShell>
  );
}
