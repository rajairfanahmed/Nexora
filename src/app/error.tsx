"use client"

import * as React from "react"
import { AlertCircle, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-black text-center p-6 space-y-6">
       <div className="h-24 w-24 bg-red-500/10 rounded-full flex items-center justify-center animate-pulse">
            <AlertCircle className="h-12 w-12 text-red-500" />
       </div>
       
       <div className="space-y-2">
            <h2 className="text-3xl font-bold text-white">System Malfunction</h2>
            <p className="text-text-secondary max-w-md mx-auto">
                We encountered a critical error processing your request. Our engineers have been alerted.
            </p>
            {error.digest && <p className="text-xs font-mono text-white/20">Error Code: {error.digest}</p>}
       </div>

       <div className="flex gap-4">
            <Button onClick={() => window.location.href = "/"} variant="outline">
                Evacuate
            </Button>
            <Button onClick={reset} className="gap-2">
                <RefreshCcw className="h-4 w-4" />
                Reboot System
            </Button>
       </div>
    </div>
  )
}
