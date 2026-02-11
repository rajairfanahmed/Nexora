"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion"
import { ArrowRight, Menu, X } from "lucide-react"

export function PublicHeader() {
    const { scrollY } = useScroll()
    const [scrolled, setScrolled] = React.useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50)
    })

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Heavy eases
                className="fixed top-6 w-full z-50 flex justify-center px-4"
            >
                <div className={`
                transition-all duration-300 ease-out
                flex items-center gap-2 p-2 pr-2
                ${scrolled ? 'bg-[#0A0A0A]/80 backdrop-blur-xl border border-white/5 shadow-2xl shadow-black/50' : 'bg-transparent border border-transparent'}
                rounded-full
            `}>
                    {/* Logo Pill */}
                    <Link href="/" className="h-10 px-6 flex items-center gap-2 bg-white rounded-full text-black hover:scale-105 transition-transform duration-300">
                        <span className="font-serif italic font-bold text-lg">N</span>
                        <span className="font-sans font-bold tracking-tight text-sm hidden sm:inline-block">NEXORA</span>
                    </Link>

                    {/* Nav Pill (Desktop) */}
                    <nav className="hidden md:flex items-center h-10 px-8 gap-8 bg-[#151515]/50 backdrop-blur-md border border-white/5 rounded-full text-sm font-medium text-white/70">
                        <Link href="/creators" className="hover:text-white transition-colors">Creators</Link>
                        <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
                        <Link href="/blog" className="hover:text-white transition-colors">Stories</Link>
                    </nav>

                    {/* CTA Pill */}
                    <div className="flex items-center gap-2">
                        <Link href="/login" className="hidden sm:flex h-10 px-6 items-center justify-center text-sm font-medium text-white bg-transparent hover:bg-white/5 rounded-full transition-colors border border-transparent hover:border-white/5">
                            Log In
                        </Link>
                        <Link href="/signup" className="group h-10 px-6 flex items-center gap-2 text-sm font-bold text-white bg-[#151515] hover:bg-[#202020] border border-white/10 rounded-full transition-all hover:pr-5">
                            <span>Get Started</span>
                            <ArrowRight className="w-0 h-4 overflow-hidden group-hover:w-4 transition-all duration-300" />
                        </Link>
                        
                        {/* Mobile Menu Button */}
                        <button 
                            onClick={() => setMobileMenuOpen(true)}
                            className="md:hidden h-10 w-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-3xl flex flex-col p-6 md:hidden"
                    >
                        <div className="flex justify-between items-center mb-12">
                             <Link href="/" className="flex items-center gap-2 text-white" onClick={() => setMobileMenuOpen(false)}>
                                <span className="font-serif italic font-bold text-2xl">N</span>
                                <span className="font-sans font-bold tracking-tight text-xl">NEXORA</span>
                            </Link>
                            <button 
                                onClick={() => setMobileMenuOpen(false)}
                                className="h-12 w-12 flex items-center justify-center rounded-full bg-white/10 text-white"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        
                        <nav className="flex flex-col gap-8 text-4xl font-bold tracking-tight text-white/50">
                            {[
                                { name: "Creators", href: "/creators" },
                                { name: "Pricing", href: "/pricing" },
                                { name: "Stories", href: "/blog" },
                                { name: "Login", href: "/login" }
                            ].map((item) => (
                                <Link 
                                    key={item.name} 
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="hover:text-white transition-colors"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>

                        <div className="mt-auto">
                            <Link 
                                href="/signup" 
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex w-full h-16 items-center justify-center bg-white text-black font-bold text-lg rounded-2xl"
                            >
                                Get Started Now
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
