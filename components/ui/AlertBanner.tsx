"use client";
import { cn } from "@/lib/utils";
import type { MotionStatus } from "@/types/sensor";

const STYLES: Partial<Record<MotionStatus, { bar: string; text: string; label: string }>> = {
  strong_vibration: {
    bar: "bg-orange-50 border-orange-300",
    text: "text-orange-800",
    label: "⚠️  Strong vibration detected!",
  },
  possible_seismic: {
    bar: "bg-red-50 border-red-300",
    text: "text-red-800",
    label: "🚨  Possible seismic activity detected!",
  },
};

export default function AlertBanner({ status, deviceId }: { status: MotionStatus; deviceId: string }) {
  const s = STYLES[status];
  if (!s) return null;
  return (
    <div className={cn("flex items-center gap-3 px-5 py-2.5 border-b text-sm font-medium", s.bar, s.text)}>
      <span>{s.label}</span>
      <span className="text-xs opacity-70">— {deviceId}</span>
    </div>
  );
}
