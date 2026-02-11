"use client"

import * as React from "react"
import { Instrument_Serif, Inter } from "next/font/google"
import { PublicHeader } from "@/components/layout/public-header"
import { cn } from "@/lib/utils"
// We'll use a simple CSS-based smooth scroll for now to avoid lenis dependency issues if not installed,
// but purely for visual feel we'll add some global styles.

const serif = Instrument_Serif({ 
    subsets: ["latin"], 
    weight: "400",
    variable: "--font-serif" 
})

const sans = Inter({ 
    subsets: ["latin"],
    variable: "--font-sans"
})

export function PublicLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={cn(
            "min-h-screen bg-[#030303] text-white selection:bg-white selection:text-black font-sans antialiased rendering-pixelated",
            serif.variable,
            sans.variable
        )}>
            {/* Cinematic Noise Overlay */}
            <div className="fixed inset-0 z-[50] pointer-events-none opacity-[0.03] mix-blend-overlay" 
                style={{ 
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
                }} 
            />

            {/* Ambient Spotlights */}
            <div className="fixed top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-indigo-900/10 rounded-full blur-[150px] pointer-events-none z-0" />
            <div className="fixed bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-rose-900/10 rounded-full blur-[150px] pointer-events-none z-0" />

            <PublicHeader />

            <main className="relative z-10 w-full overflow-x-hidden">
                {children}
            </main>

            {/* Minimalist Footer */}
            <footer className="relative z-10 border-t border-white/5 bg-[#030303] pt-32 pb-12">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
                        <div className="md:col-span-6 space-y-6">
                            <h2 className="font-serif text-4xl text-white">Nexora.</h2>
                            <p className="text-white/40 max-w-md font-light">
                                The operating system for the next generation of digital creators.
                                Build your empire on your own terms.
                            </p>
                        </div>
                        <div className="md:col-span-2 space-y-4">
                            <h4 className="text-white font-medium">Platform</h4>
                            <ul className="space-y-2 text-sm text-white/40">
                                <li className="hover:text-white transition-colors cursor-pointer">Manifesto</li>
                                <li className="hover:text-white transition-colors cursor-pointer">Pricing</li>
                                <li className="hover:text-white transition-colors cursor-pointer">Creator Fund</li>
                            </ul>
                        </div>
                        <div className="md:col-span-2 space-y-4">
                            <h4 className="text-white font-medium">Connect</h4>
                            <ul className="space-y-2 text-sm text-white/40">
                                <li className="hover:text-white transition-colors cursor-pointer">Twitter</li>
                                <li className="hover:text-white transition-colors cursor-pointer">Instagram</li>
                                <li className="hover:text-white transition-colors cursor-pointer">Discord</li>
                            </ul>
                        </div>
                        <div className="md:col-span-2 space-y-4">
                            <h4 className="text-white font-medium">Legal</h4>
                            <ul className="space-y-2 text-sm text-white/40">
                                <li className="hover:text-white transition-colors cursor-pointer">Privacy</li>
                                <li className="hover:text-white transition-colors cursor-pointer">Terms</li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex justify-between items-center pt-8 border-t border-white/5 text-xs text-white/20 uppercase tracking-widest">
                        <div>© 2026 Nexora Inc.</div>
                        <div>Designed for Creators</div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
