"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, SlidersHorizontal} from "lucide-react"
import { PublicHeader } from "@/components/layout/public-header"
import { PublicFooter } from "@/components/layout/public-footer"
import { CreatorCard } from "@/components/cards/creator-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// --- Mock Data ---
const categories = ["All", "Art", "Tech", "Music", "Gaming", "Film", "Education"]

const creators = Array.from({ length: 12 }).map((_, i) => ({
    id: i.toString(), // Ensure string ID for shared component compatibility if needed
    name: [
        "Aria Vance", "Kaelen Thorne", "Elara Voss", "Jaxon Ray", 
        "Nova Design", "Synthetix Audio", "Pixel Forge", "Code Weaver",
        "Lumina Labs", "Echo Words", "Zenith Fit", "Quantum Cooks"
    ][i % 12],
    category: ["Art", "Music", "Tech", "Gaming"][i % 4],
    subscribers: ["12.5k", "8.2k", "150k", "900", "45k"][i % 5],
    bio: "Creating immersive digital experiences and tutorials for the next generation of designers.",
    image: [
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop&q=60"
    ][i % 4],
    verified: i % 3 === 0
}))

export default function CreatorsPage() {
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("All")
    const [isFilterOpen, setIsFilterOpen] = useState(false)

    // Filter logic
    const filteredCreators = creators.filter(creator => {
        const matchesCategory = selectedCategory === "All" || creator.category === selectedCategory
        const matchesSearch = creator.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              creator.category.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesCategory && matchesSearch
    })

    return (
        <main className="bg-black min-h-screen text-white relative selection:bg-cyan-500/30">
            <PublicHeader />
            
            {/* Background Atmosphere */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/10 to-transparent" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-600/5 blur-[120px] rounded-full" />
            </div>

            <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
                {/* Header Section */}
                <header className="mb-16 text-center max-w-4xl mx-auto">
                    <h1 className="text-display text-5xl md:text-7xl mb-6">Discovery</h1>
                    
                    {/* Search Bar */}
                    <div className="relative group max-w-xl mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative flex items-center gap-2">
                             <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                                <Input 
                                    type="text"
                                    placeholder="Find your next inspiration..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-white/5 border-white/10 rounded-full px-6 pl-12 py-6 text-lg placeholder:text-white/20 focus-visible:ring-primary/50 backdrop-blur-xl transition-all"
                                />
                             </div>
                            <Button 
                                size="icon"
                                onClick={() => setIsFilterOpen(!isFilterOpen)}
                                className={`rounded-full h-12 w-12 border border-white/10 ${isFilterOpen ? 'bg-white text-black hover:bg-white/90' : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'}`}
                            >
                                <SlidersHorizontal className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>

                    {/* Filter Tags */}
                    <AnimatePresence>
                        {isFilterOpen && (
                            <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden mt-8"
                            >
                                <div className="flex flex-wrap justify-center gap-2">
                                    {categories.map((cat) => (
                                        <Badge
                                            key={cat}
                                            variant={selectedCategory === cat ? "default" : "secondary"}
                                            onClick={() => setSelectedCategory(cat)}
                                            className="px-4 py-1.5 cursor-pointer text-sm font-medium transition-all hover:scale-105"
                                        >
                                            {cat}
                                        </Badge>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </header>

                {/* Creators Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredCreators.length > 0 ? (
                            filteredCreators.map((creator) => (
                                <CreatorCard key={creator.id} {...creator} />
                            ))
                        ) : (
                            <motion.div 
                                initial={{ opacity: 0 }} 
                                animate={{ opacity: 1 }} 
                                className="col-span-full py-20 text-center text-white/40"
                            >
                                <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/5">
                                    <Search className="w-6 h-6" />
                                </div>
                                <p className="text-xl">No creators found matching &quot;{searchQuery}&quot;</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                
                {/* Pagination */}
                <div className="mt-20 flex justify-center items-center gap-2">
                    <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-transparent hover:bg-white/10 hover:text-white" disabled>
                        &lt;
                    </Button>
                    {[1, 2, 3].map((page) => (
                        <Button
                            key={page}
                            variant={page === 1 ? "default" : "outline"}
                            size="icon"
                            className={`rounded-full ${page !== 1 ? "border-white/10 bg-transparent text-white/60 hover:text-white hover:bg-white/10" : ""}`}
                        >
                            {page}
                        </Button>
                    ))}
                    <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-transparent hover:bg-white/10 hover:text-white">
                        &gt;
                    </Button>
                </div>
            </div>
            <PublicFooter />
        </main>
    )
}
