"use client"

import React from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import { PublicHeader } from "@/components/layout/public-header"
import { PublicFooter } from "@/components/layout/public-footer"
import { Check, User, Calendar, Twitter, Instagram, Youtube, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ContentCard } from "@/components/cards/content-card"
import { TierCard } from "@/components/cards/tier-card"

export default function CreatorProfilePage() {
    const params = useParams()
    // In a real app, fetch creator data based on params.slug

    const mockCreator = {
        name: "Aria Vance",
        slug: params.slug,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60",
        cover: "https://images.unsplash.com/photo-1519681393798-38e43269d877?w=1600&auto=format&fit=crop&q=80",
        bio: "Digital artist and concept designer creating immersive worlds. Join me for weekly tutorials, asset packs, and behind-the-scenes content.",
        category: "Art",
        subscribers: "12.5k",
        posts: 142,
        joined: "Jan 2024",
        verified: true,
        socials: {
            twitter: "#",
            instagram: "#",
            youtube: "#"
        }
    }

    return (
        <main className="bg-black min-h-screen text-white selection:bg-rose-500/30">
            <PublicHeader />

            {/* Cover Image */}
            <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                <div className="absolute inset-0">
                    <Image 
                        src={mockCreator.cover} 
                        alt="Cover" 
                        fill
                        priority
                        className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/50 to-transparent" />
                </div>
            </div>

            <div className="container mx-auto px-4 relative z-20 -mt-20 md:-mt-32 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    
                    {/* Sidebar / Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="relative">
                            <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden border-4 border-black shadow-2xl">
                                <div className="w-full h-full relative">
                                    <Image src={mockCreator.image} alt={mockCreator.name} fill className="object-cover" />
                                </div>
                            </div>
                            {mockCreator.verified && (
                                <div className="absolute bottom-2 right-2 md:bottom-2 md:right-2 bg-blue-500 text-white p-1 rounded-full shadow-lg border border-black">
                                    <Check className="w-4 h-4" />
                                </div>
                            )}
                        </div>

                        <div>
                            <h1 className="text-3xl font-bold mb-2">{mockCreator.name}</h1>
                            <div className="flex flex-wrap gap-2 mb-4">
                                <Badge variant="secondary" className="bg-white/10 hover:bg-white/20 border-white/10">{mockCreator.category}</Badge>
                                <div className="flex items-center gap-1 text-sm text-white/50">
                                    <User className="w-3 h-3" /> {mockCreator.subscribers}
                                </div>
                            </div>
                            <p className="text-white/70 leading-relaxed text-sm">
                                {mockCreator.bio}
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <Button size="icon" variant="ghost" className="rounded-full bg-white/5 hover:bg-white/10">
                                <Twitter className="w-4 h-4" />
                            </Button>
                            <Button size="icon" variant="ghost" className="rounded-full bg-white/5 hover:bg-white/10">
                                <Instagram className="w-4 h-4" />
                            </Button>
                            <Button size="icon" variant="ghost" className="rounded-full bg-white/5 hover:bg-white/10">
                                <Youtube className="w-4 h-4" />
                            </Button>
                        </div>

                        <div className="pt-6 border-t border-white/10">
                           <div className="flex items-center gap-2 text-xs text-white/40 mb-2">
                                <Calendar className="w-3 h-3" /> Joined {mockCreator.joined}
                           </div>
                           <div className="flex items-center gap-2 text-xs text-white/40">
                                <div className="w-3 h-3 rounded-full bg-green-500/20 flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                </div>
                                Recently Active
                           </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3 space-y-12">
                        
                        {/* Tiers */}
                        <section>
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <StarIcon className="w-5 h-5 text-yellow-500" /> Subscription Tiers
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[
                                    { name: "Supporter", price: "$5", features: ["Early access", "Discord role"], color: "blue" },
                                    { name: "VIP", price: "$15", features: ["Exclusive tutorials", "Source files", "Voting rights"], color: "purple", recommended: true },
                                    { name: "Mentor", price: "$50", features: ["1-on-1 feedback", "Portfolio review", "Private stream"], color: "orange" }
                                ].map((tier, i) => (
                                    <TierCard key={i} {...tier} popular={tier.recommended} />
                                ))}
                            </div>
                        </section>

                        {/* Content Tabs */}
                        <Tabs defaultValue="latest" className="w-full">
                            <TabsList className="w-full justify-start bg-transparent border-b border-white/10 p-0 h-auto rounded-none">
                                <TabsTrigger value="latest" className="rounded-none border-b-2 border-transparent data-[state=active]:border-white data-[state=active]:bg-transparent px-6 py-3">Latest</TabsTrigger>
                                <TabsTrigger value="exclusive" className="rounded-none border-b-2 border-transparent data-[state=active]:border-white data-[state=active]:bg-transparent px-6 py-3">Exclusive</TabsTrigger>
                                <TabsTrigger value="gallery" className="rounded-none border-b-2 border-transparent data-[state=active]:border-white data-[state=active]:bg-transparent px-6 py-3">Gallery</TabsTrigger>
                            </TabsList>

                            <TabsContent value="latest" className="mt-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Mock Content Cards */}
                                    {[1, 2, 3, 4].map((i) => (
                                        <ContentCard 
                                            key={i}
                                            title={`Project Update #${i}: Concept Art Process`}
                                            thumbnail={`https://source.unsplash.com/random/800x600?art&sig=${i}`}
                                            type={i % 2 === 0 ? "video" : "image"}
                                            duration="12:45"
                                            date="2 days ago"
                                            locked={i > 2}
                                            views="1.2k"
                                        />
                                    ))}
                                </div>
                            </TabsContent>
                             <TabsContent value="exclusive" className="mt-8">
                                <div className="p-12 text-center border border-dashed border-white/10 rounded-xl bg-white/5">
                                    <Lock className="w-8 h-8 mx-auto mb-4 text-white/20" />
                                    <h3 className="text-lg font-medium mb-2">Subscriber Only Content</h3>
                                    <p className="text-white/50 mb-6">Subscribe to view 45+ exclusive posts</p>
                                    <Button>View Tiers</Button>
                                </div>
                            </TabsContent>
                        </Tabs>

                    </div>
                </div>
            </div>

            {/* CTA for non-creators */}
            <section className="border-t border-white/10 py-20 bg-gradient-to-b from-black to-neutral-900">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-4">Inspired? Start your own journey.</h2>
                    <p className="text-white/50 mb-8 max-w-lg mx-auto">Join thousands of creators earning a living doing what they love.</p>
                    <Button size="lg" className="rounded-full px-8 bg-white text-black hover:bg-white/90">Become a Creator</Button>
                </div>
            </section>

            <PublicFooter />
        </main>
    )
}

function StarIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    )
}
