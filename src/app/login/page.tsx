"use client"

import React from "react"
import Link from "next/link"
import { ArrowLeft, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"

export default function LoginPage() {
    const [isLoading, setIsLoading] = React.useState(false)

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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.1),transparent_40%)]" />
            
            {/* Logo */}
            <div className="p-8 absolute top-0 left-0 z-20">
                 <Link href="/" className="font-bold text-xl flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back
                 </Link>
            </div>

            <div className="flex-1 flex items-center justify-center p-4 relative z-10">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center space-y-2">
                         <div className="font-bold text-2xl mb-6">NEXORA</div>
                         <h1 className="text-4xl font-bold tracking-tight">Welcome back</h1>
                         <p className="text-white/50">Sign in to your account</p>
                    </div>

                    <Card className="p-8 space-y-6 bg-[#0A0A0A]/90 border-white/10 backdrop-blur-xl">
                        <form onSubmit={onSubmit} className="space-y-4">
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
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password" className="text-white/70">Password</Label>
                                    <Link 
                                        href="/forgot-password" 
                                        className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>
                                <Input 
                                    id="password" 
                                    type="password" 
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                    disabled={isLoading}
                                    className="bg-white/5 border-white/10 focus-visible:ring-primary/50"
                                />
                            </div>
                            
                            <div className="flex items-center space-x-2">
                                <Checkbox id="remember" />
                                <label
                                    htmlFor="remember"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-white/70"
                                >
                                    Remember me
                                </label>
                            </div>

                            <Button className="w-full h-11 text-base font-semibold" disabled={isLoading}>
                                {isLoading && (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                )}
                                Sign In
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
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="underline underline-offset-4 hover:text-primary transition-colors">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    )
}
