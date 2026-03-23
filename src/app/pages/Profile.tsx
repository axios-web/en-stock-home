import { Link } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { DashboardLayout } from "../components/dashboard/dashboard-layout";
import imgLogoTestIa01C1 from "figma:asset/f517dcf09da291d456e4bf628d8c489c275594e6.png";
import { 
  ChevronRight,
  Store,
  MapPin,
  Phone,
  Mail,
  Bell,
  CreditCard,
  FileText,
  HelpCircle,
  LogOut,
  Edit,
  Camera,
  User
} from "lucide-react";

export default function Profile() {
  const profile = {
    commerceName: "Boulangerie Louise",
    email: "contact@boulangerie-louise.re",
    phone: "+262 692 12 34 56",
    address: "12 Rue du Commerce, 97400 Saint-Denis",
    openingHours: "Lun-Sam: 6h30-19h30",
    subscription: "Premium",
    subscriptionExpiry: "15 Avril 2026"
  };

  const menuSections = [
    {
      title: "Mon commerce",
      items: [
        { icon: Store, label: "Informations du commerce", link: "/edit-profile" },
        { icon: MapPin, label: "Adresse & Horaires", link: "/edit-location" },
        { icon: Phone, label: "Contact", link: "/edit-contact" }
      ]
    },
    {
      title: "Paramètres",
      items: [
        { icon: Bell, label: "Notifications", link: "/notifications", badge: "3" },
        { icon: CreditCard, label: "Abonnement & Facturation", link: "/subscription", badge: "Premium" },
        { icon: FileText, label: "Documents & CGV", link: "/documents" }
      ]
    },
    {
      title: "Aide & Support",
      items: [
        { icon: HelpCircle, label: "Centre d'aide", link: "/help" },
        { icon: Mail, label: "Contacter le support", link: "/support" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#fafbfc] flex items-center justify-center">
      <div className="w-full max-w-[430px] min-h-screen flex flex-col bg-white">
        {/* Header with gradient */}
        <header className="bg-gradient-to-b from-[#009FB7] to-[#008ca3] px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <img src={imgLogoTestIa01C1} alt="ENSTOCK" className="h-10 object-contain brightness-0 invert" />
          </div>

          {/* Profile Card */}
          <Card className="p-5 bg-white border-0 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-[#f5f5f5] flex items-center justify-center">
                  <Store className="w-8 h-8 text-[#009FB7]" />
                </div>
                <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#009FB7] flex items-center justify-center shadow-md">
                  <Camera className="w-4 h-4 text-white" />
                </button>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h2 className="font-['Inter:Bold',sans-serif] font-bold text-lg text-[#0a0a0a]">
                    {profile.commerceName}
                  </h2>
                  <button className="text-[#009FB7] flex-shrink-0">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#717182]" />
                    <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] truncate">
                      {profile.email}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#717182]" />
                    <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] truncate">
                      Saint-Denis
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  <Badge className="bg-[#A8E10C] hover:bg-[#A8E10C] text-white font-['Inter:Medium',sans-serif] text-xs">
                    {profile.subscription}
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto pb-20 px-6 py-6">
          {menuSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-6">
              <h3 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm text-[#717182] mb-3 px-1">
                {section.title}
              </h3>

              <Card className="overflow-hidden border border-[rgba(0,0,0,0.06)]">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <Link 
                      key={itemIndex}
                      to={item.link}
                      className={`flex items-center justify-between p-4 hover:bg-[#fafbfc] transition-colors ${
                        itemIndex !== section.items.length - 1 ? "border-b border-[rgba(0,0,0,0.06)]" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#f5f5f5] flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[#009FB7]" />
                        </div>
                        <span className="font-['Inter:Medium',sans-serif] text-sm text-[#0a0a0a]">
                          {item.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.badge && (
                          <Badge 
                            variant={item.badge === "Premium" ? "default" : "outline"}
                            className={`font-['Inter:Medium',sans-serif] text-xs ${
                              item.badge === "Premium" 
                                ? "bg-[#A8E10C] hover:bg-[#A8E10C] text-white" 
                                : ""
                            }`}
                          >
                            {item.badge}
                          </Badge>
                        )}
                        <ChevronRight className="w-5 h-5 text-[#9ca3af]" />
                      </div>
                    </Link>
                  );
                })}
              </Card>
            </div>
          ))}

          {/* Subscription Info */}
          <Card className="p-4 bg-gradient-to-br from-[#e5f5f8] to-[#f0fdf4] border border-[#009FB7]/20 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-[#009FB7]" />
              </div>
              <div className="flex-1">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm text-[#0a0a0a] mb-1">
                  Abonnement {profile.subscription}
                </p>
                <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mb-3">
                  Renouvellement le {profile.subscriptionExpiry}
                </p>
                <Button className="bg-[#009FB7] hover:bg-[#008ca3] text-white font-['Inter:Medium',sans-serif] h-9 px-4 rounded-lg w-full">
                  Gérer mon abonnement
                </Button>
              </div>
            </div>
          </Card>

          {/* Logout */}
          <button className="w-full p-4 rounded-xl border border-[rgba(0,0,0,0.06)] flex items-center justify-center gap-2 hover:bg-[#fff5f0] hover:border-[#FF7E5F]/20 transition-colors">
            <LogOut className="w-5 h-5 text-[#FF7E5F]" />
            <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm text-[#FF7E5F]">
              Déconnexion
            </span>
          </button>

          {/* Version */}
          <p className="text-center mt-6 font-['Inter:Regular',sans-serif] text-xs text-[#9ca3af]">
            Version 1.0.0 • ENSTOCK © 2026
          </p>
        </div>

        {/* Mobile Navigation */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-[rgba(0,0,0,0.06)] px-6 py-3 z-50">
          <div className="flex items-center justify-around">
            <Link to="/dashboard" className="flex flex-col items-center gap-1 text-[#717182]">
              <User className="w-6 h-6" strokeWidth={2} />
              <span className="font-['Inter:Medium',sans-serif] text-xs">Accueil</span>
            </Link>
            <Link to="/products" className="flex flex-col items-center gap-1 text-[#717182]">
              <Store className="w-6 h-6" strokeWidth={2} />
              <span className="font-['Inter:Medium',sans-serif] text-xs">Produits</span>
            </Link>
            <Link to="/orders" className="flex flex-col items-center gap-1 text-[#717182]">
              <Store className="w-6 h-6" strokeWidth={2} />
              <span className="font-['Inter:Medium',sans-serif] text-xs">Commandes</span>
            </Link>
            <button className="flex flex-col items-center gap-1 text-[#009FB7]">
              <User className="w-6 h-6" strokeWidth={2} />
              <span className="font-['Inter:Medium',sans-serif] text-xs">Profil</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}