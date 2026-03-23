import * as React from "react"
import {
  Home,
  Package,
  ShoppingBag,
  User,
  Settings,
  CreditCard,
  Bell,
  HelpCircle,
  ChevronRight,
  Store,
  Plus,
} from "lucide-react"
import { Link } from "react-router"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "../ui/sidebar"
import imgLogoTestIa01C1 from "figma:asset/f517dcf09da291d456e4bf628d8c489c275594e6.png"
import { Badge } from "../ui/badge"

const data = {
  navMain: [
    {
      title: "Principal",
      items: [
        {
          title: "Tableau de bord",
          url: "/dashboard",
          icon: Home,
        },
        {
          title: "Mes Produits",
          url: "/products",
          icon: Package,
        },
        {
          title: "Commandes",
          url: "/orders",
          icon: ShoppingBag,
          badge: "3",
        },
      ],
    },
    {
      title: "Gestion",
      items: [
        {
          title: "Profil",
          url: "/profile",
          icon: User,
        },
        {
          title: "Abonnement",
          url: "/subscription",
          icon: CreditCard,
        },
        {
          title: "Notifications",
          url: "/notifications",
          icon: Bell,
        },
      ],
    },
    {
      title: "Support",
      items: [
        {
          title: "Aide",
          url: "/help",
          icon: HelpCircle,
        },
        {
          title: "Paramètres",
          url: "/settings",
          icon: Settings,
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader className="border-b border-[rgba(0,0,0,0.06)] px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#009FB7] flex items-center justify-center">
            <Store className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm text-[#0a0a0a]">
              Boulangerie Louise
            </p>
            <Badge className="bg-[#A8E10C] hover:bg-[#A8E10C] text-white font-['Inter:Medium',sans-serif] text-xs mt-1">
              Premium
            </Badge>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {data.navMain.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel className="font-['Inter:Semi_Bold',sans-serif] text-xs text-[#717182] uppercase tracking-wide">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild tooltip={item.title}>
                      <Link to={item.url} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#f5f5f5] transition-colors">
                        <item.icon className="w-5 h-5 text-[#009FB7]" />
                        <span className="font-['Inter:Medium',sans-serif] text-sm text-[#0a0a0a] flex-1">
                          {item.title}
                        </span>
                        {item.badge && (
                          <Badge className="bg-[#FF7E5F] hover:bg-[#FF7E5F] text-white font-['Inter:Bold',sans-serif] text-xs">
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-[rgba(0,0,0,0.06)] p-4">
        <Link to="/add-product">
          <button className="w-full flex items-center justify-center gap-2 bg-[#FF7E5F] hover:bg-[#ff6a4a] text-white font-['Inter:Medium',sans-serif] px-4 py-3 rounded-lg transition-colors">
            <Plus className="w-5 h-5" />
            Ajouter un produit
          </button>
        </Link>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
