"use client"

import * as React from "react"
import { CheckCheck, BellOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { NotificationItem, NotificationType } from "./notification-item"

// Mock Data
const MOCK_NOTIFICATIONS: NotificationType[] = [
    {
        id: "1",
        type: "like",
        user: { name: "Sarah Lens", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
        content: "liked your video 'Cinematic Lighting Mastery'",
        timestamp: "2 min ago",
        read: false
    },
    {
        id: "2",
        type: "payment",
        user: { name: "Stripe", avatar: "" },
        content: "processed a payout of $450.00",
        timestamp: "1 hour ago",
        read: false
    },
    {
        id: "3",
        type: "comment",
        user: { name: "Techno King", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" },
        content: "commented: 'This is insane!'",
        timestamp: "3 hours ago",
        read: true
    },
    {
        id: "4",
        type: "follow",
        user: { name: "Alex Riviera", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" },
        content: "started following you",
        timestamp: "5 hours ago",
        read: true
    }
]

export function NotificationList() {
    const [notifications, setNotifications] = React.useState<NotificationType[]>(MOCK_NOTIFICATIONS)

    const markAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })))
    }

    const markRead = (id: string) => {
        setNotifications(notifications.map(n => n.id === id ? ({ ...n, read: true }) : n))
    }

    const unreadCount = notifications.filter(n => !n.read).length

    return (
        <div className="w-[380px] flex flex-col h-[500px]">
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-surface-1/50 backdrop-blur-xl">
                <h4 className="font-bold text-white">Notifications {unreadCount > 0 && <span className="text-primary">({unreadCount})</span>}</h4>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 hover:text-white"
                    onClick={markAllRead}
                    disabled={unreadCount === 0}
                    title="Mark all as read"
                >
                    <CheckCheck className="h-4 w-4" />
                </Button>
            </div>

            <ScrollArea className="flex-1 p-2">
                {notifications.length > 0 ? (
                    <div className="space-y-1">
                        {notifications.map(notification => (
                             <NotificationItem 
                                key={notification.id} 
                                notification={notification} 
                                onClick={() => markRead(notification.id)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-4">
                        <div className="h-16 w-16 bg-white/5 rounded-full flex items-center justify-center">
                            <BellOff className="h-8 w-8 text-text-secondary" />
                        </div>
                        <p className="text-text-secondary">All caught up! No new notifications.</p>
                    </div>
                )}
            </ScrollArea>
        </div>
    )
}
