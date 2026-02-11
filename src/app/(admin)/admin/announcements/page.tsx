"use client"

import React from "react"
import { 
  Megaphone,
  Plus,
  Calendar,
  Send,
  Trash2,
  Edit2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const announcements = [
  { id: 1, title: "Platform Maintenance Scheduled", recipient: "All Users", status: "Scheduled", date: "Oct 30, 2024", priority: "High" },
  { id: 2, title: "New Creator Tools Available", recipient: "Creators", status: "Sent", date: "Oct 25, 2024", priority: "Medium" },
  { id: 3, title: "Welcome to Nexora 2.0", recipient: "All Users", status: "Sent", date: "Oct 01, 2024", priority: "Low" },
]

export default function AnnouncementsPage() {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Announcements</h1>
          <p className="text-white/50">Broadcast messages to your user base.</p>
        </div>
        
        <Dialog>
            <DialogTrigger asChild>
                <Button className="bg-red-600 hover:bg-red-500 text-white gap-2">
                    <Plus className="w-4 h-4" /> Create Announcement
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#1A1A1A] border-white/10 text-white sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>New Announcement</DialogTitle>
                    <DialogDescription className="text-white/50">
                        Create a message to send to your platform users.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label>Title</Label>
                        <Input placeholder="Enter subject line..." className="bg-black/20 border-white/10" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Audience</Label>
                            <Select>
                                <SelectTrigger className="bg-black/20 border-white/10">
                                    <SelectValue placeholder="Select audience" />
                                </SelectTrigger>
                                <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                                    <SelectItem value="all">All Users</SelectItem>
                                    <SelectItem value="creators">Creators Only</SelectItem>
                                    <SelectItem value="subscribers">Subscribers Only</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Priority</Label>
                            <Select>
                                <SelectTrigger className="bg-black/20 border-white/10">
                                    <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                                    <SelectItem value="low">Low (Info)</SelectItem>
                                    <SelectItem value="medium">Medium (Update)</SelectItem>
                                    <SelectItem value="high">High (Alert)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Message Body</Label>
                        <Textarea placeholder="Type your message here..." className="bg-black/20 border-white/10 min-h-[150px]" />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="ghost" className="text-white/50 hover:text-white mr-auto">Save Draft</Button>
                    <Button variant="outline" className="border-white/10">Cancel</Button>
                    <Button className="bg-red-600 hover:bg-red-500 text-white">Send Now</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
          {announcements.map((item) => (
              <Card key={item.id} className="p-6 bg-white/5 border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                      <div className={`mt-1 p-2 rounded-lg ${item.priority === 'High' ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'}`}>
                          <Megaphone className="w-5 h-5" />
                      </div>
                      <div>
                          <h3 className="font-bold text-lg text-white">{item.title}</h3>
                          <div className="flex items-center gap-3 mt-1 text-sm text-white/50">
                              <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/> {item.date}</span>
                              <span>•</span>
                              <span>To: {item.recipient}</span>
                          </div>
                      </div>
                  </div>
                  <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                      <Badge variant="outline" className={`border-none ${
                          item.status === 'Scheduled' ? 'text-orange-400 bg-orange-500/10' : 
                          'text-green-400 bg-green-500/10'
                      }`}>
                          {item.status}
                      </Badge>
                      <div className="flex gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-white/50 hover:text-white"><Edit2 className="w-4 h-4"/></Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-white/50 hover:text-red-500"><Trash2 className="w-4 h-4"/></Button>
                      </div>
                  </div>
              </Card>
          ))}
      </div>
    </div>
  )
}
