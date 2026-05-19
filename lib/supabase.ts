import { createClient } from "@supabase/supabase-js";
import type { SensorLog } from "@/types/sensor";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ── Queries ──────────────────────────────────────────────────────

export async function fetchLatestLogs(
  deviceId: string,
  limit = 60
): Promise<SensorLog[]> {
  const { data, error } = await supabase
    .from("sensor_logs")
    .select("*")
    .eq("device_id", deviceId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  return (data as SensorLog[]).reverse();
}

export async function fetchAllDeviceIds(): Promise<string[]> {
  const { data, error } = await supabase
    .from("sensor_logs")
    .select("device_id")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  const unique = Array.from(new Set((data ?? []).map((r: { device_id: string }) => r.device_id)));
  return unique;
}

export async function fetchLogsPage(
  deviceId: string | null,
  location: string | null,
  page = 0,
  pageSize = 50
): Promise<{ data: SensorLog[]; count: number }> {
  let query = supabase
    .from("sensor_logs")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(page * pageSize, page * pageSize + pageSize - 1);

  if (deviceId) query = query.eq("device_id", deviceId);
  if (location) query = query.eq("location", location);

  const { data, error, count } = await query;
  if (error) throw new Error(error.message);
  return { data: data as SensorLog[], count: count ?? 0 };
}

export async function fetchLatestPerDevice(): Promise<SensorLog[]> {
  const ids = await fetchAllDeviceIds();
  const results = await Promise.all(
    ids.map(async (id) => {
      const { data } = await supabase
        .from("sensor_logs")
        .select("*")
        .eq("device_id", id)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();
      return data as SensorLog;
    })
  );
  return results.filter(Boolean);
}

export async function fetchLogsForExport({
  device, location, status, from, to,
}: {
  device:   string | null;
  location: string | null;
  status:   string | null;
  from:     string | null;
  to:       string | null;
}): Promise<SensorLog[]> {
  let query = supabase
    .from("sensor_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10000); // safety cap

  if (device)   query = query.eq("device_id", device);
  if (location) query = query.eq("location", location);
  if (status)   query = query.eq("motion_status", status);
  if (from)     query = query.gte("created_at", new Date(from).toISOString());
  if (to)       query = query.lte("created_at", new Date(to).toISOString());

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}
