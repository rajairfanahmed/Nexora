"use client"

import React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { XCircle, ArrowLeft, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-md w-full relative z-10 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
            >
                <div className="relative inline-block mb-6">
                     <motion.div
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                     >
                        <div className="h-24 w-24 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 shadow-[0_0_40px_rgba(239,68,68,0.2)]">
                            <XCircle className="h-12 w-12 text-red-500" />
                        </div>
                     </motion.div>
                </div>

                <h1 className="text-3xl font-bold text-white mb-2">
                    Checkout Cancelled
                </h1>
                <p className="text-muted-foreground mb-8">
                    Your subscription was not completed. No charges were made to your account.
                </p>

                <div className="grid gap-4">
                    <Button asChild className="w-full h-12 text-base bg-white text-black hover:bg-gray-200">
                        <Link href="/pricing">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Try Again
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full h-12 text-base border-white/10 hover:bg-white/5 text-white">
                        <Link href="/creators">
                            <Search className="mr-2 h-4 w-4" />
                            Browse Creators
                        </Link>
                    </Button>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-sm text-muted-foreground/50"
            >
                If you continue to experience issues, please contact support.
            </motion.div>
        </div>
    </div>
  )
}
