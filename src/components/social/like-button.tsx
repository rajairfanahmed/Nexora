"use client"

import * as React from "react"
import { motion, useAnimation } from "framer-motion"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"

interface LikeButtonProps {
    initialLiked?: boolean
    initialCount?: number
    onLike?: (isLiked: boolean) => void
    size?: "sm" | "md" | "lg"
    className?: string
}

export function LikeButton({ 
    initialLiked = false, 
    initialCount = 0, 
    onLike,
    size = "md",
    className
}: LikeButtonProps) {
    const [liked, setLiked] = React.useState(initialLiked)
    const [count, setCount] = React.useState(initialCount)
    const controls = useAnimation()
    const isFirstRun = React.useRef(true)

    const handleLike = async () => {
        const newLiked = !liked
        // Optimistic Update
        setLiked(newLiked)
        setCount(c => newLiked ? c + 1 : c - 1)
        onLike?.(newLiked)

        if (newLiked) {
             await controls.start({
                scale: [1, 1.5, 0.9, 1.1, 1],
                transition: { duration: 0.4, ease: "easeOut" }
             })
        } else {
             await controls.start({
                scale: 0.9,
                transition: { duration: 0.1 }
             })
             controls.start({ scale: 1 })
        }
    }

    const sizes = {
        sm: { icon: "h-4 w-4", text: "text-xs" },
        md: { icon: "h-5 w-5", text: "text-sm" },
        lg: { icon: "h-7 w-7", text: "text-lg" }
    }

    return (
        <motion.button 
            onClick={handleLike}
            className={cn("flex items-center gap-1.5 text-text-secondary group transition-colors", className)}
            whileTap={{ scale: 0.9 }}
        >
            <motion.div animate={controls} className="relative">
                <Heart 
                    className={cn(
                        sizes[size].icon,
                        "transition-colors duration-300", 
                        liked ? "fill-primary text-primary" : "group-hover:text-white"
                    )}
                />
            </motion.div>
            <span className={cn(
                "font-medium", 
                sizes[size].text,
                liked ? "text-white" : "group-hover:text-white"
            )}>
                {new Intl.NumberFormat("en-US", { notation: "compact" }).format(count)}
            </span>
        </motion.button>
    )
}
