"use client"

import React, { useState } from "react"
import { Highlight, themes, type Language } from "prism-react-renderer"
import { Copy, Check, FileCode, Folder, ChevronRight, ChevronDown, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

// Mock File Tree Component
const FileTreeItem = ({ name, isFolder, depth = 0, isOpen = false }: { name: string, isFolder?: boolean, depth?: number, isOpen?: boolean }) => (
    <div 
        className={cn(
            "flex items-center gap-2 py-1.5 px-2 hover:bg-white/5 rounded cursor-pointer text-sm text-gray-400 hover:text-white transition-colors",
            depth > 0 && "ml-4"
        )}
    >
        {isFolder ? (
            isOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />
        ) : <div className="w-3" />}
        {isFolder ? <Folder className="h-4 w-4 text-blue-400" /> : <FileCode className="h-4 w-4 text-gray-500" />}
        <span>{name}</span>
    </div>
)

interface CodeViewerProps {
    code: string
    language: string
    filename: string
}

export function CodeViewer({ code, language, filename }: CodeViewerProps) {
    const [copied, setCopied] = useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[600px] border border-white/10 rounded-xl overflow-hidden bg-[#0A0A0A]">
            {/* Sidebar (File Tree) */}
            <div className="hidden lg:block col-span-1 border-r border-white/10 bg-black/40 flex flex-col">
                <div className="p-4 border-b border-white/10 text-xs font-bold text-white/50 uppercase tracking-wider">
                    Files
                </div>
                <ScrollArea className="flex-1 p-2">
                    <FileTreeItem name="src" isFolder isOpen />
                    <FileTreeItem name="components" isFolder depth={1} isOpen />
                    <div className="pl-4">
                        <FileTreeItem name={filename} depth={2} />
                        <FileTreeItem name="utils.ts" depth={2} />
                    </div>
                    <FileTreeItem name="package.json" />
                    <FileTreeItem name="README.md" />
                </ScrollArea>
                <div className="p-4 border-t border-white/10">
                     <Button variant="outline" size="sm" className="w-full gap-2 border-white/10 hover:bg-white/5">
                        <Download className="h-3 w-3" /> Download ZIP
                     </Button>
                </div>
            </div>

            {/* Main Code View */}
            <div className="col-span-1 lg:col-span-3 flex flex-col min-h-0 bg-[#0F0F0F]">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                            <FileCode className="h-4 w-4 text-blue-400" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-white">{filename}</div>
                            <div className="text-xs text-muted-foreground">{language} • 2.4 KB</div>
                        </div>
                    </div>
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 gap-2 text-muted-foreground hover:text-white"
                        onClick={handleCopy}
                    >
                        {copied ? <Check className="h-3 w-3 text-green-400" /> : <Copy className="h-3 w-3" />}
                        <span className="text-xs">{copied ? "Copied" : "Copy"}</span>
                    </Button>
                </div>

                {/* Editor Area */}
                <ScrollArea className="flex-1 p-4">
                    <Highlight
                        theme={themes.vsDark}
                        code={code}
                        language={language as Language}
                    >
                        {({ className, style, tokens, getLineProps, getTokenProps }) => (
                            <pre style={style} className="text-sm font-mono leading-relaxed bg-transparent">
                                {tokens.map((line, i) => (
                                    <div key={i} {...getLineProps({ line })} className="table-row">
                                        <span className="table-cell text-right pr-6 select-none text-white/20 w-8 text-xs">{i + 1}</span>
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
                </ScrollArea>
            </div>
        </div>
    )
}
