# ESP32 Motion Monitor — Next.js + Supabase

Real-time MPU6050 vibration and motion monitoring web dashboard.

## Stack

| Layer       | Technology                     |
|-------------|-------------------------------|
| Frontend    | Next.js 14 (App Router)       |
| Language    | TypeScript                    |
| Styling     | Tailwind CSS                  |
| Database    | Supabase (PostgreSQL)         |
| Realtime    | Supabase Realtime (WebSocket) |
| Charts      | Recharts                      |
| Hardware    | ESP32 + MPU6050 (GY-521)      |

---

## Project Structure

```
esp32-monitor/
├── app/
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Redirects to /dashboard
│   ├── globals.css
│   ├── dashboard/
│   │   └── page.tsx          # All-devices overview
│   ├── device/[id]/
│   │   └── page.tsx          # Single device detail + charts
│   ├── graph/[id]/
│   │   └── page.tsx          # Full-screen realtime graphs
│   ├── logs/
│   │   └── page.tsx          # Paginated historical log table
│   └── settings/
│       └── page.tsx          # Threshold & config settings
├── components/
│   ├── charts/
│   │   ├── AccelChart.tsx    # 3-axis acceleration line chart
│   │   ├── GyroChart.tsx     # 3-axis gyroscope line chart
│   │   ├── VibrationChart.tsx # Magnitude area chart + thresholds
│   │   └── SeismographChart.tsx # Seismograph-style waveform
│   └── ui/
│       ├── AppShell.tsx      # Sidebar + main layout wrapper
│       ├── Sidebar.tsx       # Navigation + device list
│       ├── Topbar.tsx        # Page header bar
│       ├── MetricCard.tsx    # Single-value KPI card
│       ├── StatusBadge.tsx   # Colored motion status pill
│       ├── AlertBanner.tsx   # Warning banner for high vibration
│       ├── DeviceCard.tsx    # Device summary card for dashboard
│       └── LogsTable.tsx     # Data table for sensor records
├── hooks/
│   ├── useRealtimeSensor.ts  # Supabase Realtime hook for one device
│   └── useDevices.ts         # Polls latest reading per device
├── lib/
│   ├── supabase.ts           # Supabase client + query functions
│   └── utils.ts              # Helpers: magnitude, status color, etc.
├── types/
│   └── sensor.ts             # TypeScript types for SensorLog, etc.
├── .env.local.example        # Environment variable template
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Setup

### 1. Supabase — create the database table

Run this SQL in your Supabase project → SQL Editor:

```sql
CREATE TABLE sensor_logs (
  id               BIGSERIAL PRIMARY KEY,
  device_id        TEXT NOT NULL,
  location         TEXT,
  accel_x          REAL,
  accel_y          REAL,
  accel_z          REAL,
  gyro_x           REAL,
  gyro_y           REAL,
  gyro_z           REAL,
  vibration_level  REAL,
  motion_status    TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sensor_logs_device_id  ON sensor_logs (device_id);
CREATE INDEX idx_sensor_logs_created_at ON sensor_logs (created_at DESC);

ALTER TABLE sensor_logs ENABLE ROW LEVEL SECURITY;

-- Prototype policies (allow all reads and inserts without auth)
CREATE POLICY "Allow public insert" ON sensor_logs FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read"   ON sensor_logs FOR SELECT USING (true);
```

### 2. Environment variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Both values are found in your Supabase project → Settings → API.

### 3. Install and run

```bash
npm install
npm install xlsx
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Pages

| Route            | Description                                       |
|------------------|---------------------------------------------------|
| `/dashboard`     | Overview of all devices, metrics, vibration chart |
| `/device/[id]`   | Live detail for one device — all 8 sensor axes    |
| `/graph/[id]`    | Full-screen seismograph + charts with window selector |
| `/logs`          | Paginated sensor_logs table with device filter    |
| `/settings`      | Vibration threshold config and connection info    |

---

## ESP32 Firmware

Flash the Arduino firmware from the project documentation.
Set your WiFi credentials, Supabase URL, and anon key in the firmware constants.
The ESP32 will POST JSON to `/rest/v1/sensor_logs` every 2 seconds.

Sample payload:
```json
{
  "device_id":       "esp32_001",
  "location":        "Building A - Floor 1",
  "accel_x":         0.12,
  "accel_y":        -0.03,
  "accel_z":         9.81,
  "gyro_x":          1.20,
  "gyro_y":          0.40,
  "gyro_z":         -0.80,
  "vibration_level": 0.35,
  "motion_status":   "normal"
}
```

---

## Vibration thresholds (default)

| Magnitude (m/s²) | Status             |
|------------------|--------------------|
| < 10.5           | normal             |
| 10.5 – 11.5      | mild_vibration     |
| 11.5 – 13.0      | strong_vibration   |
| > 13.0           | possible_seismic   |

Thresholds can be adjusted in the Settings page.

---

# User Manual

## Overview

The ESP32 Motion Monitor is a real-time web dashboard for tracking vibration and motion data from ESP32 + MPU6050 sensor devices. Use it to monitor multiple devices across locations, view live sensor readings, inspect historical logs, and export data for reporting.

---

## Getting Started

1. Ensure your ESP32 device is powered on and connected to WiFi.
2. Open the dashboard at [https://esp-32-seismograph-monitor.vercel.app](https://esp-32-seismograph-monitor.vercel.app).
3. You will be redirected automatically to `/dashboard`.
4. Active devices appear within a few seconds as they begin sending data.

---

## Pages

### Dashboard (`/dashboard`)

The main overview page. Shows all connected devices at a glance.

- Each **Device Card** displays the device ID, location, last-seen time, current motion status, and latest vibration magnitude.
- The **status indicator** (top-right of each card) turns green for online, yellow for warning, and gray for offline.
- An **alert banner** appears at the top if any device is in `strong_vibration` or `possible_seismic` state.
- The **vibration chart** plots recent magnitude readings across all devices.

---

### Device Detail (`/device/[id]`)

Drill into a single device for full live sensor data.

- **Metric cards** show the latest readings for Accel X/Y/Z, Gyro X/Y/Z, magnitude, and status.
- **Charts** update in real time via Supabase Realtime (WebSocket):
  - Acceleration chart — 3-axis line chart
  - Gyroscope chart — 3-axis line chart
  - Vibration magnitude chart — area chart with threshold lines
- Click any device in the **sidebar** to switch devices without navigating away.

---

### Full-Screen Graph (`/graph/[id]`)

A distraction-free view for monitoring a single device.

- Displays the **seismograph-style waveform** and all sensor charts.
- Use the **time window selector** to choose how much history is shown (e.g. 30s, 1m, 5m).
- Best used on a secondary monitor for continuous observation.

---

### Logs / History (`/logs`)

A paginated table of all historical sensor records stored in Supabase.

#### Filtering

Use the dropdowns in the top bar to narrow results:

| Filter   | Description                                 |
|----------|---------------------------------------------|
| Device   | Show records from one specific device only  |
| Location | Show records from one specific location only|

- Filters can be combined (e.g. device + location together).
- The record count updates to reflect the active filter.
- Page resets to 1 whenever a filter changes.

#### Table Columns

| Column      | Description                           |
|-------------|---------------------------------------|
| Time        | Timestamp of the reading              |
| Device      | Device ID (e.g. `esp32_001`)          |
| Location    | Physical location of the device       |
| Accel X/Y/Z | Accelerometer axes in m/s²            |
| Gyro X/Y/Z  | Gyroscope axes in °/s                 |
| Magnitude   | Combined vibration magnitude          |
| Status      | Motion status badge (see below)       |

#### Pagination

- **50 records per page** by default.
- Use **← Prev** and **Next →** buttons to navigate.
- Current page and total pages are shown on the left.

#### Exporting Data

Click the **Export** button (top-right of the Logs page) to open the export modal.

**Export filters:**

| Filter   | Description                                      |
|----------|--------------------------------------------------|
| Device   | Limit export to one device                       |
| Location | Limit export to one location                     |
| Status   | Limit export to one motion status                |
| From     | Start of date/time range                         |
| To       | End of date/time range                           |

All filters are optional — leaving them blank exports all records (up to 10,000 rows).

**Export formats:**

- **CSV** — plain comma-separated file, opens in Excel, Google Sheets, or any text editor.
- **XLSX** — native Excel format with proper column widths.

Click **Export CSV** or **Export XLSX** to download immediately. The file is named `sensor-logs-[timestamp]`.

> **Note:** Exports are capped at 10,000 rows as a safety limit. Apply filters to narrow the range if you need a specific subset.

---

### Settings (`/settings`)

Configure vibration thresholds and view connection info.

- Adjust the four threshold boundaries that determine motion status.
- Changes apply immediately to status classification on new readings.
- Connection details (Supabase URL, project ID) are shown for reference.

---

## Motion Status Reference

| Status             | Magnitude          | Meaning                                       |
|--------------------|--------------------|-----------------------------------------------|
| `normal`           | < 10.5 m/s²        | Device is at rest or minimal movement         |
| `mild_vibration`   | 10.5 – 11.5 m/s²   | Low-level vibration, monitor if sustained     |
| `strong_vibration` | 11.5 – 13.0 m/s²   | Significant vibration — inspect the device    |
| `possible_seismic` | > 13.0 m/s²        | Potential seismic activity — act immediately  |

---

## Device Status Indicators

| Indicator  | Meaning                                               |
|------------|-------------------------------------------------------|
| 🟢 Online  | Device sent data within the last 30 seconds           |
| 🟡 Warning | Last reading had `strong_vibration` or higher status  |
| ⚫ Offline  | No data received for more than 30 seconds             |

---

## Sidebar Navigation

The left sidebar is available on all pages.

- **Dashboard**, **Logs**, **Settings** links are at the top.
- The **device list** below shows all known devices with their current status dot.
- Click any device to go directly to its detail page.
- The sidebar collapses on mobile — tap the menu icon to open it.

---

## ESP32 Device Setup & Operation

### Hardware Overview

| Component        | Details                              |
|------------------|--------------------------------------|
| Microcontroller  | ESP32                                |
| Sensor           | MPU6050 (GY-521) — accelerometer + gyroscope |
| Display          | SH1106 OLED 128×64 (I²C at 0x3C)   |
| Firmware version | v2.6                                 |

### Pin Reference

| Pin    | GPIO | Function                              |
|--------|------|---------------------------------------|
| BTN_CALIBRATE | 27 | Recalibrate sensor (hold at boot to reset all settings) |
| BTN_SEND      | 25 | Toggle data sending on/off            |
| LED_CALIB     | 14 | Calibration status LED                |
| LED_WIFI      | 26 | WiFi connection status LED            |
| I²C SDA       | 21 | MPU6050 + OLED data                   |
| I²C SCL       | 22 | MPU6050 + OLED clock                  |

### Required Libraries

Install these via Arduino Library Manager before flashing:

- Adafruit MPU6050
- Adafruit Unified Sensor
- Adafruit SH110X
- Adafruit GFX Library
- ArduinoJson (Benoit Blanchon)
- NTPClient (Fabrice Weinberg)
- WiFiClientSecure *(bundled with ESP32 core)*
- Preferences *(bundled)*
- WebServer *(bundled)*

### First-Time Setup

1. Flash the firmware to your ESP32 via Arduino IDE.
2. On first boot, the device starts an access point named **`ESP32-Monitor-Setup`**.
3. Connect to that network from your phone or laptop (password: `setup1234`).
4. Open a browser and go to **`http://192.168.4.1`**.
5. Select your sensor **location** from the dropdown.
6. Enter your **WiFi SSID and password** and click **Save & Connect WiFi**.
7. The device connects to your network and begins sending data to Supabase automatically.

> **Note:** The AP (`ESP32-Monitor-Setup`) stays alive even after WiFi connects. You can return to the portal at any time to change the location or WiFi credentials without rebooting.

### Setup Portal (`http://192.168.4.1`)

The built-in web portal is always accessible while the device is powered on.

| Section          | What you can do                                         |
|------------------|---------------------------------------------------------|
| Sensor Location  | Change the device's assigned location instantly — no reboot needed |
| WiFi Network     | Update SSID and password — device reconnects immediately |
| Status bar       | Shows current WiFi connection state and IP address      |

### Changing Location

1. Connect to `ESP32-Monitor-Setup` (or use the same WiFi network if already connected).
2. Open `http://192.168.4.1`.
3. Under **Sensor Location**, pick the new location from the dropdown.
4. Click **Save location** — the change applies immediately and is saved to flash memory.

### Buttons & LEDs

**Button behaviour:**

| Button        | Short press                        | Hold at boot          |
|---------------|------------------------------------|-----------------------|
| BTN_CALIBRATE (GPIO 27) | Recalibrate the sensor (keep device still) | Wipe all saved settings (WiFi + location) |
| BTN_SEND (GPIO 25)      | Toggle data transmission on/off    | —                     |

**LED behaviour:**

| LED           | State                    | Meaning                          |
|---------------|--------------------------|----------------------------------|
| LED_CALIB (14)| Solid ON                 | Sensor calibrated successfully   |
|               | Fast blink               | Calibration in progress          |
|               | OFF                      | Not yet calibrated               |
| LED_WIFI (26) | Solid ON                 | WiFi connected                   |
|               | Slow blink (500 ms)      | WiFi not connected, retrying     |

### OLED Display

The OLED shows a live status screen refreshed every second:

| Row      | Content                                              |
|----------|------------------------------------------------------|
| Header   | Device ID + IP address (or "No WiFi")               |
| Date     | NTP-synced date (UTC+8, Philippines) or `--/--/----` |
| Time     | NTP-synced time or `--:--:--`                        |
| Loc      | Current assigned location (truncated to 15 chars)    |
| Stat     | Motion status — inverted highlight for non-normal    |
| Bottom   | TX:ON/OFF + current vibration magnitude in G         |

### Sensor Calibration

Calibration runs automatically on every boot (200 samples, ~2 seconds).

- Keep the device **completely still** during calibration.
- The calibration LED blinks rapidly during the process and stays solid when done.
- To recalibrate manually at any time, press **BTN_CALIBRATE** (GPIO 27).

### Vibration Thresholds (Firmware)

The firmware classifies motion based on the magnitude of the acceleration delta vector (in G):

| Threshold     | Value   | Status assigned      |
|---------------|---------|----------------------|
| THRESHOLD_MILD    | 0.080 G | `mild_vibration`   |
| THRESHOLD_STRONG  | 0.175 G | `strong_vibration` |
| THRESHOLD_SEISMIC | 0.325 G | `possible_seismic` |
| Below MILD        | —       | `normal`           |

Normal readings are sent every **2 seconds**. Peak events (`mild_vibration` and above) are sent immediately with a **2-second cooldown** to avoid flooding.

### Resetting All Settings

To wipe all saved WiFi credentials and location:

1. Hold **BTN_CALIBRATE (GPIO 27)** while powering on (or pressing reset).
2. The OLED displays `Clearing settings...` — release the button.
3. The device reboots into setup mode with no saved credentials.

### NTP Time Sync

- Time zone: **UTC+8 (Philippines Standard Time)**.
- NTP server: `pool.ntp.org`, updated every 60 seconds.
- If NTP is not synced (no WiFi), the OLED shows `--:--:--` and `--/--/----`.
- All timestamps sent to Supabase use the database server time (`created_at DEFAULT NOW()`), not the device clock.

---

## Troubleshooting

**No devices appear on the dashboard**
- Confirm the ESP32 is powered and connected to WiFi.
- Check that `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` are correct.
- Verify the `sensor_logs` table exists and the RLS policies are applied.

**Charts are not updating in real time**
- Supabase Realtime must be enabled for the `sensor_logs` table in your Supabase project → Database → Replication.
- Check your browser console for WebSocket errors.

**Export returns "No records match the selected filters"**
- Loosen or clear the filters and try again.
- Confirm the date/time range covers the period you expect.

**Device shows as Offline but is running**
- The device may have lost WiFi. Check serial output on the ESP32 (115200 baud).
- Supabase may be rate-limiting inserts — check your project usage dashboard.
- Confirm `sendingEnabled` is ON — press BTN_SEND (GPIO 25) to toggle if needed.

**Cannot reach the setup portal at 192.168.4.1**
- Make sure you are connected to the `ESP32-Monitor-Setup` WiFi network.
- Try disabling mobile data on your phone — some devices route through cellular instead of the AP.
- If the portal never appears, reflash the firmware and try again.

**OLED shows "MPU6050 ERROR!"**
- Check I²C wiring: SDA → GPIO 21, SCL → GPIO 22.
- Confirm the MPU6050 module is powered (3.3 V) and the I²C address is 0x68.

**Readings look wrong or vibration is always non-zero**
- Recalibrate: press BTN_CALIBRATE (GPIO 27) while the device is completely still on a flat surface.
- If the issue persists, wipe settings (hold BTN_CALIBRATE at boot) and recalibrate after reboot.
