import { Link } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { DashboardLayout } from "../components/dashboard/dashboard-layout";
import { 
  Plus,
  TrendingUp,
  Eye,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Settings,
  ShoppingBag
} from "lucide-react";

export default function Dashboard() {
  // Données mockées
  const stats = {
    dailyRevenue: "245.50",
    monthlyRevenue: "3,872.00",
    views: 156,
    ordersToday: 8,
    subscriptionActive: true
  };

  const notifications = [
    {
      id: 1,
      type: "warning",
      title: "3 commandes en attente",
      description: "Des clients attendent leur préparation",
      action: "Gérer les commandes"
    },
    {
      id: 2,
      type: "info",
      title: "Complétez votre profil",
      description: "Ajoutez une description pour être plus visible",
      action: "Compléter"
    }
  ];

  const quickActions = [
    {
      icon: Plus,
      label: "Ajouter un produit",
      color: "bg-[#FF7E5F]",
      link: "/add-product"
    },
    {
      icon: ShoppingBag,
      label: "Gérer les commandes",
      color: "bg-[#009FB7]",
      link: "/orders"
    },
    {
      icon: Settings,
      label: "Gérer l'abonnement",
      color: "bg-[#A8E10C]",
      link: "/subscription"
    }
  ];

  return (
    <DashboardLayout
      title="Tableau de bord"
      description="Bienvenue sur votre espace commerçant"
      subscriptionActive={stats.subscriptionActive}
    >
      {/* KPIs Section */}
      <div className="px-6 py-6 space-y-4">
        <h2 className="font-['Inter:Bold',sans-serif] font-bold text-lg text-[#0a0a0a]">
          Chiffres clés
        </h2>
        
        <div className="grid grid-cols-2 gap-3">
          {/* CA du jour */}
          <Card className="p-4 border border-[rgba(0,0,0,0.06)] shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#e5f5f8] flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#009FB7]" />
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mb-1">
              CA du jour
            </p>
            <p className="font-['Inter:Bold',sans-serif] font-bold text-xl text-[#0a0a0a]">
              {stats.dailyRevenue}€
            </p>
            <p className="font-['Inter:Medium',sans-serif] text-xs text-[#A8E10C] mt-1">
              +12% vs hier
            </p>
          </Card>

          {/* CA du mois */}
          <Card className="p-4 border border-[rgba(0,0,0,0.06)] shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#fff5f0] flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#FF7E5F]" />
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mb-1">
              CA du mois
            </p>
            <p className="font-['Inter:Bold',sans-serif] font-bold text-xl text-[#0a0a0a]">
              {stats.monthlyRevenue}€
            </p>
            <p className="font-['Inter:Medium',sans-serif] text-xs text-[#A8E10C] mt-1">
              +8% vs mois dernier
            </p>
          </Card>

          {/* Vues */}
          <Card className="p-4 border border-[rgba(0,0,0,0.06)] shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#f0fdf4] flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#A8E10C]" />
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mb-1">
              Vues aujourd'hui
            </p>
            <p className="font-['Inter:Bold',sans-serif] font-bold text-xl text-[#0a0a0a]">
              {stats.views}
            </p>
            <p className="font-['Inter:Medium',sans-serif] text-xs text-[#717182] mt-1">
              Sur vos annonces
            </p>
          </Card>

          {/* Commandes */}
          <Card className="p-4 border border-[rgba(0,0,0,0.06)] shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#e5f5f8] flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-[#009FB7]" />
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mb-1">
              Commandes
            </p>
            <p className="font-['Inter:Bold',sans-serif] font-bold text-xl text-[#0a0a0a]">
              {stats.ordersToday}
            </p>
            <p className="font-['Inter:Medium',sans-serif] text-xs text-[#717182] mt-1">
              Aujourd'hui
            </p>
          </Card>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="px-6 py-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-['Inter:Bold',sans-serif] font-bold text-lg text-[#0a0a0a]">
            Notifications
          </h2>
          <Badge variant="outline" className="font-['Inter:Medium',sans-serif] text-xs">
            {notifications.length}
          </Badge>
        </div>

        <div className="space-y-3">
          {notifications.map((notif) => (
            <Card 
              key={notif.id}
              className={`p-4 border ${notif.type === 'warning' ? 'border-[#FF7E5F]/20 bg-[#fff5f0]' : 'border-[#009FB7]/20 bg-[#e5f5f8]'}`}
            >
              <div className="flex items-start gap-3">
                {notif.type === 'warning' ? (
                  <AlertCircle className="w-5 h-5 text-[#FF7E5F] flex-shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-[#009FB7] flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm text-[#0a0a0a]">
                    {notif.title}
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mt-1">
                    {notif.description}
                  </p>
                  <button className="font-['Inter:Medium',sans-serif] text-xs text-[#009FB7] mt-2 inline-flex items-center gap-1 hover:underline">
                    {notif.action}
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Actions rapides */}
      <div className="px-6 py-4 space-y-4">
        <h2 className="font-['Inter:Bold',sans-serif] font-bold text-lg text-[#0a0a0a]">
          Actions rapides
        </h2>

        <div className="space-y-3">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link to={action.link} key={index}>
                <Card className="p-4 border border-[rgba(0,0,0,0.06)] hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm text-[#0a0a0a] flex-1">
                      {action.label}
                    </p>
                    <ChevronRight className="w-5 h-5 text-[#717182]" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}