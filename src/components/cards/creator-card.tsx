"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { User } from "lucide-react"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { Badge } from "@/components/ui/badge"

interface CreatorCardProps {
    id: string
    name: string
    category: string
    subscribers: string
    bio: string
    image: string
    verified: boolean
}

export function CreatorCard({ id, name, category, subscribers, bio, image }: CreatorCardProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 cursor-pointer"
        >
            {/* Image */}
            <div className="absolute inset-0">
                <Image 
                    src={image} 
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
            </div>

            {/* Content */}
            <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full z-10">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary" className="bg-white/10 backdrop-blur-md border-white/10 text-white hover:bg-white/20">
                            {category}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs font-mono text-white/60">
                            <User className="w-3 h-3" />
                            {subscribers}
                        </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-1 text-white">{name}</h3>
                    <p className="text-sm text-white/70 line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100 font-medium">
                        {bio}
                    </p>

                    <Link href={`/creators/${id}`} className="block w-full">
                        <MagneticButton className="w-full py-3 bg-white text-black rounded-lg font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 delay-75 flex items-center justify-center">
                            View Profile
                        </MagneticButton>
                    </Link>
                </div>
            </div>
        </motion.div>
    )
}
