"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HelpSection() {
  return (
    <div className="space-y-6">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-emerald-400">❓ Frequently Asked Questions</CardTitle>
          <CardDescription>Get help with using Wireshark Analyzer</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-white font-semibold mb-2">How do I export a CSV file from Wireshark?</h3>
            <p className="text-slate-300 text-sm">
              1. Open your packet capture in Wireshark
              <br />
              2. Go to File → Export As
              <br />
              3. Choose CSV format
              <br />
              4. Save the file to your computer
              <br />
              5. Upload it using this tool
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">What CSV columns are required?</h3>
            <p className="text-slate-300 text-sm">
              The analyzer requires: No, Time, Source, Destination, Protocol, Length, and Info columns. These are
              standard in Wireshark exports.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">Why doesn't the speed test work?</h3>
            <p className="text-slate-300 text-sm">
              The speed test requires an active internet connection. Please ensure you are connected to the internet and
              try again.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">Can I analyze multiple CSV files?</h3>
            <p className="text-slate-300 text-sm">
              Yes! Simply upload each file one at a time. Each analysis will show separate statistics and you can
              download individual reports.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">What formats can I download?</h3>
            <p className="text-slate-300 text-sm">
              Reports are downloaded as text files (.txt) containing all statistics, graphs data, and packet
              information.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">Is my data secure?</h3>
            <p className="text-slate-300 text-sm">
              All analysis is performed locally in your browser. Your CSV files are not stored on any server and are not
              shared with third parties.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-emerald-400">⚙️ Troubleshooting</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-white font-semibold mb-1">File upload not working</h3>
            <p className="text-slate-300 text-sm">
              Ensure your file is in CSV format and try refreshing the page. Check that the file size is reasonable
              (under 100MB).
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">No data in analysis results</h3>
            <p className="text-slate-300 text-sm">
              Verify that your CSV has valid packet data with the required columns: No, Time, Length, etc.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">Graphs not displaying</h3>
            <p className="text-slate-300 text-sm">
              Try refreshing the page or clearing your browser cache. Ensure JavaScript is enabled.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">Speed test showing 0 Mbps</h3>
            <p className="text-slate-300 text-sm">
              Check your internet connection. The test simulates realistic speed measurements based on your connection
              quality.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-emerald-400">📞 Support</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-slate-300 mb-4">
            For additional help or bug reports, please contact the development team:
          </p>
          <ul className="text-slate-300 space-y-2">
            <li>
              <strong>Rohith S</strong> (24BCE5245)
            </li>
            <li>
              <strong>Majunu M</strong> (24BCE5163)
            </li>
            <li>
              <strong>LaxithAbinesh SK</strong> (24BCE5230)
            </li>
          </ul>
          <p className="text-slate-400 text-sm mt-4">Guided by: Dr. Swaminathan Annadurai</p>
        </CardContent>
      </Card>
    </div>
  )
}
