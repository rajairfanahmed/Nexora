"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export function SocialProof() {
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
        gsap.to(marqueeRef.current, {
            xPercent: -50,
            repeat: -1,
            duration: 20,
            ease: "linear"
        })
    }, marqueeRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="py-24 bg-black overflow-hidden relative z-20 space-y-8">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10 pointer-events-none" />
        
        {/* Top Marquee (Left) */}
        <div className="flex gap-16 items-center whitespace-nowrap" ref={marqueeRef}>
            {Array(8).fill("TRUSTED BY TOP CREATORS  •  OVER $10M PAID OUT  •  ZERO FEES FOR FIRST 3 MONTHS  •  ").map((text, i) => (
                <span key={i} className="text-2xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white/80 to-white/20 tracking-tighter">
                    {text}
                </span>
            ))}
        </div>

        {/* Bottom Marquee (Right or darker) - Optional, for now just one strong one is enough but let's make it look like a ticker */}
        <div className="w-full h-px bg-white/10" />
    </section>
  )
}
