import { useState } from "react";
import { ExternalLink, Heart, ChefHat, Coffee, Cake, Star, Award } from "lucide-react";

const galleryItems = [
  // PRATOS PRINCIPAIS
  {
    id: 1,
    title: "Feijoada Bistrô",
    category: "pratos",
    image: "https://i.imgur.com/Q3Q5ehZ.jpg",
    description: "Feijoada especial da casa com linguiça, carne seca, paio, costela e todos os acompanhamentos tradicionais",
    rating: 4.9,
    featured: true
  },
  {
    id: 2,
    title: "Filé de Panga Empanado",
    category: "pratos",
    image: "https://i.imgur.com/Bt06yLf.jpg",
    description: "Filé de panga fresco empanado na farinha de rosca, servido com molho tártaro e batata frita",
    rating: 4.7,
    featured: true
  },
  {
    id: 3,
    title: "Dobradinha Bistrô",
    category: "pratos",
    image: "https://i.imgur.com/MJ85bPI.jpg",
    description: "Dobradinha especial da casa com feijão branco, temperos regionais e farofa crocante",
    rating: 4.8,
    featured: true
  },
  {
    id: 4,
    title: "Risoto de Camarão",
    category: "pratos",
    image: "https://i.imgur.com/M7YexhA.jpg",
    description: "Risoto cremoso com camarões frescos, azeite de dendê e queijo parmesão ralado na hora",
    rating: 4.9,
    featured: true
  },
  {
    id: 5,
    title: "Caldeirada Bistrô",
    category: "pratos",
    image: "https://i.imgur.com/TifT4or.jpg",
    description: "Caldeirada especial com mistura de peixes e frutos do mar, legumes frescos e temperos da casa",
    rating: 4.8,
    featured: true
  },
  {
    id: 13,
    title: "Sururu ao Molho de Coco",
    category: "pratos",
    image: "https://i.imgur.com/Q3Q5ehZ.jpg",
    description: "Sururu fresco refogado no molho de coco com temperos nordestinos e coentro",
    rating: 4.9,
    featured: true
  },
  {
    id: 14,
    title: "Filé à Parmegiana",
    category: "pratos",
    image: "https://i.imgur.com/Bt06yLf.jpg",
    description: "Filé mignon empanado com molho de tomate especial e queijo derretido",
    rating: 4.8,
    featured: true
  },
  {
    id: 15,
    title: "Bode Bistrô",
    category: "pratos",
    image: "https://i.imgur.com/MJ85bPI.jpg",
    description: "Carne de bode preparada com temperos especiais da casa e acompanhamentos regionais",
    rating: 4.7,
    featured: true
  },
  {
    id: 16,
    title: "Rabada Bistrô",
    category: "pratos",
    image: "https://i.imgur.com/M7YexhA.jpg",
    description: "Rabada cozida lentamente com temperos especiais e servida com pirão",
    rating: 4.8,
    featured: true
  },

  // SOBREMESAS NORDESTINAS - TODAS AS 7 ADICIONADAS
  {
    id: 6,
    title: "Bolo de Tapioca",
    category: "sobremesas",
    image: "https://i.imgur.com/Uvnvfvq.jpg",
    description: "Bolo especial com goma de tapioca, coco fresco e leite de coco natural",
    rating: 4.6,
    featured: true
  },
  {
    id: 7,
    title: "Mousse de Morango",
    category: "sobremesas",
    image: "https://i.imgur.com/bnUfiYd.jpg",
    description: "Mousse delicado de morango com morangos frescos e cobertura de chocolate branco",
    rating: 4.7,
    featured: true
  },
  {
    id: 8,
    title: "Bolo de Rolo",
    category: "sobremesas",
    image: "https://i.imgur.com/7SPJCV3.jpg",
    description: "Patrimônio cultural de Pernambuco, massa fininha com doce de goiaba em camadas",
    rating: 5.0,
    featured: true
  },
  {
    id: 9,
    title: "Bolo de Noiva",
    category: "sobremesas",
    image: "https://i.imgur.com/18UoPI0.jpg",
    description: "Bolo tradicional nordestino com coco ralado, leite condensado e cobertura de merengue",
    rating: 4.8,
    featured: true
  },
  {
    id: 10,
    title: "Mousse de Limão",
    category: "sobremesas",
    image: "https://i.imgur.com/WCTHYws.jpg",
    description: "Mousse refrescante de limão siciliano com raspas de limão e biscoito de champagne",
    rating: 4.7,
    featured: true
  },
  {
    id: 11,
    title: "Pudim",
    category: "sobremesas",
    image: "https://i.imgur.com/L1FE6AE.jpg",
    description: "Pudim tradicional com leite condensado, ovos frescos e calda de açúcar caramelizada",
    rating: 4.9,
    featured: true
  },
  {
    id: 12,
    title: "Mousse de Maracujá",
    category: "sobremesas",
    image: "https://i.imgur.com/9bXd63X.jpg",
    description: "Mousse cremoso de maracujá com polpa natural, leite condensado e chantilly",
    rating: 4.8,
    featured: true
  }
];

const categories = [
  { id: "pratos", name: "Pratos", icon: Coffee },
  { id: "sobremesas", name: "Sobremesas", icon: Cake }
];

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState("pratos");
  const [favorites, setFavorites] = useState(new Set());

  const filteredItems = galleryItems.filter(
    (item) => item.category === activeCategory
  );

  const toggleFavorite = (id) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${
          i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section id="gallery" className="py-24 px-4 relative bg-gradient-to-br from-orange-50/30 via-amber-50/30 to-yellow-50/30">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-3">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(245, 158, 11, 0.15) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(217, 119, 6, 0.1) 0%, transparent 50%)`
        }}></div>
      </div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-20"></div>
            <ChefHat className="h-8 w-8 text-amber-600" />
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-20"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 bg-clip-text text-transparent">
            Sabores Nordestinos
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-light">
            Pratos tradicionais e sobremesas que celebram nossa rica cultura gastronômica
          </p>
        </div>

        {/* Observação sobre imagens */}
        <div className="text-center mb-8">
          <p className="text-sm text-gray-500 dark:text-gray-400 italic font-light">
            * Imagens ilustrativas dos pratos
          </p>
        </div>

        {/* Category Filters - PADRONIZADOS */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-3 px-8 py-4 rounded-full transition-all duration-300 font-semibold border-2 text-lg min-w-[160px] justify-center ${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg border-amber-500 scale-105"
                    : "bg-white/80 dark:bg-gray-800/80 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-900/30 border-amber-200 dark:border-amber-800"
                }`}
              >
                <IconComponent className="h-5 w-5" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid - LAYOUT UNIFORME */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden h-full flex flex-col"
            >
              <div className="relative overflow-hidden">
                {/* IMAGEM PADRONIZADA - MESMO TAMANHO */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  style={{
                    aspectRatio: '1/1',
                    objectFit: 'cover',
                    height: '256px'
                  }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <button className="w-full bg-white/20 backdrop-blur-md border border-white/30 text-white py-2 px-4 rounded-lg font-semibold hover:bg-white/30 transition-all duration-300 flex items-center justify-center gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Ver Detalhes
                    </button>
                  </div>
                </div>
                
                {/* Favorite button */}
                <button
                  onClick={() => toggleFavorite(item.id)}
                  className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 backdrop-blur-sm ${
                    favorites.has(item.id)
                      ? "bg-red-500/90 text-white shadow-lg"
                      : "bg-white/80 text-amber-600 hover:bg-white hover:scale-110"
                  }`}
                >
                  <Heart className={`h-5 w-5 ${favorites.has(item.id) ? "fill-current" : ""}`} />
                </button>
                
                {/* Featured badge */}
                {item.featured && (
                  <div className="absolute top-4 left-4">
                    <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Award className="h-3 w-3" />
                      DESTAQUE
                    </div>
                  </div>
                )}
              </div>
              
              {/* Content - TEXTO PADRONIZADO */}
              <div className="p-6 flex-1 flex flex-col">
                {/* TÍTULO PADRONIZADO - MESMO TAMANHO */}
                <h3 className="font-bold text-lg mb-3 text-amber-900 dark:text-amber-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors min-h-[3.5rem] flex items-center">
                  {item.title}
                </h3>
                
                {/* DESCRIÇÃO PADRONIZADA - MESMO TAMANHO */}
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4 flex-1 min-h-[4rem]">
                  {item.description}
                </p>
                
                {/* Rating - PADRONIZADO */}
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1">
                    {renderStars(item.rating)}
                    <span className="text-sm text-gray-600 dark:text-gray-400 ml-1 font-medium">
                      {item.rating}
                    </span>
                  </div>
                  <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-full">
                    {activeCategory === "pratos" ? "Especialidade" : "Doce"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { GallerySection };