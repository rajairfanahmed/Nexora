"use client"

import { Play, TrendingUp, Clock, ArrowRight } from "lucide-react"
import Image from "next/image"
import { ContentCard } from "@/components/cards/content-card"
import { Button } from "@/components/ui/button"

export default function SubscriberDashboard() {
  return (
    <div className="space-y-12 pb-20">
        
        {/* Welcome / Header */}
        <header className="flex items-end justify-between">
            <div>
                <h1 className="text-3xl font-bold mb-2">Welcome back, Alex</h1>
                <p className="text-white/50">Here&apos;s what your favorite creators have been up to.</p>
            </div>
            <div className="hidden md:flex gap-4">
                <div className="text-right">
                    <div className="text-2xl font-bold">12</div>
                    <div className="text-xs text-white/40 uppercase tracking-widest">Active Subs</div>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="text-right">
                    <div className="text-2xl font-bold">48</div>
                    <div className="text-xs text-white/40 uppercase tracking-widest">Viewed This Month</div>
                </div>
            </div>
        </header>

        {/* New From Creators */}
        <section>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    New from your creators
                </h2>
                <Button variant="ghost" size="sm" className="text-white/50 hover:text-white">View All <ArrowRight className="w-4 h-4 ml-1" /></Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                    <ContentCard 
                        key={i}
                        title={`Cinematic Lighting Masterclass - Part ${i}`}
                        thumbnail={i % 2 === 0 ? "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80" : "https://images.unsplash.com/photo-1478720568477-152d9b164e63?w=800&q=80"}
                        type="video"
                        duration="24:10"
                        date="2 hours ago"
                        views="1.2k"
                    />
                ))}
            </div>
        </section>

        {/* Continue Watching */}
        <section>
             <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <Clock className="w-5 h-5 text-white/60" />
                    Continue Watching
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[1, 2, 3].map((i) => (
                    <div key={i} className="group relative rounded-xl overflow-hidden bg-white/5 border border-white/5 flex gap-4 pr-4 cursor-pointer hover:bg-white/10 transition-colors">
                        <div className="w-32 aspect-video relative flex-shrink-0">
                             <Image src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80" alt="Video Thumbnail" fill className="object-cover" />
                             <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                <Play className="w-8 h-8 fill-white text-white" />
                             </div>
                             <div className="absolute bottom-0 left-0 h-1 bg-blue-500 z-10" style={{ width: '60%' }} />
                        </div>
                        <div className="py-3 flex flex-col justify-center">
                            <h3 className="font-medium line-clamp-1 mb-1">Advanced React Patterns</h3>
                            <p className="text-xs text-white/50">Code Weaver • 12m left</p>
                        </div>
                    </div>
                 ))}
            </div>
        </section>

        {/* Recommended */}
        <section>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-white/60" />
                    Recommended for you
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[5, 6, 7].map((i) => (
                    <ContentCard 
                        key={i}
                        title={`Future of AI Design Systems`}
                        thumbnail="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80"
                        type="article"
                        date="Yesterday"
                        views="8.5k"
                    />
                ))}
            </div>
        </section>

    </div>
  )
}
