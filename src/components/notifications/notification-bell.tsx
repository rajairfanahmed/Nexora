"use client"

import * as React from "react"
import { Bell } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { NotificationList } from "./notification-list"
import { motion, AnimatePresence } from "framer-motion"

export function NotificationBell() {
    const [hasUnread, setHasUnread] = React.useState(true) // Mock state

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative hover:bg-white/10 rounded-full h-10 w-10">
                    <Bell className="h-5 w-5 text-white" />
                    <AnimatePresence>
                        {hasUnread && (
                            <motion.span 
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                className="absolute top-2 right-2 h-2.5 w-2.5 bg-primary rounded-full border-2 border-black"
                            />
                        )}
                    </AnimatePresence>
                </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="p-0 border-white/10 bg-surface-1/95 backdrop-blur-xl shadow-2xl overflow-hidden rounded-2xl w-auto">
                <NotificationList />
            </PopoverContent>
        </Popover>
    )
}
