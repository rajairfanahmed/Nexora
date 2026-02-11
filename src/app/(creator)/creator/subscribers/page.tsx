"use client"

import React from "react"
import { Search, Download, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function SubscribersPage() {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Subscribers</h1>
          <p className="text-white/50">Manage and analyze your audience.</p>
        </div>
        <Button variant="outline" className="border-white/10 gap-2">
            <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

     {/* Stats for Subs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="text-sm text-white/50 mb-1">Total Active</div>
              <div className="text-3xl font-bold">2,543</div>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="text-sm text-white/50 mb-1">New This Month</div>
              <div className="text-3xl font-bold text-green-400">+148</div>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="text-sm text-white/50 mb-1">Churn Rate</div>
              <div className="text-3xl font-bold text-red-400">1.2%</div>
          </div>
      </div>

      {/* List */}
      <div className="space-y-4">
          <div className="flex items-center gap-4">
               <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input placeholder="Search subscribers..." className="pl-9 bg-white/5 border-white/10" />
               </div>
          </div>

          <div className="rounded-xl border border-white/10 overflow-hidden">
            <Table>
                <TableHeader className="bg-white/5">
                    <TableRow className="border-white/10 hover:bg-white/5">
                        <TableHead className="text-white/60">Subscriber</TableHead>
                        <TableHead className="text-white/60">Status</TableHead>
                        <TableHead className="text-white/60">Tier</TableHead>
                        <TableHead className="text-white/60">Joined</TableHead>
                        <TableHead className="text-white/60 text-right">LTV</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/[0.02]">
                            <TableCell className="font-medium">
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={`https://i.pravatar.cc/150?u=${i}`} />
                                        <AvatarFallback>U</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="text-white">Alex Johnson</div>
                                        <div className="text-xs text-white/40">alex@example.com</div>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">Active</Badge>
                            </TableCell>
                            <TableCell>
                                 <div className="flex items-center gap-1 text-sm">
                                     <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                     Tier 2
                                 </div>
                            </TableCell>
                            <TableCell className="text-white/50">Oct 24, 2023</TableCell>
                            <TableCell className="text-right font-mono text-white/80">$450.00</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </div>
      </div>
    </div>
  )
}
