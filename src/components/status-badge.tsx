import { CheckCircle2, CircleDot, Clock, Pencil } from "lucide-react";
import type { VerseStatus } from "@/lib/types";

const statusStyles: Record<VerseStatus, string> = {
  pending: "border-slateLine bg-cloud text-slate-600",
  draft: "border-amber-200 bg-amber-50 text-ember",
  reviewed: "border-teal-200 bg-teal-50 text-signal",
  approved: "border-emerald-200 bg-emerald-50 text-emerald-700"
};

const statusIcons = {
  pending: Clock,
  draft: Pencil,
  reviewed: CircleDot,
  approved: CheckCircle2
};

export function StatusBadge({ status }: { status: VerseStatus }) {
  const Icon = statusIcons[status];

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs ${statusStyles[status]}`}>
      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
      {status}
    </span>
  );
}
