"use client"

import Link from "next/link"
import { Logo } from "@/components/ui/logo"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Facebook, Twitter, Instagram, Linkedin, Youtube, ArrowRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black pt-24 pb-12 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-white/[0.02] blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
          
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-6">
             <div className="flex items-center gap-2">
                 <Logo size="md" />
                 <span className="text-2xl font-bold tracking-tighter text-white">Nexora</span>
             </div>
             <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                Empowering the next generation of digital creators with cinematic tools, seamless monetization, and borderless community.
             </p>
             <div className="flex items-center gap-4 pt-4">
                {[Twitter, Instagram, Youtube, Linkedin].map((Icon, i) => (
                    <div key={i} className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer group bg-white/5">
                        <Icon className="h-4 w-4 text-white/60 group-hover:text-black transition-colors" />
                    </div>
                ))}
             </div>
          </div>
          
          {/* Navigation Columns */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-bold text-text-primary tracking-wide text-sm uppercase">Product</h4>
            <ul className="space-y-3 text-sm text-text-secondary">
                {["Features", "Pricing", "Live Streaming", "Analytic", "Mobile App"].map(item => (
                    <li key={item}><Link href="#" className="hover:text-primary transition-colors">{item}</Link></li>
                ))}
            </ul>
          </div>
          
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-bold text-text-primary tracking-wide text-sm uppercase">Company</h4>
            <ul className="space-y-3 text-sm text-text-secondary">
                {["About", "Careers", "Press Kit", "Contact", "Partners"].map(item => (
                    <li key={item}><Link href="#" className="hover:text-primary transition-colors">{item}</Link></li>
                ))}
            </ul>
          </div>
          
          {/* Newsletter Column */}
          <div className="md:col-span-4 space-y-4">
             <h4 className="font-bold text-text-primary tracking-wide text-sm uppercase">Stay Updated</h4>
             <p className="text-xs text-text-secondary">Join our newsletter for the latest creator trends.</p>
             <div className="relative">
                 <Input 
                    placeholder="Enter your email" 
                    className="bg-surface-1 border-border h-12 rounded-full pl-5 pr-14 focus-visible:ring-primary focus-visible:border-primary" 
                 />
                 <Button size="icon" className="absolute right-1 top-1 h-10 w-10 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground">
                    <ArrowRight className="h-4 w-4" />
                 </Button>
             </div>
          </div>
        </div>
        
        {/* Massive Typography */}
        <div className="flex flex-col items-center pt-8 border-t border-border opacity-80">
            <h1 className="text-[12vw] md:text-[14rem] font-black leading-none tracking-tighter text-surface-1 select-none pointer-events-none mt-10">
                NEXORA
            </h1>
            <div className="flex w-full justify-between text-xs text-text-muted mt-[-2vw]">
                <p>&copy; 2026 Nexora Inc.</p>
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-foreground">Privacy</Link>
                    <Link href="#" className="hover:text-foreground">Terms</Link>
                </div>
            </div>
        </div>
      </div>
    </footer>
  )
}
