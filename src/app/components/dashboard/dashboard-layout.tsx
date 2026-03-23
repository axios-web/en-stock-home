import * as React from "react"
import { AppSidebar } from "./app-sidebar"
import { MobileNav } from "./mobile-nav"
import {
  SidebarInset,
  SidebarProvider,
} from "../ui/sidebar"
import imgLogoTestIa01C1 from "figma:asset/f517dcf09da291d456e4bf628d8c489c275594e6.png"
import { Badge } from "../ui/badge"
import { User } from "lucide-react"

interface DashboardLayoutProps {
  children: React.ReactNode
  title?: string
  description?: string
  headerActions?: React.ReactNode
  subscriptionActive?: boolean
}

export function DashboardLayout({
  children,
  title,
  description,
  headerActions,
  subscriptionActive = true,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-[#fafbfc] flex items-center justify-center">
      <div className="w-full max-w-[430px] min-h-screen flex flex-col bg-white">
        {/* Header */}
        <header className="bg-white border-b border-[rgba(0,0,0,0.06)] px-6 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between mb-4">
            <img src={imgLogoTestIa01C1} alt="ENSTOCK" className="h-10 object-contain" />
            <div className="flex items-center gap-3">
              {subscriptionActive && (
                <Badge className="bg-[#A8E10C] text-white font-['Inter:Medium',sans-serif] text-xs hover:bg-[#A8E10C]">
                  Actif
                </Badge>
              )}
              {headerActions || (
                <button className="w-9 h-9 rounded-full bg-[#f5f5f5] flex items-center justify-center">
                  <User className="w-5 h-5 text-[#717182]" />
                </button>
              )}
            </div>
          </div>
          
          {title && (
            <>
              <h1 className="font-['Inter:Bold',sans-serif] font-bold text-xl text-[#0a0a0a]">
                {title}
              </h1>
              {description && (
                <p className="font-['Inter:Regular',sans-serif] text-sm text-[#717182]">
                  {description}
                </p>
              )}
            </>
          )}
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto pb-20">
          {children}
        </div>

        {/* Mobile Navigation */}
        <MobileNav />
      </div>
    </div>
  )
}
