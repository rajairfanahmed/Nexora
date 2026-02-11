"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Shield, Zap, Users, BarChart3, Lock, Heart } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: Lock,
    title: "Exclusive Content",
    description: "Gate your premium work behind secure membership tiers. You own the keys.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Zap,
    title: "Flexible Tiers",
    description: "Create multiple subscription levels. From casual supporters to VIP inner circles.",
    color: "from-cyan-500 to-teal-500"
  },
  {
    icon: Users,
    title: "Community First",
    description: "Direct engagement tools that turn followers into a thriving ecosystem.",
    color: "from-cyan-500 to-green-500"
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "Global payouts, fraud protection, and instant withdrawals. We handle the boring stuff.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: BarChart3,
    title: "Deep Analytics",
    description: "Know your audience better than they know themselves. Data-driven growth.",
    color: "from-emerald-500 to-yellow-500"
  },
  {
    icon: Heart,
    title: "Direct Connection",
    description: "No algorithms. No shadowbans. Just you and your biggest fans.",
    color: "from-yellow-500 to-red-500"
  }
]

export function Features() {
  const containerRef = useRef<HTMLDivElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
        const wrapper = wrapperRef.current
        if (!wrapper) return

        const scrollWidth = wrapper.scrollWidth
        const amountToScroll = scrollWidth - window.innerWidth

        gsap.to(wrapper, {
            x: -amountToScroll,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                pin: true,
                scrub: 1,
                end: "+=3000", // Increased duration for slower scroll
                invalidateOnRefresh: true,
            }
        })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen bg-black text-white overflow-hidden flex flex-col justify-start pt-0 pb-20 z-30">
        
        {/* Heading in standard flow, pushed to top */}
        <div className="container px-4 md:px-10 mb-8 relative z-10">
            <h2 className="text-display text-4xl md:text-6xl text-white">
                Everything you need <br/>
                <span className="text-white/40">to build an empire.</span>
            </h2>
        </div>

        {/* Scrollable Wrapper */}
        <div ref={wrapperRef} className="flex gap-8 px-4 md:px-10 w-fit items-center h-[60vh] md:h-[500px] mt-4 md:mt-8">
            {features.map((feature, index) => (
                <div key={index} className="feature-card w-[85vw] md:w-[400px] h-full flex-shrink-0 p-6 md:p-10 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 hover:bg-white/[0.06] transition-all duration-500 group relative overflow-hidden backdrop-blur-md flex flex-col justify-between hover:-translate-y-2">
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700 blur-xl`} />
                    
                    <div>
                        <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${feature.color} bg-opacity-20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-2xl ring-1 ring-white/10`}>
                            <feature.icon className="w-8 h-8 md:w-10 md:h-10 text-white drop-shadow-lg" />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60 transition-all">{feature.title}</h3>
                        <p className="text-base md:text-lg text-white/50 leading-relaxed font-light group-hover:text-white/70 transition-colors">{feature.description}</p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-8 border-t border-white/5 pt-6 relative z-10">
                            <div className="text-sm text-white/20 uppercase tracking-[0.2em] font-mono group-hover:text-white/50 transition-colors">
                            0{index + 1}
                        </div>
                            <div className={`h-1 w-0 bg-gradient-to-r ${feature.color} group-hover:w-full transition-all duration-1000 ease-in-out opacity-50`} />
                    </div>
                </div>
            ))}
        </div>
    </section>
  )
}
