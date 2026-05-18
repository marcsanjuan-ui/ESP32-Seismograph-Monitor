"use client";

import { useParams } from "next/navigation";
import AppShell from "@/components/ui/AppShell";
import Topbar from "@/components/ui/Topbar";
import AccelChart from "@/components/charts/AccelChart";
import GyroChart from "@/components/charts/GyroChart";
import VibrationChart from "@/components/charts/VibrationChart";
import SeismographChart from "@/components/charts/SeismographChart";
import { useRealtimeSensor } from "@/hooks/useRealtimeSensor";
import { useState } from "react";

const WINDOWS = [30, 60, 120, 300];

export default function GraphPage() {
  const { id } = useParams<{ id: string }>();
  const [window, setWindow] = useState(60);
  const { logs, loading } = useRealtimeSensor(id, window);

  return (
    <AppShell>
      <Topbar title={`Realtime Graph — ${id}`} subtitle="Full-screen sensor waveforms" live>
        <div className="flex items-center gap-1">
          {WINDOWS.map((w) => (
            <button
              key={w}
              onClick={() => setWindow(w)}
              className={`text-xs px-2.5 py-1 rounded-lg border transition-colors ${
                window === w
                  ? "bg-brand-600 text-white border-brand-600"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}
            >
              {w}pts
            </button>
          ))}
        </div>
      </Topbar>

      <div className="px-6 py-5 flex flex-col gap-4">
        {loading && <p className="text-sm text-gray-400">Loading…</p>}
        <SeismographChart logs={logs} />
        <VibrationChart logs={logs} />
        <AccelChart logs={logs} />
        <GyroChart logs={logs} />
      </div>
    </AppShell>
  );
}
