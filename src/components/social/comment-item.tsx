"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MoreVertical, MessageSquare, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LikeButton } from "./like-button"
import { cn } from "@/lib/utils"

export interface CommentType {
    id: string
    user: {
        name: string
        avatar: string
        handle: string
    }
    content: string
    timestamp: string
    likes: number
    liked?: boolean
    replies?: CommentType[]
}

interface CommentItemProps {
    comment: CommentType
    onReply?: (id: string) => void
}

export function CommentItem({ comment, onReply }: CommentItemProps) {
    const [showReplies, setShowReplies] = React.useState(false)

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4 group"
        >
            <Avatar className="h-10 w-10 border border-white/10 rounded-full">
                <AvatarImage src={comment.user.avatar} />
                <AvatarFallback>{comment.user.name[0]}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white hover:text-primary cursor-pointer transition-colors">
                        @{comment.user.handle}
                    </span>
                    <span className="text-xs text-text-secondary">
                        {comment.timestamp}
                    </span>
                </div>
                
                <p className="text-sm text-white/90 leading-relaxed max-w-2xl">
                    {comment.content}
                </p>
                
                <div className="flex items-center gap-4 pt-1">
                    <LikeButton initialCount={comment.likes} initialLiked={comment.liked} size="sm" />
                    
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-auto p-0 text-text-secondary hover:text-white text-xs font-bold rounded-full"
                        onClick={() => onReply?.(comment.id)}
                    >
                        Reply
                    </Button>
                </div>

                {/* Replies Toggle */}
                {comment.replies && comment.replies.length > 0 && (
                     <div className="pt-2">
                        <Button 
                            variant="ghost" 
                            className="h-auto p-0 text-primary text-sm font-bold hover:bg-transparent hover:text-primary-hover"
                            onClick={() => setShowReplies(!showReplies)}
                        >
                            {showReplies ? "Hide" : "View"} {comment.replies.length} replies
                        </Button>
                     </div>
                )}

                {/* Nested Replies */}
                <AnimatePresence>
                    {showReplies && comment.replies && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4 border-l-2 border-white/10 mt-2 space-y-4"
                        >
                            {comment.replies.map(reply => (
                                <CommentItem key={reply.id} comment={reply} />
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            
            <Button variant="ghost" size="icon" className="h-8 w-8 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="h-4 w-4" />
            </Button>
        </motion.div>
    )
}
