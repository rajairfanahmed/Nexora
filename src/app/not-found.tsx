"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-black relative overflow-hidden text-center p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-40 blur-3xl pointer-events-none" />
      
      <h1 className="text-[10rem] font-black text-white/5 leading-none select-none">404</h1>
      <div className="mt-[-4rem] z-10 space-y-6">
        <h2 className="text-4xl font-bold text-white tracking-tight">Lost in Deep Space</h2>
        <p className="text-xl text-text-secondary max-w-lg mx-auto">
            The page you are looking for has drifted out of orbit. Let&apos;s get you back to mission control.
        </p>
        <Link href="/">
            <Button size="lg" className="rounded-full px-8 shadow-[0_0_20px_rgba(255,0,0,0.3)]">
                Return to Base
            </Button>
        </Link>
      </div>
    </div>
  )
}
