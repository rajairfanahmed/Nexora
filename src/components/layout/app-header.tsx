"use client"

import * as React from "react"
import Link from "next/link"
import { Bell, Search, Upload, Menu, Command } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Logo } from "@/components/ui/logo"
import { cn } from "@/lib/utils"

interface AppHeaderProps {
  onMenuClick?: () => void
}

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-black/80 backdrop-blur-xl">
      <div className="flex h-16 items-center px-4 md:px-6 gap-4">
        {/* Mobile Menu Trigger */}
        <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden mr-2 text-white/60 hover:text-white"
            onClick={onMenuClick}
        >
            <Menu className="h-5 w-5" />
        </Button>

        {/* Logo (Mobile Only) */}
        <div className="md:hidden flex items-center gap-2">
            <Logo size="sm" />
        </div>
             
        {/* Search Bar (Cmd+K Style) */}
        <div className="flex-1 max-w-xl mx-auto md:ml-0 relative hidden md:block group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40 group-focus-within:text-white transition-colors" />
            <Input 
                placeholder="Search..." 
                className="pl-10 bg-white/5 border-white/10 focus-visible:ring-1 focus-visible:ring-white/20 focus-visible:border-white/20 h-10 w-full md:w-[400px] transition-all rounded-lg placeholder:text-white/40 text-white"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 pointer-events-none">
                <kbd className="inline-flex h-5 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 font-mono text-[10px] font-medium text-white/40 opacity-100">
                    <span className="text-xs">⌘</span>K
                </kbd>
            </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 ml-auto">
             {/* Create Button */}
             <Button size="sm" variant="ghost" className="hidden md:flex text-white hover:bg-white/10 gap-2 font-medium">
                <Upload className="h-4 w-4" />
                <span>Create</span>
             </Button>
             
             {/* Notifications */}
             <Button variant="ghost" size="icon" className="relative text-white/60 hover:text-white hover:bg-white/10 rounded-full">
                <Bell className="h-5 w-5" />
             </Button>

             {/* User Profile */}
             <div className="pl-4 border-l border-white/10">
                <div className="h-8 w-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-xs font-medium cursor-pointer hover:bg-white/20 transition-colors">
                    CN
                </div>
             </div>
        </div>
      </div>
    </header>
  )
}
