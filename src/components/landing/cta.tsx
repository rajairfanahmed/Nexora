"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { ArrowRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export function CTA() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        y: 100,
        opacity: 0,
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative py-40 flex flex-col items-center justify-center overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        
        <div className="container px-4 md:px-6 text-center relative z-10">
            <h2 ref={textRef} className="text-display text-5xl md:text-8xl mb-12 tracking-tighter mix-blend-difference">
                READY TO <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40 animate-gradient-x">MONETIZE?</span>
            </h2>

            <MagneticButton className="group relative inline-flex items-center gap-3 px-10 py-5 bg-white text-black rounded-full font-bold text-xl overflow-hidden hover:scale-105 transition-transform duration-500 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                <span className="relative z-10 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                    Get Started Now <ArrowRight className="w-6 h-6" />
                </span>
                <div className="absolute inset-0 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out z-0" />
                 <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Get Started Now <ArrowRight className="w-6 h-6" />
                </span>
            </MagneticButton>

            <p className="mt-8 text-neutral-500">
                No credit card required. Cancel anytime.
            </p>
        </div>
    </section>
  )
}
