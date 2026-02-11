"use client"

import React from "react"
import { Card } from "@/components/ui/card"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts"

const data = [
  { name: 'Jan', views: 4000, subs: 240 },
  { name: 'Feb', views: 3000, subs: 139 },
  { name: 'Mar', views: 2000, subs: 98 },
  { name: 'Apr', views: 2780, subs: 390 },
  { name: 'May', views: 1890, subs: 480 },
  { name: 'Jun', views: 2390, subs: 380 },
  { name: 'Jul', views: 3490, subs: 430 },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 pb-20">
      <div>
         <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
         <p className="text-white/50">Deep dive into your audience behavior.</p>
      </div>

      {/* Main Charts */}
      <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-6 bg-white/5 border-white/10">
              <h3 className="font-bold text-lg mb-6">Views Growth</h3>
              <div className="h-[300px] w-full">
                  <ResponsiveContainer>
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} />
                            <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)' }} />
                            <Line type="monotone" dataKey="views" stroke="#8884d8" strokeWidth={2} dot={false} />
                        </LineChart>
                  </ResponsiveContainer>
              </div>
          </Card>

           <Card className="p-6 bg-white/5 border-white/10">
              <h3 className="font-bold text-lg mb-6">Subscriber Acquisition</h3>
              <div className="h-[300px] w-full">
                  <ResponsiveContainer>
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} />
                            <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)' }} />
                            <Bar dataKey="subs" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                  </ResponsiveContainer>
              </div>
          </Card>
      </div>

       {/* Maps / Demographics Placeholders */}
       <div className="grid md:grid-cols-3 gap-6">
           <Card className="p-6 bg-white/5 border-white/10">
               <h3 className="font-bold mb-4">Top Countries</h3>
               <div className="space-y-3">
                   {[{c: "USA", v: "45%"}, {c: "UK", v: "15%"}, {c: "Germany", v: "10%"}].map((i) => (
                       <div key={i.c} className="flex justify-between text-sm">
                           <span className="text-white/60">{i.c}</span>
                           <span className="font-bold">{i.v}</span>
                       </div>
                   ))}
               </div>
           </Card>
            <Card className="p-6 bg-white/5 border-white/10">
               <h3 className="font-bold mb-4">Devices</h3>
               <div className="space-y-3">
                   {[{c: "Mobile", v: "65%"}, {c: "Desktop", v: "25%"}, {c: "Tablet", v: "10%"}].map((i) => (
                       <div key={i.c} className="flex justify-between text-sm">
                           <span className="text-white/60">{i.c}</span>
                           <span className="font-bold">{i.v}</span>
                       </div>
                   ))}
               </div>
           </Card>
       </div>
    </div>
  )
}
