"use client"

import * as React from "react"
import Image from "next/image"
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, ListMusic, Shuffle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

interface AudioTrack {
    id: string
    title: string
    artist: string
    cover: string
    src?: string
    duration?: string
}

interface AudioPlayerProps {
    tracks: AudioTrack[]
    initialTrackIndex?: number
}

export function AudioPlayer({ tracks = [], initialTrackIndex = 0 }: AudioPlayerProps) {
    const [currentIndex, setCurrentIndex] = React.useState(initialTrackIndex)
    const [playing, setPlaying] = React.useState(false)
    const [progress, setProgress] = React.useState(0)
    const [liked, setLiked] = React.useState<string[]>([])
    const [showPlaylist, setShowPlaylist] = React.useState(false)

    const currentTrack = tracks[currentIndex] || { title: "No Track", artist: "Unknown", cover: "", duration: "0:00" }

    const isLiked = liked.includes(currentTrack.id)

    const toggleLike = () => {
        if (isLiked) {
            setLiked(prev => prev.filter(id => id !== currentTrack.id))
        } else {
            setLiked(prev => [...prev, currentTrack.id])
        }
    }

    const nextTrack = () => {
        if (currentIndex < tracks.length - 1) setCurrentIndex(prev => prev + 1)
        else setCurrentIndex(0) // Loop
    }

    const prevTrack = () => {
        if (currentIndex > 0) setCurrentIndex(prev => prev - 1)
        else setCurrentIndex(tracks.length - 1)
    }

    // Mock progress interval
    React.useEffect(() => {
        let interval: any
        if (playing) {
            interval = setInterval(() => {
                setProgress(prev => (prev >= 100 ? 0 : prev + 0.5))
            }, 1000)
        }
        return () => clearInterval(interval)
    }, [playing])

    // Mock waveform bars
    const bars = Array.from({ length: 30 }).map((_, i) => (
        <motion.div
            key={i}
            className={cn("w-1 rounded-full", progress > (i * 3.33) ? "bg-primary" : "bg-white/10")}
            animate={{ 
                height: playing ? [12, Math.random() * 24 + 8, 12] : 12 
            }}
            transition={{ 
                duration: 0.5, 
                repeat: Infinity, 
                repeatType: "reverse", 
                delay: i * 0.05 
            }}
        />
    ))

    return (
        <div className="relative w-full max-w-md mx-auto">
            {/* Main Player */}
            <div className="relative z-10 flex flex-col gap-6 bg-black/80 border border-white/5 p-6 rounded-3xl shadow-2xl backdrop-blur-xl overflow-hidden">
                {/* Bg Glow */}
                <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-white/[0.02] radial-gradient rounded-full pointer-events-none" />
                
                {/* Artwork */}
                <div className="flex items-center justify-between">
                     <div className="relative h-20 w-20 rounded-2xl overflow-hidden shadow-lg border border-white/10 group">
                        <Image 
                            src={currentTrack.cover} 
                            alt={currentTrack.title} 
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-black/20" />
                     </div>
                     <div className="flex-1 px-4 min-w-0">
                         <h3 className="text-white font-bold text-lg leading-tight truncate">{currentTrack.title}</h3>
                         <p className="text-white/50 text-sm truncate">{currentTrack.artist}</p>
                     </div>
                     <button onClick={toggleLike} className="flex-shrink-0 h-10 w-10 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5 hover:border-white/10 transition-all">
                        <Heart className={cn("h-5 w-5 transition-colors", isLiked ? "fill-red-500 text-red-500" : "text-white/50")} />
                     </button>
                </div>

                {/* Visualization */}
                <div className="flex items-center justify-center gap-[3px] h-12 overflow-hidden px-4">
                    {bars}
                </div>

                {/* Controls */}
                <div className="flex flex-col gap-4">
                     <div className="flex items-center gap-3">
                         <span className="text-xs font-mono text-white/40 w-10 text-right">0:45</span>
                         <Slider value={[progress]} max={100} className="flex-1" />
                         <span className="text-xs font-mono text-white/40 w-10">{currentTrack.duration}</span>
                     </div>
                     
                     <div className="flex items-center justify-between px-2">
                         <button className="text-white/30 hover:text-white transition-colors"><Shuffle className="h-4 w-4" /></button>
                         <div className="flex items-center gap-6">
                             <button onClick={prevTrack} className="text-white hover:text-white/80 transition-colors"><SkipBack className="h-6 w-6 fill-white" /></button>
                             <button 
                                onClick={() => setPlaying(!playing)}
                                className="h-14 w-14 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-all shadow-lg shadow-white/10"
                            >
                                {playing ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current ml-1" />}
                             </button>
                             <button onClick={nextTrack} className="text-white hover:text-white/80 transition-colors"><SkipForward className="h-6 w-6 fill-white" /></button>
                         </div>
                         <button onClick={() => setShowPlaylist(!showPlaylist)} className={cn("transition-colors", showPlaylist ? "text-primary" : "text-white/30 hover:text-white")}><ListMusic className="h-4 w-4" /></button>
                     </div>
                </div>
            </div>

            {/* Playlist Dropdown */}
            <AnimatePresence>
                {showPlaylist && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -20, height: 0 }}
                        className="mt-2 bg-[#0A0A0A] border border-white/5 rounded-2xl overflow-hidden p-2"
                    >
                        <div className="max-h-60 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
                            {tracks.map((track, i) => (
                                <div 
                                    key={track.id}
                                    onClick={() => setCurrentIndex(i)}
                                    className={cn(
                                        "flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-white/5 transition-colors group",
                                        currentIndex === i ? "bg-white/[0.03]" : ""
                                    )}
                                >
                                    <div className="relative h-10 w-10 rounded-lg overflow-hidden shrink-0">
                                        <Image 
                                            src={track.cover} 
                                            alt={track.title} 
                                            fill
                                            className="object-cover opacity-80 group-hover:opacity-100" 
                                        />
                                        {currentIndex === i && playing && (
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                                <div className="h-3 w-0.5 bg-white animate-bounce mx-0.5" style={{ animationDelay: '0s' }}/>
                                                <div className="h-4 w-0.5 bg-white animate-bounce mx-0.5" style={{ animationDelay: '0.1s' }}/>
                                                <div className="h-2 w-0.5 bg-white animate-bounce mx-0.5" style={{ animationDelay: '0.2s' }}/>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className={cn("text-sm font-medium truncate", currentIndex === i ? "text-primary" : "text-white")}>{track.title}</p>
                                        <p className="text-xs text-white/40 truncate">{track.artist}</p>
                                    </div>
                                    <span className="text-xs text-white/20">{track.duration}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
