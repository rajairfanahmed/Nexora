"use client"

import React, { useState } from "react"
import { 
  Play, 
  FileText, 
  MoreVertical, 
  CheckCircle, 
  XOctagon, 
  Flag,
  AlertTriangle,
  Eye
} from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const content = [
  { id: 1, title: "Day in the Life of a Trader", creator: "Alex Johnson", type: "Video", flagCount: 15, reason: "Misleading Information", status: "Flagged", thumb: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&q=80" },
  { id: 2, title: "How to Hack Wifi", creator: "CyberSec 101", type: "Article", flagCount: 42, reason: "Illegal Activities", status: "Flagged", thumb: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80" },
  { id: 3, title: "Summer Vlog 2024", creator: "Sarah J.", type: "Video", flagCount: 2, reason: "Copyright Music", status: "Under Review", thumb: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&q=80" },
  { id: 4, title: "Investment Advice PDF", creator: "Money Maker", type: "File", flagCount: 8, reason: "Spam / Scam", status: "Flagged", thumb: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80" },
]

export default function ContentModerationPage() {
  const [activeTab, setActiveTab] = useState("flagged")

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Content Moderation</h1>
          <p className="text-white/50">Review flags and moderate user-generated content.</p>
        </div>
      </div>

      <Tabs defaultValue="flagged" onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-white/5 border border-white/10 w-full md:w-auto p-1 mb-6">
            <TabsTrigger value="flagged" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Flagged Content</TabsTrigger>
            <TabsTrigger value="under_review" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Under Review</TabsTrigger>
            <TabsTrigger value="removed" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Removed</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-0">
            <div className="rounded-xl border border-white/10 overflow-hidden bg-black/20">
                <Table>
                <TableHeader className="bg-white/5">
                    <TableRow className="border-white/10 hover:bg-white/5">
                    <TableHead className="text-white/60">Content</TableHead>
                    <TableHead className="text-white/60">Creator</TableHead>
                    <TableHead className="text-white/60">Flags</TableHead>
                    <TableHead className="text-white/60">Reason</TableHead>
                    <TableHead className="text-white/60 text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {content.map((item) => (
                    <TableRow key={item.id} className="border-white/5 hover:bg-white/[0.02]">
                        <TableCell>
                        <div className="flex items-center gap-3">
                            <div className="w-16 h-10 rounded bg-white/10 overflow-hidden relative group">
                                <Image src={item.thumb} alt="Thumbnail" fill className="object-cover" />
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Play className="w-4 h-4 text-white" />
                                </div>
                            </div>
                            <div>
                            <div className="font-medium text-white line-clamp-1">{item.title}</div>
                            <div className="flex items-center gap-2 text-xs text-white/50 mt-1">
                                <Badge variant="outline" className="text-[10px] h-4 px-1 py-0">{item.type}</Badge>
                                {item.status === 'Flagged' && <span className="text-red-400 flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> Flagged</span>}
                            </div>
                            </div>
                        </div>
                        </TableCell>
                        <TableCell className="text-white/70">{item.creator}</TableCell>
                        <TableCell>
                            <span className="font-bold text-red-500">{item.flagCount}</span>
                        </TableCell>
                        <TableCell className="text-white/70">{item.reason}</TableCell>
                        <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-white/50 hover:text-white" title="Preview">
                                    <Eye className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-green-500 hover:text-green-400 hover:bg-green-500/10" title="Approve/Keep">
                                    <CheckCircle className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-500 hover:text-red-400 hover:bg-red-500/10" title="Remove">
                                    <XOctagon className="w-4 h-4" />
                                </Button>
                            </div>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
                {content.length === 0 && (
                    <div className="p-12 text-center text-white/30">
                        No flagged content found.
                    </div>
                )}
            </div>
        </TabsContent>
      </Tabs>
      
    </div>
  )
}
