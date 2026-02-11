"use client"

import * as React from "react"
import { Share2, Copy, Check, Twitter, Facebook, Link as LinkIcon } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useToast } from "@/hooks/use-toast"

interface ShareButtonProps {
    url?: string
    title?: string
}

export function ShareButton({ 
    url = typeof window !== 'undefined' ? window.location.href : '', 
    title = "Check this out!" 
}: ShareButtonProps) {
    const { toast } = useToast()
    const [copied, setCopied] = React.useState(false)
    const [open, setOpen] = React.useState(false)

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(url)
            setCopied(true)
            toast({ description: "Link copied to clipboard!" })
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            toast({ variant: "destructive", description: "Failed to copy link." })
        }
    }

    const shareSocial = (platform: 'twitter' | 'facebook') => {
        let shareUrl = ''
        if (platform === 'twitter') {
            shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
        } else {
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
        }
        window.open(shareUrl, '_blank', 'width=600,height=400')
        setOpen(false)
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-white/10 rounded-full">
                    <Share2 className="h-5 w-5 text-text-secondary" />
                </Button>
            </PopoverTrigger>
            <PopoverContent align="center" side="top" className="w-64 bg-surface-1 border-white/10 p-2 backdrop-blur-xl">
                <div className="grid grid-cols-3 gap-2 p-2">
                    <button onClick={() => shareSocial('twitter')} className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors">
                        <div className="h-10 w-10 rounded-full bg-[#1DA1F2]/20 flex items-center justify-center">
                            <Twitter className="h-5 w-5 text-[#1DA1F2]" />
                        </div>
                        <span className="text-xs text-text-secondary">Twitter</span>
                    </button>
                    <button onClick={() => shareSocial('facebook')} className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors">
                         <div className="h-10 w-10 rounded-full bg-[#4267B2]/20 flex items-center justify-center">
                            <Facebook className="h-5 w-5 text-[#4267B2]" />
                        </div>
                         <span className="text-xs text-text-secondary">Facebook</span>
                    </button>
                    <button onClick={handleCopy} className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors">
                         <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
                            {copied ? <Check className="h-5 w-5 text-green-500" /> : <LinkIcon className="h-5 w-5 text-white" />}
                        </div>
                         <span className="text-xs text-text-secondary">Copy</span>
                    </button>
                </div>
                
                <div className="px-2 pb-1">
                    <div className="flex items-center gap-2 p-2 bg-black/40 rounded-lg border border-white/5 mt-2 overflow-hidden">
                        <span className="text-xs text-text-secondary truncate flex-1">{url}</span>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6 hover:bg-white/10 shrink-0"
                            onClick={handleCopy}
                        >
                            {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3 text-text-secondary" />}
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    )
}
