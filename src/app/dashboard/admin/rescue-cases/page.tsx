"use client";

import { useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import KpiCard from "@/components/KpiCard";
import StatusPill from "@/components/StatusPill";
import { ADMIN_NAV_ITEMS } from "@/components/AdminNav";
import { ADMIN_RESCUE_CASES, type RescueCase } from "@/data/mockData";

export default function AdminRescueCasesPage() {
  const [cases, setCases] = useState<RescueCase[]>(ADMIN_RESCUE_CASES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [newAnimal, setNewAnimal] = useState("Cat");
  const [newReporter, setNewReporter] = useState("");
  const [newRescuer, setNewRescuer] = useState("Bushra");
  const [newLocation, setNewLocation] = useState("Dhaka");

  const filtered = cases.filter((c) => {
    const matchSearch =
      !search.trim() ||
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.reportedBy.toLowerCase().includes(search.toLowerCase()) ||
      c.assignedRescuer.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleAddCase = (e: React.FormEvent) => {
    e.preventDefault();
    const nextItem: RescueCase = {
      id: `RC-00${cases.length + 1}`,
      animal: newAnimal,
      reportedBy: newReporter || "Walk-in",
      location: newLocation,
      assignedRescuer: newRescuer,
      date: "05 Dec 2026",
      priority: "High",
      status: "Active",
      description: "Added from Admin Rescue Case Management",
      image: "/assets/b9dc0.png",
      stepIndex: 1,
    };
    setCases((prev) => [nextItem, ...prev]);
    setShowAdd(false);
    setNewReporter("");
  };

  const cycleStatus = (id: string) => {
    const order: RescueCase["status"][] = ["Pending", "Active", "Completed"];
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const idx = order.indexOf(c.status);
        return { ...c, status: order[(idx + 1) % order.length] };
      })
    );
  };

  return (
    <DashboardShell
      userName="Jeon Jungkook"
      roleLabel="Administrator"
      navItems={ADMIN_NAV_ITEMS}
      searchQuery={search}
      onSearchChange={setSearch}
    >
      <div className="text-center">
        <h1 className="text-[32px] sm:text-[36px] font-semibold text-[#174638]">
          Admin Dashboard
        </h1>
        <p className="mt-1 font-[var(--font-inter)] text-[18px] text-[#6b7280]">
          Monitor and manage all AnimalCare activities from one place.
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <KpiCard value={300} label="All reported Cases" tone="sage" />
        <KpiCard value={250} label="Total Rescue Cases" tone="sand" />
        <KpiCard value={35} label="Currently in progress" tone="mint" />
        <KpiCard value={250} label="Successfully resolved" tone="cream" />
      </div>

      {/* Rescue Case Management Card */}
      <section className="rounded-[16px] border border-[#a8bda5] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <img src="/assets/e3f4e.svg" alt="" className="size-[36px] mt-1" />
          <div>
            <h2 className="text-[26px] sm:text-[30px] font-semibold text-[#174638]">
              Rescue Case Management
            </h2>
            <p className="font-[var(--font-inter)] text-[12px] text-black">
              Monitor, review and manage all reported animal rescue cases.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-[38px] w-full sm:w-[290px] items-center gap-2 rounded-[10px] border border-[#a8bda5] px-3">
              <img src="/assets/fbc8d.svg" alt="" className="size-[18px]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by ID"
                className="w-full text-[12px] text-black outline-none placeholder:text-[#6b7280]"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-[38px] rounded-[10px] border border-[#a8bda5] bg-white px-3 text-[12px] text-black outline-none cursor-pointer"
            >
              <option value="All">Filter by Status...</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="inline-flex h-[38px] items-center gap-2 rounded-[10px] bg-[#c6a15b] px-5 text-[12px] font-semibold text-white hover:bg-[#b58e48] cursor-pointer"
          >
            <img src="/assets/1b8c4.svg" alt="" className="size-[14px]" />
            <span>Add New Case</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left border-collapse">
            <thead>
              <tr className="bg-[#f5f1e6] text-[17px] font-semibold text-black">
                <th className="py-4 px-4 rounded-l-lg">Case ID</th>
                <th className="py-4 px-4">Animal</th>
                <th className="py-4 px-4">Reported By</th>
                <th className="py-4 px-4">Location</th>
                <th className="py-4 px-4">Assigned Rescuer</th>
                <th className="py-4 px-4">Date</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-4 rounded-r-lg">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eaf0e7] text-[16px] text-black">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#f8f6ef]/70">
                  <td className="py-5 px-4">{item.id}</td>
                  <td className="py-5 px-4">{item.animal}</td>
                  <td className="py-5 px-4">{item.reportedBy}</td>
                  <td className="py-5 px-4">{item.location}</td>
                  <td className="py-5 px-4">{item.assignedRescuer}</td>
                  <td className="py-5 px-4">{item.date}</td>
                  <td className="py-5 px-4">
                    <StatusPill status={item.status} />
                  </td>
                  <td className="py-5 px-4">
                    <button
                      type="button"
                      onClick={() => cycleStatus(item.id)}
                      title="Click to cycle status"
                      className="inline-flex h-[32px] items-center gap-3 rounded-[10px] bg-[#174638] px-4 text-[13px] font-medium text-white hover:bg-[#234b36] cursor-pointer"
                    >
                      <span>View</span>
                      <span className="text-xs">⌄</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {showAdd && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setShowAdd(false)}
        >
          <form
            onSubmit={handleAddCase}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-xl font-semibold text-[#174638]">Add New Rescue Case</h3>
            <input
              type="text"
              value={newAnimal}
              onChange={(e) => setNewAnimal(e.target.value)}
              placeholder="Animal (e.g. Cat, Dog)"
              required
              className="h-11 w-full rounded-lg border border-[#a8bda5] px-3 text-sm"
            />
            <input
              type="text"
              value={newReporter}
              onChange={(e) => setNewReporter(e.target.value)}
              placeholder="Reported By"
              required
              className="h-11 w-full rounded-lg border border-[#a8bda5] px-3 text-sm"
            />
            <input
              type="text"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              placeholder="Location"
              required
              className="h-11 w-full rounded-lg border border-[#a8bda5] px-3 text-sm"
            />
            <input
              type="text"
              value={newRescuer}
              onChange={(e) => setNewRescuer(e.target.value)}
              placeholder="Assigned Rescuer"
              required
              className="h-11 w-full rounded-lg border border-[#a8bda5] px-3 text-sm"
            />
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="flex-1 h-10 rounded-xl border border-[#174638] text-sm font-semibold text-[#174638] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 h-10 rounded-xl bg-[#174638] text-sm font-semibold text-white cursor-pointer"
              >
                Create Case
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
