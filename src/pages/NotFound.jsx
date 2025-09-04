import { ArrowLeft, ChefHat } from "lucide-react";
import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto">
        <div className="mb-8">
          <ChefHat className="h-20 w-20 text-amber-600 mx-auto mb-4" />
          <h1 className="text-6xl font-bold text-amber-600 mb-2">404</h1>
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Página Não Encontrada
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Ops! Parece que esta página saiu do cardápio. Que tal voltar ao nosso menu principal?
          </p>
        </div>
        
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao Início
        </Link>
      </div>
    </div>
  );
};
