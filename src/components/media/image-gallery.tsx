"use client"

import * as React from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X, ZoomIn } from "lucide-react"

interface ImageItem {
    id: string
    src: string
    alt: string
}

export function ImageGallery({ images }: { images: ImageItem[] }) {
    const [selectedId, setSelectedId] = React.useState<string | null>(null)

    const selectedImage = images.find(img => img.id === selectedId)

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {images.map((image) => (
                    <motion.div
                        layoutId={`card-${image.id}`}
                        key={image.id}
                        onClick={() => setSelectedId(image.id)}
                        className="group relative aspect-square rounded-xl overflow-hidden cursor-zoom-in bg-white/5"
                        whileHover={{ scale: 1.02 }}
                    >
                        <Image 
                            src={image.src} 
                            alt={image.alt} 
                            fill
                            className="object-cover transition-opacity duration-500" 
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <ZoomIn className="text-white drop-shadow-lg" />
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedId && selectedImage && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onClick={() => setSelectedId(null)}>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/95 backdrop-blur-sm"
                        />
                        
                        {/* Lightbox Content */}
                        <motion.div
                            layoutId={`card-${selectedId}`}
                            className="relative w-full max-w-5xl aspect-video md:aspect-[16/9] max-h-[90vh] rounded-xl overflow-hidden bg-black shadow-2xl z-50"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image 
                                src={selectedImage.src} 
                                alt={selectedImage.alt} 
                                fill
                                className="object-contain" 
                            />
                            
                            <button
                                onClick={() => setSelectedId(null)}
                                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors z-10"
                            >
                                <X className="h-6 w-6" />
                            </button>

                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white z-10">
                                <h3 className="text-lg font-bold">{selectedImage.alt}</h3>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    )
}
