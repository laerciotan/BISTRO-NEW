import { Heart, Users, Award, ChefHat } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative bg-gradient-to-br from-amber-50/40 via-orange-50/40 to-yellow-50/40 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-yellow-950/20">
      {/* Elegant background pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-3">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 30% 70%, rgba(245, 158, 11, 0.2) 0%, transparent 50%),
                           radial-gradient(circle at 70% 30%, rgba(217, 119, 6, 0.15) 0%, transparent 50%)`
        }}></div>
      </div>
      
      <div className="container max-w-7xl mx-auto relative z-10">
        {/* Elegant Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-16"></div>
            <ChefHat className="h-8 w-8 text-amber-600" />
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-16"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 bg-clip-text text-transparent">
            Nossa História
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Uma tradição familiar de sabores autênticos e hospitalidade calorosa que transcende gerações
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-amber-900 dark:text-amber-100">
                Tradição e Paixão pela Culinária
              </h3>
              <div className="w-20 h-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full mb-6"></div>
            </div>
            
            <div className="space-y-6">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                Desde 2018, o <span className="font-semibold text-amber-700 dark:text-amber-300">Bistrô Restaurante</span> tem sido um refúgio gastronômico 
                no coração da cidade. Nossa história começou com uma receita de família 
                e o sonho de compartilhar sabores únicos com nossa comunidade.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                Utilizamos apenas ingredientes frescos e selecionados, preparando cada 
                prato com técnicas tradicionais e um toque contemporâneo. Nossa cozinha 
                é um lugar onde a tradição encontra a inovação, criando experiências 
                gastronômicas memoráveis.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                Mais do que um restaurante, somos um lugar onde famílias e amigos se 
                reúnem para celebrar momentos especiais, criando memórias que duram 
                para sempre.
              </p>
            </div>
            
            <div className="pt-4">
              <button className="elegant-button">
                Conheça Nossa Equipe
              </button>
            </div>
          </div>

          <div className="grid gap-8">
            <div className="restaurant-card p-8 group hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start space-x-6">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-4 rounded-xl border border-amber-200/50 dark:border-amber-800/50">
                  <Heart className="h-8 w-8 text-amber-600 flex-shrink-0" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-3 text-amber-900 dark:text-amber-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                    Paixão pela Culinária
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Cada prato é preparado com amor e dedicação, usando receitas 
                    tradicionais passadas de geração em geração, honrando nossa herança culinária.
                  </p>
                </div>
              </div>
            </div>

            <div className="restaurant-card p-8 group hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start space-x-6">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-4 rounded-xl border border-amber-200/50 dark:border-amber-800/50">
                  <Users className="h-8 w-8 text-amber-600 flex-shrink-0" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-3 text-amber-900 dark:text-amber-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                    Ambiente Familiar
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Um espaço acolhedor onde todos se sentem em casa, com atendimento 
                    personalizado e uma atmosfera calorosa que convida à convivência.
                  </p>
                </div>
              </div>
            </div>

            <div className="restaurant-card p-8 group hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start space-x-6">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-4 rounded-xl border border-amber-200/50 dark:border-amber-800/50">
                  <Award className="h-8 w-8 text-amber-600 flex-shrink-0" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-3 text-amber-900 dark:text-amber-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                    Qualidade Premiada
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Reconhecidos pela excelência culinária e atendimento excepcional, sempre 
                    buscando superar as expectativas e criar experiências inesquecíveis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
