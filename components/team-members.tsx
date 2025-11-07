"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function TeamMembers() {
  const teamMembers = [
    {
      name: "Rohith S",
      regNo: "24BCE5245",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rohith1-xw0K3diJgRz4y7sOKsvGPpyjaWyM0y.jpg",
    },
    {
      name: "Majunu M",
      regNo: "24BCE5163",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Majunu-p0AxPK1hoQXArofXdoaLSw57H7dNG0.jpg",
    },
    {
      name: "LaxithAbinesh SK",
      regNo: "24BCE5230",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Laxith-o5H8o1yrBPynlLB3846OmKqltTqwgN.jpg",
    },
  ]

  const guide = {
    name: "Dr. Swaminathan Annadurai",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Swaminathan-OrTTNmPTZ5PZHHfDQSuvlDZWyGKt27.jpg",
  }

  return (
    <div className="space-y-8">
      {/* Team Members Section */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-emerald-400">Team Members</CardTitle>
          <CardDescription>Developers of Wireshark Analyzer</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div key={member.regNo} className="flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-emerald-400 mb-4 bg-slate-700">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-white font-semibold text-lg">{member.name}</h3>
                <p className="text-emerald-400 text-sm">{member.regNo}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Guided By Section */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-emerald-400">Guided By</CardTitle>
          <CardDescription>Project Mentor</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center text-center">
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-emerald-400 mb-6 bg-slate-700">
              <img src={guide.image || "/placeholder.svg"} alt={guide.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="text-white font-semibold text-xl">{guide.name}</h3>
            <p className="text-emerald-400 text-sm mt-2">Project Guide</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
