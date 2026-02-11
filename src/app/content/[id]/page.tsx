"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { 
    ThumbsUp, ThumbsDown, Share2, Save, MoreHorizontal, 
    Bell, CheckCircle2 
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { VideoPlayer } from "@/components/media/video-player"
import { ArticleViewer } from "@/components/content/article-viewer"
import { PDFViewer } from "@/components/content/pdf-viewer"
import { CodeViewer } from "@/components/content/code-viewer"
import { LockedContent } from "@/components/content/locked-content"

// Mock Data Types
type ContentType = "video" | "article" | "pdf" | "code"

interface MockContent {
    id: string
    type: ContentType
    title: string
    description: string
    creator: {
        name: string
        avatar: string
        subscribers: string
    }
    views: string
    likes: number
    date: string
    tags: string[]
    thumbnail?: string
    coverImage?: string
    isLocked?: boolean
    tier?: string
    price?: string
    
    // Type specific data
    videoUrl?: string
    articleContent?: string
    readTime?: string
    pdfUrl?: string
    codeContent?: string
    codeLanguage?: string
    filename?: string
}

// MOCK DATA STORE
const CONTENT_DB: Record<string, MockContent> = {
    // 1. Video (Existing)
    "video-1": {
        id: "video-1",
        type: "video",
        title: "Mastering Cinematic Lighting in Unreal Engine 5",
        description: "In this comprehensive tutorial, we dive deep into the new Lumen global illumination system in UE5...",
        creator: {
            name: "Nexus Creator",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&q=80",
            subscribers: "1.2M"
        },
        views: "1.2M",
        likes: 45000,
        date: "Oct 24, 2025",
        tags: ["UnrealEngine", "Lighting", "Tutorial"],
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    },

    // 2. Article
    "article-1": {
        id: "article-1",
        type: "article",
        title: "The Future of Digital Ownership: decentralized Content Platforms",
        description: "An in-depth analysis of how blockchain technology is reshaping the creator economy...",
        creator: {
            name: "Sarah Jenkins",
            avatar: "https://github.com/shadcn.png",
            subscribers: "85k"
        },
        views: "45k",
        likes: 2100,
        date: "Nov 02, 2025",
        tags: ["Web3", "CreatorEconomy", "Tech"],
        readTime: "8 min",
        coverImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1600&q=80",
        articleContent: `
            <h2>Introduction</h2>
            <p>The creator economy is undergoing a massive shift. For years, creators have been at the mercy of centralized platforms that control algorithms, monetization, and audience data. But a new wave of decentralized technologies is changing the game.</p>
            
            <h3>The Problem with Web2</h3>
            <p>In the current landscape, creators rent their audience. A change in terms of service or a shadowban can wipe out a business overnight. Monetization is often opaque, with platforms taking massive cuts of revenue.</p>
            
            <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80" alt="Digital Network" />
            
            <h3>Enter Web3</h3>
            <p>Blockchain offers a solution: true digital ownership. Non-Fungible Tokens (NFTs) allow creators to sell unique digital assets directly to fans. Smart contracts enable automatic royalty payments on secondary sales.</p>
            
            <blockquote>"The future belongs to those who own their distribution."</blockquote>
            
            <h3>Conclusion</h3>
            <p>While still in its early stages, the shift towards decentralized content platforms is undeniable. It promises a fairer, more transparent ecosystem for creators and consumers alike.</p>
        `
    },

    // 3. PDF / E-book
    "pdf-1": {
        id: "pdf-1",
        type: "pdf",
        title: "2026 UI/UX Design Trends Report",
        description: "Our annual comprehensive report on the state of interface design. Covering glassmorphism evolution, AI-generated assets, and spatial computing interfaces.",
        creator: {
            name: "Design Weekly",
            avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=800&q=80",
            subscribers: "340k"
        },
        views: "89k",
        likes: 5600,
        date: "Jan 15, 2026",
        tags: ["Design", "Trends", "Report"],
        pdfUrl: "https://raw.githubusercontent.com/mozilla/pdf.js/ba2edeae/web/compressed.tracemonkey-pldi-09.pdf", // Mock PDF
    },

    // 4. Code Snippet
    "code-1": {
        id: "code-1",
        type: "code",
        title: "Advanced React Hook for Infinite Scroll",
        description: "A production-ready custom hook for handling infinite scroll with Intersection Observer, loading states, and error handling. TypeScript ready.",
        creator: {
            name: "CodeMaster",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
            subscribers: "45k"
        },
        views: "12k",
        likes: 890,
        date: "Dec 10, 2025",
        tags: ["React", "TypeScript", "Hooks"],
        filename: "useInfiniteScroll.ts",
        codeLanguage: "typescript",
        codeContent: `
import { useEffect, useRef, useState, useCallback } from 'react';

interface UseInfiniteScrollOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useInfiniteScroll(
  callback: () => Promise<void>,
  options: UseInfiniteScrollOptions = {}
) {
  const [isFetching, setIsFetching] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const handleObserver = useCallback(
    async (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      if (target.isIntersecting && !isFetching) {
        setIsFetching(true);
        try {
          await callback();
        } finally {
          setIsFetching(false);
        }
      }
    },
    [callback, isFetching]
  );

  useEffect(() => {
    const element = loadMoreRef.current;
    if (!element) return;

    observer.current = new IntersectionObserver(handleObserver, {
      threshold: options.threshold || 0,
      rootMargin: options.rootMargin || '100px',
    });

    observer.current.observe(element);

    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, [handleObserver, options]);

  return { loadMoreRef, isFetching };
}
        `
    },

    // 5. Locked Content
    "locked-1": {
        id: "locked-1",
        type: "video",
        title: "Exclusive: Behind the Scenes of 'Project Alpha'",
        description: "A 45-minute documentary showing the making of our biggest project yet.",
        creator: {
            name: "Nexus Creator",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&q=80",
            subscribers: "1.2M"
        },
        views: "Locked",
        likes: 0,
        date: "Feb 01, 2026",
        tags: ["Exclusive", "BTS"],
        isLocked: true,
        tier: "Diamond",
        price: "$29.99"
    }
}

export default function ContentPage({ params }: { params: { id: string } }) {
    // For demo purposes, we'll strip the prefix to find the ID if it matches our mock DB keys
    // In a real app, you'd fetch based on the actual ID
    
    // Fallback to video-1 if not found, or handle 404
    // Logic to select content for demo: 
    // If ID is "123" -> default video
    // If ID contains "article" -> article-1
    // If ID contains "pdf" -> pdf-1
    // If ID contains "code" -> code-1
    // If ID contains "locked" -> locked-1
    
    let contentId = "video-1"
    if (params.id.includes("article")) contentId = "article-1"
    if (params.id.includes("pdf")) contentId = "pdf-1"
    if (params.id.includes("code")) contentId = "code-1"
    if (params.id.includes("locked")) contentId = "locked-1"

    const content = CONTENT_DB[contentId] || CONTENT_DB["video-1"]

    const [isSubscribed, setIsSubscribed] = useState(false)
    const [isLiked, setIsLiked] = useState(false)
    const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false)

    // Render Logic for different content types
    const renderContentPlayer = () => {
        if (content.isLocked) {
            return (
                <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black ring-1 ring-white/10 relative">
                     {/* Blurred Background Image if available */}
                     {content.thumbnail && (
                        <Image 
                            src={content.thumbnail} 
                            alt="Locked" 
                            fill 
                            className="object-cover opacity-50 blur-xl" // Extra blur for locked content
                        />
                     )}
                     <div className="absolute inset-0 flex items-center justify-center p-8">
                        <LockedContent 
                            tierName={content.tier || "Premium"} 
                            price={content.price || "$9.99"} 
                        />
                     </div>
                </div>
            )
        }

        switch (content.type) {
            case "video":
                return (
                    <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black ring-1 ring-white/10">
                        <VideoPlayer 
                            playlist={[{
                                id: content.id,
                                url: content.videoUrl || "",
                                title: content.title,
                                thumbnail: content.thumbnail || ""
                            }]}
                            autoPlay={false} // Don't autoplay on load for better UX
                        />
                    </div>
                )
            case "article":
                // Article Viewer handles its own layout, so we might want to return it differently 
                // BUT for this page structure, let's keep it consistent or render specifically.
                // The ArticleViewer component we built includes the header/title etc. 
                // So if it's an article, we might want to replace the WHOLE main column content 
                // or adapt the ArticleViewer to just be the "player" part?
                // Let's adapt: The ArticleViewer component we built is a full page view.
                // Let's use it as a standalone container if type is article.
                return (
                     <div className="min-h-[50vh]">
                        <ArticleViewer article={{
                            id: content.id,
                            title: content.title,
                            content: content.articleContent || "",
                            coverImage: content.coverImage,
                            author: {
                                name: content.creator.name,
                                avatar: content.creator.avatar,
                                bio: "Bio placeholder"
                            },
                            publishedAt: content.date,
                            readTime: content.readTime || "5 min",
                            tags: content.tags,
                            likes: content.likes
                        }} />
                     </div>
                )
            case "pdf":
                return (
                    <div className="w-full">
                        <PDFViewer url={content.pdfUrl || ""} title={content.title} />
                    </div>
                )
            case "code":
                return (
                    <div className="w-full">
                        <CodeViewer 
                            code={content.codeContent || ""} 
                            language={content.codeLanguage || "javascript"} 
                            filename={content.filename || "snippet.ts"} 
                        />
                    </div>
                )
            default:
                return <div>Unsupported Content Type</div>
        }
    }

    // Special Layout for Article (since it has its own header/structure)
    if (content.type === "article" && !content.isLocked) {
         return (
             <div className="min-h-screen bg-background pt-24 pb-12">
                 {/* Article Viewer takes full control */}
                 {renderContentPlayer()}
                 
                 {/* We can append Related Content below or let ArticleViewer handle it */}
                 {/* For consistency with the plan, let's append related content below the article container */}
                 <div className="container max-w-4xl mx-auto px-4 mt-12">
                    <Separator className="bg-white/10 mb-8" />
                    <h3 className="text-xl font-bold text-white mb-6">Related Content</h3>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Mock Related Items */}
                         {[1, 2].map((i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="aspect-video bg-white/5 rounded-xl mb-3 overflow-hidden border border-white/5">
                                 {/* Placeholder */}
                                </div>
                                <div className="h-4 w-3/4 bg-white/10 rounded mb-2 group-hover:bg-blue-500/20 transition-colors" />
                                <div className="h-3 w-1/2 bg-white/5 rounded" />
                            </div>
                         ))}
                     </div>
                 </div>
             </div>
         )
    }

    return (
        <div className="min-h-screen bg-background pt-24 pb-12">
            <div className="container max-w-[1800px] mx-auto px-4 lg:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    
                    {/* PRIMARY COLUMN (Player, Info, Comments) */}
                    <div className="lg:col-span-2 xl:col-span-3 space-y-6">
                        {/* Content Player / Viewer */}
                        {renderContentPlayer()}

                        {/* Content Info & Actions (Hide if Locked or Article) */}
                        {!content.isLocked && (
                            <div className="space-y-4">
                                <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                                    {content.title}
                                </h1>
                                
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    {/* Creator Info */}
                                    <div className="flex items-center gap-4">
                                        <Link href={`/creators/${content.creator.name.toLowerCase().replace(' ', '-')}`}>
                                            <Avatar className="h-12 w-12 border border-white/10 cursor-pointer">
                                                <AvatarImage src={content.creator.avatar} />
                                                <AvatarFallback>NC</AvatarFallback>
                                            </Avatar>
                                        </Link>
                                        <div>
                                            <Link href={`/creators/${content.creator.name.toLowerCase().replace(' ', '-')}`}>
                                                <h3 className="font-semibold text-white hover:text-blue-400 transition-colors cursor-pointer">
                                                    {content.creator.name}
                                                    <CheckCircle2 className="h-4 w-4 text-blue-500 inline-block ml-1 fill-blue-500/20" />
                                                </h3>
                                            </Link>
                                            <p className="text-xs text-muted-foreground">{content.creator.subscribers} subscribers</p>
                                        </div>
                                        <Button 
                                            onClick={() => setIsSubscribed(!isSubscribed)}
                                            variant={isSubscribed ? "secondary" : "default"}
                                            className={`ml-4 rounded-full px-6 font-semibold transition-all ${
                                                isSubscribed 
                                                ? "bg-white/10 hover:bg-white/20 text-white" 
                                                : "bg-white text-black hover:bg-gray-200"
                                            }`}
                                        >
                                            {isSubscribed ? "Subscribed" : "Subscribe"}
                                        </Button>
                                    </div>

                                    {/* Actions Bar */}
                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center bg-white/5 rounded-full border border-white/10 overflow-hidden">
                                            <Button 
                                                variant="ghost" 
                                                className={`rounded-none hover:bg-white/10 px-4 gap-2 ${isLiked ? "text-blue-400" : "text-white"}`}
                                                onClick={() => setIsLiked(!isLiked)}
                                            >
                                                <ThumbsUp className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
                                                <span className="font-medium">{content.likes}</span>
                                            </Button>
                                            <div className="w-px h-6 bg-white/10" />
                                            <Button variant="ghost" className="rounded-none hover:bg-white/10 px-4">
                                                <ThumbsDown className="h-5 w-5" />
                                            </Button>
                                        </div>

                                        <Button variant="outline" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 gap-2">
                                            <Share2 className="h-5 w-5" /> Share
                                        </Button>
                                        <Button variant="outline" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 gap-2">
                                            <Save className="h-5 w-5" /> Save
                                        </Button>
                                    </div>
                                </div>

                                {/* Description Box */}
                                <div className="bg-white/5 rounded-xl p-4 hover:bg-white/[0.07] transition-colors cursor-pointer group" onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}>
                                    <div className="flex gap-4 text-sm font-medium text-white/90 mb-2">
                                        <span>{content.views} views</span>
                                        <span>{content.date}</span>
                                        <div className="flex gap-2">
                                            {content.tags.map(tag => (
                                                <span key={tag} className="text-blue-400 hover:text-blue-300">#{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className={`relative ${!isDescriptionExpanded ? "max-h-20 overflow-hidden" : ""}`}>
                                        <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
                                            {content.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        {!content.isLocked && <Separator className="bg-white/10 my-8" />}

                        {/* Comments Section (Hide if Locked) */}
                         {!content.isLocked && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold flex items-center gap-2">Comments</h3>
                                {/* Mock Comments UI would usually be here */}
                                <div className="text-muted-foreground text-sm italic">
                                    Comments are mocked in this view.
                                </div>
                            </div>
                         )}
                    </div>

                    {/* SECONDARY COLUMN (Related Content) */}
                    <div className="lg:col-span-1 border-l border-white/5 lg:pl-6 space-y-6">
                        <div className="flex flex-wrap gap-2 pb-4">
                             <Badge variant="secondary" className="bg-white text-black hover:bg-white/90 cursor-pointer">All</Badge>
                             <Badge variant="outline" className="hover:bg-white/10 cursor-pointer border-white/10">Related</Badge>
                        </div>
                        {/* Mock List */}
                        <div className="flex flex-col gap-4">
                             {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex gap-2 group cursor-pointer">
                                    <div className="relative w-40 aspect-video bg-white/5 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                                         {/* Placeholder */}
                                    </div>
                                    <div className="flex flex-col gap-1 min-w-0">
                                        <h4 className="text-sm font-semibold text-white/90 line-clamp-2 leading-tight group-hover:text-blue-400 transition-colors">
                                            Related Content {i}
                                        </h4>
                                        <div className="text-xs text-muted-foreground">
                                            <p>Creator Name</p>
                                        </div>
                                    </div>
                                </div>
                             ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
