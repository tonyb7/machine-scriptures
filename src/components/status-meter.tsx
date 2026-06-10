import type { VerseStatus } from "@/lib/types";

const meterStyles: Record<VerseStatus, string> = {
  approved: "bg-emerald-500",
  reviewed: "bg-teal-500",
  draft: "bg-amber-500",
  pending: "bg-slate-300"
};

const order: VerseStatus[] = ["approved", "reviewed", "draft", "pending"];

export function StatusMeter({
  coverage,
  total
}: {
  coverage: Record<VerseStatus, number>;
  total: number;
}) {
  return (
    <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
      {order.map((status) => {
        const width = total > 0 ? (coverage[status] / total) * 100 : 0;

        return <span className={meterStyles[status]} key={status} style={{ width: `${width}%` }} />;
      })}
    </div>
  );
}
