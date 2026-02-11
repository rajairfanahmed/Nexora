"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { motion, AnimatePresence } from "framer-motion"
import { 
    Play, Pause, Volume2, VolumeX, Maximize, Minimize, 
    Loader2, Settings, PictureInPicture, SkipBack, SkipForward,
    RotateCcw, RotateCw, ListVideo
} from "lucide-react"
// @ts-ignore
import screenfull from "screenfull"
import { cn } from "@/lib/utils"
import { Slider } from "@/components/ui/slider"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const ReactPlayer = dynamic(() => import("react-player/lazy"), { ssr: false })

export interface VideoItem {
    id: string
    url: string
    title: string
    thumbnail?: string
}

interface VideoPlayerProps {
    playlist?: VideoItem[]
    initialVideoIndex?: number
    autoPlay?: boolean
    onVideoChange?: (index: number) => void
}

function formatTime(seconds: number) {
    if (!seconds) return "00:00"
    const date = new Date(seconds * 1000)
    const hh = date.getUTCHours()
    const mm = date.getUTCMinutes()
    const ss = date.getUTCSeconds().toString().padStart(2, "0")
    if (hh) {
        return `${hh}:${mm.toString().padStart(2, "0")}:${ss}`
    }
    return `${mm}:${ss}`
}

export function VideoPlayer({ 
    playlist = [], 
    initialVideoIndex = 0,
    autoPlay = false,
    onVideoChange
}: VideoPlayerProps) {
    const playerContainerRef = React.useRef<HTMLDivElement>(null)
    const playerRef = React.useRef<any>(null)
    
    // State
    const [currentIndex, setCurrentIndex] = React.useState(initialVideoIndex)
    const [playing, setPlaying] = React.useState(autoPlay)
    const [volume, setVolume] = React.useState(0.8)
    const [muted, setMuted] = React.useState(false)
    const [played, setPlayed] = React.useState(0)
    const [duration, setDuration] = React.useState(0)
    const [seeking, setSeeking] = React.useState(false)
    const [buffer, setBuffer] = React.useState(false)
    const [showControls, setShowControls] = React.useState(true)
    const [playbackRate, setPlaybackRate] = React.useState(1.0)
    const [isFullscreen, setIsFullscreen] = React.useState(false)
    const [quality, setQuality] = React.useState("Auto")

    const currentVideo = playlist[currentIndex] || { url: "", title: "No Video", thumbnail: "" }
    const controlsTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)

    const handleMouseMove = () => {
        setShowControls(true)
        if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current)
        if (playing) {
            controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 2500)
        }
    }

    const togglePlay = () => setPlaying(!playing)
    const toggleMute = () => setMuted(!muted)

    const handleSeek = (seconds: number) => {
        if (playerRef.current) {
            playerRef.current.seekTo(playerRef.current.getCurrentTime() + seconds)
        }
    }

    const handleNext = () => {
        if (currentIndex < playlist.length - 1) {
            const next = currentIndex + 1
            setCurrentIndex(next)
            onVideoChange?.(next)
        }
    }

    const handlePrev = () => {
        if (currentIndex > 0) {
            const prev = currentIndex - 1
            setCurrentIndex(prev)
            onVideoChange?.(prev)
        }
    }
    
    const handleSliderChange = (value: number[]) => {
        setSeeking(true)
        setPlayed(value[0])
        playerRef.current?.seekTo(value[0], 'fraction')
    }

    const handleSeekMouseUp = (value: number[]) => {
        setSeeking(false)
    }

    const toggleFullscreen = () => {
        if (screenfull.isEnabled && playerContainerRef.current) {
            screenfull.toggle(playerContainerRef.current)
        }
    }

    React.useEffect(() => {
        if (screenfull.isEnabled) {
            const changeHandler = () => setIsFullscreen(screenfull.isFullscreen)
            screenfull.on('change', changeHandler)
            return () => screenfull.off('change', changeHandler)
        }
    }, [])

    return (
        <div 
            ref={playerContainerRef}
            className={cn(
                "relative z-40 bg-black group overflow-hidden shadow-2xl ring-1 ring-white/10",
                isFullscreen ? "w-screen h-screen" : "w-full aspect-video rounded-2xl"
            )}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => playing && setShowControls(false)}
        >
            <ReactPlayer
                ref={playerRef}
                url={currentVideo.url}
                width="100%"
                height="100%"
                playing={playing}
                volume={volume}
                muted={muted}
                playbackRate={playbackRate}
                light={currentVideo.thumbnail}
                onProgress={(state: any) => {
                    if (!seeking) {
                        setPlayed(state.played)
                    }
                }}
                onDuration={setDuration}
                onBuffer={() => setBuffer(true)}
                onBufferEnd={() => setBuffer(false)}
                onEnded={handleNext}
                onPlay={() => setPlaying(true)} 
                onPause={() => setPlaying(false)}
            />

            {/* Buffering Loader */}
            {buffer && playing && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                    <Loader2 className="h-16 w-16 text-primary animate-spin drop-shadow-lg" />
                </div>
            )}

            {/* Big Center Play Button */}
            {!playing && !buffer && (
                 <div className="absolute inset-0 flex items-center justify-center z-20" onClick={togglePlay}>
                    <div className="h-20 w-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110 hover:bg-white/20 group/play shadow-2xl">
                        <Play className="h-10 w-10 text-white fill-white ml-1 drop-shadow-lg" />
                    </div>
                </div>
            )}

            {/* Title Overlay (Top Left) */}
            <AnimatePresence>
                {showControls && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/80 to-transparent pointer-events-none z-20"
                    >
                        <h3 className="text-white font-medium text-lg drop-shadow-md line-clamp-1">{currentVideo.title}</h3>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bottom Controls */}
            <AnimatePresence>
                {showControls && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-4 pt-12 space-y-1 select-none z-30"
                    >
                        {/* Progress Bar */}
                        <div className="group/slider relative h-1 hover:h-2 transition-all cursor-pointer flex items-center">
                            <Slider
                                value={[played]}
                                max={1}
                                step={0.001}
                                onValueChange={handleSliderChange}
                                onValueCommit={handleSeekMouseUp}
                                className="z-20 relative [&>.bg-primary]:bg-red-600 [&>.bg-primary]:shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                            />
                        </div>

                        <div className="flex items-center justify-between pt-2">
                            {/* Left Controls */}
                            <div className="flex items-center gap-4">
                                <button onClick={() => handleSeek(-10)} className="text-white/70 hover:text-white transition-colors hidden sm:block tooltip-trigger">
                                    <RotateCcw className="h-5 w-5" />
                                </button>

                                <button onClick={handlePrev} disabled={currentIndex === 0} className="text-white/70 hover:text-white disabled:opacity-30 transition-colors">
                                    <SkipBack className="h-6 w-6 fill-current" />
                                </button>
                                
                                <button onClick={togglePlay} className="text-white hover:text-red-500 transition-colors scale-110">
                                    {playing ? <Pause className="h-8 w-8 fill-current" /> : <Play className="h-8 w-8 fill-current" />}
                                </button>
                                
                                <button onClick={handleNext} disabled={currentIndex === playlist.length - 1} className="text-white/70 hover:text-white disabled:opacity-30 transition-colors">
                                    <SkipForward className="h-6 w-6 fill-current" />
                                </button>
                                
                                <button onClick={() => handleSeek(10)} className="text-white/70 hover:text-white transition-colors hidden sm:block">
                                    <RotateCw className="h-5 w-5" />
                                </button>

                                <div className="flex items-center gap-2 group/vol ml-2">
                                    <button onClick={toggleMute} className="text-white hover:text-white/80">
                                        {muted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                                    </button>
                                    <div className="w-0 overflow-hidden group-hover/vol:w-20 transition-all duration-300">
                                        <Slider
                                            value={[muted ? 0 : volume]}
                                            max={1}
                                            step={0.1}
                                            onValueChange={(val) => {
                                                setVolume(val[0])
                                                setMuted(val[0] === 0)
                                            }}
                                            className="h-10"
                                        />
                                    </div>
                                </div>

                                <div className="text-xs font-medium text-white/90 font-mono hidden sm:block">
                                    {formatTime(played * duration)} / {formatTime(duration)}
                                </div>
                            </div>

                            {/* Right Controls */}
                            <div className="flex items-center gap-3">
                                {/* Speed & Quality Settings */}
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <button className="text-white hover:rotate-90 transition-transform duration-500">
                                            <Settings className="h-5 w-5" />
                                        </button>
                                    </PopoverTrigger>
                                    <PopoverContent side="top" align="end" className="w-56 bg-black/90 backdrop-blur-xl border-white/10 p-2 shadow-2xl rounded-xl">
                                        <div className="space-y-2">
                                            <div>
                                                <div className="text-[10px] font-bold text-white/40 px-2 py-1 uppercase tracking-widest">Playback Speed</div>
                                                <div className="grid grid-cols-4 gap-1 p-1">
                                                    {[0.5, 1, 1.25, 1.5, 2].map(rate => (
                                                        <button
                                                            key={rate}
                                                            onClick={() => setPlaybackRate(rate)}
                                                            className={cn(
                                                                "text-xs py-1 rounded hover:bg-white/10 transition-colors",
                                                                playbackRate === rate ? "bg-white/20 text-white font-bold" : "text-white/60"
                                                            )}
                                                        >
                                                            {rate}x
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            
                                            <div className="h-px bg-white/10" />
                                            
                                            <div>
                                                <div className="text-[10px] font-bold text-white/40 px-2 py-1 uppercase tracking-widest">Quality</div>
                                                {["4K", "1080p", "720p", "Auto"].map(q => (
                                                    <button
                                                        key={q}
                                                        onClick={() => setQuality(q)}
                                                        className={cn(
                                                            "w-full text-left px-2 py-1.5 text-xs rounded hover:bg-white/10 transition-colors flex justify-between",
                                                            quality === q ? "text-primary font-bold" : "text-white/60"
                                                        )}
                                                    >
                                                        <span>{q}</span>
                                                        {quality === q && <div className="h-1.5 w-1.5 rounded-full bg-primary" />}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </PopoverContent>
                                </Popover>

                                <button className="text-white hover:text-white/80">
                                    <PictureInPicture className="h-5 w-5" />
                                </button>
                                
                                <button onClick={toggleFullscreen} className="text-white hover:scale-110 transition-transform">
                                    {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
