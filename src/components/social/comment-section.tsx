"use client"

import * as React from "react"
import { Send, AlignLeft } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CommentItem, CommentType } from "./comment-item"

// Mock Data
const MOCK_COMMENTS: CommentType[] = [
    {
        id: "1",
        user: { name: "Alex Riviera", handle: "ariveria", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" },
        content: "This is absolutely incredible work. The lighting techniques you used in the second act were mind-blowing! 🎬✨",
        timestamp: "2 hours ago",
        likes: 245,
        liked: true,
        replies: [
             {
                id: "1-1",
                user: { name: "Sarah Lens", handle: "slens", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
                content: "Totally agree! The color grading was also spot on.",
                timestamp: "1 hour ago",
                likes: 12,
            }
        ]
    },
    {
        id: "2",
        user: { name: "Techno King", handle: "techking", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" },
        content: "Can you share the camera settings used for the night shots? The ISO performance looks insane.",
        timestamp: "5 hours ago",
        likes: 89,
    }
]

export function CommentSection() {
    const [comments, setComments] = React.useState<CommentType[]>(MOCK_COMMENTS)
    const [newComment, setNewComment] = React.useState("")
    const [isFocused, setIsFocused] = React.useState(false)
    const [sortBy, setSortBy] = React.useState<"top" | "newest">("top")

    const handleSubmit = () => {
        if (!newComment.trim()) return
        
        const comment: CommentType = {
            id: Date.now().toString(),
            user: { name: "You", handle: "you", avatar: "https://github.com/shadcn.png" },
            content: newComment,
            timestamp: "Just now",
            likes: 0
        }
        
        setComments([comment, ...comments])
        setNewComment("")
        setIsFocused(false)
    }

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center gap-6 mb-6">
                <h3 className="text-xl font-bold text-white">{comments.length} Comments</h3>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="gap-2 text-text-secondary hover:text-white">
                            <AlignLeft className="h-4 w-4" />
                            Sort by
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-40 bg-black/90 border-white/10 backdrop-blur-xl text-white">
                        <DropdownMenuItem onClick={() => setSortBy("top")}>Top Comments</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSortBy("newest")}>Newest First</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Input Area */}
            <div className="flex gap-4 mb-8">
                 <Avatar className="h-10 w-10 mt-1">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>ME</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                    <Textarea 
                        placeholder="Add a comment..." 
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        className="bg-transparent border-b border-white/10 border-t-0 border-x-0 rounded-none focus-visible:ring-0 focus-visible:border-white/50 px-0 min-h-[40px] resize-none overflow-hidden text-white placeholder:text-white/20 transition-all font-light" 
                    />
                    <AnimatePresence>
                        {(isFocused || newComment) && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex justify-end gap-2 pt-2"
                            >
                                <Button variant="ghost" onClick={() => {
                                    setIsFocused(false)
                                    setNewComment("")
                                }}>Cancel</Button>
                                <Button 
                                    onClick={handleSubmit} 
                                    disabled={!newComment.trim()}
                                    className={cn("rounded-full transition-all", newComment.trim() ? "bg-primary text-white" : "bg-white/10 text-white/50")}
                                >
                                    Comment
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* List */}
            <div className="space-y-6">
                {comments.map(comment => (
                    <CommentItem key={comment.id} comment={comment} />
                ))}
            </div>
            
            <div className="flex justify-center pt-8">
                 <div className="h-px bg-white/10 w-full max-w-sm absolute" />
                 <Button variant="ghost" className="relative bg-black -top-4 rounded-full text-text-secondary hover:text-white border border-white/10">
                    Show more comments
                 </Button>
            </div>
        </div>
    )
}
