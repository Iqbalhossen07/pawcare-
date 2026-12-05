"use client";

import { useState } from "react";
import DashboardShell, { type SidebarNavItem } from "@/components/DashboardShell";
import KpiCard from "@/components/KpiCard";
import { VOLUNTEER_TASKS, type VolunteerTask } from "@/data/mockData";

const VOLUNTEER_NAV: SidebarNavItem[] = [
  { key: "overview", label: "Overview", icon: "/assets/09355.svg" },
  { key: "available", label: "Available Tasks", icon: "/assets/47d11.svg" },
  { key: "assigned", label: "My Assigned Tasks", icon: "/assets/ea480.svg" },
  { key: "progress", label: "Task Progress", icon: "/assets/42ad8.svg" },
  { key: "notifications", label: "Notifications", icon: "/assets/e04ab.svg" },
  { key: "settings", label: "Settings", icon: "/assets/ac294.svg" },
  { key: "profile", label: "My Profile", icon: "/assets/53185.svg" },
];

export default function VolunteerDashboard() {
  const [activeKey, setActiveKey] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [tasks, setTasks] = useState<VolunteerTask[]>(VOLUNTEER_TASKS);
  const [selectedTaskId, setSelectedTaskId] = useState("VT-002");
  const [statusInput, setStatusInput] = useState<VolunteerTask["status"]>("In Progress");
  const [activityNotes, setActivityNotes] = useState("");
  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const [detailTask, setDetailTask] = useState<VolunteerTask | null>(null);
  const [toast, setToast] = useState("");

  const activeTask = tasks.find((t) => t.id === selectedTaskId) || tasks[1];

  const filteredTasks = tasks.filter(
    (t) =>
      !searchQuery.trim() ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApply = (id: string, title: string) => {
    if (!appliedIds.includes(id)) {
      setAppliedIds((prev) => [...prev, id]);
    }
    setToast(`Applied for "${title}"!`);
    setTimeout(() => setToast(""), 3000);
  };

  const handleUpdateProgress = (e: React.FormEvent) => {
    e.preventDefault();
    const progressValue =
      statusInput === "Completed" ? 100 : statusInput === "In Progress" ? 50 : 25;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === activeTask.id
          ? {
              ...t,
              status: statusInput,
              progress: progressValue,
              details: activityNotes.trim() || t.details,
            }
          : t
      )
    );
    setToast(`Updated ${activeTask.id} to ${statusInput}`);
    setActivityNotes("");
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <DashboardShell
      userName="Jeon Jungkook"
      roleLabel="Volunteer"
      navItems={VOLUNTEER_NAV}
      activeKey={activeKey}
      onSelectKey={setActiveKey}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div>
        <h1 className="text-[30px] sm:text-[36px] font-semibold text-[#174638]">
          Volunteer Dashboard
        </h1>
        <p className="mt-1 font-[var(--font-inter)] text-[18px] text-[#6b7280]">
          Support animal rescue and rehabilitation through your volunteer activities.
        </p>
      </div>

      {toast && (
        <div className="rounded-xl bg-[#cdf3d0] px-4 py-2.5 text-sm font-semibold text-[#174638]">
          {toast}
        </div>
      )}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <KpiCard value={3} label="Available Tasks" tone="sage" />
        <KpiCard value={1} label="My Assigned Tasks" tone="sand" />
        <KpiCard
          value={tasks.filter((t) => t.status === "Completed").length}
          label="Completed Tasks"
          tone="mint"
        />
        <KpiCard value={1} label="Volunteer Hours" tone="cream" />
      </div>

      {/* 3 Columns matching Figma */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Available Volunteer Tasks */}
        <section className="lg:col-span-4 rounded-[16px] bg-white p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[21px] font-semibold text-black">
                Available Volunteer Tasks
              </h2>
              <span className="flex items-center gap-1 text-[15px] text-black">
                View all <img src="/assets/79681.svg" alt="" className="size-[18px]" />
              </span>
            </div>

            <div className="space-y-3">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 rounded-[12px] border border-[#eaf0e7] p-2.5"
                >
                  <img
                    src={task.image}
                    alt={task.title}
                    className="h-[84px] w-[125px] shrink-0 rounded-[12px] object-cover"
                  />
                  <div className="min-w-0 space-y-1">
                    <p className="text-[14px] font-medium text-black truncate">
                      {task.title}
                    </p>
                    <p className="flex items-center gap-1 text-[13px] text-[#6b7280]">
                      <img src="/assets/3eecb.svg" alt="" className="size-[15px]" />
                      <span>{task.location}</span>
                    </p>
                    <p className="text-[11px] text-black">Date: {task.date}</p>
                    <p className="text-[11px] text-black">
                      Volunteers Needed: {task.volunteersNeeded}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleApply(tasks[0].id, tasks[0].title)}
            className="h-[36px] w-full rounded-[16px] bg-[#174638] text-[15px] font-semibold text-white hover:bg-[#234b36] cursor-pointer"
          >
            {appliedIds.includes(tasks[0].id) ? "Applied ✓" : "Apply Now"}
          </button>
        </section>

        {/* My Assigned Tasks */}
        <section className="lg:col-span-4 rounded-[16px] bg-white p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[21px] font-semibold text-black">
                My Assigned Tasks
              </h2>
              <span className="flex items-center gap-1 text-[15px] text-black">
                View all <img src="/assets/79681.svg" alt="" className="size-[18px]" />
              </span>
            </div>

            <div className="space-y-3">
              {filteredTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => {
                    setSelectedTaskId(task.id);
                    setStatusInput(task.status);
                  }}
                  className={`flex w-full items-center gap-3 rounded-[12px] border p-2.5 text-left transition-colors cursor-pointer ${
                    activeTask.id === task.id
                      ? "border-[#174638] bg-[#eaf0e7]/40"
                      : "border-[#eaf0e7] hover:bg-[#f8f6ef]"
                  }`}
                >
                  <img
                    src={task.image}
                    alt={task.title}
                    className="h-[84px] w-[125px] shrink-0 rounded-[12px] object-cover"
                  />
                  <div className="min-w-0 space-y-1">
                    <p className="text-[14px] font-medium text-black truncate">
                      {task.title}
                    </p>
                    <p className="flex items-center gap-1 text-[13px] text-[#6b7280]">
                      <img src="/assets/3eecb.svg" alt="" className="size-[15px]" />
                      <span>{task.location}</span>
                    </p>
                    <p className="text-[11px] text-black">Date: {task.date}</p>
                    <p className="text-[11px] font-medium text-[#174638]">
                      {task.status}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDetailTask(activeTask)}
            className="h-[36px] w-full rounded-[16px] bg-[#174638] text-[15px] font-semibold text-white hover:bg-[#234b36] cursor-pointer"
          >
            View Details
          </button>
        </section>

        {/* Task Progress */}
        <section className="lg:col-span-4 rounded-[16px] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[21px] font-semibold text-black">Task Progress</h2>
            <span className="flex items-center gap-1 text-[15px] text-black">
              View all <img src="/assets/79681.svg" alt="" className="size-[18px]" />
            </span>
          </div>

          <div className="space-y-2 border-b border-[#eaf0e7] pb-4">
            <p className="text-[14px] font-semibold text-black">
              Task ID: {activeTask.id}
            </p>
            <p className="text-[13px] text-[#555]">{activeTask.title}</p>
            <span className="inline-block rounded-full bg-[#dff5d4] px-3 py-0.5 text-xs font-medium text-[#174638]">
              {activeTask.status}
            </span>

            <div className="pt-2 space-y-1">
              <div className="flex justify-between text-[11px] text-[#6b7280]">
                <span>Started</span>
                <span>Completed</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#e5e7eb] overflow-hidden">
                <div
                  className="h-full bg-[#174638] transition-all"
                  style={{ width: `${activeTask.progress}%` }}
                />
              </div>
              <p className="text-[11px] text-black">
                {activeTask.progress}% Completed
              </p>
            </div>
          </div>

          <form onSubmit={handleUpdateProgress} className="space-y-3">
            <h3 className="text-[14px] font-semibold text-black">
              Update Task Status
            </h3>

            <div>
              <label className="block text-[12px] text-[#6b7280] mb-1">
                Select Status
              </label>
              <select
                value={statusInput}
                onChange={(e) => setStatusInput(e.target.value as VolunteerTask["status"])}
                className="h-[38px] w-full rounded-[10px] border border-[#a8bda5] px-3 text-[13px] text-black outline-none"
              >
                <option value="Assigned">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-[12px] text-[#6b7280] mb-1">
                Activity Notes
              </label>
              <input
                type="text"
                value={activityNotes}
                onChange={(e) => setActivityNotes(e.target.value)}
                placeholder="Describe your completed activities..."
                className="h-[38px] w-full rounded-[10px] border border-[#a8bda5] px-3 text-[13px] text-black outline-none"
              />
            </div>

            <button
              type="submit"
              className="h-[40px] w-full rounded-[16px] bg-[#174638] text-[15px] font-semibold text-white hover:bg-[#234b36] cursor-pointer"
            >
              Update Status
            </button>
          </form>
        </section>
      </div>

      {/* Task Details Modal */}
      {detailTask && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setDetailTask(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={detailTask.image}
              alt={detailTask.title}
              className="h-44 w-full rounded-xl object-cover"
            />
            <h3 className="text-xl font-semibold text-[#174638]">
              {detailTask.id} — {detailTask.title}
            </h3>
            <p className="text-sm text-[#555]">{detailTask.details}</p>
            <p className="text-xs text-[#6b7280]">
              Location: {detailTask.location} • Date: {detailTask.date} • Status:{" "}
              {detailTask.status}
            </p>
            <button
              type="button"
              onClick={() => setDetailTask(null)}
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
