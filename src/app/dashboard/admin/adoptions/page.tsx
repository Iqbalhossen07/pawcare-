"use client";

import { useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import KpiCard from "@/components/KpiCard";
import StatusPill from "@/components/StatusPill";
import { ADMIN_NAV_ITEMS } from "@/components/AdminNav";
import { ADMIN_ADOPTIONS, type AdoptionApplication } from "@/data/mockData";

export default function AdminAdoptionManagementPage() {
  const [applications, setApplications] =
    useState<AdoptionApplication[]>(ADMIN_ADOPTIONS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = applications.filter((item) => {
    const matchSearch =
      !search.trim() ||
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.applicant.toLowerCase().includes(search.toLowerCase()) ||
      item.animal.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || item.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const cycleStatus = (id: string) => {
    const order: AdoptionApplication["status"][] = [
      "Pending",
      "Approved",
      "Completed",
      "Rejected",
    ];
    setApplications((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const idx = order.indexOf(a.status);
        return { ...a, status: order[(idx + 1) % order.length] };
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
        <KpiCard value={180} label="Total Applications" tone="sage" />
        <KpiCard value={110} label="Approved" tone="sand" />
        <KpiCard value={35} label="Pending Requests" tone="mint" />
        <KpiCard value={35} label="Rejected" tone="cream" />
      </div>

      {/* Adoption Management Table Card */}
      <section className="rounded-[16px] border border-[#a8bda5] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <img src="/assets/e3f4e.svg" alt="" className="size-[36px] mt-1" />
          <div>
            <h2 className="text-[26px] sm:text-[30px] font-semibold text-[#174638]">
              Adoption Management
            </h2>
            <p className="font-[var(--font-inter)] text-[12px] text-black">
              Review and manage animal adoption applications and requests.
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
              <option value="All">Filter by ID...</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() =>
              setApplications((prev) => [
                {
                  id: `AD-00${prev.length + 1}`,
                  animal: "Dog",
                  applicant: "Tasnim",
                  location: "Dhaka",
                  date: "05 Dec 2026",
                  status: "Pending",
                },
                ...prev,
              ])
            }
            className="inline-flex h-[38px] items-center gap-2 rounded-[10px] bg-[#c6a15b] px-5 text-[12px] font-semibold text-white hover:bg-[#b58e48] cursor-pointer"
          >
            <img src="/assets/1b8c4.svg" alt="" className="size-[14px]" />
            <span>Add New Case</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left border-collapse">
            <thead>
              <tr className="bg-[#f5f1e6] text-[17px] font-semibold text-black">
                <th className="py-4 px-4 rounded-l-lg">Request ID</th>
                <th className="py-4 px-4">Animal</th>
                <th className="py-4 px-4">Applicant</th>
                <th className="py-4 px-4">Location</th>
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
                  <td className="py-5 px-4">{item.applicant}</td>
                  <td className="py-5 px-4">{item.location}</td>
                  <td className="py-5 px-4">{item.date}</td>
                  <td className="py-5 px-4">
                    <StatusPill status={item.status} />
                  </td>
                  <td className="py-5 px-4">
                    <button
                      type="button"
                      onClick={() => cycleStatus(item.id)}
                      title="Click to update application status"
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
    </DashboardShell>
  );
}
