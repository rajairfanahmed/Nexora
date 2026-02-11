"use client"

import React from "react"
import { 
  Users, 
  Video, 
  Flag, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  Activity,
  ArrowUpRight
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts"

const revenueData = [
  { name: 'Jan', revenue: 45000 },
  { name: 'Feb', revenue: 52000 },
  { name: 'Mar', revenue: 48000 },
  { name: 'Apr', revenue: 61000 },
  { name: 'May', revenue: 55000 },
  { name: 'Jun', revenue: 67000 },
  { name: 'Jul', revenue: 72000 },
]

export default function AdminOverviewPage() {
  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Admin Dashboard</h1>
          <p className="text-white/50">Platform-wide overview and key metrics.</p>
        </div>
        <div className="flex items-center gap-3">
             <Button variant="outline" className="border-white/10">Download Report</Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
            { label: "Total Revenue", value: "$842k", change: "+12%", icon: DollarSign, color: "text-green-500", bg: "bg-green-500/10" },
            { label: "Active Users", value: "124k", change: "+5.2%", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
            { label: "Active Creators", value: "3.2k", change: "+18%", icon: Video, color: "text-purple-500", bg: "bg-purple-500/10" },
            { label: "Pending Approvals", value: "48", change: "-2", icon: CheckCircle, color: "text-orange-500", bg: "bg-orange-500/10" },
            { label: "Flagged Content", value: "15", change: "+3", icon: Flag, color: "text-red-500", bg: "bg-red-500/10" },
        ].map((stat, i) => (
            <Card key={i} className="p-5 bg-white/5 border-white/10 hover:bg-white/[0.07] transition-all group">
                <div className="flex justify-between items-start mb-4">
                    <div className={`p-2 rounded-lg ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                        <stat.icon className="w-5 h-5" />
                    </div>
                   <Badge variant="glass" className="text-xs font-mono">
                      {stat.change}
                   </Badge>
                </div>
                <div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                     <span className="text-white/50 text-xs font-medium uppercase tracking-wide">{stat.label}</span>
                </div>
            </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Revenue Chart */}
          <Card className="lg:col-span-2 p-6 bg-white/5 border-white/10">
              <div className="flex items-center justify-between mb-8">
                  <div>
                      <h3 className="font-bold text-lg text-white">Platform Revenue</h3>
                      <p className="text-white/40 text-xs">Gross revenue before creator payouts</p>
                  </div>
                  <select className="bg-black/20 border border-white/10 rounded-md text-sm px-2 py-1 outline-none text-white/70">
                      <option>Last 6 Months</option>
                      <option>This Year</option>
                  </select>
              </div>
              <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueData}>
                          <defs>
                              <linearGradient id="colorAdminRevenue" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                              </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} tickFormatter={(value) => `$${value/1000}k`} />
                          <Tooltip 
                              contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                              itemStyle={{ color: '#fff' }}
                          />
                          <Area type="monotone" dataKey="revenue" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorAdminRevenue)" />
                      </AreaChart>
                  </ResponsiveContainer>
              </div>
          </Card>

          {/* Activity / Info Column */}
          <div className="space-y-8">
              
              {/* Recent Reports */}
              <Card className="p-6 bg-white/5 border-white/10">
                  <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-lg text-white flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-red-500" /> Recent Reports
                      </h3>
                      <Button variant="link" size="sm" className="text-red-400 h-auto p-0">View All</Button>
                  </div>
                  <div className="space-y-4">
                      {[
                          { reason: "Inappropriate Content", target: "Video: Day in Life...", reportedBy: "user123", time: "10m ago" },
                          { reason: "Copyright Violation", target: "Audio: Summer Mix", reportedBy: "SonyMusic", time: "1h ago" },
                          { reason: "Spam / Scam", target: "User: CryptoKing", reportedBy: "Multiple", time: "3h ago" },
                      ].map((item, i) => (
                          <div key={i} className="flex gap-4 p-3 rounded-lg bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-colors cursor-pointer group">
                              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
                                  <Flag className="w-5 h-5" />
                              </div>
                              <div>
                                  <p className="font-medium text-sm text-white group-hover:text-red-400 transition-colors">{item.reason}</p>
                                  <p className="text-xs text-white/50 mt-1 truncate max-w-[180px]">{item.target}</p>
                                  <div className="flex items-center gap-2 mt-2">
                                    <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white/60">{item.time}</span>
                                  </div>
                              </div>
                          </div>
                      ))}
                  </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6 bg-gradient-to-br from-red-900/20 to-black border-red-500/20 border">
                  <h3 className="font-bold text-lg text-white mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline" className="border-red-500/30 hover:bg-red-500/10 hover:text-red-400 text-white/80 justify-start">
                          <CheckCircle className="w-4 h-4 mr-2" /> Verify Creator
                      </Button>
                      <Button variant="outline" className="border-red-500/30 hover:bg-red-500/10 hover:text-red-400 text-white/80 justify-start">
                          <Flag className="w-4 h-4 mr-2" /> Review Flags
                      </Button>
                      <Button variant="outline" className="border-red-500/30 hover:bg-red-500/10 hover:text-red-400 text-white/80 justify-start">
                          <DollarSign className="w-4 h-4 mr-2" /> Process Payout
                      </Button>
                      <Button variant="outline" className="border-red-500/30 hover:bg-red-500/10 hover:text-red-400 text-white/80 justify-start">
                          <Activity className="w-4 h-4 mr-2" /> Sys. Health
                      </Button>
                  </div>
              </Card>

          </div>
      </div>
    </div>
  )
}
