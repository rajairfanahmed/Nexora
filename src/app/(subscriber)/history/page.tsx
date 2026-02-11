"use client"

import { Clock, Play, Trash2 } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const history = [
    {
        date: "Today",
        items: [
            { title: "React Server Components Deep Dive", creator: "Code Weaver", time: "10:42 PM", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80", progress: 80 },
            { title: "Digital Painting Basics", creator: "Aria Vance", time: "8:15 PM", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80", progress: 30 },
        ]
    },
    {
        date: "Yesterday",
        items: [
            { title: "Ambient Sound Design", creator: "Synthetix Audio", time: "2:00 PM", image: "https://images.unsplash.com/photo-1511379938547-71f0d36bcb63?w=800&q=80", progress: 100 },
        ]
    }
]

export default function HistoryPage() {
  return (
    <div className="space-y-8 pb-20">
       <header className="flex items-center justify-between">
           <h1 className="text-3xl font-bold">Watch History</h1>
           <Button variant="outline" size="sm" className="border-white/10 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/50 transition-colors">
               <Trash2 className="w-4 h-4 mr-2" /> Clear History
           </Button>
       </header>

       <div className="space-y-8">
           {history.map((group, i) => (
               <section key={i}>
                   <h2 className="text-lg font-semibold text-white/50 mb-4">{group.date}</h2>
                   <div className="grid gap-4">
                       {group.items.map((item, j) => (
                           <div key={j} className="group flex gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                               <div className="relative w-40 aspect-video rounded-lg overflow-hidden flex-shrink-0 bg-neutral-800">
                                   <Image src={item.image} alt="Video Thumbnail" fill className="object-cover" />
                                   <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                       <Play className="w-8 h-8 fill-white text-white" />
                                   </div>
                                    <div className="absolute bottom-0 left-0 h-1 bg-red-500 z-10" style={{ width: `${item.progress}%` }} />
                                    <div className="absolute bottom-0 right-0 top-0 w-1 bg-black/10 backdrop-blur-[1px]" />
                               </div>
                               
                               <div className="flex-1 flex flex-col justify-center">
                                   <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-blue-400 transition-colors">{item.title}</h3>
                                   <p className="text-sm text-white/50 mb-2">{item.creator}</p>
                                   <div className="text-xs text-white/30">{item.time}</div>
                               </div>

                               <div className="opacity-0 group-hover:opacity-100 flex items-center px-4">
                                   <Button size="icon" variant="ghost" className="rounded-full hover:bg-white/10">
                                       <Trash2 className="w-4 h-4" />
                                   </Button>
                               </div>
                           </div>
                       ))}
                   </div>
               </section>
           ))}
       </div>
    </div>
  )
}
