import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  sub?: string;
  accent?: "green" | "amber" | "red" | "blue" | "default";
}

const ACCENT: Record<string, string> = {
  green:   "text-green-700",
  amber:   "text-amber-600",
  red:     "text-red-600",
  blue:    "text-brand-600",
  default: "text-gray-900",
};

export default function MetricCard({ label, value, unit, sub, accent = "default" }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 px-4 py-4">
      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
      <p className={cn("text-2xl font-semibold leading-none", ACCENT[accent])}>
        {value}
        {unit && <span className="text-sm font-normal text-gray-400 ml-1">{unit}</span>}
      </p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  );
}
