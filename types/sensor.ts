export type MotionStatus =
  | "normal"
  | "mild_vibration"
  | "strong_vibration"
  | "possible_seismic";

export interface SensorLog {
  id: number;
  device_id: string;
  location?: string | null;
  accel_x: number;
  accel_y: number;
  accel_z: number;
  gyro_x: number;
  gyro_y: number;
  gyro_z: number;
  vibration_level: number;
  motion_status: MotionStatus;
  created_at: string;
}

export interface DeviceInfo {
  id: string;
  lastSeen: string | null;
  status: "online" | "offline" | "warning";
  latestLog: SensorLog | null;
}
