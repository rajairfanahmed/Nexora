"use client"

import { useState } from "react"
import { Search, Filter, Play, FileText, Mic, Download } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ContentCard } from "@/components/cards/content-card"

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState("all")

  return (
    <div className="space-y-8 pb-20">
      <header>
          <h1 className="text-3xl font-bold mb-6">Your Library</h1>
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <Input 
                      placeholder="Search your library..." 
                      className="pl-10 bg-white/5 border-white/10 focus-visible:ring-blue-500/50"
                  />
              </div>
              <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                   <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-white/60 hover:text-white">
                      <Filter className="w-4 h-4 mr-2" /> Sort: Newest
                   </Button>
              </div>
          </div>
      </header>

      <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start bg-transparent border-b border-white/10 p-0 h-auto rounded-none mb-8 overflow-x-auto">
              <TabsTrigger value="all" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent px-6 py-3 data-[state=active]:text-blue-400">All</TabsTrigger>
              <TabsTrigger value="video" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent px-6 py-3 data-[state=active]:text-blue-400">Videos</TabsTrigger>
              <TabsTrigger value="article" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent px-6 py-3 data-[state=active]:text-blue-400">Articles</TabsTrigger>
              <TabsTrigger value="audio" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent px-6 py-3 data-[state=active]:text-blue-400">Audio</TabsTrigger>
              <TabsTrigger value="downloads" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent px-6 py-3 data-[state=active]:text-blue-400">Downloads</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-0">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <ContentCard 
                        key={i}
                        title={i % 2 === 0 ? "Designing for VR Interfaces" : "Ambient Soundscapes Vol. 4"}
                        thumbnail={i % 2 === 0 ? "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&q=80" : "https://images.unsplash.com/photo-1511379938547-71f0d36bcb63?w=800&q=80"}
                        type={i % 2 === 0 ? "video" : "audio"}
                        duration="10:00"
                        date="3 days ago"
                    />
                ))}
             </div>
          </TabsContent>
          
          {/* Empty States for other tabs (Mock) */}
          {["video", "article", "audio", "downloads"].map(tab => (
              <TabsContent key={tab} value={tab} className="mt-0">
                 {tab === "video" ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[1, 3, 5].map((i) => (
                            <ContentCard 
                                key={i}
                                title="Video Content Example"
                                thumbnail="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80"
                                type="video"
                                duration="15:30"
                                date="1 week ago"
                            />
                        ))}
                    </div>
                 ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-white/10 rounded-xl bg-white/5">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                            {tab === "downloads" ? <Download className="w-6 h-6 text-white/40" /> : <FileText className="w-6 h-6 text-white/40" />}
                        </div>
                        <h3 className="text-xl font-bold mb-2">No {tab}s found</h3>
                        <p className="text-white/50 max-w-sm">Subscribe to more creators to fill up your library.</p>
                        <Button variant="link" className="text-blue-400 mt-4">Browse Creators</Button>
                    </div>
                 )}
              </TabsContent>
          ))}
      </Tabs>
    </div>
  )
}
