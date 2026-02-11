"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Heart, MessageCircle, UserPlus, DollarSign } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

export interface NotificationType {
    id: string
    type: "like" | "comment" | "follow" | "payment"
    user: {
        name: string
        avatar: string
    }
    content: string
    timestamp: string
    read: boolean
}

interface NotificationItemProps {
    notification: NotificationType
    onClick?: () => void
}

export function NotificationItem({ notification, onClick }: NotificationItemProps) {
    const icons = {
        like: <Heart className="h-3 w-3 fill-red-500 text-red-500" />,
        comment: <MessageCircle className="h-3 w-3 fill-blue-500 text-blue-500" />,
        follow: <UserPlus className="h-3 w-3 fill-green-500 text-green-500" />,
        payment: <DollarSign className="h-3 w-3 text-yellow-500" />
    }

    const iconBg = {
        like: "bg-red-500/10 border-red-500/20",
        comment: "bg-blue-500/10 border-blue-500/20",
        follow: "bg-green-500/10 border-green-500/20",
        payment: "bg-yellow-500/10 border-yellow-500/20"
    }

    return (
        <motion.div 
            whileHover={{ backgroundColor: "rgba(255,255,255,0.03)" }}
            onClick={onClick}
            className={cn(
                "flex items-start gap-4 p-3 rounded-lg cursor-pointer transition-colors border border-transparent",
                !notification.read && "bg-red-900/5 border-red-500/10"
            )}
        >
            <div className="relative">
                <Avatar className="h-10 w-10 border border-white/10">
                    <AvatarImage src={notification.user.avatar} />
                    <AvatarFallback>{notification.user.name[0]}</AvatarFallback>
                </Avatar>
                <div className={cn(
                    "absolute -bottom-1 -right-1 h-6 w-6 rounded-full flex items-center justify-center border-2 border-black",
                    notification.type === 'like' && "bg-gradient-to-br from-red-500 to-rose-600 shadow-lg shadow-red-900/20",
                    notification.type === 'comment' && "bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg shadow-blue-900/20",
                    notification.type === 'follow' && "bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-900/20",
                    notification.type === 'payment' && "bg-gradient-to-br from-yellow-500 to-orange-600 shadow-lg shadow-orange-900/20",
                )}>
                    {React.cloneElement(icons[notification.type], { className: "h-3 w-3 text-white fill-white" })}
                </div>
            </div>
            
            <div className="flex-1 min-w-0 space-y-1">
                <p className="text-sm text-white leading-tight">
                    <span className="font-bold">{notification.user.name}</span> {notification.content}
                </p>
                <p className="text-xs text-text-secondary">{notification.timestamp}</p>
            </div>

            {!notification.read && (
                <div className="h-2 w-2 rounded-full bg-primary mt-2" />
            )}
        </motion.div>
    )
}
