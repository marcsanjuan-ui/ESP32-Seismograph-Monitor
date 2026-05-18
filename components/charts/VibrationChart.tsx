"use client";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer,
} from "recharts";
import { formatTs, vibrationMagnitude } from "@/lib/utils";
import type { SensorLog } from "@/types/sensor";

export default function VibrationChart({ logs }: { logs: SensorLog[] }) {
  const data = logs.map((l) => ({
    t:   formatTs(l.created_at),
    mag: +vibrationMagnitude(l).toFixed(3),
    vib: +l.vibration_level.toFixed(3),
  }));

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <p className="text-sm font-semibold text-gray-700 mb-1">Vibration Magnitude (m/s²)</p>
      <p className="text-xs text-gray-400 mb-3">Dashed lines show mild (10.5) and strong (11.5) thresholds</p>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="vibGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#7f77dd" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7f77dd" stopOpacity={0}   />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="t" tick={{ fontSize: 10 }} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 10 }} domain={["auto", "auto"]} />
          <Tooltip contentStyle={{ fontSize: 12 }} />
          <ReferenceLine y={10.5} stroke="#f59e0b" strokeDasharray="4 3" label={{ value: "Mild", fontSize: 10, fill: "#f59e0b" }} />
          <ReferenceLine y={11.5} stroke="#ef4444" strokeDasharray="4 3" label={{ value: "Strong", fontSize: 10, fill: "#ef4444" }} />
          <Area
            type="monotone"
            dataKey="mag"
            name="Magnitude"
            stroke="#7f77dd"
            fill="url(#vibGrad)"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
