"use client"

import { Play, Lock, Image as ImageIcon, FileText } from "lucide-react"
import Image from "next/image"

interface ContentCardProps {
    title: string
    thumbnail: string
    type: "video" | "image" | "audio" | "article"
    duration?: string
    date: string
    locked?: boolean
    views?: string
}

export function ContentCard({ title, thumbnail, type, duration, date, locked, views }: ContentCardProps) {
    return (
        <div className="group relative rounded-2xl overflow-hidden bg-neutral-900 aspect-video border border-white/5 cursor-pointer">
            <Image 
                src={thumbnail} 
                alt={title} 
                fill
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${locked ? 'blur-sm opacity-50' : ''}`} 
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

            {/* Lock Overlay */}
            {locked && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                        <Lock className="w-5 h-5 text-white" />
                    </div>
                </div>
            )}

            {/* Type Icon */}
            <div className="absolute top-3 right-3 z-10">
                <div className="px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm border border-white/10 text-xs font-medium text-white flex items-center gap-1.5">
                    {type === "video" && <Play className="w-3 h-3 fill-current" />}
                    {type === "image" && <ImageIcon className="w-3 h-3" />}
                    {type === "article" && <FileText className="w-3 h-3" />}
                    {duration}
                </div>
            </div>

            {/* Info */}
            <div className="absolute bottom-0 inset-x-0 p-5 z-10">
                <h3 className="text-white font-bold text-lg leading-tight mb-2 line-clamp-1 group-hover:text-blue-400 transition-colors">
                    {title}
                </h3>
                <div className="flex items-center justify-between text-xs text-white/50 font-medium">
                    <span>{date}</span>
                    {views && <span>{views} views</span>}
                </div>
            </div>
        </div>
    )
}
