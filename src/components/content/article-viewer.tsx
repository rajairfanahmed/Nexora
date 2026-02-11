"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Clock, ThumbsUp, Save, MessageSquare, Share2 } from "lucide-react"

interface ArticleViewerProps {
    article: {
        id: string
        title: string
        content: string // HTML or Markdown string
        coverImage?: string
        author: {
            name: string
            avatar: string
            bio?: string
        }
        publishedAt: string
        readTime: string
        tags: string[]
        likes: number
    }
}

export function ArticleViewer({ article }: ArticleViewerProps) {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Header */}
            <div className="space-y-6 mb-12 text-center">
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <span className="text-blue-400 font-medium">{article.tags[0]}</span>
                    <span>•</span>
                    <span>{article.readTime} read</span>
                    <span>•</span>
                    <span>{article.publishedAt}</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
                    {article.title}
                </h1>

                <div className="flex items-center justify-center gap-4 pt-4">
                     <Link href={`/creators/${article.author.name.toLowerCase().replace(' ', '-')}`} className="flex items-center gap-3 group">
                        <Avatar className="h-10 w-10 border border-white/10 group-hover:border-blue-500/50 transition-colors">
                            <AvatarImage src={article.author.avatar} />
                            <AvatarFallback>{article.author.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="text-left">
                            <p className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">{article.author.name}</p>
                            <p className="text-xs text-muted-foreground">{article.author.bio || "Content Creator"}</p>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Featured Image */}
            {article.coverImage && (
                 <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden mb-16 ring-1 ring-white/10 shadow-2xl">
                    <Image 
                        src={article.coverImage} 
                        alt={article.title}
                        fill
                        className="object-cover"
                        priority
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                </div>
            )}

            {/* Content Body */}
            <article className="prose prose-invert prose-lg max-w-none mb-16 prose-headings:font-bold prose-headings:tracking-tight prose-p:text-gray-300 prose-a:text-blue-400 prose-img:rounded-xl">
                 <div dangerouslySetInnerHTML={{ __html: article.content }} />
            </article>

            <Separator className="bg-white/10 mb-8" />

            {/* Footer / Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-2">
                     <Button variant="outline" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 gap-2 h-10 px-6">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{article.likes}</span>
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 h-10 w-10">
                        <MessageSquare className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 h-10 w-10">
                        <Share2 className="h-4 w-4" />
                    </Button>
                     <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 h-10 w-10">
                        <Save className="h-4 w-4" />
                    </Button>
                </div>

                <div className="flex gap-2">
                    {article.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="bg-white/5 hover:bg-white/10 text-gray-300">
                            #{tag}
                        </Badge>
                    ))}
                </div>
            </div>
        </div>
    )
}
