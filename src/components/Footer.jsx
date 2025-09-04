import { Heart, MapPin, Phone, Clock, ChefHat, Instagram, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-amber-950 via-orange-950 to-yellow-950 text-white py-16 px-4 overflow-hidden">
      {/* Elegant background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(245, 158, 11, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(217, 119, 6, 0.2) 0%, transparent 50%)`
        }}></div>
      </div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Informações do Restaurante */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <ChefHat className="h-8 w-8 text-amber-400" />
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 bg-clip-text text-transparent">
                Bistrô Restaurante
              </h3>
            </div>
            <p className="text-amber-100/90 leading-relaxed text-lg">
              Sabores autênticos e experiências gastronômicas únicas no coração da cidade. 
              Uma jornada culinária que desperta todos os sentidos.
            </p>
            <div className="flex items-center space-x-2 text-amber-200/80">
              <span className="font-medium">Feito com</span>
              <Heart className="h-5 w-5 text-red-400 fill-current animate-pulse" />
              <span className="font-medium">para nossos clientes</span>
            </div>
          </div>

          {/* Contato */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-amber-400 mb-6">
              Informações de Contato
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 group">
                <div className="bg-gradient-to-br from-amber-400/20 to-orange-400/20 p-2 rounded-lg border border-amber-400/30">
                  <MapPin className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-amber-100/90 font-medium">Endereço</p>
                  <p className="text-amber-200/70 text-sm leading-relaxed">
                    R. do Giriquiti, 139<br/>
                    Boa Vista - Recife - PE<br/>
                    CEP: 50070-010
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4 group">
                <div className="bg-gradient-to-br from-amber-400/20 to-orange-400/20 p-2 rounded-lg border border-amber-400/30">
                  <Phone className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-amber-100/90 font-medium">Telefone</p>
                  <p className="text-amber-200/70 text-sm">(81) 3456-7890</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 group">
                <div className="bg-gradient-to-br from-amber-400/20 to-orange-400/20 p-2 rounded-lg border border-amber-400/30">
                  <Clock className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-amber-100/90 font-medium">Funcionamento</p>
                  <p className="text-amber-200/70 text-sm">Segunda a Domingo<br/>11h às 23h</p>
                </div>
              </div>
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-amber-400 mb-6">
              Siga-nos
            </h4>
            <div className="space-y-4">
              <a 
                href="https://www.instagram.com/bistro.oficial/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-4 text-amber-100/80 hover:text-amber-300 transition-all duration-300 group"
              >
                <div className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 p-3 rounded-lg border border-pink-400/30 group-hover:border-pink-400/60 transition-all duration-300">
                  <Instagram className="h-5 w-5 text-pink-400" />
                </div>
                <div>
                  <p className="font-medium">Instagram</p>
                  <p className="text-sm text-amber-200/60">@bistro.oficial</p>
                </div>
              </a>
              
              <a 
                href="https://wa.me/5581999999999" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-4 text-amber-100/80 hover:text-amber-300 transition-all duration-300 group"
              >
                <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 p-3 rounded-lg border border-green-400/30 group-hover:border-green-400/60 transition-all duration-300">
                  <FaWhatsapp className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="font-medium">WhatsApp</p>
                  <p className="text-sm text-amber-200/60">(81) 99999-9999</p>
                </div>
              </a>
              
              <a 
                href="mailto:contato@bistrorestaurante.com" 
                className="flex items-center space-x-4 text-amber-100/80 hover:text-amber-300 transition-all duration-300 group"
              >
                <div className="bg-gradient-to-br from-amber-400/20 to-orange-400/20 p-3 rounded-lg border border-amber-400/30 group-hover:border-amber-400/60 transition-all duration-300">
                  <Mail className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="font-medium">E-mail</p>
                  <p className="text-sm text-amber-200/60">contato@bistro.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-amber-400 mb-6">
              Navegação
            </h4>
            <div className="space-y-3">
              <a href="#" className="block text-amber-100/80 hover:text-amber-300 transition-all duration-300 text-base font-medium hover:translate-x-2 group">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Início
                </span>
              </a>
              <a href="#about" className="block text-amber-100/80 hover:text-amber-300 transition-all duration-300 text-base font-medium hover:translate-x-2 group">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Sobre Nós
                </span>
              </a>
              <a href="#gallery" className="block text-amber-100/80 hover:text-amber-300 transition-all duration-300 text-base font-medium hover:translate-x-2 group">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Galeria
                </span>
              </a>
              <a href="#contact" className="block text-amber-100/80 hover:text-amber-300 transition-all duration-300 text-base font-medium hover:translate-x-2 group">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Contato
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-800/30 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-amber-200/70 text-sm font-medium">
              © 2024 Bistrô Restaurante. Todos os direitos reservados.
            </p>
            
            {/* Redes Sociais Compactas */}
            <div className="flex items-center space-x-4">
              <span className="text-amber-200/60 text-sm mr-2">Siga-nos:</span>
              <a 
                href="https://www.instagram.com/bistro.oficial/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 p-2 rounded-lg border border-pink-400/30 hover:border-pink-400/60 transition-all duration-300 hover:scale-110"
              >
                <Instagram className="h-4 w-4 text-pink-400" />
              </a>
              <a 
                href="https://wa.me/5581999999999" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-br from-green-500/20 to-green-600/20 p-2 rounded-lg border border-green-400/30 hover:border-green-400/60 transition-all duration-300 hover:scale-110"
              >
                <FaWhatsapp className="h-4 w-4 text-green-400" />
              </a>
              <a 
                href="mailto:contato@bistrorestaurante.com"
                className="bg-gradient-to-br from-amber-400/20 to-orange-400/20 p-2 rounded-lg border border-amber-400/30 hover:border-amber-400/60 transition-all duration-300 hover:scale-110"
              >
                <Mail className="h-4 w-4 text-amber-400" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
