"use client"

import React from "react"
import Link from "next/link"
import { ArrowLeft, Loader2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function ResetPasswordPage() {
    const [isLoading, setIsLoading] = React.useState(false)
    const router = useRouter()

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsLoading(true)

        setTimeout(() => {
            setIsLoading(false)
            router.push('/login')
        }, 2000)
    }

    return (
        <main className="min-h-screen bg-black text-white selection:bg-blue-500/30 flex flex-col relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(16,185,129,0.05),transparent_40%)]" />
            
            <div className="flex-1 flex items-center justify-center p-4 relative z-10">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center space-y-2">
                         <div className="font-bold text-2xl mb-6">NEXORA</div>
                         <h1 className="text-3xl font-bold tracking-tight">Reset Password</h1>
                         <p className="text-white/50">Enter your new password below</p>
                    </div>

                    <Card className="p-8 space-y-6 bg-[#0A0A0A]/90 border-white/10 backdrop-blur-xl">
                        <form onSubmit={onSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-white/70">New Password</Label>
                                <Input 
                                    id="password" 
                                    type="password" 
                                    placeholder="••••••••"
                                    disabled={isLoading}
                                    className="bg-white/5 border-white/10 focus-visible:ring-primary/50"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirm" className="text-white/70">Confirm Password</Label>
                                <Input 
                                    id="confirm" 
                                    type="password" 
                                    placeholder="••••••••"
                                    disabled={isLoading}
                                    className="bg-white/5 border-white/10 focus-visible:ring-primary/50"
                                />
                            </div>
                            
                            <Button className="w-full h-11 text-base font-semibold" disabled={isLoading}>
                                {isLoading && (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                )}
                                Reset Password
                            </Button>
                        </form>
                    </Card>
                </div>
            </div>
        </main>
    )
}
