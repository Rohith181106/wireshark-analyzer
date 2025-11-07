"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function LearnSection() {
  return (
    <div className="space-y-6">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-emerald-400">📚 About Wireshark Analyzer</CardTitle>
          <CardDescription>Learn more about network traffic analysis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-white font-semibold mb-2">What is Wireshark?</h3>
            <p className="text-slate-300">
              Wireshark is a network protocol analyzer that lets you see what's happening on your network at a
              microscopic level. It is the de facto standard across many commercial and non-profit enterprises,
              government agencies, and educational institutions.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">What This Tool Does</h3>
            <p className="text-slate-300">
              This Wireshark Analyzer simplifies network traffic analysis by allowing you to:
            </p>
            <ul className="text-slate-300 list-disc list-inside mt-2 space-y-1">
              <li>Upload and analyze Wireshark CSV exports</li>
              <li>Calculate network statistics (mean, median packet length)</li>
              <li>Visualize throughput and network speed over time</li>
              <li>Test your internet connection speed</li>
              <li>Generate downloadable analysis reports</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">Key Features</h3>
            <ul className="text-slate-300 list-disc list-inside space-y-1">
              <li>
                <strong>CSV Analysis:</strong> Upload exported Wireshark packets and get instant statistics
              </li>
              <li>
                <strong>Throughput Visualization:</strong> See KB/s transfer rates over time
              </li>
              <li>
                <strong>Network Speed Tracking:</strong> Monitor packet count variations
              </li>
              <li>
                <strong>Speed Test:</strong> Check your internet connection with real-time speedometer
              </li>
              <li>
                <strong>Report Generation:</strong> Download comprehensive analysis reports
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">How to Use</h3>
            <ol className="text-slate-300 list-decimal list-inside space-y-2">
              <li>Export your Wireshark capture as a CSV file from Wireshark</li>
              <li>Go to the Home tab and click "Choose CSV File"</li>
              <li>Select your exported CSV file</li>
              <li>Click "Analyze" to process the data</li>
              <li>View statistics, graphs, and download your report</li>
            </ol>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-emerald-400">🔍 Understanding the Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-white font-semibold mb-1">Total Packets</h3>
            <p className="text-slate-300 text-sm">The total number of network packets captured in your Wireshark log</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">Mean Packet Length</h3>
            <p className="text-slate-300 text-sm">The average size of all packets in bytes</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">Median Packet Length</h3>
            <p className="text-slate-300 text-sm">The middle value of packet sizes when sorted</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">Throughput (KB/s)</h3>
            <p className="text-slate-300 text-sm">Data transfer rate measured in kilobytes per second over time</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">Network Speed</h3>
            <p className="text-slate-300 text-sm">Number of packets transferred per time interval</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-emerald-400">🎥 Tutorial Video</CardTitle>
          <CardDescription>Learn Wireshark basics with our comprehensive tutorial</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-slate-300 mb-4">
            Watch this tutorial to understand how to use Wireshark for network traffic analysis and how to leverage this
            analyzer tool.
          </p>
          <a href="https://youtu.be/qTaOZrDnMzQ?si=JuGxfKPVmivJsVvW" target="_blank" rel="noopener noreferrer">
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">▶️ Watch Tutorial on YouTube</Button>
          </a>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-emerald-400">📖 References</CardTitle>
          <CardDescription>Helpful resources and documentation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <h3 className="text-white font-semibold mb-1">1. ChatGPT</h3>
            <a
              href="https://chatgpt.com/?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 underline text-sm"
            >
              https://chatgpt.com/?utm_source=chatgpt.com
            </a>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-1">2. v0 AI Tool</h3>
            <a
              href="https://v0.app/?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 underline text-sm"
            >
              https://v0.app/?utm_source=chatgpt.com
            </a>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-1">3. Wireshark Guide</h3>
            <a
              href="https://www.wireshark.org/docs/wsug_html/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 underline text-sm"
            >
              https://www.wireshark.org/docs/wsug_html/
            </a>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-1">4. GitHub</h3>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 underline text-sm"
            >
              https://github.com/
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
