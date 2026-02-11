"use client"

import * as React from "react"
import { Document, Page, pdfjs } from "react-pdf"
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Download, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input" 
import { Loader2 } from "lucide-react"

// Set worker source
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFViewerProps {
    file: string
    title?: string
}

export function PDFViewer({ file, title = "Document" }: PDFViewerProps) {
    const [numPages, setNumPages] = React.useState<number>(0)
    const [pageNumber, setPageNumber] = React.useState<number>(1)
    const [scale, setScale] = React.useState(1.0)
    const [loading, setLoading] = React.useState(true)

    function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
        setNumPages(numPages)
        setLoading(false)
    }

    return (
        <div className="flex flex-col h-[700px] border border-white/10 rounded-2xl bg-[#0F0F0F] overflow-hidden shadow-2xl relative">
            {/* Header / Toolbar */}
            <div className="flex items-center justify-between p-4 bg-white/[0.02] border-b border-white/5 backdrop-blur-sm z-10">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center border border-red-500/20">
                        <FileText className="h-5 w-5 text-red-500" />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold text-sm text-white line-clamp-1">{title}</span>
                        <span className="text-xs text-white/40">Read-only mode</span>
                    </div>
                </div>
                
                <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1 bg-black/50 p-1.5 rounded-xl border border-white/10 backdrop-blur-md shadow-xl">
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-white/10 hover:text-white text-white/60"
                        onClick={() => setPageNumber(p => Math.max(1, p - 1))}
                        disabled={pageNumber <= 1}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-xs font-mono text-white/80 w-24 text-center select-none bg-white/5 py-1.5 rounded-lg border border-white/5">
                        Page {pageNumber} of {numPages || "--"}
                    </span>
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-white/10 hover:text-white text-white/60"
                        onClick={() => setPageNumber(p => Math.min(numPages, p + 1))}
                        disabled={pageNumber >= numPages}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center bg-white/5 rounded-lg p-0.5 border border-white/5">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-white/60 hover:text-white" onClick={() => setScale(s => Math.max(0.5, s - 0.1))}>
                            <ZoomOut className="h-4 w-4" />
                        </Button>
                        <span className="text-xs font-mono w-12 text-center text-white/60">{(scale * 100).toFixed(0)}%</span>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-white/60 hover:text-white" onClick={() => setScale(s => Math.min(2.0, s + 0.1))}>
                            <ZoomIn className="h-4 w-4" />
                        </Button>
                    </div>
                    <Button variant="outline" size="sm" className="h-9 border-white/10 gap-2 bg-white/5 hover:bg-white/10 text-white hover:text-white border-white/10">
                        <Download className="h-4 w-4" />
                        Download PDF
                    </Button>
                </div>
            </div>

            {/* Content Viewer */}
            <div className="flex-1 overflow-auto bg-[#121212] flex justify-center p-8 relative">
                 {loading && (
                     <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                         <Loader2 className="h-8 w-8 animate-spin text-primary" />
                     </div>
                 )}
                 
                 <Document
                    file={file}
                    onLoadSuccess={onDocumentLoadSuccess}
                    className="shadow-2xl"
                    loading={null}
                    error={<div className="text-red-500 text-sm">Failed to load PDF.</div>}
                 >
                    <Page 
                        pageNumber={pageNumber} 
                        scale={scale} 
                        renderTextLayer={false} 
                        renderAnnotationLayer={false}
                        className="border border-white/5" 
                    />
                 </Document>
            </div>
        </div>
    )
}
