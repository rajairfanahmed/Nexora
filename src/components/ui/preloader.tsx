"use client"

import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Logo } from "@/components/ui/logo"

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Ensure the loader stays for at least 2.5 seconds to show the animation
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
           initial={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           transition={{ duration: 0.8, ease: "easeInOut" }}
           className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
        >
            <div className="relative z-10 flex flex-col items-center justify-center">
                {/* Logo Reveal */}
                <motion.div
                    initial={{ scale: 1.5, opacity: 0, filter: "blur(10px)" }}
                    animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative"
                >
                    <div className="p-4 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-3xl shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                        <Logo size="lg" />
                    </div>
                    
                    {/* Ripple Effect */}
                    <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                        className="absolute inset-0 rounded-3xl bg-blue-500/20 -z-10"
                    />
                </motion.div>

                {/* Text Animation */}
                <motion.div
                    initial={{  opacity: 0, y: 10 }}
                    animate={{  opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="mt-6 flex flex-col items-center gap-2"
                >
                    <span className="text-xl font-bold tracking-[0.2em] text-white">NEXORA</span>
                    <span className="text-[10px] uppercase tracking-[0.4em] text-blue-500 font-medium">Loading Experience</span>
                </motion.div>
            </div>
            
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full animate-pulse" />
            </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
