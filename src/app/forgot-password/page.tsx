"use client"

import React from "react"
import Link from "next/link"
import { ArrowLeft, Loader2, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"

export default function ForgotPasswordPage() {
    const [isLoading, setIsLoading] = React.useState(false)
    const [isSubmitted, setIsSubmitted] = React.useState(false)

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsLoading(true)

        setTimeout(() => {
            setIsLoading(false)
            setIsSubmitted(true)
        }, 2000)
    }

    return (
        <main className="min-h-screen bg-black text-white selection:bg-blue-500/30 flex flex-col relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05),transparent_50%)]" />
            
            <div className="p-8 absolute top-0 left-0 z-20">
                 <Link href="/login" className="font-bold text-xl flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back to Login
                 </Link>
            </div>

            <div className="flex-1 flex items-center justify-center p-4 relative z-10">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center space-y-2">
                         <div className="font-bold text-2xl mb-6 text-white/80">NEXORA</div>
                         <h1 className="text-3xl font-bold tracking-tight">Forgot Password?</h1>
                         <p className="text-white/50">Enter your email and we&apos;ll send you a reset link</p>
                    </div>

                    <Card className="p-8 space-y-6 bg-[#0A0A0A]/90 border-white/10 backdrop-blur-xl">
                        {isSubmitted ? (
                            <div className="text-center space-y-4 py-4">
                                <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Mail className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-semibold">Check your email</h3>
                                <p className="text-white/60 text-sm">
                                    We have sent a password reset link to your email address.
                                </p>
                                <Button className="w-full mt-4" variant="outline" asChild>
                                    <Link href="/login">Back to Login</Link>
                                </Button>
                            </div>
                        ) : (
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
                                
                                <Button className="w-full h-11 text-base font-semibold" disabled={isLoading}>
                                    {isLoading && (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    )}
                                    Send Reset Link
                                </Button>
                            </form>
                        )}
                    </Card>
                </div>
            </div>
        </main>
    )
}
