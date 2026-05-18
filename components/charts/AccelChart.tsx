"use client";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { formatTs } from "@/lib/utils";
import type { SensorLog } from "@/types/sensor";

interface Props {
  logs: SensorLog[];
  title?: string;
}

export default function AccelChart({ logs, title = "Acceleration (m/s²)" }: Props) {
  const data = logs.map((l) => ({
    t:  formatTs(l.created_at),
    ax: +l.accel_x.toFixed(3),
    ay: +l.accel_y.toFixed(3),
    az: +l.accel_z.toFixed(3),
  }));

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <p className="text-sm font-semibold text-gray-700 mb-3">{title}</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="t" tick={{ fontSize: 10 }} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 10 }} />
          <Tooltip contentStyle={{ fontSize: 12 }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="ax" name="X" stroke="#7f77dd" dot={false} strokeWidth={1.5} isAnimationActive={false} />
          <Line type="monotone" dataKey="ay" name="Y" stroke="#27ae60" dot={false} strokeWidth={1.5} isAnimationActive={false} />
          <Line type="monotone" dataKey="az" name="Z" stroke="#e67e22" dot={false} strokeWidth={1.5} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
