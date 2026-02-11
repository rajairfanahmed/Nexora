"use client"

import { User, Bell, MoreHorizontal, UserMinus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const following = [
    {
        name: "Aria Vance",
        tier: "VIP",
        since: "Jan 12, 2024",
        status: "active",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60"
    },
    {
        name: "Code Weaver",
        tier: "Mentorship",
        since: "Dec 05, 2023",
        status: "active",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=60"
    },
    {
        name: "Lumina Labs",
        tier: "Supporter",
        since: "Feb 01, 2024",
        status: "expiring",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=60"
    }
]

export default function FollowingPage() {
  return (
    <div className="space-y-8 pb-20">
      <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Following</h1>
            <p className="text-white/50">Manage your subscriptions and creators.</p>
          </div>
      </header>

      <div className="grid gap-4">
          {following.map((creator, i) => (
              <Card key={i} className="p-4 flex items-center justify-between bg-white/5 border-white/10 hover:bg-white/[0.07] transition-colors">
                  <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12 border border-white/10">
                          <AvatarImage src={creator.avatar} />
                          <AvatarFallback>CW</AvatarFallback>
                      </Avatar>
                      <div>
                          <h3 className="font-bold text-lg">{creator.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-white/50">
                              <Badge variant="outline" className={`border-none ${creator.status === 'expiring' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                  {creator.status === 'expiring' ? 'Expiring Soon' : 'Active'}
                              </Badge>
                              <span>•</span>
                              <span>{creator.tier} Plan</span>
                              <span className="hidden md:inline">•</span>
                              <span className="hidden md:inline">Since {creator.since}</span>
                          </div>
                      </div>
                  </div>

                  <div className="flex items-center gap-2">
                       <Button size="sm" variant="secondary" className="hidden md:flex bg-white/10 hover:bg-white/20 text-white">
                           View Profile
                       </Button>
                       <DropdownMenu>
                           <DropdownMenuTrigger asChild>
                               <Button size="icon" variant="ghost" className="h-9 w-9 text-white/50 hover:text-white">
                                   <MoreHorizontal className="w-5 h-5" />
                               </Button>
                           </DropdownMenuTrigger>
                           <DropdownMenuContent align="end" className="bg-[#1A1A1A] border-white/10 text-white">
                               <DropdownMenuItem className="hover:bg-white/10 cursor-pointer">
                                   <Bell className="w-4 h-4 mr-2" /> Notification Settings
                               </DropdownMenuItem>
                               <DropdownMenuItem className="hover:bg-white/10 cursor-pointer text-red-400 focus:text-red-400">
                                   <UserMinus className="w-4 h-4 mr-2" /> Unsubscribe
                               </DropdownMenuItem>
                           </DropdownMenuContent>
                       </DropdownMenu>
                  </div>
              </Card>
          ))}

          {/* Empty State visual check (commented out) */}
          {/* <div className="text-center py-20 opacity-50">You're not following any creators yet.</div> */}
      </div>
    </div>
  )
}
