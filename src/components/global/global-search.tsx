"use client"

import * as React from "react"
import { Search, Command, Film, User, FileText, Hash } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Dialog, DialogContent } from "@/components/ui/modal"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

// Mock Results
const RESULTS = [
    { id: "1", type: "creator", title: "Marcus Frames", subtitle: "2.5M Subscribers" },
    { id: "2", type: "video", title: "Cinematic Lighting Tutorial", subtitle: "125K Views" },
    { id: "3", type: "post", title: "Best Cameras for 2024", subtitle: "Blog Post" },
    { id: "4", type: "tag", title: "filmmaking", subtitle: "Tag" },
]

export function GlobalSearch() {
    const [open, setOpen] = React.useState(false)
    const [query, setQuery] = React.useState("")

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((open) => !open)
            }
        }
        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [])

    const filtered = RESULTS.filter(r => r.title.toLowerCase().includes(query.toLowerCase()))

    const getIcon = (type: string) => {
        switch (type) {
            case "creator": return <User className="h-4 w-4" />
            case "video": return <Film className="h-4 w-4" />
            case "post": return <FileText className="h-4 w-4" />
            case "tag": return <Hash className="h-4 w-4" />
            default: return <Search className="h-4 w-4" />
        }
    }

    return (
        <>
            <button 
                onClick={() => setOpen(true)}
                className="relative hidden md:flex items-center gap-2 w-64 h-10 px-4 rounded-full bg-surface-1 border border-white/5 hover:border-white/10 hover:bg-surface-2 transition-all group text-sm text-text-secondary"
            >
                <Search className="h-4 w-4 text-text-secondary group-hover:text-white transition-colors" />
                <span>Search...</span>
                <kbd className="pointer-events-none absolute right-2 top-[50%] -translate-y-[50%] hidden h-5 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 font-mono text-[10px] font-medium text-text-muted opacity-100 sm:flex">
                    <span className="text-xs">⌘</span>K
                </kbd>
            </button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="p-0 gap-0 max-w-2xl bg-[#0a0a0a] border-white/10 overflow-hidden">
                    <div className="flex items-center px-4 py-4 border-b border-white/5">
                        <Search className="h-5 w-5 text-text-secondary mr-2" />
                        <input 
                            className="flex-1 bg-transparent border-0 outline-none text-lg text-white placeholder:text-text-secondary"
                            placeholder="Type a command or search..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            autoFocus
                        />
                         <Badge variant="outline" className="ml-2 font-mono text-xs">ESC</Badge>
                    </div>
                    
                    <div className="max-h-[500px] overflow-y-auto p-2">
                        {query && filtered.length === 0 ? (
                            <div className="py-12 text-center text-text-secondary">
                                No results found for &quot;{query}&quot;
                            </div>
                        ) : (
                            <div className="space-y-1">
                                <h4 className="px-2 py-2 text-xs font-bold text-text-secondary uppercase tracking-widest">Suggestions</h4>
                                {(query ? filtered : RESULTS).map(result => (
                                    <div 
                                        key={result.id}
                                        className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/10 cursor-pointer group transition-colors"
                                    >
                                        <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-text-secondary group-hover:text-white group-hover:bg-white/10">
                                            {getIcon(result.type)}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-white font-medium group-hover:text-primary transition-colors">{result.title}</p>
                                            <p className="text-xs text-text-secondary">{result.subtitle}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}
