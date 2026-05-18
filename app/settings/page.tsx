"use client";

import { useState } from "react";
import AppShell from "@/components/ui/AppShell";
import Topbar from "@/components/ui/Topbar";

interface ThresholdConfig {
  mild: number;
  strong: number;
  seismic: number;
  pollInterval: number;
}

const DEFAULTS: ThresholdConfig = {
  mild:         10.5,
  strong:       11.5,
  seismic:      13.0,
  pollInterval: 2,
};

export default function SettingsPage() {
  const [cfg, setCfg] = useState<ThresholdConfig>(DEFAULTS);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // In a real app, persist to localStorage or Supabase user_settings table
    localStorage.setItem("esp32_monitor_cfg", JSON.stringify(cfg));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Field = ({
    label, desc, field, unit,
  }: { label: string; desc: string; field: keyof ThresholdConfig; unit: string }) => (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
      <div>
        <p className="text-sm font-medium text-gray-800">{label}</p>
        <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          step="0.1"
          value={cfg[field]}
          onChange={(e) => setCfg((c) => ({ ...c, [field]: parseFloat(e.target.value) }))}
          className="w-24 text-sm text-right border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-400"
        />
        <span className="text-xs text-gray-400 w-8">{unit}</span>
      </div>
    </div>
  );

  return (
    <AppShell>
      <Topbar title="Settings" subtitle="Alert thresholds and system configuration" />

      <div className="px-6 py-5 flex flex-col gap-5 max-w-2xl">
        {/* Thresholds */}
        <div className="bg-white rounded-xl border border-gray-200 px-5 py-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest pt-3 pb-2">
            Vibration thresholds
          </p>
          <Field label="Mild vibration threshold"   desc="Magnitude above this triggers mild_vibration status."   field="mild"   unit="m/s²" />
          <Field label="Strong vibration threshold" desc="Magnitude above this triggers strong_vibration status." field="strong" unit="m/s²" />
          <Field label="Seismic threshold"          desc="Magnitude above this triggers possible_seismic status." field="seismic" unit="m/s²" />
          <Field label="Poll interval"              desc="How often the ESP32 sends data (reference only)."        field="pollInterval" unit="sec" />
        </div>

        {/* Supabase info */}
        <div className="bg-white rounded-xl border border-gray-200 px-5 py-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Connection
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Supabase URL</span>
              <span className="font-mono text-xs text-gray-700 truncate max-w-xs">
                {process.env.NEXT_PUBLIC_SUPABASE_URL ?? "Not configured"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Realtime</span>
              <span className="text-green-600 font-medium text-xs">Enabled</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Table</span>
              <span className="font-mono text-xs text-gray-700">sensor_logs</span>
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            className="px-5 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-800 transition-colors"
          >
            Save settings
          </button>
          {saved && <span className="text-sm text-green-600 font-medium">✓ Saved</span>}
          <button
            onClick={() => setCfg(DEFAULTS)}
            className="px-4 py-2 text-sm text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            Reset defaults
          </button>
        </div>
      </div>
    </AppShell>
  );
}
