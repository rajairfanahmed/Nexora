"use client"

import { useState } from "react"
import { Bookmark, Heart, MoreHorizontal, Share2 } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ContentCard } from "@/components/cards/content-card"
import { Button } from "@/components/ui/button"

export default function SavedPage() {
  const [activeTab, setActiveTab] = useState("saved")

  return (
    <div className="space-y-8 pb-20">
      <header>
          <h1 className="text-3xl font-bold mb-6">Saved & Liked</h1>
      </header>

      <Tabs defaultValue="saved" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start bg-transparent border-b border-white/10 p-0 h-auto rounded-none mb-8">
              <TabsTrigger value="saved" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent px-6 py-3 data-[state=active]:text-blue-400 gap-2">
                  <Bookmark className="w-4 h-4" /> Saved
              </TabsTrigger>
              <TabsTrigger value="liked" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent px-6 py-3 data-[state=active]:text-blue-400 gap-2">
                  <Heart className="w-4 h-4" /> Liked
              </TabsTrigger>
          </TabsList>

          <TabsContent value="saved" className="mt-0">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3].map((i) => (
                    <ContentCard 
                        key={i}
                        title={`Bookmarked Tutorial #${i}`}
                        thumbnail="https://images.unsplash.com/photo-1481627834827-6ce0f4fbbb78?w=800&q=80"
                        type="article"
                        date="Saved 2 days ago"
                    />
                ))}
             </div>
          </TabsContent>

           <TabsContent value="liked" className="mt-0">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[4, 5, 6, 7].map((i) => (
                    <ContentCard 
                        key={i}
                        title={`Liked Video #${i}`}
                        thumbnail="https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800&q=80"
                        type="video"
                        duration="04:20"
                        date="Liked 10 mins ago"
                        views="500k"
                    />
                ))}
             </div>
          </TabsContent>
      </Tabs>
    </div>
  )
}
