"use client";

import { useState } from "react";
import DashboardShell, { type SidebarNavItem } from "@/components/DashboardShell";
import KpiCard from "@/components/KpiCard";
import { MEDICAL_CASES, type MedicalCase } from "@/data/mockData";

const VET_NAV: SidebarNavItem[] = [
  { key: "overview", label: "Overview", icon: "/assets/09355.svg" },
  { key: "assigned", label: "Assigned Cases", icon: "/assets/47d11.svg" },
  { key: "records", label: "Medical Records", icon: "/assets/ea480.svg" },
  { key: "plans", label: "Treatment Plans", icon: "/assets/42ad8.svg" },
  { key: "progress", label: "Health Progress", icon: "/assets/e04ab.svg" },
  { key: "settings", label: "Settings", icon: "/assets/ac294.svg" },
  { key: "profile", label: "My Profile", icon: "/assets/53185.svg" },
  { key: "notifications", label: "Notifications", icon: "/assets/e04ab.svg" },
];

export default function VeterinarianDashboard() {
  const [activeKey, setActiveKey] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCase, setSelectedCase] = useState<MedicalCase>(MEDICAL_CASES[0]);
  const [detailCase, setDetailCase] = useState<MedicalCase | null>(null);
  const [caseSelect, setCaseSelect] = useState("Case #MC-001");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatment, setTreatment] = useState("");
  const [prescription, setPrescription] = useState("");
  const [savedMsg, setSavedMsg] = useState("");

  const filtered = MEDICAL_CASES.filter(
    (c) =>
      !searchQuery.trim() ||
      c.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.animal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.condition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(`Medical record saved for ${caseSelect}!`);
    setDiagnosis("");
    setTreatment("");
    setPrescription("");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  return (
    <DashboardShell
      userName="Jeon Jungkook"
      roleLabel="Veterinarian"
      navItems={VET_NAV}
      activeKey={activeKey}
      onSelectKey={setActiveKey}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div>
        <h1 className="text-[30px] sm:text-[36px] font-semibold text-[#174638]">
          Veterinarian Dashboard
        </h1>
        <p className="mt-1 font-[var(--font-inter)] text-[18px] text-[#6b7280]">
          Manage animal health records, medical treatments, and recovery progress.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <KpiCard value={30} label="Assigned Cases" tone="sage" />
        <KpiCard value={10} label="Pending Diagnosis" tone="sand" />
        <KpiCard value={22} label="Under Treatment" tone="mint" />
        <KpiCard value={30} label="Recovered Animals" tone="cream" />
      </div>

      {/* 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Assigned Medical Cases */}
        <section className="lg:col-span-6 rounded-[16px] bg-white p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[24px] font-semibold text-black">
                Assigned Medical Cases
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
                    setSelectedCase(item);
                    setCaseSelect(item.caseId);
                  }}
                  className={`flex w-full items-center gap-4 rounded-[12px] border p-3 text-left transition-colors cursor-pointer ${
                    selectedCase.id === item.id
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
                    <p className="flex items-center gap-1 text-[14px] text-[#6b7280]">
                      <img src="/assets/3eecb.svg" alt="" className="size-[16px]" />
                      <span>{item.location}</span>
                    </p>
                    <p className="text-[12px] text-black">Animal: {item.animal}</p>
                    <p className="text-[12px] text-black">
                      Condition: {item.condition}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDetailCase(selectedCase)}
            className="mx-auto h-[38px] w-full max-w-[240px] rounded-[16px] bg-[#174638] text-[13px] font-semibold text-white hover:bg-[#234b36] cursor-pointer"
          >
            View Medical Details
          </button>
        </section>

        {/* Medical Records Form */}
        <section className="lg:col-span-6 rounded-[16px] bg-white p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[24px] font-semibold text-black">
                Medical Records
              </h2>
              <span className="flex items-center gap-1 text-[16px] text-black">
                View all <img src="/assets/79681.svg" alt="" className="size-[18px]" />
              </span>
            </div>
            <p className="font-[var(--font-inter)] text-[15px] font-light text-black">
              Maintain detailed medical records and diagnosis for rescued animals.
            </p>

            <form id="vet-record-form" onSubmit={handleSave} className="space-y-5 pt-2">
              <div>
                <label className="block text-[15px] text-black mb-1">
                  Select Case ID
                </label>
                <select
                  value={caseSelect}
                  onChange={(e) => setCaseSelect(e.target.value)}
                  className="w-full border-b border-[#a8bda5] bg-transparent py-2 text-[14px] text-[#555] outline-none focus:border-[#174638]"
                >
                  {MEDICAL_CASES.map((c) => (
                    <option key={c.id} value={c.caseId}>
                      {c.caseId} — {c.animal} ({c.condition})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[15px] text-black mb-1">
                  Diagnosis Notes
                </label>
                <input
                  type="text"
                  required
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="Select an assigned case or enter diagnosis"
                  className="w-full border-b border-[#a8bda5] bg-transparent py-2 text-[14px] text-black outline-none focus:border-[#174638]"
                />
              </div>

              <div>
                <label className="block text-[15px] text-black mb-1">
                  Treatment Plan
                </label>
                <input
                  type="text"
                  required
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  placeholder="Enter prescribed treatment plan"
                  className="w-full border-b border-[#a8bda5] bg-transparent py-2 text-[14px] text-black outline-none focus:border-[#174638]"
                />
              </div>

              <div>
                <label className="block text-[15px] text-black mb-1">
                  Medication &amp; Follow-up
                </label>
                <input
                  type="text"
                  value={prescription}
                  onChange={(e) => setPrescription(e.target.value)}
                  placeholder="Enter medication dosage and next checkup"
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
            form="vet-record-form"
            className="mx-auto h-[38px] w-full max-w-[240px] rounded-[16px] bg-[#174638] text-[13px] font-semibold text-white hover:bg-[#234b36] cursor-pointer"
          >
            Save Medical Record
          </button>
        </section>
      </div>

      {detailCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setDetailCase(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={detailCase.image}
              alt={detailCase.animal}
              className="h-44 w-full rounded-xl object-cover"
            />
            <h3 className="text-xl font-semibold text-[#174638]">
              {detailCase.caseId} — {detailCase.animal}
            </h3>
            <p className="text-sm font-medium text-black">
              Condition: {detailCase.condition}
            </p>
            <p className="text-sm text-[#555]">{detailCase.notes}</p>
            <button
              type="button"
              onClick={() => setDetailCase(null)}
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
