"use client"

import React from "react"
import { DollarSign, Users, PlayCircle, TrendingUp, Upload, Activity } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts"

const revenueData = [
  { name: 'Mon', revenue: 400 },
  { name: 'Tue', revenue: 300 },
  { name: 'Wed', revenue: 600 },
  { name: 'Thu', revenue: 800 },
  { name: 'Fri', revenue: 500 },
  { name: 'Sat', revenue: 900 },
  { name: 'Sun', revenue: 1200 },
]

export default function CreatorDashboardPage() {
  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Creator Studio</h1>
          <p className="text-white/50">Overview of your channel&apos;s performance.</p>
        </div>
        <div className="flex items-center gap-3">
             <Button variant="outline" className="border-white/10">View Analytics</Button>
             <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
                <Upload className="w-4 h-4" /> Upload New
             </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
            { label: "Total Revenue", value: "$4,231.00", change: "+12%", icon: DollarSign, color: "text-green-500" },
            { label: "Subscribers", value: "2,543", change: "+48", icon: Users, color: "text-blue-500" },
            { label: "Total Views", value: "45.2k", change: "+8%", icon: PlayCircle, color: "text-purple-500" },
            { label: "Engagement", value: "18%", change: "+2%", icon: Activity, color: "text-orange-500" },
        ].map((stat, i) => (
            <Card key={i} className="p-6 bg-white/5 border-white/10 flex flex-col justify-between hover:bg-white/[0.07] transition-colors">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-white/50 text-sm font-medium">{stat.label}</span>
                    <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                        <stat.icon className="w-4 h-4" />
                    </div>
                </div>
                <div>
                    <div className="text-2xl font-bold mb-1">{stat.value}</div>
                    <div className="text-xs text-green-400 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {stat.change} vs last month
                    </div>
                </div>
            </Card>
        ))}
      </div>

      {/* Charts & Activity */}
      <div className="grid lg:grid-cols-3 gap-8">
          {/* Revenue Chart */}
          <Card className="lg:col-span-2 p-6 bg-white/5 border-white/10">
              <div className="flex items-center justify-between mb-8">
                  <h3 className="font-bold text-lg">Revenue History</h3>
                  <select className="bg-black/20 border border-white/10 rounded-md text-sm px-2 py-1 outline-none focus:border-white/20">
                      <option>Last 7 days</option>
                      <option>Last 30 days</option>
                      <option>Last 90 days</option>
                  </select>
              </div>
              <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueData}>
                          <defs>
                              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                              </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} tickFormatter={(value) => `$${value}`} />
                          <Tooltip 
                              contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                              itemStyle={{ color: '#fff' }}
                          />
                          <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                      </AreaChart>
                  </ResponsiveContainer>
              </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6 bg-white/5 border-white/10">
              <h3 className="font-bold text-lg mb-6">Recent Activity</h3>
              <div className="space-y-6">
                  {[
                      { user: "Sarah J.", action: "subscribed to", target: "Tier 2", time: "2 min ago", avatar: "SJ" },
                      { user: "Mike T.", action: "liked", target: "Cinematic Lighting", time: "15 min ago", avatar: "MT" },
                      { user: "Alex D.", action: "commented on", target: "Vlog #45", time: "1 hour ago", avatar: "AD" },
                      { user: "System", action: "Payout processed", target: "$1,240.00", time: "5 hours ago", avatar: "SYS" },
                  ].map((item, i) => (
                      <div key={i} className="flex gap-4">
                          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-white/70 border border-white/5">
                              {item.avatar}
                          </div>
                          <div>
                              <p className="text-sm text-white/80">
                                  <span className="font-bold text-white">{item.user}</span> {item.action} <span className="text-blue-400">{item.target}</span>
                              </p>
                              <p className="text-xs text-white/30 mt-1">{item.time}</p>
                          </div>
                      </div>
                  ))}
              </div>
              <Button variant="ghost" className="w-full mt-6 text-white/50 hover:text-white border border-white/5">
                  View All Activity
              </Button>
          </Card>
      </div>

    </div>
  )
}
