"use client"

import * as React from "react"
import { useDropzone } from "react-dropzone"
import { Upload, X, File, Image as ImageIcon } from "lucide-react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface FileUploadProps {
    onFilesChange?: (files: File[]) => void
    maxFiles?: number
    accept?: Record<string, string[]>
}

export function FileUpload({ onFilesChange, maxFiles = 5, accept }: FileUploadProps) {
  const [files, setFiles] = React.useState<File[]>([])
  
  const onDrop = React.useCallback((acceptedFiles: File[]) => {
    setFiles(prev => {
        const newFiles = [...prev, ...acceptedFiles].slice(0, maxFiles)
        if (onFilesChange) onFilesChange(newFiles)
        return newFiles
    })
  }, [maxFiles, onFilesChange])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
      onDrop, 
      maxFiles,
      accept 
  })

  const removeFile = (e: React.MouseEvent, index: number) => {
      e.stopPropagation()
      const newFiles = files.filter((_, i) => i !== index)
      setFiles(newFiles)
      if (onFilesChange) onFilesChange(newFiles)
  }

  return (
    <div className="space-y-4">
        <div
            {...getRootProps()}
            className={cn(
                "border-2 border-dashed rounded-2xl p-10 transition-all cursor-pointer flex flex-col items-center justify-center gap-6 text-center group relative overflow-hidden",
                isDragActive 
                    ? "border-blue-500 bg-blue-500/5 shadow-[0_0_50px_-20px_rgba(59,130,246,0.3)]" 
                    : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
            )}
        >
            <input {...getInputProps()} />
            <div className={cn(
                "h-20 w-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl",
                isDragActive ? "bg-blue-500 text-white scale-110" : "bg-white/5 border border-white/5 text-white/50 group-hover:bg-white/10 group-hover:text-white group-hover:scale-110 group-hover:border-white/20"
            )}>
                <Upload className="h-8 w-8" />
            </div>
            <div className="space-y-2 z-10">
                <p className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {isDragActive ? "Drop files now" : "Click or drag files here"}
                </p>
                <p className="text-sm text-white/40">
                    Supports JPG, PNG, MP4 up to 50MB
                </p>
            </div>
        </div>
        
        {/* Preview Grid */}
        <AnimatePresence>
            {files.length > 0 && (
                <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {files.map((file, i) => (
                        <motion.div
                            key={i}
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="relative group aspect-square rounded-xl bg-surface-2 border border-white/10 overflow-hidden"
                        >
                            <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={(e) => removeFile(e, i)}
                                    className="h-6 w-6 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 shadow-md"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </div>
                            
                            {file.type.startsWith("image/") ? (
                                <Image 
                                    src={URL.createObjectURL(file)} 
                                    alt="preview" 
                                    fill
                                    className="object-cover"
                                    onLoad={() => URL.revokeObjectURL(file.name)}
                                    unoptimized
                                />
                            ) : (
                                <div className="h-full w-full flex flex-col items-center justify-center text-text-muted p-2">
                                    <File className="h-8 w-8 mb-2" />
                                    <span className="text-xs text-center line-clamp-2 w-full break-all">{file.name}</span>
                                </div>
                            )}
                            
                            {/* Upload Progress Simulation */}
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-surface-3">
                                <motion.div 
                                    initial={{ width: "0%" }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 1.5, delay: 0.2 }}
                                    className="h-full bg-primary"
                                />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
    </div>
  )
}
