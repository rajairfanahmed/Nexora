"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string
    description?: string
    breadcrumbs?: { label: string; href?: string }[]
    action?: React.ReactNode
}

export function PageHeader({ title, description, breadcrumbs, action, className, ...props }: PageHeaderProps) {
    return (
        <div className={cn("flex flex-col gap-4 md:pb-8 md:pt-4", className)} {...props}>
            {/* Breadcrumbs */}
            {breadcrumbs && breadcrumbs.length > 0 && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    {breadcrumbs.map((crumb, index) => (
                        <React.Fragment key={index}>
                            {index > 0 && <ChevronRight className="h-3 w-3" />}
                            {crumb.href ? (
                                <Link href={crumb.href} className="hover:text-white transition-colors">
                                    {crumb.label}
                                </Link>
                            ) : (
                                <span className="text-white">{crumb.label}</span>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            )}

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="space-y-1.5">
                    <h1 className="text-3xl font-bold tracking-tight text-white">{title}</h1>
                    {description && (
                        <p className="text-muted-foreground text-sm md:text-base">{description}</p>
                    )}
                </div>
                {action && (
                    <div className="flex shrink-0 items-center gap-2">
                        {action}
                    </div>
                )}
            </div>
            
            <div className="h-px bg-white/5 w-full mt-4" />
        </div>
    )
}
