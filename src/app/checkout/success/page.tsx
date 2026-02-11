"use client"

import React, { Suspense } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { CheckCircle2, LayoutDashboard, PlayCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useSearchParams } from "next/navigation"

function CheckoutSuccessContent() {
  const searchParams = useSearchParams()
  // In a real app, these would come from the backend via the session_id
  const tierName = searchParams.get("tier") || "Premium"
  const price = searchParams.get("price") || "$9.99"
  const creatorName = searchParams.get("creator") || "Nexus Creator"

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-md w-full relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-8"
            >
                <div className="relative inline-block mb-6">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                    >
                         <div className="h-24 w-24 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20 shadow-[0_0_40px_rgba(34,197,94,0.3)]">
                            <CheckCircle2 className="h-12 w-12 text-green-500" />
                         </div>
                    </motion.div>
                     <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                        className="absolute inset-0 rounded-full border border-green-500/30"
                    />
                </div>

                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-2">
                    Subscription Successful!
                </h1>
                <p className="text-muted-foreground">
                    You&apos;re now subscribed to <span className="text-white font-medium">{creatorName}</span>
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-6 mb-8">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center pb-4 border-b border-white/5">
                            <span className="text-sm text-muted-foreground">Plan</span>
                            <span className="font-semibold text-white">{tierName} Tier</span>
                        </div>
                        <div className="flex justify-between items-center pb-4 border-b border-white/5">
                            <span className="text-sm text-muted-foreground">Amount</span>
                            <span className="font-semibold text-white">{price}/mo</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Next Billing</span>
                            <span className="font-semibold text-white">
                                {new Date(new Date().setMonth(new Date().getMonth() + 1)).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                </Card>

                <div className="grid gap-4">
                    <Button asChild className="w-full h-12 text-base bg-blue-600 hover:bg-blue-700 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                        <Link href="/dashboard">
                            <PlayCircle className="mr-2 h-4 w-4" />
                            Start Watching
                        </Link>
                    </Button>
                    <Button asChild variant="ghost" className="w-full h-12 text-base hover:bg-white/5 text-white/70 hover:text-white">
                        <Link href="/dashboard">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            Go to Dashboard
                        </Link>
                    </Button>
                </div>
            </motion.div>
        </div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
    return (
        <Suspense fallback={<div className="min-h-screen w-full flex items-center justify-center bg-background text-white">Loading...</div>}>
            <CheckoutSuccessContent />
        </Suspense>
    )
}
