"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { ArrowRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      const tl = gsap.timeline()

      tl.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        skewY: 7,
      })
      .from(subtextRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      }, "-=1")
      .from(ctaRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      }, "-=0.8")
      
      // Removed individual element parallax to prevent overlap. 
      // Background elements handle the sense of depth.
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-40 pb-20">
      
      {/* Background Gradient & Effects */}
      <div className="absolute inset-0 bg-background pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen animate-pulse duration-[5000ms]" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none opacity-50" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none opacity-50" />
      
      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')] pointer-events-none" />

      {/* Main Content */}
      <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center text-center gap-8 md:gap-12">
        
        <h1 ref={textRef} className="text-display text-6xl md:text-8xl lg:text-[9rem] leading-[0.9] text-white tracking-tighter mix-blend-overlay opacity-90">
          MONETIZE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">YOUR PASSION</span>
        </h1>

        <p ref={subtextRef} className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed relative z-20 font-light tracking-wide">
          The definitive platform for creators who refuse to compromise. 
          <span className="block mt-2">Own your content, your audience, and your revenue.</span>
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-6 items-center mt-4">
          <MagneticButton className="group relative px-10 py-5 bg-white text-black rounded-full font-bold text-lg overflow-hidden transition-transform hover:scale-105 shadow-[0_0_50px_-10px_rgba(255,255,255,0.3)]">
            <span className="relative z-10 flex items-center gap-2">
              Start Creating <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out z-0" />
            <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
               Start Creating <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </MagneticButton>

          <MagneticButton className="text-white/60 hover:text-white transition-colors font-medium border-b border-transparent hover:border-white/30 pb-0.5 tracking-wide text-sm uppercase">
            Explore Creators
          </MagneticButton>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce duration-[2000ms]">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  )
}
