import { useState } from "react";
import { Menu, X, User, ChefHat } from "lucide-react";

export const Navbar = ({ onShowLogin }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Início", href: "#" },
    { name: "Sobre", href: "#about" },
    { name: "Galeria", href: "#gallery" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
             <img 
               src="https://i.imgur.com/T2tZ2R1.jpg" 
               alt="Bistrô Logo" 
               className="h-12 w-16 object-contain cursor-pointer hover:scale-105 transition-transform duration-300" 
               style={{
                 backgroundColor: 'transparent'
               }}
               onClick={() => {
                 window.scrollTo({ top: 0, behavior: 'smooth' });
               }}
               onError={(e) => {
                 e.target.style.display = 'none';
                 e.target.nextSibling.style.display = 'block';
               }}
             />
             <ChefHat className="h-12 w-16 text-gray-800 dark:text-gray-200" style={{display: 'none'}} />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                Bistrô
              </span>
              <span className="text-xs text-gray-600 dark:text-gray-400">
                Restaurante
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-gray-900 transition-colors font-medium"
              >
                {item.name}
              </a>
            ))}
            
            <button
              onClick={onShowLogin}
              className="flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors font-medium"
            >
              <User className="h-4 w-4" />
              <span>Login</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-gray-900"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-gray-900 transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              
              <button
                onClick={() => {
                  onShowLogin();
                  setIsOpen(false);
                }}
                className="flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors font-medium w-fit"
              >
                <User className="h-4 w-4" />
                <span>Login</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
