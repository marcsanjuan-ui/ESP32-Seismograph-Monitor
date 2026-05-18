"use client";
import { cn, statusColor, statusLabel } from "@/lib/utils";
import type { MotionStatus } from "@/types/sensor";

export default function StatusBadge({ status }: { status: MotionStatus }) {
  const c = statusColor(status);
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", c.bg, c.text, c.border)}>
      {statusLabel(status)}
    </span>
  );
}
