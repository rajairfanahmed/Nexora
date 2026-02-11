"use client"

import Link from "next/link"

export function PublicFooter() {
  return (
    <footer className="py-12 border-t border-white/10 bg-black text-white/60 text-sm z-10 relative">
        <div className="container px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-bold text-white text-lg">NEXORA</div>
            <div className="flex gap-8 md:absolute md:left-1/2 md:-translate-x-1/2"> {/* Centered on desktop */}
                <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
                <Link href="/creators" className="hover:text-white transition-colors">Discover</Link>
                <Link href="/login" className="hover:text-white transition-colors">Login</Link>
                <Link href="/signup" className="hover:text-white transition-colors">Start Creating</Link>
            </div>
            <div className="text-white/40">
                © {new Date().getFullYear()} Nexora Inc. All rights reserved.
            </div>
        </div>
    </footer>
  )
}
