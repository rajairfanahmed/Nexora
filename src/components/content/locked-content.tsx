"use client"

import React from "react"
import { Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface LockedContentProps {
    tierName: string
    price: string
    onUnlock?: () => void
}

export function LockedContent({ tierName, price, onUnlock }: LockedContentProps) {
    return (
        <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40">
            {/* Blurred Backdrop Content - Simulated */}
            <div className="absolute inset-0 opacity-20 filter blur-xl select-none pointer-events-none p-8" aria-hidden="true">
                 <div className="space-y-4">
                    <div className="h-8 w-3/4 bg-white/20 rounded-md" />
                    <div className="h-4 w-1/2 bg-white/10 rounded-md" />
                     <div className="h-4 w-full bg-white/10 rounded-md" />
                     <div className="h-4 w-5/6 bg-white/10 rounded-md" />
                     <div className="h-64 w-full bg-white/5 rounded-xl mt-8" />
                 </div>
            </div>

            {/* Overlay Content */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-[400px] p-8 text-center bg-gradient-to-t from-black via-black/80 to-transparent">
                <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center mb-6 ring-1 ring-white/20 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    <Lock className="h-8 w-8 text-white/80" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">Locked Content</h3>
                <p className="text-muted-foreground mb-8 max-w-sm">
                    This content is exclusive to <span className="text-white font-medium">{tierName}</span> subscribers. 
                    Subscribe to unlock access.
                </p>

                <Button size="lg" className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 h-12 shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                    <Link href="/pricing" className="flex items-center gap-2">
                        Subscribe for {price}/mo
                    </Link>
                </Button>
            </div>
        </div>
    )
}
