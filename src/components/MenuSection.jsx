import { useState } from "react";
import { cn } from "@/lib/utils";
import { Clock, Star, ChefHat, Utensils, Wine, Coffee } from "lucide-react";

const menuItems = [
  // Entradas
  { name: "Bruschetta Italiana", price: "R$ 18,90", description: "Pão italiano tostado com tomate, manjericão e azeite extra virgem", category: "entradas", rating: 4.8, prepTime: "10 min", icon: "🥖" },
  { name: "Carpaccio de Salmão", price: "R$ 32,90", description: "Fatias finas de salmão fresco com alcaparras e molho de mostarda", category: "entradas", rating: 4.9, prepTime: "15 min", icon: "🐟" },
  { name: "Tábua de Queijos", price: "R$ 45,90", description: "Seleção de queijos artesanais com geleia e castanhas", category: "entradas", rating: 4.7, prepTime: "5 min", icon: "🧀" },

  // Pratos Principais
  { name: "Risotto de Camarão", price: "R$ 68,90", description: "Risotto cremoso com camarões grelhados e ervas finas", category: "principais", rating: 4.9, prepTime: "25 min", icon: "🦐" },
  { name: "Filé ao Molho Madeira", price: "R$ 78,90", description: "Filé mignon grelhado com molho madeira e batatas rústicas", category: "principais", rating: 4.8, prepTime: "30 min", icon: "🥩" },
  { name: "Salmão Grelhado", price: "R$ 65,90", description: "Salmão grelhado com legumes salteados e molho de ervas", category: "principais", rating: 4.7, prepTime: "20 min", icon: "🐠" },
  { name: "Massa à Carbonara", price: "R$ 48,90", description: "Espaguete com bacon, ovos, queijo parmesão e pimenta do reino", category: "principais", rating: 4.6, prepTime: "18 min", icon: "🍝" },

  // Sobremesas
  { name: "Tiramisu", price: "R$ 24,90", description: "Clássica sobremesa italiana com café e mascarpone", category: "sobremesas", rating: 4.9, prepTime: "5 min", icon: "🍰" },
  { name: "Petit Gateau", price: "R$ 28,90", description: "Bolinho de chocolate quente com sorvete de baunilha", category: "sobremesas", rating: 4.8, prepTime: "12 min", icon: "🍫" },
  { name: "Cheesecake de Frutas Vermelhas", price: "R$ 22,90", description: "Cheesecake cremoso com calda de frutas vermelhas", category: "sobremesas", rating: 4.7, prepTime: "5 min", icon: "🍓" },

  // Bebidas
  { name: "Vinho Tinto Reserva", price: "R$ 89,90", description: "Taça de vinho tinto selecionado da casa", category: "bebidas", rating: 4.6, prepTime: "2 min", icon: "🍷" },
  { name: "Caipirinha Premium", price: "R$ 18,90", description: "Caipirinha com cachaça artesanal e frutas frescas", category: "bebidas", rating: 4.5, prepTime: "5 min", icon: "🍹" },
  { name: "Suco Natural", price: "R$ 12,90", description: "Suco natural de frutas da estação", category: "bebidas", rating: 4.4, prepTime: "3 min", icon: "🥤" }
];

const categories = [
  { id: "todos", name: "Todos", icon: ChefHat },
  { id: "entradas", name: "Entradas", icon: Utensils },
  { id: "principais", name: "Principais", icon: ChefHat },
  { id: "sobremesas", name: "Sobremesas", icon: Coffee },
  { id: "bebidas", name: "Bebidas", icon: Wine }
];

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("todos");

  const filteredItems = menuItems.filter(
    (item) => activeCategory === "todos" || item.category === activeCategory
  );

  return (
    <section id="menu" className="py-24 px-4 relative bg-gradient-to-br from-amber-50/50 via-orange-50/50 to-yellow-50/50 dark:from-amber-950/30 dark:via-orange-950/30 dark:to-yellow-950/30">
      {/* Elegant background pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-3">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, rgba(218, 165, 32, 0.2) 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, rgba(184, 134, 11, 0.15) 0%, transparent 50%),
                           radial-gradient(circle at 40% 40%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)`
        }}></div>
      </div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Elegant Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-16"></div>
            <ChefHat className="h-8 w-8 text-amber-600" />
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-16"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 bg-clip-text text-transparent">
            Nosso Cardápio
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-light">
            Descubra sabores únicos preparados com ingredientes selecionados e técnicas refinadas
          </p>
        </div>

        {/* Elegant Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category, key) => {
            const IconComponent = category.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-medium border-2",
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg shadow-amber-500/30 border-amber-500 scale-105"
                    : "bg-white/80 dark:bg-gray-800/80 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-900/30 border-amber-200 dark:border-amber-800 hover:border-amber-400 dark:hover:border-amber-600 backdrop-blur-sm"
                )}
              >
                <IconComponent className="h-4 w-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Elegant Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, key) => (
            <div
              key={key}
              className="restaurant-card p-6 group hover:scale-[1.02] transition-all duration-300"
            >
              {/* Item Header with Icon */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-2xl bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-2 rounded-lg border border-amber-200/50 dark:border-amber-800/50">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-amber-900 dark:text-amber-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                      {item.name}
                    </h3>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    {item.price}
                  </span>
                </div>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                {item.description}
              </p>
              
              {/* Rating and Time */}
              <div className="flex justify-between items-center mb-6 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-amber-600 dark:text-amber-400 font-medium">{item.rating}</span>
                </div>
                
                <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                  <Clock className="h-4 w-4" />
                  <span>{item.prepTime}</span>
                </div>
              </div>
              
              <button className="elegant-button w-full group-hover:shadow-xl transition-all duration-300">
                Adicionar ao Pedido
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { MenuSection };