"use client";

import { useParams } from "next/navigation";
import AppShell from "@/components/ui/AppShell";
import Topbar from "@/components/ui/Topbar";
import MetricCard from "@/components/ui/MetricCard";
import StatusBadge from "@/components/ui/StatusBadge";
import AlertBanner from "@/components/ui/AlertBanner";
import AccelChart from "@/components/charts/AccelChart";
import GyroChart from "@/components/charts/GyroChart";
import VibrationChart from "@/components/charts/VibrationChart";
import SeismographChart from "@/components/charts/SeismographChart";
import { useRealtimeSensor } from "@/hooks/useRealtimeSensor";
import { vibrationMagnitude, formatTs } from "@/lib/utils";
import Link from "next/link";

export default function DevicePage() {
  const { id } = useParams<{ id: string }>();
  const { logs, latest, loading } = useRealtimeSensor(id, 80);

  return (
    <AppShell>
      <Topbar
        title={id}
        subtitle="Device monitor — live sensor readings"
        live
      >
        <Link
          href={`/graph/${id}`}
          className="text-xs px-3 py-1.5 bg-brand-600 text-white rounded-lg hover:bg-brand-800 transition-colors"
        >
          Full graph →
        </Link>
      </Topbar>

      {latest && (
        (latest.motion_status === "strong_vibration" || latest.motion_status === "possible_seismic") &&
        <AlertBanner status={latest.motion_status} deviceId={id} />
      )}

      <div className="px-6 py-5 flex flex-col gap-5">
        {loading && <p className="text-sm text-gray-400">Loading…</p>}

        {latest && (
          <>
            {/* Status row */}
            <div className="flex items-center gap-3">
              <StatusBadge status={latest.motion_status} />
              <span className="text-xs text-gray-400">Last update: {formatTs(latest.created_at)}</span>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <MetricCard label="Accel X" value={latest.accel_x.toFixed(3)} unit="m/s²" accent="blue" />
              <MetricCard label="Accel Y" value={latest.accel_y.toFixed(3)} unit="m/s²" accent="blue" />
              <MetricCard label="Accel Z" value={latest.accel_z.toFixed(3)} unit="m/s²" accent="blue" />
              <MetricCard
                label="Magnitude"
                value={vibrationMagnitude(latest).toFixed(3)}
                unit="m/s²"
                accent={
                  latest.motion_status === "possible_seismic" ? "red" :
                  latest.motion_status === "strong_vibration" ? "amber" : "green"
                }
              />
              <MetricCard label="Gyro X" value={latest.gyro_x.toFixed(3)} unit="rad/s" />
              <MetricCard label="Gyro Y" value={latest.gyro_y.toFixed(3)} unit="rad/s" />
              <MetricCard label="Gyro Z" value={latest.gyro_z.toFixed(3)} unit="rad/s" />
              <MetricCard label="Vibration level" value={latest.vibration_level.toFixed(4)} sub={latest.motion_status.replace(/_/g, " ")} />
            </div>
          </>
        )}

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AccelChart logs={logs} />
          <GyroChart logs={logs} />
        </div>
        <VibrationChart logs={logs} />
        <SeismographChart logs={logs} />
      </div>
    </AppShell>
  );
}
