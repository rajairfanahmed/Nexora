"use client"

import React, { useState } from "react"
import { 
  Search, 
  MoreVertical, 
  CheckCircle, 
  XCircle, 
  Clock
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const creators = [
  { id: 1, name: "Sarah Williams", email: "sarah.w@example.com", subscribers: 1250, revenue: "$12,450", status: "Verified", avatar: "SW" },
  { id: 2, name: "David Wilson", email: "david.w@example.com", subscribers: 0, revenue: "$0", status: "Pending", avatar: "DW" },
  { id: 3, name: "Tech Reviews", email: "tech@example.com", subscribers: 5400, revenue: "$45,200", status: "Verified", avatar: "TR" },
  { id: 4, name: "Gaming Hub", email: "game@example.com", subscribers: 890, revenue: "$5,100", status: "Suspended", avatar: "GH" },
  { id: 5, name: "Cooking 101", email: "cook@example.com", subscribers: 120, revenue: "$450", status: "Pending", avatar: "C1" },
]

export default function CreatorManagementPage() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredCreators = creators.filter(creator => {
    if (activeTab === "all") return true
    if (activeTab === "pending") return creator.status === "Pending"
    if (activeTab === "verified") return creator.status === "Verified"
    if (activeTab === "suspended") return creator.status === "Suspended"
    return true
  })

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Creator Management</h1>
          <p className="text-white/50">Verify accounts and manage creator statuses.</p>
        </div>
      </div>

      <Tabs defaultValue="all" onValueChange={setActiveTab} className="w-full">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
            <TabsList className="bg-white/5 border border-white/10 w-full md:w-auto p-1">
                <TabsTrigger value="all" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">All Creators</TabsTrigger>
                <TabsTrigger value="pending" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Pending Approval</TabsTrigger>
                <TabsTrigger value="verified" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Verified</TabsTrigger>
                <TabsTrigger value="suspended" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Suspended</TabsTrigger>
            </TabsList>
            
            <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input 
                    placeholder="Search creators..." 
                    className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-red-500/50"
                />
            </div>
        </div>

        <TabsContent value={activeTab} className="mt-0">
            <div className="rounded-xl border border-white/10 overflow-hidden bg-black/20">
                <Table>
                <TableHeader className="bg-white/5">
                    <TableRow className="border-white/10 hover:bg-white/5">
                    <TableHead className="text-white/60">Creator</TableHead>
                    <TableHead className="text-white/60">Subscribers</TableHead>
                    <TableHead className="text-white/60">Total Revenue</TableHead>
                    <TableHead className="text-white/60">Status</TableHead>
                    <TableHead className="text-white/60 text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredCreators.map((creator) => (
                    <TableRow key={creator.id} className="border-white/5 hover:bg-white/[0.02]">
                        <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9 bg-white/10 border border-white/10">
                                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${creator.name}`} />
                                <AvatarFallback className="text-xs bg-transparent text-white/70">{creator.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                            <div className="font-medium text-white">{creator.name}</div>
                            <div className="text-xs text-white/50">{creator.email}</div>
                            </div>
                        </div>
                        </TableCell>
                        <TableCell className="text-white/70 font-mono">{creator.subscribers.toLocaleString()}</TableCell>
                        <TableCell className="text-green-400 font-mono font-medium">{creator.revenue}</TableCell>
                        <TableCell>
                            <Badge variant="outline" className={`border-none ${
                                creator.status === 'Verified' ? 'text-green-400 bg-green-500/10' : 
                                creator.status === 'Pending' ? 'text-orange-400 bg-orange-500/10' : 
                                'text-red-400 bg-red-500/10'
                            }`}>
                                {creator.status === 'Verified' && <CheckCircle className="w-3 h-3 mr-1" />}
                                {creator.status === 'Pending' && <Clock className="w-3 h-3 mr-1" />}
                                {creator.status === 'Suspended' && <XCircle className="w-3 h-3 mr-1" />}
                                {creator.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-white/50 hover:text-white">
                                <MoreVertical className="w-4 h-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-[#1A1A1A] border-white/10 text-white">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem className="hover:bg-white/10 cursor-pointer">View Profile</DropdownMenuItem>
                            {creator.status === 'Pending' && (
                                <>
                                    <DropdownMenuItem className="hover:bg-white/10 cursor-pointer text-green-400 focus:text-green-400">Approve Application</DropdownMenuItem>
                                    <DropdownMenuItem className="hover:bg-white/10 cursor-pointer text-red-400 focus:text-red-400">Reject Application</DropdownMenuItem>
                                </>
                            )}
                            {creator.status === 'Verified' && (
                                <DropdownMenuItem className="hover:bg-white/10 cursor-pointer text-orange-400 focus:text-orange-400">Suspend Creator</DropdownMenuItem>
                            )}
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
                {filteredCreators.length === 0 && (
                    <div className="p-12 text-center text-white/30">
                        No creators found for this status.
                    </div>
                )}
            </div>
        </TabsContent>
      </Tabs>
      
    </div>
  )
}
