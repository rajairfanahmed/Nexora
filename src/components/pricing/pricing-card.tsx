"use client"

import React, { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { Check } from 'lucide-react'
import { MagneticButton } from '../ui/magnetic-button'

interface PricingCardProps {
    tier: {
        name: string
        price: string
        description: string
        features: string[]
        popular?: boolean
    }
    index: number
}

export function PricingCard({ tier, index }: PricingCardProps) {
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect()
        mouseX.set(clientX - left)
        mouseY.set(clientY - top)
    }

    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            onMouseMove={handleMouseMove}
            className="group relative w-full overflow-hidden rounded-3xl border border-white/5 bg-black p-8 transition-colors hover:border-white/20 hover:shadow-2xl hover:shadow-white/5"
        >
            <motion.div 
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    backgroundImage: useMotionTemplate`
                        radial-gradient(
                            650px circle at ${mouseX}px ${mouseY}px,
                            rgba(255, 255, 255, 0.1),
                            transparent 80%
                        )
                    `
                }}
            />
            
            <div className="relative z-10 flex flex-col h-full">
                {tier.popular && (
                    <div className="absolute -top-8 -right-8 w-24 h-24 bg-blue-500 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
                )}

                <div className="mb-8">
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-2">{tier.name}</h3>
                    <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-bold tracking-tighter text-white">{tier.price}</span>
                        {tier.price !== "Free" && <span className="text-white/40">/mo</span>}
                    </div>
                </div>

                <p className="text-white/70 mb-8 leading-relaxed">
                    {tier.description}
                </p>

                <ul className="flex-1 space-y-4 mb-8">
                    {tier.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white/10 text-white">
                                <Check className="w-3 h-3" />
                            </span>
                            {feature}
                        </li>
                    ))}
                </ul>

                <MagneticButton className={`
                    w-full py-4 rounded-xl font-bold flex items-center justify-center transition-all
                    ${tier.popular 
                        ? 'bg-white text-black hover:bg-neutral-200' 
                        : 'bg-white/5 text-white hover:bg-white/10'}
                `}>
                    Get Started
                </MagneticButton>
            </div>
        </motion.div>
    )
}
