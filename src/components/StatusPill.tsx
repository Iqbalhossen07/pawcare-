interface StatusPillProps {
  status: string;
}

const STYLE_MAP: Record<string, { bg: string; dot: string }> = {
  Active: { bg: "bg-[#cdf3d0]", dot: "bg-[#22c55e]" },
  Approved: { bg: "bg-[#cdf3d0]", dot: "bg-[#22c55e]" },
  Completed: { bg: "bg-[#cdf3d0]", dot: "bg-[#22c55e]" },
  Pending: { bg: "bg-[#f4dab6]", dot: "bg-[#f59e0b]" },
  Failed: { bg: "bg-[#ffb4aa]", dot: "bg-[#ef4444]" },
  Rejected: { bg: "bg-[#ffb4aa]", dot: "bg-[#ef4444]" },
  Inactive: { bg: "bg-[#e5e7eb]", dot: "bg-[#6b7280]" },
};

export default function StatusPill({ status }: StatusPillProps) {
  const style = STYLE_MAP[status] || { bg: "bg-[#eaf0e7]", dot: "bg-[#174638]" };
  return (
    <span
      className={`inline-flex h-[28px] min-w-[106px] items-center justify-center gap-2 rounded-[10px] px-3 text-[12px] font-semibold text-black ${style.bg}`}
    >
      <span className={`size-[10px] rounded-full ${style.dot}`} />
      <span>{status}</span>
    </span>
  );
}
