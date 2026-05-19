"use client";
import { formatTs, vibrationMagnitude } from "@/lib/utils";
import StatusBadge from "@/components/ui/StatusBadge";
import type { SensorLog } from "@/types/sensor";

export default function LogsTable({ logs }: { logs: SensorLog[] }) {
  if (!logs.length) {
    return <p className="text-sm text-gray-400 py-8 text-center">No records found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            {["Time", "Device", "Location", "Accel X", "Accel Y", "Accel Z", "Gyro X", "Gyro Y", "Gyro Z", "Magnitude", "Status"].map(
              (h) => (
                <th key={h} className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                  {h}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {logs.map((log, i) => (
            <tr key={log.id} className={i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
              <td className="px-3 py-2 font-mono text-gray-500 whitespace-nowrap">{formatTs(log.created_at)}</td>
              <td className="px-3 py-2 font-mono font-medium text-gray-800">{log.device_id}</td>
              <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{log.location ?? "—"}</td>
              <td className="px-3 py-2 text-right font-mono">{log.accel_x.toFixed(3)}</td>
              <td className="px-3 py-2 text-right font-mono">{log.accel_y.toFixed(3)}</td>
              <td className="px-3 py-2 text-right font-mono">{log.accel_z.toFixed(3)}</td>
              <td className="px-3 py-2 text-right font-mono">{log.gyro_x.toFixed(3)}</td>
              <td className="px-3 py-2 text-right font-mono">{log.gyro_y.toFixed(3)}</td>
              <td className="px-3 py-2 text-right font-mono">{log.gyro_z.toFixed(3)}</td>
              <td className="px-3 py-2 text-right font-mono font-semibold">{vibrationMagnitude(log).toFixed(3)}</td>
              <td className="px-3 py-2">
                <StatusBadge status={log.motion_status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
