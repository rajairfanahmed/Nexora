"use client"

import React, { useState } from "react"
import { ChevronLeft, Upload, FileText, Video, Mic, Paperclip } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function NewContentPage() {
  const [activeType, setActiveType] = useState('video')

  return (
    <div className="max-w-4xl mx-auto pb-20 space-y-8">
       {/* Header */}
       <div className="flex items-center gap-4">
           <Link href="/creator/content">
               <Button variant="ghost" size="icon" className="rounded-full">
                   <ChevronLeft className="w-5 h-5" />
               </Button>
           </Link>
           <div>
               <h1 className="text-2xl font-bold">Upload New Content</h1>
               <p className="text-white/50">Details, media, and visibility settings.</p>
           </div>
       </div>

       {/* Type Selector */}
       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {[
               { id: 'video', label: 'Video', icon: Video },
               { id: 'article', label: 'Article', icon: FileText },
               { id: 'audio', label: 'Audio', icon: Mic },
               { id: 'file', label: 'File', icon: Paperclip },
           ].map((type) => (
               <div 
                key={type.id}
                onClick={() => setActiveType(type.id)}
                className={`cursor-pointer rounded-xl border p-4 flex flex-col items-center gap-3 transition-all ${activeType === type.id ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-white/20'}`}
               >
                   <type.icon className="w-6 h-6" />
                   <span className="font-bold text-sm">{type.label}</span>
               </div>
           ))}
       </div>

       {/* Main Form */}
       <Card className="p-8 bg-white/5 border-white/10 space-y-8">
           
           {/* File Upload Area */}
           <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 flex flex-col items-center justify-center text-center hover:bg-white/[0.02] transition-colors cursor-pointer group">
               <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                   <Upload className="w-8 h-8 text-white/40 group-hover:text-blue-400" />
               </div>
               <h3 className="text-lg font-bold mb-1">
                   {activeType === 'video' && "Upload Video File"}
                   {activeType === 'article' && "Upload Cover Image"}
                   {activeType === 'audio' && "Upload Audio File"}
                   {activeType === 'file' && "Upload Asset"}
               </h3>
               <p className="text-sm text-white/40 max-w-xs mx-auto">
                   Drag and drop or click to browse. 
                   {activeType === 'video' && " MP4, MKV up to 4GB."}
                   {activeType === 'article' && " JPG, PNG for headers."}
               </p>
           </div>

           {/* Details */}
           <div className="space-y-6">
                <div className="grid gap-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" placeholder="e.g., Advanced Color Grading Tutorial" className="bg-black/20 border-white/10 h-12 text-lg" />
                </div>

                <div className="grid gap-2">
                    <Label>Description</Label>
                    <Textarea placeholder="Tell your subscribers what this is about..." className="bg-black/20 border-white/10 min-h-[150px]" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="grid gap-2">
                        <Label>Access Tier</Label>
                        <Select>
                            <SelectTrigger className="bg-black/20 border-white/10">
                                <SelectValue placeholder="Select tier" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#111] border-white/10">
                                <SelectItem value="free">Free (Public)</SelectItem>
                                <SelectItem value="tier1">Tier 1 - Supporter</SelectItem>
                                <SelectItem value="tier2">Tier 2 - VIP</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="grid gap-2">
                        <Label>Tags</Label>
                        <Input placeholder="tech, tutorial, code..." className="bg-black/20 border-white/10" />
                    </div>
                </div>

                {activeType === 'article' && (
                    <div className="pt-4 border-t border-white/10">
                        <Label className="mb-4 block">Article Content</Label>
                        <div className="min-h-[300px] border border-white/10 rounded-xl bg-black/20 p-4 text-white/50">
                            Rich Text Editor Placeholder
                        </div>
                    </div>
                )}
           </div>

           {/* Actions */}
           <div className="pt-6 border-t border-white/10 flex items-center justify-between">
               <Button variant="ghost" className="text-white/50 hover:text-white">Save as Draft</Button>
               <Button className="bg-blue-600 hover:bg-blue-500 text-white px-8">Publish Content</Button>
           </div>

       </Card>

    </div>
  )
}
