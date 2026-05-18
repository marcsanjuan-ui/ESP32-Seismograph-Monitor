"use client";
import {
  ComposedChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";
import { formatTs } from "@/lib/utils";
import type { SensorLog } from "@/types/sensor";

export default function SeismographChart({ logs }: { logs: SensorLog[] }) {
  // Use accel_z minus gravity baseline as the "seismic" signal
  const data = logs.map((l) => ({
    t:   formatTs(l.created_at),
    sig: +(l.accel_z - 9.81).toFixed(3),
    ax:  +l.accel_x.toFixed(3),
  }));

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm font-semibold text-gray-700">Seismograph Waveform</p>
        <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">LIVE</span>
      </div>
      <p className="text-xs text-gray-400 mb-3">Vertical displacement signal — accel Z minus gravity baseline (9.81 m/s²)</p>
      <ResponsiveContainer width="100%" height={200}>
        <ComposedChart data={data} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="2 4" stroke="#f0f0f0" />
          <XAxis dataKey="t" tick={{ fontSize: 10 }} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 10 }} />
          <Tooltip contentStyle={{ fontSize: 12 }} />
          <ReferenceLine y={0} stroke="#9ca3af" strokeWidth={1} />
          <Line
            type="monotone"
            dataKey="sig"
            name="Z signal"
            stroke="#1e3a5f"
            dot={false}
            strokeWidth={1.5}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="ax"
            name="X accel"
            stroke="#7f77dd"
            dot={false}
            strokeWidth={1}
            strokeDasharray="3 2"
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
