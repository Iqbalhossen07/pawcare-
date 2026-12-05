"use client";

import { useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import KpiCard from "@/components/KpiCard";
import StatusPill from "@/components/StatusPill";
import { ADMIN_NAV_ITEMS } from "@/components/AdminNav";
import { ADMIN_USERS, type AdminUser } from "@/data/mockData";

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<AdminUser[]>(ADMIN_USERS);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);

  const filtered = users.filter((u) => {
    const matchesSearch =
      !search.trim() ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "All" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" }
          : u
      )
    );
    setSelectedUser((prev) =>
      prev && prev.id === id
        ? { ...prev, status: prev.status === "Active" ? "Inactive" : "Active" }
        : prev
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
        <KpiCard value={300} label="Total Users" tone="sage" />
        <KpiCard value={120} label="Total Rescue Cases" tone="sand" />
        <KpiCard value={35} label="Adoption Requests" tone="mint" />
        <KpiCard value="৳85,000" label="Total Donations" tone="cream" />
      </div>

      {/* User Management Table Card */}
      <section
        id="users"
        className="rounded-[16px] border border-[#a8bda5] bg-white p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start gap-3">
          <img src="/assets/e3f4e.svg" alt="" className="size-[36px] mt-1" />
          <div>
            <h2 className="text-[26px] sm:text-[30px] font-semibold text-[#174638]">
              User Management
            </h2>
            <p className="font-[var(--font-inter)] text-[12px] text-black">
              Manage registered users and staff members across the AnimalCare platform.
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
                placeholder="Search users by name or email..."
                className="w-full text-[12px] text-black outline-none placeholder:text-[#6b7280]"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="h-[38px] rounded-[10px] border border-[#a8bda5] bg-white px-3 text-[12px] text-black outline-none cursor-pointer"
            >
              <option value="All">Filter by Role...</option>
              <option value="General User">General User</option>
              <option value="Rescuer">Rescuer</option>
              <option value="Veterinarian">Veterinarian</option>
              <option value="Volunteer">Volunteer</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setRoleFilter("All")}
            className="inline-flex h-[38px] items-center gap-2 rounded-[10px] bg-[#c6a15b] px-5 text-[12px] font-semibold text-white hover:bg-[#b58e48] cursor-pointer"
          >
            <img src="/assets/1b8c4.svg" alt="" className="size-[14px]" />
            <span>{roleFilter === "All" ? "All Roles" : `Role: ${roleFilter}`}</span>
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead>
              <tr className="bg-[#f5f1e6] text-[18px] font-semibold text-black">
                <th className="py-4 px-5 rounded-l-lg">User Name</th>
                <th className="py-4 px-5">Email</th>
                <th className="py-4 px-5">Role</th>
                <th className="py-4 px-5">Status</th>
                <th className="py-4 px-5 rounded-r-lg">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eaf0e7] text-[17px] text-black">
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-[#f8f6ef]/70">
                  <td className="py-5 px-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-8 items-center justify-center rounded-full border border-[#174638]/30 bg-[#eaf0e7]">
                        <img src="/assets/4c1b8.svg" alt="" className="size-4" />
                      </span>
                      <span>{user.name}</span>
                    </div>
                  </td>
                  <td className="py-5 px-5">{user.email}</td>
                  <td className="py-5 px-5">{user.role}</td>
                  <td className="py-5 px-5">
                    <StatusPill status={user.status} />
                  </td>
                  <td className="py-5 px-5">
                    <button
                      type="button"
                      onClick={() => setSelectedUser(user)}
                      className="inline-flex h-[34px] items-center gap-3 rounded-[10px] bg-[#174638] px-5 text-[14px] font-medium text-white hover:bg-[#234b36] cursor-pointer"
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

        <div className="flex items-center justify-between pt-2 text-sm text-black">
          <span>Showing 1-{filtered.length} of 300 users</span>
          <span className="tracking-widest font-bold text-[#174638]">••••</span>
        </div>
      </section>

      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-semibold text-[#174638]">
              {selectedUser.name}
            </h3>
            <div className="space-y-1 text-sm text-[#555]">
              <p>Email: {selectedUser.email}</p>
              <p>Role: {selectedUser.role}</p>
              <p>Status: {selectedUser.status}</p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => toggleStatus(selectedUser.id)}
                className="flex-1 h-10 rounded-xl border border-[#174638] text-sm font-semibold text-[#174638] hover:bg-[#eaf0e7] cursor-pointer"
              >
                Toggle Status
              </button>
              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                className="flex-1 h-10 rounded-xl bg-[#174638] text-sm font-semibold text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
