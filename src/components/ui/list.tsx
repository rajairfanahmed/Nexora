"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface ListProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const List = React.forwardRef<HTMLDivElement, ListProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("divide-y divide-white/5 rounded-xl border border-border bg-surface-1 overflow-hidden", className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
List.displayName = "List"

interface ListItemProps extends React.HTMLAttributes<HTMLDivElement> {
    startIcon?: React.ReactNode
    endAction?: React.ReactNode
}

const ListItem = React.forwardRef<HTMLDivElement, ListItemProps>(
  ({ className, children, startIcon, endAction, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-4 p-4 hover:bg-surface-2 transition-colors", className)}
        {...props}
      >
        {startIcon && <div className="shrink-0 text-text-secondary">{startIcon}</div>}
        <div className="flex-1 min-w-0">{children}</div>
        {endAction && <div className="shrink-0">{endAction}</div>}
      </div>
    )
  }
)
ListItem.displayName = "ListItem"

export { List, ListItem }
