"use client";

import AppShell from "@/components/ui/AppShell";
import Topbar from "@/components/ui/Topbar";
import DeviceCard from "@/components/ui/DeviceCard";
import MetricCard from "@/components/ui/MetricCard";
import VibrationChart from "@/components/charts/VibrationChart";
import AlertBanner from "@/components/ui/AlertBanner";
import { useDevices } from "@/hooks/useDevices";
import { useRealtimeSensor } from "@/hooks/useRealtimeSensor";
import { vibrationMagnitude } from "@/lib/utils";

// Sub-component: pulls realtime data for first device and shows summary charts
function SummarySection({ deviceId }: { deviceId: string }) {
  const { logs, latest } = useRealtimeSensor(deviceId, 60);

  return (
    <>
      {latest && (
        (latest.motion_status === "strong_vibration" || latest.motion_status === "possible_seismic") && (
          <AlertBanner status={latest.motion_status} deviceId={deviceId} />
        )
      )}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-6 pt-5">
        <MetricCard
          label="Accel X"
          value={latest?.accel_x.toFixed(2) ?? "—"}
          unit="m/s²"
          accent="blue"
        />
        <MetricCard
          label="Accel Z"
          value={latest?.accel_z.toFixed(2) ?? "—"}
          unit="m/s²"
          accent="blue"
        />
        <MetricCard
          label="Magnitude"
          value={latest ? vibrationMagnitude(latest).toFixed(2) : "—"}
          unit="m/s²"
          accent={
            latest?.motion_status === "possible_seismic" ? "red" :
            latest?.motion_status === "strong_vibration" ? "amber" : "green"
          }
        />
        <MetricCard
          label="Vibration level"
          value={latest?.vibration_level.toFixed(3) ?? "—"}
          sub={latest?.motion_status.replace("_", " ") ?? ""}
        />
      </div>
      <div className="px-6 pt-4">
        <VibrationChart logs={logs} />
      </div>
    </>
  );
}

export default function DashboardPage() {
  const { devices, loading } = useDevices();

  const onlineCount = devices.filter((d) => d.status === "online").length;

  return (
    <AppShell>
      <Topbar title="Dashboard" subtitle="All devices overview" live>
        <span className="text-xs text-gray-500">
          {onlineCount}/{devices.length} online
        </span>
      </Topbar>

      {/* Summary metrics + chart for first device */}
      {devices[0]?.latestLog && (
        <SummarySection deviceId={devices[0].id} />
      )}

      {/* Device cards */}
      <div className="px-6 pt-6 pb-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
          All Devices
        </p>

        {loading && (
          <p className="text-sm text-gray-400">Loading devices…</p>
        )}

        {!loading && devices.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-2">📡</p>
            <p className="text-sm">No devices found. Make sure your ESP32 is sending data.</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {devices.map((d) =>
            d.latestLog ? <DeviceCard key={d.id} log={d.latestLog} /> : null
          )}
        </div>
      </div>
    </AppShell>
  );
}
