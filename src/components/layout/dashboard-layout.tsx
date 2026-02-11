"use client"

import * as React from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { AppHeader } from "@/components/layout/app-header"
import { cn } from "@/lib/utils"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  // Auto-collapse on small screens if needed (optional)
  // React.useEffect(() => {
  //   const handleResize = () => {
  //     if (window.innerWidth < 1024) {
  //       setCollapsed(true)
  //     }
  //   }
  //   window.addEventListener("resize", handleResize)
  //   return () => window.removeEventListener("resize", handleResize)
  // }, [])

  return (
    <div className="flex min-h-screen bg-black text-white overflow-hidden">
      {/* Sidebar - Controlled Component */}
      <Sidebar 
        collapsed={collapsed} 
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-hidden transition-all duration-300">
         <AppHeader onMenuClick={() => setMobileOpen(true)} />
         
         <main className={cn(
            "flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-black relative",
            "scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
         )}>
             {/* Dynamic Background Noise/Gradient for Cinematic Feel */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 via-black to-black pointer-events-none -z-10" />
            
            <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                {children}
            </div>
         </main>
      </div>
    </div>
  )
}
