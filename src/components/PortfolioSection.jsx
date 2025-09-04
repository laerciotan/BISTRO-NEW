import { useState } from "react";
import { ExternalLink, Heart, Camera, Award } from "lucide-react";

const portfolioItems = [
  {
    id: 1,
    title: "Ambiente Acolhedor",
    category: "ambiente",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    description: "Interior elegante e aconchegante do nosso restaurante"
  },
  {
    id: 2,
    title: "Cozinha Profissional",
    category: "cozinha",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop",
    description: "Nossa cozinha equipada com tecnologia de ponta"
  },
  {
    id: 3,
    title: "Eventos Especiais",
    category: "eventos",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
    description: "Celebrações e eventos memoráveis"
  },
  {
    id: 4,
    title: "Apresentação Gourmet",
    category: "pratos",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop",
    description: "Arte culinária em cada apresentação"
  }
];

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState("todos");
  
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Nosso Portfólio
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Uma coleção visual que representa nossa paixão pela gastronomia
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {portfolioItems.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm opacity-90">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { PortfolioSection };