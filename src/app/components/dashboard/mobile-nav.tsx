import { Link, useLocation } from "react-router"
import {
  Home,
  Package,
  ShoppingBag,
  User,
} from "lucide-react"

export function MobileNav() {
  const location = useLocation()
  
  const navItems = [
    { href: "/dashboard", icon: Home, label: "Accueil" },
    { href: "/products", icon: Package, label: "Produits" },
    { href: "/orders", icon: ShoppingBag, label: "Commandes" },
    { href: "/profile", icon: User, label: "Profil" },
  ]

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-[rgba(0,0,0,0.06)] px-6 py-3 z-50">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.href
          
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive ? "text-[#009FB7]" : "text-[#717182]"
              }`}
            >
              <Icon className="w-6 h-6" strokeWidth={2} />
              <span className="font-['Inter:Medium',sans-serif] text-xs">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
