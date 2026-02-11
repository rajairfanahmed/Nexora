"use client"

import * as React from "react"
import { motion, AnimatePresence,  HTMLMotionProps, Variants } from "framer-motion"
import { cn } from "@/lib/utils"

const gridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },
}

interface GridProps extends React.ComponentPropsWithoutRef<typeof motion.div> {
  children?: React.ReactNode
  cols?: 1 | 2 | 3 | 4
}

const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ className, children, cols = 3, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        variants={gridVariants}
        initial="hidden"
        animate="visible"
        className={cn(
          "grid gap-6",
          {
            "grid-cols-1": cols === 1,
            "grid-cols-1 md:grid-cols-2": cols === 2,
            "grid-cols-1 md:grid-cols-2 lg:grid-cols-3": cols === 3,
            "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4": cols === 4,
          },
          className
        )}
        {...props}
      >
        <AnimatePresence mode="popLayout">
          {React.Children.map(children, (child, i) => (
             child && (
               <motion.div variants={itemVariants} layout>
                  {child}
               </motion.div>
             )
          ))}
        </AnimatePresence>
      </motion.div>
    )
  }
)
Grid.displayName = "Grid"

export { Grid }
