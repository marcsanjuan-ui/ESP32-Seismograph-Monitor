"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/ui/AppShell";
import Topbar from "@/components/ui/Topbar";
import LogsTable from "@/components/ui/LogsTable";
import { fetchLogsPage, fetchAllDeviceIds } from "@/lib/supabase";
import type { SensorLog } from "@/types/sensor";

const PAGE_SIZE = 50;

const LOCATIONS = [
  "Building A - Floor 1", "Building A - Floor 2", "Building A - Floor 3",
  "Building B - Floor 1", "Building B - Floor 2",
  "Factory Floor - Zone 1", "Factory Floor - Zone 2", "Factory Floor - Zone 3",
  "Storage Room", "Server Room",
];

export default function LogsPage() {
  const [logs, setLogs]               = useState<SensorLog[]>([]);
  const [total, setTotal]             = useState(0);
  const [page, setPage]               = useState(0);
  const [deviceFilter, setDevice]     = useState<string>("");
  const [locationFilter, setLocation] = useState<string>("");
  const [deviceIds, setDeviceIds]     = useState<string[]>([]);
  const [loading, setLoading]         = useState(true);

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
