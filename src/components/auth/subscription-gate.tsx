"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SubscriptionGateProps {
    children: React.ReactNode
    isSubscribed?: boolean
    minTier?: "viewer" | "creator" | "studio"
}

export function SubscriptionGate({ 
    children, 
    isSubscribed = false,
    minTier = "creator" 
}: SubscriptionGateProps) {
    
    if (isSubscribed) return <>{children}</>

    return (
        <div className="relative group overflow-hidden rounded-xl">
            {/* Blurred Content Placeholder (could be children with filter but generic is safer for layout) */}
            <div className="filter blur-xl select-none pointer-events-none opacity-50 transition-all duration-700 group-hover:blur-2xl">
                {children}
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md p-8 text-center space-y-6">
                <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    className="p-5 rounded-full bg-white/5 border border-white/10 shadow-[0_0_60px_-15px_rgba(255,255,255,0.1)] backdrop-blur-xl"
                >
                    <Lock className="h-10 w-10 text-white/90" />
                </motion.div>
                
                <div className="space-y-3 max-w-sm">
                    <h3 className="text-3xl font-bold text-white tracking-tight">Locked Content</h3>
                    <p className="text-white/60 text-lg">
                        Unlock this exclusive content by joining the <span className="text-white font-bold capitalize border-b border-primary/50">{minTier}</span> tier.
                    </p>
                </div>

                <Button size="lg" className="rounded-xl bg-white text-black hover:bg-white/90 shadow-[0_0_25px_rgba(255,255,255,0.15)] font-bold px-10 text-lg transition-transform hover:scale-105 active:scale-95">
                    Subscribe to Unlock
                </Button>
            </div>
        </div>
    )
}
