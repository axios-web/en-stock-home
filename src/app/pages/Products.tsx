import { useState } from "react";
import { Link } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { DashboardLayout } from "../components/dashboard/dashboard-layout";
import { 
  Plus,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Package
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  stock: number;
  category: string;
  image: string;
  isVisible: boolean;
  discount: number;
};

export default function Products() {
  const [searchQuery, setSearchQuery] = useState("");
  const [products] = useState<Product[]>([
    {
      id: 1,
      name: "Pain complet bio",
      price: 2.50,
      originalPrice: 3.50,
      stock: 15,
      category: "Boulangerie",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
      isVisible: true,
      discount: 29
    },
    {
      id: 2,
      name: "Croissants x6",
      price: 4.90,
      originalPrice: 6.90,
      stock: 8,
      category: "Viennoiserie",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
      isVisible: true,
      discount: 29
    },
    {
      id: 3,
      name: "Baguette tradition",
      price: 0.80,
      originalPrice: 1.10,
      stock: 25,
      category: "Boulangerie",
      image: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=400",
      isVisible: false,
      discount: 27
    },
    {
      id: 4,
      name: "Tarte aux pommes",
      price: 8.50,
      originalPrice: 12.00,
      stock: 3,
      category: "Pâtisserie",
      image: "https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=400",
      isVisible: true,
      discount: 29
    }
  ]);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const headerActions = (
    <Link to="/add-product">
      <Button className="bg-[#FF7E5F] hover:bg-[#ff6a4a] text-white font-['Inter:Medium',sans-serif] h-9 px-4 rounded-lg">
        <Plus className="w-4 h-4 mr-1.5" />
        Ajouter
      </Button>
    </Link>
  );

  return (
    <DashboardLayout
      title="Mes Annonces"
      description={`${products.length} produit${products.length > 1 ? 's' : ''} en ligne`}
      headerActions={headerActions}
    >
      {/* Search */}
      <div className="px-6 pt-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#9ca3af]" />
          <Input
            type="text"
            placeholder="Rechercher un produit..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 h-10 rounded-lg border border-[rgba(0,0,0,0.1)] font-['Inter:Regular',sans-serif] text-sm focus-visible:ring-1 focus-visible:ring-[#009FB7] focus-visible:border-[#009FB7]"
          />
        </div>
      </div>

      {/* Products List */}
      <div className="px-6 py-4">
        <div className="space-y-3">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden border border-[rgba(0,0,0,0.06)]">
              <div className="flex gap-3 p-3">
                {/* Image */}
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-[#f5f5f5]">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-1.5 right-1.5">
                    <Badge className="bg-[#FF7E5F] text-white text-xs font-['Inter:Bold',sans-serif] h-5 px-1.5">
                      -{product.discount}%
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm text-[#0a0a0a] truncate">
                        {product.name}
                      </h3>
                      <p className="font-['Inter:Regular',sans-serif] text-xs text-[#717182]">
                        {product.category}
                      </p>
                    </div>
                    <button className="text-[#717182] hover:text-[#0a0a0a] flex-shrink-0">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-['Inter:Bold',sans-serif] font-bold text-base text-[#0a0a0a]">
                      {product.price.toFixed(2)}€
                    </span>
                    <span className="font-['Inter:Regular',sans-serif] text-xs text-[#9ca3af] line-through">
                      {product.originalPrice.toFixed(2)}€
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={`font-['Inter:Medium',sans-serif] text-xs h-6 ${
                          product.stock <= 5
                            ? "border-[#FF7E5F]/40 bg-[#fff5f0] text-[#d94f35]"
                            : ""
                        }`}
                      >
                        {product.stock <= 5 && "⚠ "}Stock: {product.stock}
                      </Badge>
                      {product.isVisible ? (
                        <Badge className="bg-[#A8E10C] hover:bg-[#A8E10C] text-white font-['Inter:Medium',sans-serif] text-xs h-6">
                          <Eye className="w-3 h-3 mr-1" />
                          Visible
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="font-['Inter:Medium',sans-serif] text-xs h-6 text-[#717182]">
                          <EyeOff className="w-3 h-3 mr-1" />
                          Masqué
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button className="w-8 h-8 rounded-lg bg-[#f5f5f5] flex items-center justify-center hover:bg-[#e5e5e5] transition-colors">
                        <Edit className="w-4 h-4 text-[#009FB7]" />
                      </button>
                      <button className="w-8 h-8 rounded-lg bg-[#f5f5f5] flex items-center justify-center hover:bg-[#ffe5e5] transition-colors">
                        <Trash2 className="w-4 h-4 text-[#ef4444]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-[#9ca3af] mx-auto mb-3" />
            <p className="font-['Inter:Medium',sans-serif] text-sm text-[#717182]">
              Aucun produit trouvé
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}