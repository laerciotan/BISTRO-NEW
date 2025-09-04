import { Mail, MapPin, Phone, Clock, Calendar, ChefHat } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 relative bg-gradient-to-br from-orange-50/40 via-amber-50/40 to-yellow-50/40">
      {/* Industrial Kitchen Background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&h=1080&fit=crop&crop=center')`
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/60 via-orange-900/40 to-yellow-900/60"></div>
      </div>
      
      {/* Elegant background pattern overlay */}
      <div className="absolute inset-0 opacity-3 dark:opacity-2">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, rgba(245, 158, 11, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, rgba(217, 119, 6, 0.08) 0%, transparent 50%)`
        }}></div>
      </div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Elegant Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-16"></div>
            <ChefHat className="h-8 w-8 text-amber-600" />
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-16"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 bg-clip-text text-transparent">
            Entre em Contato
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Estamos sempre prontos para recebê-lo! Venha quando quiser e desfrute de uma experiência gastronômica única
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-amber-900 dark:text-amber-100">
                Informações de Contato
              </h3>
              <div className="w-20 h-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full mb-6"></div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                Entre em contato para esclarecer dúvidas ou saber mais sobre nossos serviços. 
                Será um prazer atendê-lo em nosso restaurante e proporcionar 
                uma experiência gastronômica inesquecível.
              </p>
            </div>

            <div className="space-y-6">
              <div className="restaurant-card p-6 group hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-center space-x-6">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-4 rounded-xl border border-amber-200/50 dark:border-amber-800/50">
                    <Phone className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-amber-900 dark:text-amber-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                      Telefone
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 text-lg">
                      (11) 3456-7890
                    </p>
                  </div>
                </div>
              </div>

              <div className="restaurant-card p-6 group hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-center space-x-6">
                  <div className="bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 p-4 rounded-xl border border-green-200/50 dark:border-green-800/50">
                    <FaWhatsapp className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-amber-900 dark:text-amber-100 group-hover:text-green-700 dark:group-hover:text-green-300 transition-colors">
                      WhatsApp
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 text-lg">
                      (81) 99999-9999
                    </p>
                  </div>
                </div>
              </div>

              <div className="restaurant-card p-6 group hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-center space-x-6">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-4 rounded-xl border border-amber-200/50 dark:border-amber-800/50">
                    <Mail className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-amber-900 dark:text-amber-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                      Email
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 text-lg">
                      gerenciabistrorestaurante@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="restaurant-card p-6 group hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-start space-x-6">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-4 rounded-xl border border-amber-200/50 dark:border-amber-800/50">
                    <MapPin className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-amber-900 dark:text-amber-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                      Endereços
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                      <strong>Restaurante:</strong><br/>
                      R. do Giriquiti, 139<br/>
                      Boa Vista - Recife - PE<br/>
                      CEP: 50070-010<br/><br/>
                      <strong>Cozinha Industrial:</strong><br/>
                      Rua Manoel Borba, 371<br/>
                      Boa Vista - Recife - Pernambuco
                    </p>
                  </div>
                </div>
              </div>

              <div className="restaurant-card p-6 group hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-start space-x-6">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-4 rounded-xl border border-amber-200/50 dark:border-amber-800/50">
                    <Clock className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-amber-900 dark:text-amber-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                      Horário de Funcionamento
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                      Segunda a Sábado<br/>
                      11:00 às 15:00
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="restaurant-card p-8 lg:p-10">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold mb-4 text-amber-900 dark:text-amber-100">
                Visite-nos Hoje!
              </h3>
              <div className="w-20 h-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full mx-auto mb-4"></div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                Não trabalhamos com reservas. Venha quando quiser e desfrute de nossa culinária!
              </p>
            </div>
            
            <div className="space-y-8">
              {/* Call to Action Principal */}
              <div className="text-center space-y-6">
                <div className="bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-6 rounded-xl border border-amber-200/50 dark:border-amber-800/50">
                  <h4 className="text-2xl font-bold text-amber-900 dark:text-amber-100 mb-3">
                    🍽️ Chegue e Saboreie!
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 text-lg">
                    Atendimento por ordem de chegada<br/>
                    <strong>Segunda a Sábado • 11:00 às 15:00</strong>
                  </p>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <a 
                  href="tel:(11)3456-7890" 
                  className="elegant-button text-center py-4 text-lg font-bold flex items-center justify-center gap-3 hover:scale-105 transition-transform"
                >
                  <Phone className="h-6 w-6" />
                  Ligar Agora
                </a>
                <a 
                  href="https://wa.me/5581999999999" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-center py-4 text-lg font-bold flex items-center justify-center gap-3 hover:scale-105 transition-all duration-300 rounded-xl shadow-lg"
                >
                  <FaWhatsapp className="h-6 w-6" />
                  WhatsApp
                </a>
                <a 
                  href="mailto:gerenciabistrorestaurante@gmail.com" 
                  className="elegant-button text-center py-4 text-lg font-bold flex items-center justify-center gap-3 hover:scale-105 transition-transform"
                >
                  <Mail className="h-6 w-6" />
                  Enviar Email
                </a>
              </div>

              {/* Localização Rápida */}
              <div className="bg-gradient-to-br from-amber-50/50 to-orange-50/50 dark:from-amber-950/30 dark:to-orange-950/30 p-6 rounded-xl border border-amber-200/50 dark:border-amber-800/50">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-3 rounded-lg border border-amber-200/50 dark:border-amber-800/50">
                    <MapPin className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-amber-900 dark:text-amber-100">
                      Como Chegar
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">
                      R. do Giriquiti, 139 - Boa Vista, Recife-PE, 50070-010
                    </p>
                  </div>
                </div>
                <a 
                   href="https://maps.app.goo.gl/WaK4EpbXrpGSxnzGA" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                 >
                   <MapPin className="h-5 w-5" />
                   Ver no Google Maps
                 </a>
              </div>

              {/* Dica Especial */}
              <div className="text-center p-6 bg-gradient-to-r from-amber-600/10 to-orange-600/10 rounded-xl border border-amber-300/30">
                <h4 className="font-bold text-amber-900 dark:text-amber-100 mb-2">
                  💡 Dica Especial
                </h4>
                <p className="text-gray-700 dark:text-gray-300">
                  Para grandes grupos ou eventos corporativos, entre em contato conosco com antecedência!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
