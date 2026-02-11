"use client"

import React from "react"
import { Search, Filter, MoreVertical, Edit, Trash2, Eye, FileText, Video, Mic } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"

export default function ContentManagementPage() {
  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Content</h1>
          <p className="text-white/50">Manage your videos, articles, and audio.</p>
        </div>
        <Link href="/creator/content/new">
            <Button className="bg-blue-600 hover:bg-blue-500 text-white">
                Upload New
            </Button>
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white/5 p-4 rounded-xl border border-white/10">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {['All', 'Published', 'Draft', 'Scheduled'].map((tab) => (
                  <Button 
                    key={tab} 
                    variant={tab === 'All' ? 'secondary' : 'ghost'} 
                    size="sm"
                    className={tab === 'All' ? "bg-white/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"}
                  >
                      {tab}
                  </Button>
              ))}
          </div>
          <div className="relative w-full md:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
              <Input placeholder="Search content..." className="pl-9 bg-black/20 border-white/10 w-full md:w-[300px]" />
          </div>
      </div>

      {/* Content List */}
      <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="group flex flex-col md:flex-row items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/[0.07] transition-all">
                  {/* Thumbnail */}
                  <div className="w-full md:w-48 aspect-video bg-black/40 rounded-lg overflow-hidden relative flex-shrink-0">
                      <Image src={`https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80&sig=${i}`} alt="Content Thumbnail" fill className="object-cover" />
                      <div className="absolute top-2 right-2 z-10 bg-black/80 px-1.5 py-0.5 rounded text-[10px] font-bold text-white">
                          HD
                      </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 grid gap-1">
                      <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-5 border-blue-500/30 text-blue-400 bg-blue-500/5">
                            {i % 2 === 0 ? <Video className="w-3 h-3 mr-1" /> : <FileText className="w-3 h-3 mr-1" />}
                            {i % 2 === 0 ? "Video" : "Article"}
                          </Badge>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${i === 1 ? 'bg-yellow-500/10 text-yellow-500' : 'bg-green-500/10 text-green-500'}`}>
                              {i === 1 ? 'Draft' : 'Published'}
                          </span>
                      </div>
                      <h3 className="font-bold text-lg truncate text-white group-hover:text-blue-400 transition-colors">
                          Advanced Cinematic Techniques Vol. {i}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-white/40">
                          <span>Jan 24, 2024</span>
                          <span>•</span>
                          <span>Tier 2 Access</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> 1.2k</span>
                      </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 w-full md:w-auto mt-4 md:mt-0 justify-end">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white">
                          <Edit className="w-4 h-4" />
                      </Button>
                       <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white">
                                  <MoreVertical className="w-4 h-4" />
                              </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-[#1A1A1A] border-white/10">
                              <DropdownMenuItem className="focus:bg-white/10 cursor-pointer">View Analytics</DropdownMenuItem>
                              <DropdownMenuItem className="focus:bg-white/10 cursor-pointer text-red-400 focus:text-red-400">
                                  <Trash2 className="w-4 h-4 mr-2" /> Delete
                              </DropdownMenuItem>
                          </DropdownMenuContent>
                      </DropdownMenu>
                  </div>
              </div>
          ))}
      </div>

    </div>
  )
}
