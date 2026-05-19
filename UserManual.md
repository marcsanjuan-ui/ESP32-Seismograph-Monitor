# 📡 ESP32 Seismograph Monitor — User Manual

**Dashboard:** [https://esp-32-seismograph-monitor.vercel.app](https://esp-32-seismograph-monitor.vercel.app)

Welcome! This guide will walk you through everything you need to know — from setting up your ESP32 sensor device to reading the dashboard and exporting your data. No technical background required.

---

## 📋 Table of Contents

1. [What Does This System Do?](#1-what-does-this-system-do)
2. [Setting Up Your ESP32 Device](#2-setting-up-your-esp32-device)
3. [Using the Dashboard](#3-using-the-dashboard)
4. [Viewing a Single Device](#4-viewing-a-single-device)
5. [Browsing Logs & History](#5-browsing-logs--history)
6. [Exporting Your Data](#6-exporting-your-data)
7. [Understanding Motion Status](#7-understanding-motion-status)
8. [Device Lights & Buttons](#8-device-lights--buttons)
9. [The Device Screen (OLED)](#9-the-device-screen-oled)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. What Does This System Do?

The ESP32 Seismograph Monitor detects vibrations and motion in real time using a small sensor device (ESP32 + MPU6050). It sends readings to a web dashboard where you can:

- 👀 Watch live vibration data from multiple locations
- 🚨 Get instant alerts when strong vibration is detected
- 📊 View charts and graphs of sensor history
- 📁 Export data to CSV or Excel for reports

Think of it as a **smart vibration alarm system** you can monitor from any browser.

---

## 2. Setting Up Your ESP32 Device

### What you need
- ESP32 device with MPU6050 sensor (already flashed with firmware)
- A phone or laptop with WiFi
- Your WiFi network name and password

---

### Step 1 — Power on the device

Plug in your ESP32. The OLED screen will light up and show a startup message. Wait a few seconds while it calibrates — **keep the device completely still** during this time.

> 💡 The yellow calibration LED will blink rapidly, then turn solid when ready.

---

### Step 2 — Connect to the device's WiFi

On your phone or laptop, go to **WiFi Settings** and connect to:

```
Network name : ESP32-Monitor-Setup
Password     : setup1234
```

---

### Step 3 — Open the setup page

Open your browser and go to:

```
http://192.168.4.1
```

You'll see the ESP32 setup portal.

---

### Step 4 — Choose a location

Under **Sensor Location**, pick the room or area where this device is installed (e.g. "Building A - Floor 1"). This label will show on the dashboard.

Click **Save location**.

---

### Step 5 — Connect to your WiFi

Under **WiFi Network**, enter your home or office WiFi name and password.

Click **Save & Connect WiFi**.

The device will connect to your network within a few seconds. The status bar at the top of the portal will change to show your IP address once connected.

> ✅ The setup portal stays open even after connecting to WiFi — you can come back anytime to change the location or WiFi without restarting the device.

---

### Step 6 — Open the dashboard

Go to [https://esp-32-seismograph-monitor.vercel.app](https://esp-32-seismograph-monitor.vercel.app) in your browser. Your device should appear on the dashboard within a few seconds.

---

## 3. Using the Dashboard

The dashboard gives you a **live overview of all your devices**.

### What you'll see

| Element | What it shows |
|---|---|
| Device cards | One card per sensor — shows ID, location, status, and vibration level |
| 🟢 Green dot | Device is online and sending data |
| 🟡 Yellow dot | Device detected significant vibration |
| ⚫ Grey dot | Device is offline (no data for 30+ seconds) |
| Alert banner | Appears at the top when any device detects strong or seismic vibration |
| Vibration chart | Live graph of vibration levels across all devices |

### What to do when you see an alert

If a red or orange alert banner appears, a device has detected strong vibration. Click the device card to see detailed live readings.

---

## 4. Viewing a Single Device

Click any device card (or its name in the left sidebar) to open the **Device Detail** page.

### What you'll see

- **Live metric cards** — current accelerometer (X, Y, Z), gyroscope (X, Y, Z), vibration magnitude, and motion status, all updating in real time
- **Acceleration chart** — 3-axis live line chart
- **Gyroscope chart** — 3-axis live line chart
- **Vibration chart** — magnitude over time, with coloured threshold lines showing where each alert level begins

### Full-screen graph view

Want a bigger view? Click the graph icon to open the **full-screen seismograph** — great for a dedicated monitoring screen or secondary display.

Use the **time window selector** to choose how much history to show (30 seconds, 1 minute, 5 minutes, etc.).

---

## 5. Browsing Logs & History

Click **Logs** in the left sidebar to see a full history of all sensor readings stored in the database.

### Filtering records

Use the dropdowns at the top to filter:

| Filter | What it does |
|---|---|
| Device | Show readings from one specific device only |
| Location | Show readings from one specific location only |

You can combine both filters. The total record count updates automatically.

### Reading the table

| Column | Meaning |
|---|---|
| Time | When the reading was recorded |
| Device | Which sensor sent it |
| Location | Where the sensor is installed |
| Accel X / Y / Z | Acceleration on each axis |
| Gyro X / Y / Z | Rotation on each axis |
| Magnitude | Overall vibration strength |
| Status | Motion level (see Section 7) |

### Navigating pages

Records are shown **50 at a time**. Use the **← Prev** and **Next →** buttons at the bottom to move between pages.

---

## 6. Exporting Your Data

You can download your sensor data as a file for reporting, analysis, or record-keeping.

### How to export

1. Go to the **Logs** page.
2. Click the **Export** button in the top-right corner.
3. Choose your filters (all optional):

| Filter | Description |
|---|---|
| Device | Only export data from one device |
| Location | Only export data from one location |
| Status | Only export a specific alert level |
| From | Start date and time |
| To | End date and time |

4. Choose your format:
   - **CSV** — opens in Excel, Google Sheets, or any spreadsheet app
   - **XLSX** — native Excel format

5. Click **Export CSV** or **Export XLSX**. The file downloads immediately.

> 📝 Exports are limited to **10,000 rows** at a time. Use filters to narrow the date range if you need a specific period.

---

## 7. Understanding Motion Status

Every reading is automatically classified into one of four levels:

| Status | What it means | What to do |
|---|---|---|
| 🟢 **Normal** | No significant vibration detected | Nothing — all good |
| 🟡 **Mild Vibration** | Low-level vibration — worth monitoring | Keep an eye on it |
| 🟠 **Strong Vibration** | Significant vibration detected | Inspect the area or device |
| 🔴 **Possible Seismic** | Very strong vibration — possible earthquake | Act immediately, check safety |

---

## 8. Device Lights & Buttons

### LEDs

| Light | Behaviour | Meaning |
|---|---|---|
| Calibration LED | Solid ON | Sensor is calibrated and ready |
| | Fast blinking | Calibration is in progress — keep device still |
| | OFF | Not yet calibrated |
| WiFi LED | Solid ON | Connected to WiFi |
| | Slow blinking | Not connected — trying to reconnect |

### Buttons

| Button | What it does |
|---|---|
| **Calibrate** (GPIO 27) — short press | Recalibrates the sensor. Keep the device completely still when pressing. |
| **Calibrate** (GPIO 27) — hold at power-on | Wipes all saved settings (WiFi + location). Use this to fully reset the device. |
| **Send** (GPIO 25) — short press | Toggles data sending on or off. Use this to pause uploads temporarily. |

---

## 9. The Device Screen (OLED)

The small screen on the device updates every second and shows:

```
┌─────────────────────────────┐
│ esp32_001     192.168.1.45  │  ← Device ID + IP address
│ Date: Mon 19 May 2025       │  ← Current date (synced from internet)
│ Time: 11:30:45              │  ← Current time (UTC+8, Philippines)
│ Loc: Building A - Floor 1   │  ← Assigned location
│ Stat: Normal                │  ← Current motion status
│ TX:ON  V:0.012G             │  ← Sending status + vibration level
└─────────────────────────────┘
```

If the device is not connected to WiFi, the IP address will show **"No WiFi"** and the time/date will show dashes.

---

## 10. Troubleshooting

### 🔴 No devices appear on the dashboard

- Make sure the ESP32 is powered on.
- Check that the WiFi LED is solid (not blinking) — a blinking LED means it's not connected yet.
- Go to the setup portal (`http://192.168.4.1`) and re-enter your WiFi credentials.

---

### 🔴 Can't reach the setup portal (192.168.4.1)

- Make sure your phone or laptop is connected to **ESP32-Monitor-Setup**, not your regular WiFi.
- On mobile, turn off mobile data — some phones stay on cellular even when connected to a local network.

---

### 🔴 Charts are not updating in real time

- Try refreshing the page.
- Check your internet connection.
- The device may have gone offline — check the WiFi LED.

---

### 🔴 Device shows Offline but the device is running

- The device may have lost its WiFi connection. Check the WiFi LED — if it's blinking, it's reconnecting automatically.
- Press **BTN_SEND (GPIO 25)** to make sure sending is turned ON (the OLED shows `TX:ON`).

---

### 🔴 The OLED shows "MPU6050 ERROR!"

- The sensor is not detected. Check that all wires are connected properly.
- Try powering the device off and on again.

---

### 🔴 Vibration readings always seem high (non-zero when still)

- The sensor may need recalibration. Place the device on a **flat, stable surface** and press the **Calibrate button (GPIO 27)**.
- If the problem continues, hold the Calibrate button at power-on to reset all settings, then set it up again.

---

### 🔴 Export says "No records match the selected filters"

- Try clearing the filters and exporting everything first.
- Check that the date range you selected actually contains data by browsing the Logs table.

---

*For further assistance, contact your system administrator or refer to the project README.*
