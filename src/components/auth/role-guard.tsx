"use client"

import * as React from "react"
import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface RoleGuardProps {
    children: React.ReactNode
    allowedRoles: ("user" | "creator" | "admin")[]
    loading?: boolean
    userRole?: "user" | "creator" | "admin" | null
}

export function RoleGuard({ 
    children, 
    allowedRoles, 
    loading = false, 
    userRole = "user" // Default mock
}: RoleGuardProps) {
    if (loading) return null // Or spinner
    
    if (!userRole || !allowedRoles.includes(userRole)) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[500px] text-center space-y-6 p-10 border border-white/5 rounded-2xl bg-white/[0.02] backdrop-blur-3xl shadow-2xl">
                <div className="h-20 w-20 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center shadow-[0_0_30px_-10px_rgba(239,68,68,0.3)]">
                     <AlertCircle className="h-10 w-10 text-red-500" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-white tracking-tight">Access Denied</h2>
                    <p className="text-white/50 max-w-md text-lg leading-relaxed">
                        You do not have the required permissions to view this content. This area is restricted to <span className="text-white font-mono bg-white/5 px-2 py-0.5 rounded border border-white/5">{allowedRoles.join(", ")}</span>.
                    </p>
                </div>
                <Link href="/">
                    <Button variant="outline" className="border-white/10 hover:bg-white/5 hover:text-white mt-4">Return Home</Button>
                </Link>
            </div>
        )
    }

    return <>{children}</>
}
