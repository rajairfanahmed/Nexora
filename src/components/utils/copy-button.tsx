"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CopyButtonProps {
    value: string
    className?: string
}

export function CopyButton({ value, className }: CopyButtonProps) {
    const [hasCopied, setHasCopied] = React.useState(false)

    React.useEffect(() => {
        if (hasCopied) {
             const timeout = setTimeout(() => {
                setHasCopied(false)
            }, 2000)
            return () => clearTimeout(timeout)
        }
    }, [hasCopied])

    const copyToClipboard = () => {
        navigator.clipboard.writeText(value)
        setHasCopied(true)
    }

    return (
        <Button
            size="icon"
            variant="ghost"
            className={cn("relative z-10 h-6 w-6 text-zinc-50 hover:bg-zinc-700 hover:text-zinc-50", className)}
            onClick={copyToClipboard}
        >
            <span className="sr-only">Copy</span>
            {hasCopied ? (
                <Check className="h-3 w-3 text-green-500" />
            ) : (
                <Copy className="h-3 w-3" />
            )}
        </Button>
    )
}
