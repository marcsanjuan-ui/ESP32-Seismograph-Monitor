"use client";
import Link from "next/link";
import { cn, statusColor, statusLabel, vibrationMagnitude, formatTs, deviceOnlineStatus } from "@/lib/utils";
import type { SensorLog } from "@/types/sensor";

const DOT: Record<string, string> = {
  online:  "bg-green-500",
  warning: "bg-amber-400 animate-pulse",
  offline: "bg-gray-300",
};

export default function DeviceCard({ log }: { log: SensorLog }) {
  const status   = deviceOnlineStatus(log.created_at);
  const sc       = statusColor(log.motion_status);
  const magnitude = vibrationMagnitude(log).toFixed(2);

  return (
    <Link href={`/device/${log.device_id}`} className="block bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={cn("w-2.5 h-2.5 rounded-full", DOT[status])} />
          <span className="font-mono text-sm font-semibold text-gray-800">{log.device_id}</span>
        </div>
        <span className={cn("text-xs px-2 py-0.5 rounded-full border font-medium", sc.bg, sc.text, sc.border)}>
          {statusLabel(log.motion_status)}
        </span>
      </div>

      {/* Accel grid */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        {[["X", log.accel_x], ["Y", log.accel_y], ["Z", log.accel_z]].map(([axis, val]) => (
          <div key={String(axis)} className="bg-gray-50 rounded-lg p-2 text-center">
            <p className="text-[10px] text-gray-400 font-semibold uppercase">Accel {axis}</p>
            <p className="text-sm font-semibold text-gray-800">{(val as number).toFixed(2)}</p>
            <p className="text-[10px] text-gray-400">m/s²</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>Magnitude: <b className="text-gray-700">{magnitude} m/s²</b></span>
        <span>{formatTs(log.created_at)}</span>
      </div>
    </Link>
  );
}
