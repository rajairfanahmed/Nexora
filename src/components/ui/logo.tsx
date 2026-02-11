"use client"

import * as React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

interface LogoProps extends HTMLMotionProps<"div"> {
  size?: "sm" | "md" | "lg"
  variant?: "icon" | "full"
}

export function Logo({ size = "md", variant = "icon", className, ...props }: LogoProps) {
  const dimensions = {
    sm: { w: 24, h: 24 },
    md: { w: 32, h: 32 },
    lg: { w: 48, h: 48 },
  }

  return (
    <motion.div
      className={cn("relative flex items-center gap-2 cursor-pointer select-none", className)}
      whileHover="hover"
      initial="initial"
      {...props}
    >
      <div className="relative flex items-center justify-center">
        {/* Breathing Glow Background */}
        <motion.div
          className="absolute inset-0 rounded-full bg-[#FF0000]/40 blur-md"
          variants={{
            initial: { opacity: 0.2, scale: 0.8 },
            hover: { 
                opacity: 0.6, 
                scale: 1.2,
                transition: { 
                    duration: 1.5, 
                    repeat: Infinity, 
                    repeatType: "reverse" 
                } 
            }
          }}
        />

        {/* Logo SVG */}
        <svg
          width={dimensions[size].w}
          height={dimensions[size].h}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10"
        >
          {/* Abstract "N" Shape - Futuristic Tech Vibe */}
          <motion.path
            d="M6 26V6L14 20L22 6V26"
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
            variants={{
                initial: { pathLength: 1, opacity: 1 },
                hover: { stroke: "#FFFFFF" }
            }}
          />
          
          {/* "Play" Triangle Integration - The "Red Pulse" */}
          <motion.path
            d="M22 20L28 23L22 26V20Z"
            fill="#FF0000"
            variants={{
                initial: { x: -2, opacity: 0, scale: 0 },
                hover: { x: 0, opacity: 1, scale: 1, transition: { type: "spring", stiffness: 400, damping: 20 } }
            }}
          />
        </svg>
      </div>

      {variant === "full" && (
        <div className="flex flex-col justify-center">
            <span className="font-black tracking-tighter text-white leading-none text-lg">
                NEXORA
            </span>
        </div>
      )}
    </motion.div>
  )
}
