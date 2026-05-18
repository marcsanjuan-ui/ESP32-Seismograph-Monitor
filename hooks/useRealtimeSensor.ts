"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase, fetchLatestLogs } from "@/lib/supabase";
import type { SensorLog } from "@/types/sensor";

export function useRealtimeSensor(deviceId: string, limit = 60) {
  const [logs, setLogs]       = useState<SensorLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchLatestLogs(deviceId, limit);
      setLogs(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [deviceId, limit]);

  useEffect(() => {
    load();

    const channel = supabase
      .channel(`sensor-realtime-${deviceId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "sensor_logs",
          filter: `device_id=eq.${deviceId}`,
        },
        (payload) => {
          setLogs((prev) => {
            const next = [...prev, payload.new as SensorLog];
            return next.slice(-limit);
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [deviceId, limit, load]);

  const latest = logs[logs.length - 1] ?? null;
  return { logs, latest, loading, error, refresh: load };
}
