"use client";

import { useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import KpiCard from "@/components/KpiCard";
import StatusPill from "@/components/StatusPill";
import { ADMIN_NAV_ITEMS } from "@/components/AdminNav";
import { ADMIN_DONATIONS, type DonationRecord } from "@/data/mockData";

export default function AdminDonationManagementPage() {
  const [donations, setDonations] = useState<DonationRecord[]>(ADMIN_DONATIONS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState("৳1,000");

  const filtered = donations.filter((d) => {
    const matchSearch =
      !search.trim() ||
      d.id.toLowerCase().includes(search.toLowerCase()) ||
      d.donor.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || d.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleAddDonation = (e: React.FormEvent) => {
    e.preventDefault();
    setDonations((prev) => [
      {
        id: `DN-00${prev.length + 1}`,
        donor: donorName || "Anonymous",
        amount: amount.startsWith("৳") ? amount : `৳${amount}`,
        location: "Dhaka",
        date: "05 Dec 2026",
        status: "Completed",
      },
      ...prev,
    ]);
    setShowAdd(false);
    setDonorName("");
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
        <KpiCard value="৳85,000" label="Total Donations" tone="sage" />
        <KpiCard value={320} label="Total Donors" tone="sand" />
        <KpiCard value="৳18,500" label="This Month" tone="mint" />
        <KpiCard value={12} label="Awaiting verification" tone="cream" />
      </div>

      {/* Donation Management Table Card (Node 210:2062) */}
      <section className="rounded-[16px] border border-[#a8bda5] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <img src="/assets/e3f4e.svg" alt="" className="size-[36px] mt-1" />
          <div>
            <h2 className="text-[26px] sm:text-[30px] font-semibold text-[#174638]">
              Donation Management
            </h2>
            <p className="font-[var(--font-inter)] text-[12px] text-black">
              Monitor donations, track contributions, and manage donation records.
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
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="inline-flex h-[38px] items-center gap-2 rounded-[10px] bg-[#c6a15b] px-5 text-[12px] font-semibold text-white hover:bg-[#b58e48] cursor-pointer"
          >
            <img src="/assets/1b8c4.svg" alt="" className="size-[14px]" />
            <span>Add Donation</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left border-collapse">
            <thead>
              <tr className="bg-[#f5f1e6] text-[18px] font-semibold text-black">
                <th className="py-4 px-5 rounded-l-lg">ID</th>
                <th className="py-4 px-5">Donor</th>
                <th className="py-4 px-5">Amount</th>
                <th className="py-4 px-5">Location</th>
                <th className="py-4 px-5">Date</th>
                <th className="py-4 px-5 rounded-r-lg">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eaf0e7] text-[17px] text-black">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#f8f6ef]/70">
                  <td className="py-5 px-5">{item.id}</td>
                  <td className="py-5 px-5">{item.donor}</td>
                  <td className="py-5 px-5">{item.amount}</td>
                  <td className="py-5 px-5">{item.location}</td>
                  <td className="py-5 px-5">{item.date}</td>
                  <td className="py-5 px-5">
                    <StatusPill status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center pt-2">
          <img src="/assets/8d5c3.svg" alt="" className="size-[28px]" />
        </div>
      </section>

      {showAdd && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setShowAdd(false)}
        >
          <form
            onSubmit={handleAddDonation}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-xl font-semibold text-[#174638]">
              Record New Donation
            </h3>
            <input
              type="text"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder="Donor Name"
              required
              className="h-11 w-full rounded-lg border border-[#a8bda5] px-3 text-sm"
            />
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount (e.g. ৳1,000)"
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
                Save Record
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
