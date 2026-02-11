"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MonitorX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface EmptyStateProps {
    title?: string
    description?: string
    icon?: React.ElementType
    action?: {
        label: string
        onClick: () => void
    }
    className?: string
}

export function EmptyState({
    title = "No Content Found",
    description = "It looks like there's nothing here yet.",
    icon: Icon = MonitorX,
    action,
    className
}: EmptyStateProps) {
    return (
        <div className={cn("flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-white/5 bg-white/[0.02]", className)}>
            <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="h-24 w-24 bg-surface-1 rounded-full flex items-center justify-center mb-6 shadow-inner"
            >
                <Icon className="h-10 w-10 text-text-secondary" />
            </motion.div>
            
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-text-secondary max-w-sm mb-8 leading-relaxed">{description}</p>
            
            {action && (
                <Button onClick={action.onClick} variant="outline" className="border-white/10 hover:bg-white/5">
                    {action.label}
                </Button>
            )}
        </div>
    )
}
