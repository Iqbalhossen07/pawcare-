interface KpiCardProps {
  value: string | number;
  label: string;
  tone: "sage" | "sand" | "mint" | "cream";
  onClick?: () => void;
}

const TONE_CLASSES: Record<KpiCardProps["tone"], string> = {
  sage: "bg-[#eaf0e7]",
  sand: "bg-[#f8eed9]",
  mint: "bg-[#e2ede5]",
  cream: "bg-[#f5ead8]",
};

export default function KpiCard({ value, label, tone, onClick }: KpiCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative w-full h-[117px] rounded-[16px] ${TONE_CLASSES[tone]} px-5 py-4 text-center flex flex-col items-center justify-center shadow-xs hover:brightness-97 transition-all cursor-pointer`}
    >
      <img
        src="/assets/79681.svg"
        alt=""
        className="absolute right-4 top-4 size-[22px]"
      />
      <p className="text-[30px] font-semibold text-[#174638] leading-tight">
        {value}
      </p>
      <p className="mt-1 text-[15px] sm:text-[16px] text-black">{label}</p>
    </button>
  );
}
