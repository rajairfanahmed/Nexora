"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface TierCardProps {
    name: string
    price: string
    features: string[]
    color?: string
    popular?: boolean
}

export function TierCard({ name, price, features, popular }: TierCardProps) {
    return (
        <Card className={cn(
            "relative p-8 rounded-3xl border-white/10 bg-[#0A0A0A]/80 backdrop-blur-xl transition-all hover:border-white/20 hover:bg-white/5 flex flex-col",
            popular && "border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.1)]"
        )}>
            {popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-500 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg">
                    Recommended
                </div>
            )}

            <div className="mb-6">
                <h3 className="text-lg font-medium text-white/70 mb-2">{name}</h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">{price}</span>
                    <span className="text-sm text-white/40">/month</span>
                </div>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                        <Check className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">{feature}</span>
                    </li>
                ))}
            </ul>

            <Button className={cn(
                "w-full py-6 rounded-xl font-bold transition-transform hover:scale-[1.02]",
                popular ? "bg-white text-black hover:bg-white/90" : "bg-white/10 text-white hover:bg-white/20"
            )}>
                Subscribe
            </Button>
        </Card>
    )
}
