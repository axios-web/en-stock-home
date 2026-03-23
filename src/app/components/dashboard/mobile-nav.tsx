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
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 backdrop-blur-sm border-t border-[rgba(0,0,0,0.06)] px-4 pt-2 pb-4 z-50">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.href

          return (
            <Link
              key={item.href}
              to={item.href}
              className="flex flex-col items-center gap-1 min-w-[60px]"
            >
              <div className={`relative flex items-center justify-center w-12 h-9 rounded-2xl transition-all duration-200 ${
                isActive ? "bg-[#009FB7]/10" : "bg-transparent"
              }`}>
                {isActive && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-5 h-1 rounded-full bg-[#009FB7]" />
                )}
                <Icon
                  className={`w-[22px] h-[22px] transition-colors duration-200 ${
                    isActive ? "text-[#009FB7]" : "text-[#9ca3af]"
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span className={`font-['Inter:Medium',sans-serif] text-[10px] transition-colors duration-200 ${
                isActive ? "text-[#009FB7]" : "text-[#9ca3af]"
              }`}>
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
