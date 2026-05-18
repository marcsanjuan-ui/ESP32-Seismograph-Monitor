"use client";

import { useEffect, useState, useCallback } from "react";
import { fetchLatestPerDevice } from "@/lib/supabase";
import { deviceOnlineStatus } from "@/lib/utils";
import type { DeviceInfo, SensorLog } from "@/types/sensor";

export function useDevices() {
  const [devices, setDevices] = useState<DeviceInfo[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const logs: SensorLog[] = await fetchLatestPerDevice();
      const infos: DeviceInfo[] = logs.map((log) => ({
        id: log.device_id,
        lastSeen: log.created_at,
        status: deviceOnlineStatus(log.created_at) as DeviceInfo["status"],
        latestLog: log,
      }));
      setDevices(infos);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const interval = setInterval(load, 10_000);
    return () => clearInterval(interval);
  }, [load]);

  return { devices, loading, refresh: load };
}
