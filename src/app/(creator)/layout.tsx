"use client"

import React, { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { AppHeader } from "@/components/layout/app-header"

export default function CreatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Initialize from localStorage
  React.useEffect(() => {
    const saved = localStorage.getItem("sidebar-collapsed")
    if (saved) {
      setCollapsed(JSON.parse(saved))
    }
  }, [])

  // Persist to localStorage
  const handleCollapse = (value: boolean) => {
    setCollapsed(value)
    localStorage.setItem("sidebar-collapsed", JSON.stringify(value))
  }

  return (
    <div className="flex min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Sidebar 
        collapsed={collapsed} 
        setCollapsed={handleCollapse}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        mode="creator"
      />
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${collapsed ? "md:ml-20" : "md:ml-0"}`}>
        <AppHeader onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
