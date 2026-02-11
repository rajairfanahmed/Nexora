"use client"

import { useState } from "react"
import { Bell, CreditCard, Shield, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const notifications = [
    { type: "content", title: "New Video: Design Systems 101", desc: "Aria Vance uploaded a new video.", time: "2 hours ago", read: false },
    { type: "billing", title: "Payment Successful", desc: "Receipt for $15.00 USD", time: "1 day ago", read: true },
    { type: "system", title: "Welcome to Nexora Pro", desc: "Thanks for joining! Start by exploring creators.", time: "2 days ago", read: true },
]

export default function NotificationsPage() {
  const [filter, setFilter] = useState("all")

  return (
    <div className="space-y-8 pb-20">
      <header className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Notifications</h1>
          <Button variant="ghost" className="text-blue-400 hover:text-blue-300">Mark all as read</Button>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-2">
          {["All", "Unread", "Content", "Billing", "System"].map((f) => (
              <Button 
                key={f} 
                variant={filter === f.toLowerCase() ? "secondary" : "outline"} 
                onClick={() => setFilter(f.toLowerCase())}
                className={filter === f.toLowerCase() ? "bg-white text-black" : "bg-transparent border-white/10 text-white/50 hover:text-white hover:bg-white/10"}
              >
                  {f}
              </Button>
          ))}
      </div>

      <div className="space-y-2">
          {notifications.map((notif, i) => (
              <div 
                key={i} 
                className={`flex gap-4 p-4 rounded-xl border transition-all ${notif.read ? 'bg-transparent border-transparent hover:bg-white/5' : 'bg-white/5 border-white/10 hover:border-white/20'}`}
              >
                  <div className={`mt-1 h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${notif.read ? 'bg-white/5 text-white/30' : 'bg-blue-500/20 text-blue-400'}`}>
                      {notif.type === 'content' && <Zap className="w-5 h-5" />}
                      {notif.type === 'billing' && <CreditCard className="w-5 h-5" />}
                      {notif.type === 'system' && <Shield className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                      <div className="flex justify-between items-start">
                          <h3 className={`font-semibold ${!notif.read && 'text-white'}`}>{notif.title}</h3>
                          <span className="text-xs text-white/30 whitespace-nowrap ml-4">{notif.time}</span>
                      </div>
                      <p className="text-sm text-white/60 mt-1">{notif.desc}</p>
                  </div>
                  {!notif.read && (
                      <div className="mt-2 h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                  )}
              </div>
          ))}
      </div>
    </div>
  )
}
