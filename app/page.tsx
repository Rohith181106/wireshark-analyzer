"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import CSVAnalyzer from "@/components/csv-analyzer"
import SpeedTest from "@/components/speed-test"
import TeamMembers from "@/components/team-members"
import LearnSection from "@/components/learn-section"
import HelpSection from "@/components/help-section"

export default function Home() {
  const [activeTab, setActiveTab] = useState("home")
  const [stats, setStats] = useState<any>(null)

  const downloadReport = () => {
    if (!stats) return

    const report = `
WIRESHARK ANALYZER - NETWORK TRAFFIC REPORT
============================================

Analysis Date: ${new Date().toLocaleString()}

STATISTICS
==========
Total Packets: ${stats.packetCount}
Mean Packet Length: ${stats.meanLength.toFixed(2)} bytes
Median Packet Length: ${stats.medianLength.toFixed(2)} bytes

Throughput (KB/s) by Time:
${stats.throughputData.map((d: any) => `${d.time}: ${d.throughput.toFixed(2)}`).join("\n")}

Packets by Time:
${stats.speedData.map((d: any) => `${d.time}: ${d.speed}`).join("\n")}
    `

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(report))
    element.setAttribute("download", "wireshark-report.txt")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">~</span>
              </div>
              <h1 className="text-xl font-bold text-white">Wireshark Analyzer</h1>
            </div>
            <nav className="hidden md:flex items-center gap-1">
              <Button
                variant={activeTab === "home" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("home")}
                className="text-sm"
              >
                Home
              </Button>
              <Button
                variant={activeTab === "learn" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("learn")}
                className="text-sm"
              >
                Learn
              </Button>
              <Button
                variant={activeTab === "help" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("help")}
                className="text-sm"
              >
                Help
              </Button>
              <Button
                onClick={downloadReport}
                disabled={!stats}
                size="sm"
                className="text-sm bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                📥 Download Report
              </Button>
              <Button
                variant={activeTab === "developed" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("developed")}
                className="text-sm"
              >
                Developed By
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-4 mb-8 bg-slate-800">
            <TabsTrigger value="home">Home</TabsTrigger>
            <TabsTrigger value="learn">Learn</TabsTrigger>
            <TabsTrigger value="help">Help</TabsTrigger>
            <TabsTrigger value="developed">Team</TabsTrigger>
          </TabsList>

          {/* Home Tab */}
          <TabsContent value="home" className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
                Network Traffic Analysis Made Simple
              </h2>
              <p className="text-lg text-slate-300 text-balance">
                Upload your Wireshark CSV files and get instant insights on network performance
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <CSVAnalyzer onStatsUpdate={setStats} />
              <SpeedTest />
            </div>
          </TabsContent>

          {/* Learn Tab */}
          <TabsContent value="learn">
            <LearnSection />
          </TabsContent>

          {/* Help Tab */}
          <TabsContent value="help">
            <HelpSection />
          </TabsContent>

          {/* Developed By Tab */}
          <TabsContent value="developed">
            <TeamMembers />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
