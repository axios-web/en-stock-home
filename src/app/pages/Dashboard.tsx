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
  ShoppingBag,
  ArrowUpRight
} from "lucide-react";

export default function Dashboard() {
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
      description: "Mettre en vente un article",
      color: "bg-[#FF7E5F]",
      bgLight: "bg-[#fff5f0]",
      link: "/add-product"
    },
    {
      icon: ShoppingBag,
      label: "Gérer les commandes",
      description: "3 commandes en attente",
      color: "bg-[#009FB7]",
      bgLight: "bg-[#e5f5f8]",
      link: "/orders"
    },
    {
      icon: Settings,
      label: "Gérer l'abonnement",
      description: "Formule Premium active",
      color: "bg-[#A8E10C]",
      bgLight: "bg-[#f4fce3]",
      link: "/subscription"
    }
  ];

  const today = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  return (
    <DashboardLayout
      title="Tableau de bord"
      description="Bienvenue sur votre espace commerçant"
      subscriptionActive={stats.subscriptionActive}
    >
      {/* Greeting Banner */}
      <div className="px-6 pt-5 pb-2">
        <div className="rounded-2xl bg-gradient-to-br from-[#009FB7] to-[#007d92] p-5 text-white">
          <p className="font-['Inter:Regular',sans-serif] text-xs text-white/70 capitalize mb-1">{today}</p>
          <h2 className="font-['Inter:Bold',sans-serif] font-bold text-lg leading-tight mb-3">
            Boulangerie Louise 👋
          </h2>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-white/20">
              <div className="h-full w-[65%] rounded-full bg-white/80" />
            </div>
            <span className="font-['Inter:Medium',sans-serif] text-xs text-white/80">65% objectif mensuel</span>
          </div>
        </div>
      </div>

      {/* KPIs Section */}
      <div className="px-6 py-4 space-y-3">
        <h2 className="font-['Inter:Bold',sans-serif] font-bold text-base text-[#0a0a0a]">
          Chiffres clés
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {/* CA du jour */}
          <Card className="p-4 border border-[rgba(0,0,0,0.06)] shadow-sm bg-gradient-to-br from-white to-[#f0fbfd]">
            <div className="w-9 h-9 rounded-xl bg-[#e5f5f8] flex items-center justify-center mb-3">
              <TrendingUp className="w-4 h-4 text-[#009FB7]" />
            </div>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mb-0.5">
              CA du jour
            </p>
            <p className="font-['Inter:Bold',sans-serif] font-bold text-xl text-[#0a0a0a]">
              {stats.dailyRevenue}€
            </p>
            <div className="flex items-center gap-1 mt-1.5">
              <ArrowUpRight className="w-3 h-3 text-[#4a7c00]" />
              <p className="font-['Inter:Medium',sans-serif] text-xs text-[#4a7c00]">
                +12% vs hier
              </p>
            </div>
          </Card>

          {/* CA du mois */}
          <Card className="p-4 border border-[rgba(0,0,0,0.06)] shadow-sm bg-gradient-to-br from-white to-[#fff8f5]">
            <div className="w-9 h-9 rounded-xl bg-[#fff5f0] flex items-center justify-center mb-3">
              <TrendingUp className="w-4 h-4 text-[#FF7E5F]" />
            </div>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mb-0.5">
              CA du mois
            </p>
            <p className="font-['Inter:Bold',sans-serif] font-bold text-xl text-[#0a0a0a]">
              {stats.monthlyRevenue}€
            </p>
            <div className="flex items-center gap-1 mt-1.5">
              <ArrowUpRight className="w-3 h-3 text-[#4a7c00]" />
              <p className="font-['Inter:Medium',sans-serif] text-xs text-[#4a7c00]">
                +8% vs mois dernier
              </p>
            </div>
          </Card>

          {/* Vues */}
          <Card className="p-4 border border-[rgba(0,0,0,0.06)] shadow-sm bg-gradient-to-br from-white to-[#f9fef0]">
            <div className="w-9 h-9 rounded-xl bg-[#f4fce3] flex items-center justify-center mb-3">
              <Eye className="w-4 h-4 text-[#6a9c00]" />
            </div>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mb-0.5">
              Vues aujourd'hui
            </p>
            <p className="font-['Inter:Bold',sans-serif] font-bold text-xl text-[#0a0a0a]">
              {stats.views}
            </p>
            <p className="font-['Inter:Medium',sans-serif] text-xs text-[#717182] mt-1.5">
              Sur vos annonces
            </p>
          </Card>

          {/* Commandes */}
          <Card className="p-4 border border-[rgba(0,0,0,0.06)] shadow-sm bg-gradient-to-br from-white to-[#f0fbfd]">
            <div className="w-9 h-9 rounded-xl bg-[#e5f5f8] flex items-center justify-center mb-3">
              <ShoppingBag className="w-4 h-4 text-[#009FB7]" />
            </div>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mb-0.5">
              Commandes
            </p>
            <p className="font-['Inter:Bold',sans-serif] font-bold text-xl text-[#0a0a0a]">
              {stats.ordersToday}
            </p>
            <p className="font-['Inter:Medium',sans-serif] text-xs text-[#717182] mt-1.5">
              Aujourd'hui
            </p>
          </Card>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="px-6 py-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-['Inter:Bold',sans-serif] font-bold text-base text-[#0a0a0a]">
            Notifications
          </h2>
          <Badge className="bg-[#FF7E5F] text-white font-['Inter:Medium',sans-serif] text-xs h-5 px-2">
            {notifications.length}
          </Badge>
        </div>

        <div className="space-y-2.5">
          {notifications.map((notif) => (
            <Card
              key={notif.id}
              className={`p-4 border ${notif.type === 'warning' ? 'border-[#FF7E5F]/25 bg-[#fff8f5]' : 'border-[#009FB7]/20 bg-[#f0fbfd]'}`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  notif.type === 'warning' ? 'bg-[#FF7E5F]/15' : 'bg-[#009FB7]/15'
                }`}>
                  {notif.type === 'warning' ? (
                    <AlertCircle className="w-4 h-4 text-[#FF7E5F]" />
                  ) : (
                    <CheckCircle className="w-4 h-4 text-[#009FB7]" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm text-[#0a0a0a]">
                    {notif.title}
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mt-0.5">
                    {notif.description}
                  </p>
                  <button className={`font-['Inter:Medium',sans-serif] text-xs mt-2 inline-flex items-center gap-1 ${
                    notif.type === 'warning' ? 'text-[#FF7E5F]' : 'text-[#009FB7]'
                  }`}>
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
      <div className="px-6 py-4 space-y-3 pb-6">
        <h2 className="font-['Inter:Bold',sans-serif] font-bold text-base text-[#0a0a0a]">
          Actions rapides
        </h2>

        <div className="space-y-2.5">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link to={action.link} key={index}>
                <Card className="p-4 border border-[rgba(0,0,0,0.06)] hover:shadow-md active:scale-[0.98] transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-2xl ${action.color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm text-[#0a0a0a]">
                        {action.label}
                      </p>
                      <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182] mt-0.5">
                        {action.description}
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                      <ChevronRight className="w-4 h-4 text-[#717182]" />
                    </div>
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
