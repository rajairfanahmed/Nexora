"use client"

import React, { useState } from "react"
import { Document, Page, pdfjs } from "react-pdf"
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize, FileText, Download, Minimize } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

// Configure PDF worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`

interface PDFViewerProps {
    url: string
    title: string
}

export function PDFViewer({ url, title }: PDFViewerProps) {
    const [numPages, setNumPages] = useState<number | null>(null)
    const [pageNumber, setPageNumber] = useState(1)
    const [scale, setScale] = useState(1.0)
    const [isFullscreen, setIsFullscreen] = useState(false)

    function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
        setNumPages(numPages)
    }

    const changePage = (offset: number) => {
        setPageNumber(prevPageNumber => prevPageNumber + offset)
    }

    const previousPage = () => changePage(-1)
    const nextPage = () => changePage(1)

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.getElementById('pdf-wrapper')?.requestFullscreen()
            setIsFullscreen(true)
        } else {
            document.exitFullscreen()
            setIsFullscreen(false)
        }
    }

    return (
        <div id="pdf-wrapper" className={`flex flex-col bg-[#1A1A1A] rounded-xl overflow-hidden border border-white/10 ${isFullscreen ? 'fixed inset-0 z-50 rounded-none' : 'h-[800px]'}`}>
            {/* Toolbar */}
            <div className="flex items-center justify-between p-3 bg-black/60 border-b border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-3">
                     <div className="h-8 w-8 rounded bg-red-500/10 flex items-center justify-center border border-red-500/20">
                        <FileText className="h-4 w-4 text-red-400" />
                    </div>
                    <div className="hidden sm:block">
                        <div className="text-sm font-medium text-white line-clamp-1 max-w-[200px]">{title}</div>
                    </div>
                </div>

                <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1 border border-white/5">
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 hover:bg-white/10"
                                    onClick={previousPage}
                                    disabled={pageNumber <= 1}
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>Previous Page</TooltipContent>
                        </Tooltip>

                        <div className="px-2 text-xs font-mono text-white/80 min-w-[80px] text-center">
                            {pageNumber} / {numPages || "--"}
                        </div>

                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 hover:bg-white/10"
                                    onClick={nextPage}
                                    disabled={pageNumber >= (numPages || 1)}
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                             <TooltipContent>Next Page</TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>

                <div className="flex items-center gap-1">
                    <div className="flex items-center gap-1 mr-2 border-r border-white/10 pr-2">
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 hover:bg-white/10"
                            onClick={() => setScale(s => Math.max(0.5, s - 0.1))}
                        >
                            <ZoomOut className="h-4 w-4" />
                        </Button>
                        <span className="text-xs w-12 text-center text-white/60">{Math.round(scale * 100)}%</span>
                         <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 hover:bg-white/10"
                            onClick={() => setScale(s => Math.min(2.5, s + 0.1))}
                        >
                            <ZoomIn className="h-4 w-4" />
                        </Button>
                    </div>

                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10">
                        <Download className="h-4 w-4" />
                    </Button>
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-white/10"
                        onClick={toggleFullscreen}
                    >
                        {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                    </Button>
                </div>
            </div>

            {/* Document Viewer */}
            <div className="flex-1 overflow-auto flex justify-center bg-[#111] p-8">
                <Document
                    file={url}
                    onLoadSuccess={onDocumentLoadSuccess}
                    loading={
                        <div className="flex items-center gap-2 text-white/50 animate-pulse">
                            <FileText className="h-6 w-6" />
                            Loading PDF...
                        </div>
                    }
                    error={
                        <div className="text-red-400 text-sm">
                            Failed to load PDF. Please check the URL.
                        </div>
                    }
                    className="shadow-2xl"
                >
                    <Page 
                        pageNumber={pageNumber} 
                        scale={scale} 
                        renderTextLayer={false} 
                        renderAnnotationLayer={false}
                        className="shadow-2xl shadow-black ring-1 ring-white/5"
                    />
                </Document>
            </div>
        </div>
    )
}
