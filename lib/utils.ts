import type { MotionStatus, SensorLog } from "@/types/sensor";
import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function vibrationMagnitude(log: SensorLog): number {
  return Math.sqrt(log.accel_x ** 2 + log.accel_y ** 2 + log.accel_z ** 2);
}

export function statusLabel(status: MotionStatus): string {
  return {
    normal: "Normal",
    mild_vibration: "Mild vibration",
    strong_vibration: "Strong vibration",
    possible_seismic: "Possible seismic",
  }[status];
}

export function statusColor(status: MotionStatus) {
  return {
    normal:          { bg: "bg-green-100",  text: "text-green-800",  border: "border-green-300" },
    mild_vibration:  { bg: "bg-amber-100",  text: "text-amber-800",  border: "border-amber-300" },
    strong_vibration:{ bg: "bg-orange-100", text: "text-orange-800", border: "border-orange-300" },
    possible_seismic:{ bg: "bg-red-100",    text: "text-red-800",    border: "border-red-300"   },
  }[status];
}

export function deviceOnlineStatus(lastSeen: string | null) {
  if (!lastSeen) return "offline";
  const diffSec = (Date.now() - new Date(lastSeen).getTime()) / 1000;
  if (diffSec < 15)  return "online";
  if (diffSec < 60)  return "warning";
  return "offline";
}

export function formatTs(ts: string) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
