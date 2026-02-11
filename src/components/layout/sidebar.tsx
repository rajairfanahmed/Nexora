"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Home,
  Library, 
  Users, 
  History, 
  Bookmark, 
  CreditCard, 
  Settings, 
  Bell,
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  Menu,
  X,
  LayoutDashboard,
  Video,
  BarChart3,
  DollarSign,
  UserCheck
} from "lucide-react"
import { Logo } from "@/components/ui/logo"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const subscriberNav = [
  { name: "Home", href: "/dashboard", icon: Home },
  { name: "Library", href: "/library", icon: Library },
  { name: "Following", href: "/following", icon: Users },
  { name: "History", href: "/history", icon: History },
  { name: "Saved", href: "/saved", icon: Bookmark },
  { name: "Billing", href: "/billing", icon: CreditCard },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Settings", href: "/settings", icon: Settings },
]

const creatorNav = [
  { name: "Dashboard", href: "/creator/dashboard", icon: LayoutDashboard },
  { name: "Content", href: "/creator/content", icon: Video },
  { name: "Subscribers", href: "/creator/subscribers", icon: UserCheck },
  { name: "Analytics", href: "/creator/analytics", icon: BarChart3 },
  { name: "Earnings", href: "/creator/earnings", icon: DollarSign },
  { name: "Settings", href: "/creator/settings", icon: Settings },
]

const adminNav = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Creators", href: "/admin/creators", icon: Video },
  { name: "Moderation", href: "/admin/content", icon: UserCheck }, // Reusing icons for now, can refine
  { name: "Payouts", href: "/admin/payouts", icon: DollarSign },
  { name: "Configuration", href: "/admin/config", icon: Settings },
  { name: "Announcements", href: "/admin/announcements", icon: Bell },
]

export function Sidebar({ 
    collapsed, 
    setCollapsed, 
    mobileOpen, 
    setMobileOpen,
    mode = "subscriber" 
}: {
    collapsed: boolean
    setCollapsed: (v: boolean) => void
    mobileOpen: boolean
    setMobileOpen: (v: boolean) => void
    mode?: "subscriber" | "creator" | "admin"
}) {
  const pathname = usePathname()
  
  let navItems = subscriberNav
  let label = "Subscriber"
  let colorClass = "bg-blue-500"
  let shadowClass = "shadow-blue-500/20"
  let gradientClass = "from-blue-600 to-cyan-500"
  let textClass = "text-blue-400"

  if (mode === "creator") {
      navItems = creatorNav
      label = "Creator Studio"
      colorClass = "bg-purple-500"
      shadowClass = "shadow-purple-500/20"
      gradientClass = "from-purple-600 to-pink-500"
      textClass = "text-purple-400"
  } else if (mode === "admin") {
      navItems = adminNav
      label = "Admin Panel"
      colorClass = "bg-red-500"
      shadowClass = "shadow-red-500/20"
      gradientClass = "from-red-600 to-orange-500"
      textClass = "text-red-400"
  }

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileOpen(false)
  }, [pathname, setMobileOpen])

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <motion.aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/5 bg-[#0A0A0A]/95 backdrop-blur-xl transition-all duration-300 md:relative",
          mobileOpen ? "translate-x-0 shadow-2xl shadow-blue-500/10" : "-translate-x-full md:translate-x-0"
        )}
        animate={{ width: mobileOpen ? 280 : (collapsed ? 80 : 260) }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Mobile Close Button */}
        <div className="absolute top-4 right-4 md:hidden">
             <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} className="text-white/50 hover:text-white">
                <X className="w-5 h-5" />
             </Button>
        </div>

        {/* Header / Logo */}
        <div className="flex h-20 items-center px-6 border-b border-white/5 bg-gradient-to-r from-white/[0.02] to-transparent">
            <div className="flex items-center gap-3 overflow-hidden">
                <div className={cn(
                    "shrink-0 flex items-center justify-center h-10 w-10 rounded-xl text-white shadow-lg",
                    `bg-gradient-to-br ${gradientClass} ${shadowClass}`
                )}>
                    <Logo size="sm" className="ml-1" />
                </div>
                <motion.div
                    animate={{ opacity: collapsed && !mobileOpen ? 0 : 1, width: collapsed && !mobileOpen ? 0 : "auto" }}
                    className="flex flex-col overflow-hidden whitespace-nowrap"
                >
                    <span className="font-bold text-lg text-white tracking-tight">Nexora</span>
                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">{label}</span>
                </motion.div>
            </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto scrollbar-none">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href) && (item.href !== "/admin" || pathname === "/admin") && (item.href !== "/creator/dashboard" || pathname === "/creator/dashboard") || (item.href === "/dashboard" && pathname === "/dashboard")
            
            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer relative overflow-hidden",
                    isActive 
                        ? "text-white shadow-inner shadow-white/5" 
                        : "text-white/50 hover:text-white"
                  )}
                >
                    {/* Active Indicator */}
                    {isActive && (
                        <motion.div
                            layoutId="active-nav-indicator"
                            className={cn(
                                "absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full shadow-[0_0_10px_2px_rgba(59,130,246,0.5)]",
                                `${colorClass} shadow-[0_0_10px_2px_${mode === 'admin' ? 'rgba(239,68,68,0.5)' : (mode === 'creator' ? 'rgba(168,85,247,0.5)' : 'rgba(59,130,246,0.5)')}]`
                            )}
                        />
                    )}

                    <item.icon className={cn(
                        "h-5 w-5 shrink-0 z-10 transition-colors duration-300", 
                        isActive 
                            ? textClass 
                            : "group-hover:text-white"
                    )} />
                    
                    <motion.span
                        animate={{ opacity: collapsed && !mobileOpen ? 0 : 1, width: collapsed && !mobileOpen ? 0 : "auto" }}
                        className={cn("font-medium whitespace-nowrap overflow-hidden z-10 text-sm", isActive && "font-semibold")}
                    >
                        {item.name}
                    </motion.span>
                </motion.div>
              </Link>
            )
          })}
        </nav>

        {/* User / Footer */}
        <div className="p-4 border-t border-white/5 bg-black/20">
             <motion.div 
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)" }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-3 px-3 py-3 text-white/40 hover:text-white cursor-pointer rounded-xl transition-colors group"
             >
                <LogOut className="h-5 w-5 shrink-0 group-hover:text-red-400 transition-colors" />
                <motion.span
                    animate={{ opacity: collapsed && !mobileOpen ? 0 : 1, width: collapsed && !mobileOpen ? 0 : "auto" }}
                    className="whitespace-nowrap overflow-hidden font-medium text-sm"
                >
                    Sign Out
                </motion.span>
             </motion.div>
        </div>

        {/* Desktop Collapse Toggle */}
        <Button
            variant="ghost"
            size="icon"
            className={cn(
                "absolute -right-3 top-24 h-6 w-6 rounded-full border text-white z-50 transition-all hidden md:flex",
                `border-${mode === 'admin' ? 'red' : (mode === 'creator' ? 'purple' : 'blue')}-500 bg-${mode === 'admin' ? 'red' : (mode === 'creator' ? 'purple' : 'blue')}-500 hover:bg-${mode === 'admin' ? 'red' : (mode === 'creator' ? 'purple' : 'blue')}-600 hover:border-${mode === 'admin' ? 'red' : (mode === 'creator' ? 'purple' : 'blue')}-600 shadow-[0_0_15px_${mode === 'admin' ? 'rgba(239,68,68,0.5)' : (mode === 'creator' ? 'rgba(168,85,247,0.5)' : 'rgba(59,130,246,0.5)')}]`
            )}
            onClick={() => setCollapsed(!collapsed)}
        >
            {collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
        </Button>
      </motion.aside>
    </>
  )
}
