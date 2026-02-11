"use client"

import * as React from "react"
import { motion, useSpring, useTransform, useInView } from "framer-motion"
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatsCardProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string
    value: number
    prefix?: string
    suffix?: string
    trend?: number
    icon: LucideIcon
}

function Counter({ value, prefix = "", suffix = "" }: { value: number, prefix?: string, suffix?: string }) {
    const ref = React.useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true, margin: "-20px" })
    const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 })
    const display = useTransform(spring, (current) => `${prefix}${Math.round(current).toLocaleString()}${suffix}`)

    React.useEffect(() => {
        if (inView) {
            spring.set(value)
        }
    }, [spring, value, inView])

    return <motion.span ref={ref}>{display}</motion.span>
}

const StatsCard = React.forwardRef<HTMLDivElement, StatsCardProps>(
  ({ className, title, value, prefix, suffix, trend, icon: Icon, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
            "flex items-center gap-5 p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors relative overflow-hidden group",
            className
        )}
        {...props}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/5 text-white z-10 group-hover:scale-110 transition-transform duration-300">
            <Icon className="h-5 w-5" />
        </div>
        
        <div className="flex flex-col z-10">
            <span className="text-sm font-medium text-white/50">{title}</span>
            <div className="flex items-baseline gap-2">
                 <span className="text-3xl font-bold text-white tracking-tight">
                    <Counter value={value} prefix={prefix} suffix={suffix} />
                 </span>
                 {trend !== undefined && (
                     <div className={cn("flex items-center text-xs font-bold px-1.5 py-0.5 rounded-full border", 
                        trend >= 0 
                            ? "bg-green-500/10 text-green-400 border-green-500/20" 
                            : "bg-red-500/10 text-red-400 border-red-500/20"
                     )}>
                         {trend >= 0 ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                         {Math.abs(trend)}%
                     </div>
                 )}
            </div>
        </div>
      </div>
    )
  }
)
StatsCard.displayName = "StatsCard"

export { StatsCard }
