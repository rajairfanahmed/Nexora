"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { Mail, CheckCircle, RotateCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function VerifyEmailPage() {
    const [timer, setTimer] = useState(60)
    const [canResend, setCanResend] = useState(false)

    useEffect(() => {
        let interval: NodeJS.Timeout
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1)
            }, 1000)
        } else {
            setCanResend(true)
        }
        return () => clearInterval(interval)
    }, [timer])

    const handleResend = () => {
        setTimer(60)
        setCanResend(false)
        // trigger resend logic
    }

    return (
        <main className="min-h-screen bg-black text-white selection:bg-blue-500/30 flex flex-col relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1),transparent_70%)]" />
            
            <div className="flex-1 flex items-center justify-center p-4 relative z-10">
                <div className="w-full max-w-md space-y-8 text-center">
                    <div className="font-bold text-2xl mb-8">NEXORA</div>

                    <Card className="p-8 space-y-6 bg-[#0A0A0A]/90 border-white/10 backdrop-blur-xl">
                        <div className="w-20 h-20 bg-blue-500/10 text-primary rounded-full flex items-center justify-center mx-auto ring-1 ring-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                            <Mail className="h-10 w-10" />
                        </div>
                        
                        <div className="space-y-2">
                            <h1 className="text-2xl font-bold tracking-tight">Verify your email</h1>
                            <p className="text-white/60">
                                We sent a verification email to <br/>
                                <span className="text-white font-medium">user@example.com</span>
                            </p>
                        </div>

                        <div className="bg-white/5 rounded-lg p-4 text-sm text-white/70 border border-white/5">
                            Click the link in the email to verify your account and start creating.
                        </div>

                        <div className="space-y-4">
                            <Button 
                                variant="outline" 
                                className="w-full border-white/10 hover:bg-white/5"
                                onClick={handleResend}
                                disabled={!canResend}
                            >
                                {canResend ? (
                                    <>
                                        <RotateCw className="mr-2 h-4 w-4" /> Resend Verification Email
                                    </>
                                ) : (
                                    <>Resend in {timer}s</>
                                )}
                            </Button>
                            
                            <Button variant="link" asChild className="text-white/50 hover:text-white">
                                <Link href="/login">Back to Login</Link>
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        </main>
    )
}
