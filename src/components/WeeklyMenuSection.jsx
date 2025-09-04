import { useState } from "react";
import { Calendar, ChefHat, Edit3 } from "lucide-react";
import { motion } from "framer-motion";

const WeeklyMenuSection = () => {
  // Dados do cardápio semanal baseado na imagem
  const [weeklyMenu] = useState({
    header: {
      title: "UPA - LAGOA - CURADO",
      subtitle: "MENU ALMOÇO - COLABORADOR"
    },
    week: {
      start: "18/08/2025",
      end: "24/08/2025"
    },
    days: [
      {
        day: "SEGUNDA",
        date: "19/08/2025",
        opcao1: "FRANGO AO FORNO 50%",
        opcao2: "ESTROGONOFE DE CARNE 30%",
        opcao3: "LASANHA DE CARNE 20%",
        guarnicao: "PURÊ DE BATATAS",
        arroz: "ARROZ TEMPERADO",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA CUSCUZ",
        salada1: "SALADA A BISTRO",
        salada2: "MIX DE FOLHAS",
        feijao: "FEIJÃO MULATO",
        sobremesa: "AÇAÍ",
        suco: "GOIABA"
      },
      {
        day: "TERÇA",
        date: "20/08/2025",
        opcao1: "PARMEGIANA DE FRANGO 50%",
        opcao2: "GUISADINHO BOVINO 30%",
        opcao3: "FÍGADO ACEBOLADO 20%",
        guarnicao: "PIRÃO DE QUEIJO",
        arroz: "ARROZ CARIOCA",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA CROCANTE",
        salada1: "SALADA A BISTRO",
        salada2: "MIX DE FOLHAS",
        feijao: "FEIJÃO MULATO",
        sobremesa: "PÉ DE MOLEQUE",
        suco: "CAJÚ"
      },
      {
        day: "QUARTA",
        date: "21/08/2025",
        opcao1: "CARNE DE SOL DE FRANGO 50%",
        opcao2: "MÃO DE VACA COMPLETA 30%",
        opcao3: "ESCONDIDINHO DE CARNE SECA 20%",
        guarnicao: "PIRÃO DE MÃO DE VACA",
        arroz: "ARROZ COLORIDO",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA CUSCUZ",
        salada1: "SALADA A BISTRO",
        salada2: "MIX DE FOLHAS",
        feijao: "FEIJÃO PRETO",
        sobremesa: "TACOS E DE MORANGO",
        suco: "ACEROLA"
      },
      {
        day: "QUINTA",
        date: "22/08/2025",
        opcao1: "GALINHADA COMPLETA 50%",
        opcao2: "BODE DE PANELA DA MAIS 30%",
        opcao3: "TOSCANA RECHEADA 20%",
        guarnicao: "BATATA DOCE",
        arroz: "ARROZ BRANCO",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA DE SOJA",
        salada1: "SALADA A BISTRO",
        salada2: "MIX DE FOLHAS",
        feijao: "FEIJÃO PRETO",
        sobremesa: "GELATINA",
        suco: "GRAVIOLA/REFRI"
      },
      {
        day: "SEXTA",
        date: "23/08/2025",
        opcao1: "FEIJOADA MODA BISTRO 50% 1,5",
        opcao2: "FRANGO AO FORNO (1 coração / 3lagoa )",
        opcao3: "PEIXE EMPANADO PANGA 20% ( 2 Lagoa )",
        guarnicao: "FAROFA REFOGADA COM COUVE",
        arroz: "ARROZ BRANCO",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA CROCANTE",
        salada1: "VINAGRETE",
        salada2: "MIX DE FOLHAS",
        feijao: "FEIJÃO MULATO",
        sobremesa: "DOCE CASEIRO",
        suco: "CAJÁ/REFRI"
      },
      {
        day: "SÁBADO",
        date: "24/08/2025",
        opcao1: "FRANGO EMPANADO 50%",
        opcao2: "PANQUECA DE CARNE MOÍDA 30%",
        opcao3: "QUICHE MISTO 20%",
        guarnicao: "PURÊ MISTO",
        arroz: "ARROZ COLORIDO",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA CUSCUZ",
        salada1: "MIX DE FOLHAS",
        salada2: "MIX DE FOLHAS",
        feijao: "FEIJÃO PRETO",
        sobremesa: "COCADA",
        suco: "ACEROLA/REFRI"
      },
      {
        day: "DOMINGO",
        date: "25/08/2025",
        opcao1: "FRANGO EMPANADO 50%",
        opcao2: "PANQUECA DE CARNE MOÍDA 30%",
        opcao3: "QUICHE MISTO 20%",
        guarnicao: "PURÊ MISTO",
        arroz: "ARROZ COLORIDO",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA CUSCUZ",
        salada1: "MIX DE FOLHAS",
        salada2: "MIX DE FOLHAS",
        feijao: "FEIJÃO PRETO",
        sobremesa: "COCADA",
        suco: "ACEROLA/REFRI"
      }
    ]
  });

  return (
    <section id="weekly-menu" className="py-16 px-4 bg-gradient-to-br from-amber-50/30 via-orange-50/30 to-yellow-50/30 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-yellow-950/20">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <Calendar className="h-8 w-8 text-amber-600" />
            <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 bg-clip-text text-transparent">
              Cardápio Semanal
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            {weeklyMenu.week.start} - {weeklyMenu.week.end}
          </p>
        </motion.div>

        {/* Menu Table */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="restaurant-card p-0 overflow-hidden"
        >
          {/* Table Header */}
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white p-4 text-center">
            <h3 className="text-xl font-bold">{weeklyMenu.header.title}</h3>
            <p className="text-sm opacity-90">{weeklyMenu.header.subtitle}</p>
          </div>

          {/* Days Header */}
          <div className="grid grid-cols-8 bg-gradient-to-r from-green-600 to-green-700 text-white text-sm font-bold">
            <div className="p-3 border-r border-white/20 text-center">DATA</div>
            {weeklyMenu.days.map((day, index) => (
              <div key={index} className="p-3 border-r border-white/20 text-center last:border-r-0">
                <div>{day.day}</div>
                <div className="text-xs opacity-90">{day.date}</div>
              </div>
            ))}
          </div>

          {/* Menu Rows */}
          <div className="text-sm">
            {/* Opção 1 */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 font-bold text-green-800 dark:text-green-200 border-r border-gray-200 dark:border-gray-700">
                OPÇÃO 1
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-white dark:bg-gray-800">
                  {day.opcao1}
                </div>
              ))}
            </div>

            {/* Opção 2 */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 font-bold text-green-800 dark:text-green-200 border-r border-gray-200 dark:border-gray-700">
                OPÇÃO 2
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-white dark:bg-gray-800">
                  {day.opcao2}
                </div>
              ))}
            </div>

            {/* Opção 3 */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 font-bold text-green-800 dark:text-green-200 border-r border-gray-200 dark:border-gray-700">
                OPÇÃO 3
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-white dark:bg-gray-800">
                  {day.opcao3}
                </div>
              ))}
            </div>

            {/* Guarnição */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-red-500 text-white font-bold border-r border-gray-200 dark:border-gray-700">
                GUARNIÇÃO
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-red-100 dark:bg-red-900/20">
                  {day.guarnicao}
                </div>
              ))}
            </div>

            {/* Arroz */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 font-bold text-green-800 dark:text-green-200 border-r border-gray-200 dark:border-gray-700">
                ARROZ 1
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-white dark:bg-gray-800">
                  {day.arroz}
                </div>
              ))}
            </div>

            {/* Macarrão */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 font-bold text-green-800 dark:text-green-200 border-r border-gray-200 dark:border-gray-700">
                MACARRÃO 2
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-white dark:bg-gray-800">
                  {day.macarrao}
                </div>
              ))}
            </div>

            {/* Farinha */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 font-bold text-green-800 dark:text-green-200 border-r border-gray-200 dark:border-gray-700">
                FARINHA
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-white dark:bg-gray-800">
                  {day.farinha}
                </div>
              ))}
            </div>

            {/* Salada 1 */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 font-bold text-green-800 dark:text-green-200 border-r border-gray-200 dark:border-gray-700">
                SALADA 1
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-white dark:bg-gray-800">
                  {day.salada1}
                </div>
              ))}
            </div>

            {/* Salada 2 */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 font-bold text-green-800 dark:text-green-200 border-r border-gray-200 dark:border-gray-700">
                SALADA 2
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-white dark:bg-gray-800">
                  {day.salada2}
                </div>
              ))}
            </div>

            {/* Feijão */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 font-bold text-green-800 dark:text-green-200 border-r border-gray-200 dark:border-gray-700">
                FEIJÃO
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-white dark:bg-gray-800">
                  {day.feijao}
                </div>
              ))}
            </div>

            {/* Sobremesa */}
            <div className="grid grid-cols-8 border-b border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-red-500 text-white font-bold border-r border-gray-200 dark:border-gray-700">
                SOBREMESA
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-red-100 dark:bg-red-900/20">
                  {day.sobremesa}
                </div>
              ))}
            </div>

            {/* Suco */}
            <div className="grid grid-cols-8">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 font-bold text-green-800 dark:text-green-200 border-r border-gray-200 dark:border-gray-700">
                SUCO
              </div>
              {weeklyMenu.days.map((day, index) => (
                <div key={index} className="p-3 border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-white dark:bg-gray-800">
                  {day.suco}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Admin Access Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-6"
        >
          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2">
            <Edit3 className="h-4 w-4" />
            Faça login como administrador para editar o cardápio semanal
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export { WeeklyMenuSection };