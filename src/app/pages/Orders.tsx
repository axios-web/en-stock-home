import { useState } from "react";
import { Link } from "react-router";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { DashboardLayout } from "../components/dashboard/dashboard-layout";
import { 
  Clock,
  CheckCircle,
  XCircle,
  ChevronRight,
  Calendar,
  Package,
  ShoppingBag
} from "lucide-react";

type OrderStatus = "pending" | "ready" | "completed" | "cancelled";

type Order = {
  id: string;
  customerName: string;
  items: number;
  total: number;
  status: OrderStatus;
  date: string;
  pickupTime: string;
  products: string[];
};

export default function Orders() {
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [orders] = useState<Order[]>([
    {
      id: "CMD-001",
      customerName: "Marie Dubois",
      items: 3,
      total: 15.80,
      status: "pending",
      date: "16 Mars 2026",
      pickupTime: "14:00",
      products: ["Pain complet bio", "Croissants x6", "Baguette tradition"]
    },
    {
      id: "CMD-002",
      customerName: "Jean Martin",
      items: 2,
      total: 13.40,
      status: "ready",
      date: "16 Mars 2026",
      pickupTime: "15:30",
      products: ["Tarte aux pommes", "Croissants x6"]
    },
    {
      id: "CMD-003",
      customerName: "Sophie Laurent",
      items: 1,
      total: 2.50,
      status: "completed",
      date: "15 Mars 2026",
      pickupTime: "12:00",
      products: ["Pain complet bio"]
    },
    {
      id: "CMD-004",
      customerName: "Paul Leroy",
      items: 4,
      total: 24.20,
      status: "pending",
      date: "16 Mars 2026",
      pickupTime: "16:00",
      products: ["Pain complet bio", "Tarte aux pommes", "Croissants x6", "Baguette tradition"]
    },
    {
      id: "CMD-005",
      customerName: "Alice Bernard",
      items: 2,
      total: 9.30,
      status: "cancelled",
      date: "15 Mars 2026",
      pickupTime: "11:00",
      products: ["Tarte aux pommes", "Pain complet bio"]
    }
  ]);

  const statusConfig = {
    pending: {
      label: "En attente",
      color: "bg-[#FF7E5F] text-white",
      icon: Clock
    },
    ready: {
      label: "Prêt",
      color: "bg-[#A8E10C] text-white",
      icon: CheckCircle
    },
    completed: {
      label: "Récupéré",
      color: "bg-[#009FB7] text-white",
      icon: CheckCircle
    },
    cancelled: {
      label: "Annulé",
      color: "bg-[#9ca3af] text-white",
      icon: XCircle
    }
  };

  const filteredOrders = filter === "all" 
    ? orders 
    : orders.filter(order => order.status === filter);

  const stats = {
    pending: orders.filter(o => o.status === "pending").length,
    ready: orders.filter(o => o.status === "ready").length,
    completed: orders.filter(o => o.status === "completed").length,
  };

  const headerActions = (
    <Badge className="bg-[#FF7E5F] text-white font-['Inter:Bold',sans-serif]">
      {stats.pending} en attente
    </Badge>
  );

  return (
    <DashboardLayout
      title="Mes Commandes"
      description={`${orders.length} commande${orders.length > 1 ? 's' : ''} au total`}
      headerActions={headerActions}
    >
      {/* Quick Stats */}
      <div className="px-6 pt-4">
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setFilter("pending")}
            className={`p-3 rounded-lg border transition-all ${
              filter === "pending" 
                ? "border-[#FF7E5F] bg-[#fff5f0]" 
                : "border-[rgba(0,0,0,0.06)] bg-white"
            }`}
          >
            <p className="font-['Inter:Bold',sans-serif] font-bold text-lg text-[#0a0a0a]">
              {stats.pending}
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182]">
              En attente
            </p>
          </button>

          <button
            onClick={() => setFilter("ready")}
            className={`p-3 rounded-lg border transition-all ${
              filter === "ready" 
                ? "border-[#A8E10C] bg-[#f0fdf4]" 
                : "border-[rgba(0,0,0,0.06)] bg-white"
            }`}
          >
            <p className="font-['Inter:Bold',sans-serif] font-bold text-lg text-[#0a0a0a]">
              {stats.ready}
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182]">
              Prêt
            </p>
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`p-3 rounded-lg border transition-all ${
              filter === "completed" 
                ? "border-[#009FB7] bg-[#e5f5f8]" 
                : "border-[rgba(0,0,0,0.06)] bg-white"
            }`}
          >
            <p className="font-['Inter:Bold',sans-serif] font-bold text-lg text-[#0a0a0a]">
              {stats.completed}
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182]">
              Récupéré
            </p>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg font-['Inter:Medium',sans-serif] text-sm whitespace-nowrap transition-colors ${
              filter === "all"
                ? "bg-[#009FB7] text-white"
                : "bg-[#f5f5f5] text-[#717182]"
            }`}
          >
            Toutes
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-4 py-2 rounded-lg font-['Inter:Medium',sans-serif] text-sm whitespace-nowrap transition-colors ${
              filter === "pending"
                ? "bg-[#009FB7] text-white"
                : "bg-[#f5f5f5] text-[#717182]"
            }`}
          >
            En attente
          </button>
          <button
            onClick={() => setFilter("ready")}
            className={`px-4 py-2 rounded-lg font-['Inter:Medium',sans-serif] text-sm whitespace-nowrap transition-colors ${
              filter === "ready"
                ? "bg-[#009FB7] text-white"
                : "bg-[#f5f5f5] text-[#717182]"
            }`}
          >
            Prêt
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 rounded-lg font-['Inter:Medium',sans-serif] text-sm whitespace-nowrap transition-colors ${
              filter === "completed"
                ? "bg-[#009FB7] text-white"
                : "bg-[#f5f5f5] text-[#717182]"
            }`}
          >
            Récupéré
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="px-6 py-4">
        <div className="space-y-3">
          {filteredOrders.map((order) => {
            const config = statusConfig[order.status];
            const StatusIcon = config.icon;

            return (
              <Card key={order.id} className="p-4 border border-[rgba(0,0,0,0.06)] hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm text-[#0a0a0a]">
                        {order.id}
                      </h3>
                      <Badge className={`${config.color} font-['Inter:Medium',sans-serif] text-xs h-5`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {config.label}
                      </Badge>
                    </div>
                    <p className="font-['Inter:Regular',sans-serif] text-sm text-[#717182]">
                      {order.customerName}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#717182]" />
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-[#9ca3af]" />
                    <span className="font-['Inter:Regular',sans-serif] text-[#717182]">
                      {order.date} à {order.pickupTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Package className="w-4 h-4 text-[#9ca3af]" />
                    <span className="font-['Inter:Regular',sans-serif] text-[#717182]">
                      {order.items} article{order.items > 1 ? 's' : ''}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[rgba(0,0,0,0.06)]">
                  <span className="font-['Inter:Bold',sans-serif] font-bold text-lg text-[#0a0a0a]">
                    {order.total.toFixed(2)}€
                  </span>
                  
                  {order.status === "pending" && (
                    <Button className="bg-[#A8E10C] hover:bg-[#97ca0b] text-white font-['Inter:Medium',sans-serif] h-9 px-4 rounded-lg">
                      Marquer prêt
                    </Button>
                  )}
                  {order.status === "ready" && (
                    <Button className="bg-[#009FB7] hover:bg-[#008ca3] text-white font-['Inter:Medium',sans-serif] h-9 px-4 rounded-lg">
                      Terminer
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <ShoppingBag className="w-12 h-12 text-[#9ca3af] mx-auto mb-3" />
            <p className="font-['Inter:Medium',sans-serif] text-sm text-[#717182]">
              Aucune commande trouvée
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}