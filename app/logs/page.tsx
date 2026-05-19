"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/ui/AppShell";
import Topbar from "@/components/ui/Topbar";
import LogsTable from "@/components/ui/LogsTable";
import { fetchLogsPage, fetchAllDeviceIds, fetchLogsForExport } from "@/lib/supabase";
import type { SensorLog } from "@/types/sensor";
import * as XLSX from "xlsx";

const PAGE_SIZE = 50;

const LOCATIONS = [
  "Building A - Floor 1", "Building A - Floor 2", "Building A - Floor 3",
  "Building B - Floor 1", "Building B - Floor 2",
  "Factory Floor - Zone 1", "Factory Floor - Zone 2", "Factory Floor - Zone 3",
  "Storage Room", "Server Room",
];

const STATUSES = ["normal", "mild_vibration", "strong_vibration", "possible_seismic"];

// ── Export Modal ──────────────────────────────────────────────────────────────
function ExportModal({
  deviceIds,
  onClose,
}: {
  deviceIds: string[];
  onClose: () => void;
}) {
  const [device,   setDevice]   = useState("");
  const [location, setLocation] = useState("");
  const [status,   setStatus]   = useState("");
  const [from,     setFrom]     = useState("");
  const [to,       setTo]       = useState("");
  const [format,   setFormat]   = useState<"csv" | "xlsx">("csv");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  async function handleExport() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchLogsForExport({
        device:   device   || null,
        location: location || null,
        status:   status   || null,
        from:     from     || null,
        to:       to       || null,
      });

      if (!data.length) { setError("No records match the selected filters."); return; }

      const rows = data.map((log) => ({
        Time:      log.created_at,
        Device:    log.device_id,
        Location:  log.location ?? "",
        "Accel X": log.accel_x,
        "Accel Y": log.accel_y,
        "Accel Z": log.accel_z,
        "Gyro X":  log.gyro_x,
        "Gyro Y":  log.gyro_y,
        "Gyro Z":  log.gyro_z,
        Magnitude: log.vibration_level,
        Status:    log.motion_status,
      }));

      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Logs");

      const filename = `sensor-logs-${Date.now()}`;
      if (format === "xlsx") {
        XLSX.writeFile(wb, `${filename}.xlsx`);
      } else {
        XLSX.writeFile(wb, `${filename}.csv`, { bookType: "csv" });
      }
      onClose();
    } catch (e) {
      setError("Export failed. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 p-6 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-800">Export Logs</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-lg leading-none">✕</button>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-gray-500">Device</span>
            <select value={device} onChange={(e) => setDevice(e.target.value)}
              className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-700 bg-white">
              <option value="">All devices</option>
              {deviceIds.map((id) => <option key={id} value={id}>{id}</option>)}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-gray-500">Location</span>
            <select value={location} onChange={(e) => setLocation(e.target.value)}
              className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-700 bg-white">
              <option value="">All locations</option>
              {LOCATIONS.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-gray-500">Status</span>
            <select value={status} onChange={(e) => setStatus(e.target.value)}
              className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-700 bg-white">
              <option value="">All statuses</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>

          <div className="flex gap-3">
            <label className="flex flex-col gap-1 flex-1">
              <span className="text-xs font-medium text-gray-500">From</span>
              <input type="datetime-local" value={from} onChange={(e) => setFrom(e.target.value)}
                className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-700 bg-white" />
            </label>
            <label className="flex flex-col gap-1 flex-1">
              <span className="text-xs font-medium text-gray-500">To</span>
              <input type="datetime-local" value={to} onChange={(e) => setTo(e.target.value)}
                className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-700 bg-white" />
            </label>
          </div>
        </div>

        {/* Format toggle */}
        <div className="flex gap-2">
          {(["csv", "xlsx"] as const).map((f) => (
            <button key={f} onClick={() => setFormat(f)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                format === f
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}>
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        {error && <p className="text-xs text-red-500">{error}</p>}

        {/* Actions */}
        <div className="flex gap-2">
          <button onClick={onClose}
            className="flex-1 py-2 rounded-lg text-xs font-medium border border-gray-200 text-gray-600 hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={handleExport} disabled={loading}
            className="flex-1 py-2 rounded-lg text-xs font-medium bg-gray-900 text-white hover:bg-gray-700 disabled:opacity-50">
            {loading ? "Exporting…" : `Export ${format.toUpperCase()}`}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function LogsPage() {
  const [logs, setLogs]               = useState<SensorLog[]>([]);
  const [total, setTotal]             = useState(0);
  const [page, setPage]               = useState(0);
  const [deviceFilter, setDevice]     = useState<string>("");
  const [locationFilter, setLocation] = useState<string>("");
  const [deviceIds, setDeviceIds]     = useState<string[]>([]);
  const [loading, setLoading]         = useState(true);
  const [showExport, setShowExport]   = useState(false);

  useEffect(() => {
    fetchAllDeviceIds().then(setDeviceIds).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchLogsPage(deviceFilter || null, locationFilter || null, page, PAGE_SIZE)
      .then(({ data, count }) => { setLogs(data); setTotal(count); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [deviceFilter, locationFilter, page]);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <AppShell>
      {showExport && (
        <ExportModal deviceIds={deviceIds} onClose={() => setShowExport(false)} />
      )}

      <Topbar title="Logs / History" subtitle={`${total} total records`}>
        {/* Device filter */}
        <select
          value={deviceFilter}
          onChange={(e) => { setDevice(e.target.value); setPage(0); }}
          className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 bg-white"
        >
          <option value="">All devices</option>
          {deviceIds.map((id) => (
            <option key={id} value={id}>{id}</option>
          ))}
        </select>

        {/* Location filter */}
        <select
          value={locationFilter}
          onChange={(e) => { setLocation(e.target.value); setPage(0); }}
          className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 bg-white"
        >
          <option value="">All locations</option>
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>

        {/* Export button */}
        <button
          onClick={() => setShowExport(true)}
          className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 bg-white hover:bg-gray-50 flex items-center gap-1.5"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" />
          </svg>
          Export
        </button>
      </Topbar>

      <div className="px-6 py-5 flex flex-col gap-4">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {loading ? (
            <p className="text-sm text-gray-400 py-8 text-center">Loading…</p>
          ) : (
            <LogsTable logs={logs} />
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Page {page + 1} of {totalPages}</span>
            <div className="flex gap-2">
              <button
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"
              >
                ← Prev
              </button>
              <button
                disabled={page >= totalPages - 1}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
