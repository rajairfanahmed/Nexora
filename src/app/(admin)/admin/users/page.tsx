"use client"

import React, { useState } from "react"
import { 
  Search, 
  MoreVertical, 
  Shield, 
  CheckCircle, 
  Ban, 
  Trash2, 
  Filter
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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

// Mock data
const users = [
  { id: 1, name: "Alex Johnson", email: "alex@example.com", role: "Subscriber", status: "Active", joinDate: "Oct 24, 2024", avatar: "AJ" },
  { id: 2, name: "Sarah Williams", email: "sarah.w@example.com", role: "Creator", status: "Active", joinDate: "Sep 12, 2024", avatar: "SW" },
  { id: 3, name: "Michael Brown", email: "mike.b@example.com", role: "Subscriber", status: "Suspended", joinDate: "Aug 05, 2024", avatar: "MB" },
  { id: 4, name: "Emily Davis", email: "emily.d@example.com", role: "Admin", status: "Active", joinDate: "Jan 15, 2024", avatar: "ED" },
  { id: 5, name: "David Wilson", email: "david.w@example.com", role: "Creator", status: "Pending", joinDate: "Oct 28, 2024", avatar: "DW" },
  { id: 6, name: "Jessica Taylor", email: "jess.t@example.com", role: "Subscriber", status: "Active", joinDate: "Oct 20, 2024", avatar: "JT" },
  { id: 7, name: "Robert Miller", email: "rob.m@example.com", role: "Subscriber", status: "Banned", joinDate: "Jul 22, 2024", avatar: "RM" },
]

export default function UserManagementPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("All")

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === "All" || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">User Management</h1>
          <p className="text-white/50">Manage access and roles for all platform users.</p>
        </div>
      </div>

      {/* Filters & Actions */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <Input 
            placeholder="Search users by name or email..." 
            className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-red-500/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
           {["All", "Subscriber", "Creator", "Admin"].map((role) => (
             <Button 
                key={role}
                variant={roleFilter === role ? "default" : "outline"}
                className={roleFilter === role ? "bg-red-600 hover:bg-red-500" : "border-white/10 text-white/60 hover:text-white hover:bg-white/5"}
                onClick={() => setRoleFilter(role)}
             >
                {role}
             </Button>
           ))}
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-xl border border-white/10 overflow-hidden bg-black/20">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/10 hover:bg-white/5">
              <TableHead className="text-white/60">User</TableHead>
              <TableHead className="text-white/60">Role</TableHead>
              <TableHead className="text-white/60">Status</TableHead>
              <TableHead className="text-white/60">Joined</TableHead>
              <TableHead className="text-white/60 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id} className="border-white/5 hover:bg-white/[0.02]">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9 bg-white/10 border border-white/10">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} />
                        <AvatarFallback className="text-xs bg-transparent text-white/70">{user.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-white">{user.name}</div>
                      <div className="text-xs text-white/50">{user.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`border-white/10 ${
                    user.role === 'Admin' ? 'text-red-400 bg-red-500/10' : 
                    user.role === 'Creator' ? 'text-purple-400 bg-purple-500/10' : 
                    'text-blue-400 bg-blue-500/10'
                  }`}>
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>
                   <div className="flex items-center gap-2">
                       <div className={`w-2 h-2 rounded-full ${
                           user.status === 'Active' ? 'bg-green-500' :
                           user.status === 'Suspended' ? 'bg-orange-500' :
                           user.status === 'Banned' ? 'bg-red-500' : 'bg-gray-500'
                       }`} />
                       <span className="text-white/70 text-sm">{user.status}</span>
                   </div>
                </TableCell>
                <TableCell className="text-white/50 text-sm">{user.joinDate}</TableCell>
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
                      <DropdownMenuItem className="hover:bg-white/10 cursor-pointer">Edit Details</DropdownMenuItem>
                      <DropdownMenuSeparator className="bg-white/10" />
                      {user.role !== 'Admin' && (
                          <DropdownMenuItem className="hover:bg-white/10 cursor-pointer text-red-400 focus:text-red-400 group">
                              <Shield className="w-4 h-4 mr-2 group-hover:text-red-400" /> Make Admin
                          </DropdownMenuItem>
                      )}
                      <DropdownMenuItem className="hover:bg-white/10 cursor-pointer text-orange-400 focus:text-orange-400">
                          <Ban className="w-4 h-4 mr-2" /> Suspend User
                      </DropdownMenuItem>
                      <DropdownMenuItem className="hover:bg-white/10 cursor-pointer text-red-500 focus:text-red-500">
                          <Trash2 className="w-4 h-4 mr-2" /> Delete Account
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filteredUsers.length === 0 && (
            <div className="p-12 text-center text-white/30">
                No users found matching your criteria.
            </div>
        )}
      </div>
    </div>
  )
}
