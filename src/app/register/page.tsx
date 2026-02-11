"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Loader2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function RegisterPage() {
    const [isLoading, setIsLoading] = useState(false)
    const [role, setRole] = useState<'subscriber' | 'creator'>('subscriber')

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsLoading(true)

        setTimeout(() => {
            setIsLoading(false)
        }, 3000)
    }

    return (
        <main className="min-h-screen bg-black text-white selection:bg-blue-500/30 flex flex-col relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.1),transparent_40%)]" />
            
            <div className="p-8 absolute top-0 left-0 z-20">
                 <Link href="/" className="font-bold text-xl flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back
                 </Link>
            </div>

            <div className="flex-1 flex items-center justify-center p-4 relative z-10 py-12">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center space-y-2">
                         <div className="font-bold text-2xl mb-6">NEXORA</div>
                         <h1 className="text-4xl font-bold tracking-tight">Create your account</h1>
                         <p className="text-white/50">Start your journey as a creator or subscriber</p>
                    </div>

                    <Card className="p-8 space-y-6 bg-[#0A0A0A]/90 border-white/10 backdrop-blur-xl">
                        <form onSubmit={onSubmit} className="space-y-4">
                            
                            <div className="grid grid-cols-2 gap-2 p-1 bg-black/40 rounded-xl border border-white/5">
                                <button 
                                    type="button"
                                    onClick={() => setRole('subscriber')}
                                    className={cn(
                                        "py-2 rounded-lg text-sm font-medium transition-all relative",
                                        role === 'subscriber' ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white'
                                    )}
                                >
                                    Subscribe
                                </button>
                                <button 
                                    type="button"
                                    onClick={() => setRole('creator')}
                                    className={cn(
                                        "py-2 rounded-lg text-sm font-medium transition-all relative",
                                        role === 'creator' ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white'
                                    )}
                                >
                                    Be a Creator
                                </button>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-white/70">Full Name</Label>
                                <Input 
                                    id="name" 
                                    placeholder="John Doe" 
                                    type="text" 
                                    autoCorrect="off" 
                                    disabled={isLoading}
                                    className="bg-white/5 border-white/10 focus-visible:ring-primary/50"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-white/70">Email</Label>
                                <Input 
                                    id="email" 
                                    placeholder="name@example.com" 
                                    type="email" 
                                    autoCapitalize="none" 
                                    autoComplete="email" 
                                    autoCorrect="off" 
                                    disabled={isLoading}
                                    className="bg-white/5 border-white/10 focus-visible:ring-primary/50"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="password" className="text-white/70">Password</Label>
                                    <Input 
                                        id="password" 
                                        type="password" 
                                        placeholder="••••••••"
                                        disabled={isLoading}
                                        className="bg-white/5 border-white/10 focus-visible:ring-primary/50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="confirm" className="text-white/70">Confirm</Label>
                                    <Input 
                                        id="confirm" 
                                        type="password" 
                                        placeholder="••••••••"
                                        disabled={isLoading}
                                        className="bg-white/5 border-white/10 focus-visible:ring-primary/50"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox id="terms" />
                                <label
                                    htmlFor="terms"
                                    className="text-sm font-medium leading-snug peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-white/70 cursor-pointer select-none"
                                >
                                    I agree to the <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                                </label>
                            </div>

                            <Button className="w-full h-11 text-base font-semibold" disabled={isLoading}>
                                {isLoading && (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                )}
                                Create Account
                            </Button>
                        </form>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-white/10" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-[#0A0A0A] px-2 text-white/40">
                                    Or continue with
                                </span>
                            </div>
                        </div>

                        <Button variant="outline" type="button" disabled={isLoading} className="w-full bg-white/5 border-white/10 hover:bg-white/10 hover:text-white">
                            {isLoading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                                    <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
                                </svg> 
                            )}
                            Google
                        </Button>
                    </Card>

                    <p className="px-8 text-center text-sm text-white/40">
                        Already have an account?{" "}
                        <Link href="/login" className="underline underline-offset-4 hover:text-primary transition-colors">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    )
}
