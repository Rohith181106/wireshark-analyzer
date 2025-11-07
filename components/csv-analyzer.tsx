"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface CSVData {
  [key: string]: string
}

interface Statistics {
  packetCount: number
  meanLength: number
  medianLength: number
  throughputData: Array<{ time: string; throughput: number }>
  speedData: Array<{ time: string; speed: number }>
}

interface Props {
  onStatsUpdate?: (stats: Statistics) => void
}

export default function CSVAnalyzer({ onStatsUpdate }: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState<Statistics | null>(null)
  const [error, setError] = useState<string>("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (!selectedFile.name.endsWith(".csv")) {
        setError("Please select a valid CSV file")
        return
      }
      setFile(selectedFile)
      setError("")
    }
  }

  const parseCSV = (text: string): CSVData[] => {
    const lines = text.split("\n").filter((line) => line.trim())
    if (lines.length < 2) {
      throw new Error("CSV file must contain headers and data rows")
    }

    // Parse header line with proper quote handling
    const headerLine = lines[0]
    const headers = parseCSVLine(headerLine).map((h) => h.replace(/^["']|["']$/g, "").trim())

    console.log("[v0] Parsed headers:", headers)

    const data: CSVData[] = []

    for (let i = 1; i < lines.length; i++) {
      const values = parseCSVLine(lines[i])
      const row: CSVData = {}
      headers.forEach((header, index) => {
        const value = values[index] || ""
        row[header] = value.replace(/^["']|["']$/g, "").trim()
      })
      if (Object.values(row).some((v) => v)) {
        data.push(row)
      }
    }

    return data
  }

  // Helper function to parse CSV line while respecting quoted fields
  const parseCSVLine = (line: string): string[] => {
    const result: string[] = []
    let current = ""
    let insideQuotes = false

    for (let i = 0; i < line.length; i++) {
      const char = line[i]
      const nextChar = line[i + 1]

      if (char === '"') {
        if (insideQuotes && nextChar === '"') {
          // Handle escaped quote
          current += '"'
          i++
        } else {
          // Toggle quote state
          insideQuotes = !insideQuotes
        }
      } else if (char === "," && !insideQuotes) {
        // Found field separator outside quotes
        result.push(current.trim())
        current = ""
      } else {
        current += char
      }
    }

    // Push last field
    result.push(current.trim())
    return result
  }

  const analyzeCSV = async () => {
    if (!file) {
      setError("Please select a CSV file")
      return
    }

    setLoading(true)
    setError("")

    try {
      const text = await file.text()
      const data = parseCSV(text)

      console.log("[v0] Parsed data rows:", data.length)
      console.log("[v0] First row sample:", data[0])

      const getLengthValue = (row: CSVData): number => {
        const lengthKey = Object.keys(row).find((k) => k.toLowerCase() === "length" || k.toLowerCase() === "len")
        return lengthKey ? Number.parseFloat(row[lengthKey]) : 0
      }

      const getTimeValue = (row: CSVData): string => {
        const timeKey = Object.keys(row).find((k) => k.toLowerCase() === "time")
        return timeKey ? row[timeKey] : "0"
      }

      const validData = data.filter((row) => {
        const length = getLengthValue(row)
        return length > 0 && !isNaN(length)
      })

      console.log("[v0] Valid data rows:", validData.length)

      if (validData.length === 0) {
        setError("No valid packet data found. Ensure CSV has 'Length' column with numeric values")
        setLoading(false)
        return
      }

      const lengths = validData
        .map((row) => getLengthValue(row))
        .filter((len) => !isNaN(len))
        .sort((a, b) => a - b)

      const meanLength = lengths.reduce((a, b) => a + b, 0) / lengths.length
      const medianLength =
        lengths.length % 2 === 0
          ? (lengths[lengths.length / 2 - 1] + lengths[lengths.length / 2]) / 2
          : lengths[Math.floor(lengths.length / 2)]

      // Group by time for throughput
      const timeGroups: { [key: string]: number[] } = {}
      validData.forEach((row) => {
        const timeVal = getTimeValue(row)
        const timeKey = timeVal.split(".")[0] || "0"
        if (!timeGroups[timeKey]) timeGroups[timeKey] = []
        timeGroups[timeKey].push(getLengthValue(row))
      })

      const throughputData = Object.entries(timeGroups)
        .sort()
        .map(([time, lengths]) => ({
          time: time.length > 5 ? time.slice(-5) : time,
          throughput: Number.parseFloat((lengths.reduce((a, b) => a + b, 0) / 1024).toFixed(2)),
        }))

      const speedData = Object.entries(timeGroups)
        .sort()
        .map(([time, lengths]) => ({
          time: time.length > 5 ? time.slice(-5) : time,
          speed: lengths.length,
        }))

      const newStats = {
        packetCount: validData.length,
        meanLength,
        medianLength,
        throughputData,
        speedData,
      }

      setStats(newStats)
      onStatsUpdate?.(newStats)
    } catch (err) {
      console.error("[v0] CSV parsing error:", err)
      setError("Error processing CSV file: " + (err instanceof Error ? err.message : "Invalid CSV format"))
    } finally {
      setLoading(false)
    }
  }

  const downloadReport = () => {
    if (!stats) return

    const report = `COMPUTER NETWORKS

Capturing Wi-Fi and Cellular Signals Using Wireshark and Analyzing with Python

PROJECT BY:

ROHITH S 24BCE5245
MAJUNU M 24BCE5163
LAXITHABINESH S K 24BCE5230

GUIDED BY:
Dr. Swaminathan Annadurai

================================================================================
PROJECT OBJECTIVE
================================================================================
This project aims to analyze and compare the performance of different network interfaces, specifically Wi-Fi and USB-tethered Cellular data. By leveraging Wireshark for packet-level inspection and Python for automated speed testing and data visualization, this report provides quantitative and qualitative insights into key network performance metrics such as throughput, latency, and protocol distribution.

================================================================================
TOOLS AND TECHNOLOGIES
================================================================================
• Wireshark: For network protocol analysis and packet capture.
• Python (v3.x): For automating network tests and data analysis.
• Python Libraries:
  - speedtest-cli: For measuring download/upload speed and ping.
  - pandas: For data manipulation and analysis.
  - matplotlib: For creating graphs and visualizations.
• Npcap: For Windows packet capture.

================================================================================
METHODOLOGY
================================================================================
1. Software Installation: Wireshark (with Npcap) and Python were installed on a Windows machine. Necessary Python packages were installed within a virtual environment.

2. Network Interfaces: Two network connections were tested:
   - Primary Interface: Wi-Fi connection to a local router.
   - Secondary Interface: Cellular data via USB tethering from an Android device.

3. Test Scenarios: For each interface, the following tests were performed:
   - Speedtest: A full download/upload test via speedtest.net.
   - Latency Test: A continuous ping to a stable server (8.8.8.8).
   - Bulk Data Transfer: A large file download to observe sustained throughput.

================================================================================
DATA CAPTURE PROCEDURE
================================================================================
1. Wireshark Capture: Wireshark was run as an administrator. The relevant network interface (Wi-Fi or Ethernet for tethering) was selected, and packet capture was started.

2. Synchronized Testing: While Wireshark was capturing, the test scenarios (Speedtest, ping, etc.) were executed.

3. Data Export: After each test, the capture was saved as a .pcapng file. Packet data was also exported to CSV for further analysis using Wireshark's export function.

================================================================================
DATA ANALYSIS PROCEDURE
================================================================================
1. Automated Speed Logging: A Python script (speedlogger.py) was executed to perform periodic speed tests, logging timestamped download/upload speeds and ping to a CSV file.

2. Data Visualization: Another Python script (plot_speed.py) read the logged data to generate time-series graphs of network performance.

3. Statistical Analysis: Basic statistical measures (mean, median, standard deviation) were computed from the collected data using pandas to understand performance consistency and jitter.

================================================================================
PYTHON SCRIPTS
================================================================================

1. SPEEDLOGGER.PY - Speed Test Logger Script
-------------------------------------------
# speedlogger.py
import speedtest
import pandas as pd
import time
from datetime import datetime

logs = []
for i in range(5):  # 5 tests (change if you want)
    st = speedtest.Speedtest()
    st.get_best_server()

    download = st.download() / 1e6  # Mbps
    upload = st.upload() / 1e6
    ping = st.results.ping
    ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    logs.append([ts, round(download, 2), round(upload, 2), round(ping, 2)])
    print(f"[{ts}] Download: {download:.2f} Mbps, Upload: {upload:.2f} Mbps, Ping: {ping} ms")
    if i < 4:
        time.sleep(60)  # wait 1 minute

df = pd.DataFrame(logs, columns=["Timestamp", "Download_Mbps", "Upload_Mbps", "Ping_ms"])
df.to_csv("network_speed_log.csv", index=False)
print("Saved network_speed_log.csv")

2. PLOT_SPEED.PY - Speed Analysis Visualization Script
------------------------------------------------------
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("network_speed_log.csv")
plt.figure(figsize=(8, 4))
plt.plot(df["Timestamp"], df["Download_Mbps"], marker='o', label="Download")
plt.plot(df["Timestamp"], df["Upload_Mbps"], marker='s', label="Upload")
plt.xticks(rotation=45)
plt.xlabel("Time")
plt.ylabel("Speed (Mbps)")
plt.title("Network Speed Over Time")
plt.legend()
plt.tight_layout()
plt.show()

3. VIDEO STREAMING THROUGHPUT ANALYSIS
--------------------------------------
import pandas as pd
import matplotlib.pyplot as plt

# Load CSV exported from Wireshark
df = pd.read_csv("youtube_video_streaming_capture.csv")

# Clean column names (remove spaces)
df.columns = [c.strip() for c in df.columns]
time_col = df.columns[0]
bits_col = df.columns[1]

# Convert bits/sec to Mbps
df["Mbps"] = df[bits_col] / 1e6

# Calculate key statistics
avg_speed = df["Mbps"].mean()
max_speed = df["Mbps"].max()
min_speed = df["Mbps"].min()

# Print summary
print("YouTube Streaming Throughput Summary")
print("=====================================")
print(f"Average Throughput : {avg_speed:.5f} Mbps")
print(f"Peak Throughput : {max_speed:.5f} Mbps")
print(f"Minimum Throughput : {min_speed:.5f} Mbps\\n")

# Plot throughput over time
plt.figure(figsize=(10, 5))
plt.plot(df[time_col], df["Mbps"], color='blue', marker='o', linewidth=1.5, label='Throughput')

# Highlight average line
plt.axhline(avg_speed, color='red', linestyle='--', linewidth=1, label=f'Average = {avg_speed:.2f} Mbps')

plt.xlabel("Time (seconds)")
plt.ylabel("Throughput (Mbps)")
plt.title("YouTube Video Streaming Throughput Over Time (1-sec interval)")
plt.legend()
plt.grid(True, linestyle='--', alpha=0.5)
plt.tight_layout()

# Save and show the plot
plt.savefig("youtube_throughput_plot.png", dpi=300)
plt.show()

print("Plot saved as 'youtube_throughput_plot.png'")

================================================================================
ANALYSIS AND OBSERVATIONS - DIFFERENT TYPES OF NETWORK ACTIVITIES
================================================================================

TEST 1: SPEEDTEST.NET TEST (Download + Upload)
Goal: Measure peak download and upload speeds and latency to an optimized server.

TEST 2: PING TEST TO GOOGLE DNS
Goal: Measure latency (RTT) and jitter to a reliable public DNS server (Google: 8.8.8.8).

TEST 3: LARGE FILE DOWNLOAD (~100 MB)
Goal: Capture a burst of continuous traffic to analyze throughput and buffering behavior.

TEST 4: VIDEO STREAMING
Goal: Monitor sustained throughput during real-world video streaming scenarios.

================================================================================
CURRENT ANALYSIS RESULTS
================================================================================
Analysis Date: ${new Date().toLocaleString()}

STATISTICS
==========
Total Packets Analyzed: ${stats.packetCount}
Mean Packet Length: ${stats.meanLength.toFixed(2)} bytes
Median Packet Length: ${stats.medianLength.toFixed(2)} bytes

Throughput (KB/s) by Time:
${stats.throughputData.map((d) => `  Time ${d.time}: ${d.throughput.toFixed(2)} KB/s`).join("\n")}

Packets by Time:
${stats.speedData.map((d) => `  Time ${d.time}: ${d.speed} packets`).join("\n")}

================================================================================
KEY FINDINGS AND INSIGHTS
================================================================================

1. THROUGHPUT: The Wi-Fi connection consistently demonstrated higher download and upload throughput compared to the tethered cellular connection. This is evident from both the Wireshark I/O graphs (taller peaks) and the Python speed test logs.

2. LATENCY AND JITTER: The Wi-Fi connection exhibited lower and more stable ping times. The cellular connection, while usable, showed higher jitter (as seen from the standard deviation of ping times), which can negatively impact real-time applications like VoIP and online gaming.

3. TRAFFIC COMPOSITION: Protocol hierarchy analysis confirmed that the majority of traffic during the Speedtest was encrypted (TLS), with TCP managing the reliable data transfer. This highlights the prevalence of secure communication on the modern web.

4. TOOL EFFICACY: The combination of Wireshark for deep packet inspection and Python for automated testing and visualization proved to be a powerful method for comprehensive network performance analysis.

================================================================================
CONCLUSION
================================================================================

This project successfully utilized Wireshark and Python to capture, analyze, and visualize network performance across different interfaces. The analysis confirms that for the tested environment, the Wi-Fi connection provided superior performance in terms of both throughput and latency stability compared to tethered cellular connection. The methodologies and scripts developed can be reused for ongoing network monitoring and troubleshooting.

The integration of this Wireshark Analyzer tool provides a user-friendly interface to perform similar analyses without requiring manual Python script execution, making network traffic analysis accessible to users of all skill levels.

================================================================================
Generated using Wireshark Analyzer - Network Traffic Analysis Tool
${new Date().toLocaleString()}
================================================================================
    `

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(report))
    element.setAttribute("download", `wireshark-report-${new Date().getTime()}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-emerald-400 flex items-center gap-2">
          <span className="text-2xl">📤</span> Upload CSV File
        </CardTitle>
        <CardDescription>Select your Wireshark exported CSV file</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center cursor-pointer hover:border-emerald-500 transition"
        >
          <input ref={fileInputRef} type="file" accept=".csv" onChange={handleFileSelect} className="hidden" />
          <p className="text-slate-400 font-medium">{file ? `✓ ${file.name}` : "Choose CSV File"}</p>
          <p className="text-sm text-slate-500 mt-2">Click to select or drag and drop</p>
        </div>

        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

        <Button
          onClick={analyzeCSV}
          disabled={!file || loading}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white"
        >
          {loading ? "Analyzing..." : "Analyze"}
        </Button>

        {stats && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-700 p-4 rounded-lg text-center">
                <p className="text-slate-400 text-sm">Total Packets Analyzed</p>
                <p className="text-2xl font-bold text-emerald-400">{stats.packetCount}</p>
              </div>
              <div className="bg-slate-700 p-4 rounded-lg text-center">
                <p className="text-slate-400 text-sm">Mean Packet Length</p>
                <p className="text-2xl font-bold text-emerald-400">{stats.meanLength.toFixed(0)} bytes</p>
              </div>
              <div className="bg-slate-700 p-4 rounded-lg text-center">
                <p className="text-slate-400 text-sm">Median Packet Length</p>
                <p className="text-2xl font-bold text-emerald-400">{stats.medianLength.toFixed(0)} bytes</p>
              </div>
            </div>

            <div className="bg-slate-700 p-4 rounded-lg">
              <h3 className="text-white font-semibold mb-4">Throughput vs Time (KB/s)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={stats.throughputData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="time" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1e293b", border: "none", borderRadius: "8px" }}
                    labelStyle={{ color: "#10b981" }}
                  />
                  <Line type="monotone" dataKey="throughput" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-slate-700 p-4 rounded-lg">
              <h3 className="text-white font-semibold mb-4">Network Speed over Time</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stats.speedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="time" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1e293b", border: "none", borderRadius: "8px" }}
                    labelStyle={{ color: "#10b981" }}
                  />
                  <Bar dataKey="speed" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
