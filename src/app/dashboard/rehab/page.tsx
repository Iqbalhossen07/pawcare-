"use client";

import { useState } from "react";
import DashboardShell, { type SidebarNavItem } from "@/components/DashboardShell";
import KpiCard from "@/components/KpiCard";
import { MEDICAL_CASES, type MedicalCase } from "@/data/mockData";

const REHAB_NAV: SidebarNavItem[] = [
  { key: "overview", label: "Overview", icon: "/assets/09355.svg" },
  { key: "assigned", label: "Assigned Animals", icon: "/assets/47d11.svg" },
  { key: "records", label: "Rehabilitation Records", icon: "/assets/ea480.svg" },
  { key: "recovery", label: "Recovery Progress", icon: "/assets/42ad8.svg" },
  { key: "status", label: "Update Animal Status", icon: "/assets/e04ab.svg" },
  { key: "settings", label: "Settings", icon: "/assets/ac294.svg" },
  { key: "profile", label: "My Profile", icon: "/assets/53185.svg" },
  { key: "notifications", label: "Notifications", icon: "/assets/e04ab.svg" },
];

export default function RehabCenterDashboard() {
  const [activeKey, setActiveKey] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAnimal, setSelectedAnimal] = useState<MedicalCase>(MEDICAL_CASES[0]);
  const [detailAnimal, setDetailAnimal] = useState<MedicalCase | null>(null);
  const [animalId, setAnimalId] = useState("Case #MC-001");
  const [dailyCare, setDailyCare] = useState("");
  const [nutrition, setNutrition] = useState("");
  const [behavior, setBehavior] = useState("");
  const [savedMsg, setSavedMsg] = useState("");

  const filtered = MEDICAL_CASES.filter(
    (c) =>
      !searchQuery.trim() ||
      c.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.animal.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(`Rehabilitation record saved for ${animalId}!`);
    setDailyCare("");
    setNutrition("");
    setBehavior("");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  return (
    <DashboardShell
      userName="Jeon Jungkook"
      roleLabel="Rehabilitation Center"
      navItems={REHAB_NAV}
      activeKey={activeKey}
      onSelectKey={setActiveKey}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div>
        <h1 className="text-[30px] sm:text-[36px] font-semibold text-[#174638]">
          Rehabilitation Center Dashboard
        </h1>
        <p className="mt-1 font-[var(--font-inter)] text-[18px] text-[#6b7280]">
          Manage animal care, rehabilitation activities, and recovery progress.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <KpiCard value={30} label="Assigned Animals" tone="sage" />
        <KpiCard value={10} label="Under Rehabilitation" tone="sand" />
        <KpiCard value={22} label="Recovering Animals" tone="mint" />
        <KpiCard value={10} label="Ready for Adoption" tone="cream" />
      </div>

      {/* 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Assigned Animals */}
        <section className="lg:col-span-6 rounded-[16px] bg-white p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[24px] font-semibold text-black">
                Assigned Animals
              </h2>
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
                    setSelectedAnimal(item);
                    setAnimalId(item.caseId);
                  }}
                  className={`flex w-full items-center gap-4 rounded-[12px] border p-3 text-left transition-colors cursor-pointer ${
                    selectedAnimal.id === item.id
                      ? "border-[#174638] bg-[#eaf0e7]/40"
                      : "border-[#eaf0e7] hover:bg-[#f8f6ef]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.animal}
                    className="h-[92px] w-[150px] sm:w-[190px] shrink-0 rounded-[14px] object-cover"
                  />
                  <div className="space-y-1">
                    <p className="text-[15px] font-medium text-black">{item.caseId}</p>
                    <p className="text-[12px] text-black">Condition: Recovering</p>
                    <p className="text-[12px] text-black">Animal: {item.animal}</p>
                    <p className="text-[12px] text-black">
                      Arrival Date: {item.arrivalDate}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDetailAnimal(selectedAnimal)}
            className="mx-auto h-[38px] w-full max-w-[240px] rounded-[16px] bg-[#174638] text-[13px] font-semibold text-white hover:bg-[#234b36] cursor-pointer"
          >
            View Details
          </button>
        </section>

        {/* Rehabilitation Records Form */}
        <section className="lg:col-span-6 rounded-[16px] bg-white p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[24px] font-semibold text-black">
                Rehabilitation Records
              </h2>
              <span className="flex items-center gap-1 text-[16px] text-black">
                View all <img src="/assets/79681.svg" alt="" className="size-[18px]" />
              </span>
            </div>
            <p className="font-[var(--font-inter)] text-[15px] font-light text-black">
              Maintain daily care records and track rehabilitation activities.
            </p>

            <form id="rehab-record-form" onSubmit={handleSave} className="space-y-5 pt-2">
              <div>
                <label className="block text-[15px] text-black mb-1">
                  Select Animal ID
                </label>
                <select
                  value={animalId}
                  onChange={(e) => setAnimalId(e.target.value)}
                  className="w-full border-b border-[#a8bda5] bg-transparent py-2 text-[14px] text-[#555] outline-none focus:border-[#174638]"
                >
                  {MEDICAL_CASES.map((c) => (
                    <option key={c.id} value={c.caseId}>
                      {c.caseId} — {c.animal}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[15px] text-black mb-1">
                  Daily Care Activities
                </label>
                <input
                  type="text"
                  required
                  value={dailyCare}
                  onChange={(e) => setDailyCare(e.target.value)}
                  placeholder="Describe feeding, grooming and daily care..."
                  className="w-full border-b border-[#a8bda5] bg-transparent py-2 text-[14px] text-black outline-none focus:border-[#174638]"
                />
              </div>

              <div>
                <label className="block text-[15px] text-black mb-1">
                  Food &amp; Nutrition
                </label>
                <input
                  type="text"
                  required
                  value={nutrition}
                  onChange={(e) => setNutrition(e.target.value)}
                  placeholder="Enter feeding and nutrition details..."
                  className="w-full border-b border-[#a8bda5] bg-transparent py-2 text-[14px] text-black outline-none focus:border-[#174638]"
                />
              </div>

              <div>
                <label className="block text-[15px] text-black mb-1">
                  Behavior &amp; Activity
                </label>
                <input
                  type="text"
                  value={behavior}
                  onChange={(e) => setBehavior(e.target.value)}
                  placeholder="Describe animal behavior and activity..."
                  className="w-full border-b border-[#a8bda5] bg-transparent py-2 text-[14px] text-black outline-none focus:border-[#174638]"
                />
              </div>

              {savedMsg && (
                <p className="rounded-lg bg-[#cdf3d0] px-3 py-2 text-xs font-semibold text-[#174638]">
                  {savedMsg}
                </p>
              )}
            </form>
          </div>

          <button
            type="submit"
            form="rehab-record-form"
            className="mx-auto h-[38px] w-full max-w-[240px] rounded-[16px] bg-[#174638] text-[13px] font-semibold text-white hover:bg-[#234b36] cursor-pointer"
          >
            Save Rehabilitation Record
          </button>
        </section>
      </div>

      {detailAnimal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setDetailAnimal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={detailAnimal.image}
              alt={detailAnimal.animal}
              className="h-44 w-full rounded-xl object-cover"
            />
            <h3 className="text-xl font-semibold text-[#174638]">
              {detailAnimal.caseId} — {detailAnimal.animal}
            </h3>
            <p className="text-sm text-[#555]">{detailAnimal.notes}</p>
            <p className="text-xs text-[#6b7280]">
              Arrival Date: {detailAnimal.arrivalDate} • Status: Recovering
            </p>
            <button
              type="button"
              onClick={() => setDetailAnimal(null)}
              className="h-10 w-full rounded-xl bg-[#174638] text-sm font-semibold text-white cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
