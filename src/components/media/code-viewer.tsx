"use client"

import * as React from "react"
import { Highlight, themes } from "prism-react-renderer"
import { Check, Copy, FileCode, Download, Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface CodeViewerProps {
    code: string
    language: string
    filename: string
}

export function CodeViewer({ code, language, filename }: CodeViewerProps) {
    const [copied, setCopied] = React.useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col font-mono text-sm shadow-2xl">
             {/* Header */}
             <div className="flex items-center justify-between px-4 py-3 bg-white/[0.02] border-b border-white/5">
                 <div className="flex items-center gap-3">
                     <div className="h-3 w-3 rounded-full bg-red-500/20 border border-red-500/50" />
                     <div className="h-3 w-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                     <div className="h-3 w-3 rounded-full bg-green-500/20 border border-green-500/50" />
                     <span className="ml-2 text-white/40 text-xs tracking-wider">{filename}</span>
                 </div>
                 <div className="flex items-center gap-2">
                     <Button 
                         variant="ghost" 
                         size="sm" 
                         className="h-8 gap-2 text-white/40 hover:text-white hover:bg-white/5"
                         onClick={handleCopy}
                     >
                         {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
                         {copied ? "Copied" : "Copy Code"}
                     </Button>
                 </div>
             </div>

             {/* Code Area */}
             <div className="overflow-auto max-h-[500px] p-6 bg-black scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                <Highlight
                    theme={themes.vsDark}
                    code={code.trim()}
                    language={language}
                >
                    {({ className, style, tokens, getLineProps, getTokenProps }) => (
                    <pre style={style} className="bg-transparent float-left min-w-full">
                        {tokens.map((line, i) => (
                        <div key={i} {...getLineProps({ line })} className="table-row">
                            <span className="table-cell text-right pr-4 select-none text-white/20 w-8">{i + 1}</span>
                            <span className="table-cell">
                            {line.map((token, key) => (
                                <span key={key} {...getTokenProps({ token })} />
                            ))}
                            </span>
                        </div>
                        ))}
                    </pre>
                    )}
                </Highlight>
             </div>
        </div>
    )
}
