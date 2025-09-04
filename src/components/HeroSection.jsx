import { useState, useEffect, useRef } from "react";
import { ChefHat, Star, Sparkles, Play, Heart, ArrowRight, Zap, Crown, Gem, Award, Coffee, Utensils } from "lucide-react";
import { SocialLinks } from "./SocialLinks";

export const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [currentParticle, setCurrentParticle] = useState(0);
  const heroRef = useRef(null);

  const particles = [
    { icon: ChefHat, color: "text-amber-400", size: "h-6 w-6" },
    { icon: Utensils, color: "text-yellow-400", size: "h-5 w-5" },
    { icon: Coffee, color: "text-amber-500", size: "h-7 w-7" },
    { icon: Heart, color: "text-red-400", size: "h-6 w-6" },
    { icon: Award, color: "text-orange-400", size: "h-5 w-5" },
    { icon: Star, color: "text-amber-600", size: "h-6 w-6" },
    { icon: Sparkles, color: "text-yellow-500", size: "h-5 w-5" }
  ];

  useEffect(() => {
    setIsVisible(true);
    const particleInterval = setInterval(() => {
      setCurrentParticle((prev) => (prev + 1) % particles.length);
    }, 3000);
    return () => clearInterval(particleInterval);
  }, [particles.length]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height
        });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
      return () => heroElement.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <section 
      ref={heroRef}
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-amber-50/30 to-orange-50/20 dark:from-gray-900 dark:via-amber-950/20 dark:to-orange-950/10"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(245, 158, 11, 0.15) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(217, 119, 6, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 50% 50%, rgba(251, 191, 36, 0.05) 0%, transparent 70%)`
        }}></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => {
          const ParticleIcon = particles[i % particles.length].icon;
          return (
            <div
              key={i}
              className={`absolute ${particles[i % particles.length].color} ${particles[i % particles.length].size} opacity-60`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 3}s`
              }}
            >
              <ParticleIcon className="w-full h-full animate-pulse" />
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="text-center">
          {/* Premium Logo Section */}
          <div className={`mb-16 transform transition-all duration-2000 ${
            isVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-20 opacity-0 scale-90"
          }`}>
            <div className="relative inline-flex items-center justify-center group">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-700 animate-pulse scale-150"></div>
              
              {/* Logo Container */}
              <div className="relative">
                <img 
                  src="https://i.imgur.com/T2tZ2R1.jpg" 
                  alt="Bistrô Logo" 
                  className="h-48 w-60 mx-auto mb-6 object-contain cursor-pointer transition-all duration-700 group-hover:scale-110 group-hover:rotate-2 drop-shadow-2xl" 
                  style={{
                    backgroundColor: 'transparent',
                    filter: 'drop-shadow(0 25px 50px rgba(245, 158, 11, 0.3))'
                  }}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <div className="relative w-48 h-48 bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 rounded-full shadow-2xl flex items-center justify-center border-4 border-white/20 group-hover:scale-110 transition-transform duration-700 mx-auto mb-6" style={{display: 'none'}}>
                  <ChefHat className="h-24 w-24 text-white drop-shadow-lg" />
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center animate-bounce">
                    <Heart className="h-5 w-5 text-white" />
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 animate-bounce">
                <Star className="h-6 w-6 text-amber-400 animate-spin-slow" />
              </div>
              <div className="absolute -bottom-4 -right-4 animate-bounce" style={{animationDelay: '1s'}}>
                <Sparkles className="h-7 w-7 text-yellow-500 animate-pulse" />
              </div>
            </div>
          </div>
          
          {/* Dynamic Title */}
          <div className="relative mb-12">
            <h1 className={`text-7xl md:text-8xl lg:text-9xl font-black mb-6 transform transition-all duration-2000 delay-300 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 bg-clip-text text-transparent drop-shadow-2xl ${
              isVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-20 opacity-0 scale-90"
            }`}>
              Bistrô
            </h1>
            <div className="absolute -inset-8 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent h-px animate-shimmer"></div>
          </div>
          
          {/* Elegant Subtitle */}
          <div className={`mb-8 transform transition-all duration-2000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}>
            <p className="text-3xl md:text-4xl font-light text-amber-700 dark:text-amber-300 tracking-[0.2em] uppercase mb-4">
              Restaurante
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent w-24"></div>
              <div className="relative">
                <Star className="h-5 w-5 text-amber-500 animate-spin-slow" />
                <div className="absolute inset-0 animate-ping">
                  <Star className="h-5 w-5 text-amber-400 opacity-75" />
                </div>
              </div>
              <div className="h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent w-24"></div>
            </div>
          </div>
          
          {/* Premium Description */}
          <p className={`text-2xl md:text-3xl mb-16 text-gray-700 max-w-4xl mx-auto leading-relaxed font-light transform transition-all duration-2000 delay-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}>
            Uma experiência gastronômica única que desperta todos os seus sentidos
          </p>
          
          {/* Interactive Buttons */}
          <div className={`flex flex-col sm:flex-row gap-8 justify-center mb-20 transform transition-all duration-2000 delay-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}>
            <button 
              onClick={() => {
                const gallerySection = document.getElementById('gallery');
                if (gallerySection) {
                  gallerySection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="group relative bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-600 hover:via-yellow-600 hover:to-amber-700 text-white px-12 py-6 rounded-2xl font-bold text-xl transition-all duration-700 transform hover:scale-110 shadow-2xl hover:shadow-amber-500/50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <div className="relative flex items-center justify-center space-x-3">
                <span>Sabores Nordestinos</span>
                <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </button>
            
            <button 
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="group relative border-2 border-amber-600 text-amber-700 hover:bg-amber-600 hover:text-white px-12 py-6 rounded-2xl font-bold text-xl transition-all duration-700 transform hover:scale-110 shadow-2xl hover:shadow-amber-500/50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-amber-600 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-700"></div>
              <div className="relative flex items-center justify-center space-x-3">
                <span>Entre em Contato</span>
                <Zap className="h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </button>
          </div>
          
          {/* Enhanced Social Links */}
          <div className={`flex justify-center mb-12 transform transition-all duration-2000 delay-1200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 via-yellow-400/20 to-amber-400/20 rounded-3xl blur-xl"></div>
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-amber-200">
                <SocialLinks size="lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Social Links */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50">
        <SocialLinks variant="floating" size="md" />
      </div>

      {/* Ambient Light Effect */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(245, 158, 11, 0.15) 0%, transparent 50%)`,
          opacity: isHovering ? 1 : 0
        }}
      />

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <div className="relative w-8 h-12 border-2 border-amber-600/80 dark:border-amber-400/80 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-2 h-4 bg-gradient-to-b from-amber-600 to-yellow-500 rounded-full mt-2 animate-pulse"></div>
          <div className="absolute -inset-2 border border-amber-400/30 rounded-full animate-ping"></div>
        </div>
      </div>
    </section>
  );
};

// Custom CSS animations
const customStyles = `
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes bounce-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.animate-shimmer { animation: shimmer 3s ease-in-out infinite; }
.animate-spin-slow { animation: spin-slow 8s linear infinite; }
.animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = customStyles;
  document.head.appendChild(styleSheet);
}
