import type { FundingStatus } from "@/lib/mockData";

const config: Record<FundingStatus, { bg: string; text: string; dot: string }> = {
  อนุมัติ: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  รอพิจารณา: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-400" },
  ปฏิเสธ: { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-500" },
};

export default function StatusBadge({ status }: { status: FundingStatus }) {
  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${c.bg} ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {status}
    </span>
  );
}
