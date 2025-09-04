import { useState, useCallback, useMemo } from "react";
import { Eye, EyeOff, Mail, Lock, Loader2, AlertCircle, CheckCircle, ChefHat, ArrowLeft } from "lucide-react";

export const LoginPage = ({ onClose, onLoginSuccess }) => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({ email: false, password: false });

  const validateEmail = useCallback((email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    
    const newFieldErrors = {
      email: !credentials.email || !validateEmail(credentials.email),
      password: !credentials.password || credentials.password.length < 6
    };
    
    setFieldErrors(newFieldErrors);
    
    if (newFieldErrors.email || newFieldErrors.password) {
      setError("Por favor, preencha todos os campos corretamente");
      return;
    }

    setIsLoading(true);

    // Simular autenticação
    setTimeout(() => {
      if (credentials.email === "admin@bistro.com" && credentials.password === "bistro2024") {
        setSuccess("Login realizado com sucesso!");
        setTimeout(() => {
          onLoginSuccess();
        }, 1000);
      } else {
        setError("Email ou senha incorretos. Tente novamente.");
      }
      setIsLoading(false);
    }, 1500);
  }, [credentials.email, credentials.password, validateEmail, onLoginSuccess]);

  const handleInputChange = useCallback((field, value) => {
    setCredentials(prev => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors(prev => ({ ...prev, [field]: false }));
    }
    if (error) setError("");
    if (success) setSuccess("");
  }, [fieldErrors, error, success]);

  const togglePassword = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);



  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4 z-50"
      style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=3840&h=2160&fit=crop&crop=center&q=90)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >

      
      <div className="relative bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
        {/* Header */}
        <div className="relative p-4 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-gray-600 dark:text-gray-400" />
          </button>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <img 
                 src="https://i.imgur.com/T2tZ2R1.jpg" 
                 alt="Bistrô Logo" 
                 className="h-20 w-20 object-contain rounded-lg shadow-lg border-2 border-amber-200"
                 onError={(e) => {
                   e.target.style.display = 'none';
                   e.target.nextSibling.style.display = 'block';
                 }}
               />
               <ChefHat className="h-20 w-20 text-amber-600" style={{display: 'none'}} />
              <div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  Bistrô Admin
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Acesso ao painel administrativo
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="p-4">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Campo de Email */}
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 transition-colors ${
                  fieldErrors.email ? 'text-red-400' : 'text-amber-500'
                }`} />
                <input
                  type="email"
                  value={credentials.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition-all duration-200 font-medium focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                    fieldErrors.email 
                      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200' 
                      : 'border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 hover:border-amber-300'
                  }`}
                  placeholder="Digite seu email"
                  disabled={isLoading}
                  autoComplete="email"
                />
              </div>
              {fieldErrors.email && (
                <p className="text-red-500 text-sm mt-2 flex items-center gap-2 font-medium">
                  <AlertCircle className="h-4 w-4" />
                  Por favor, digite um endereço de email válido
                </p>
              )}
            </div>

            {/* Campo de Senha */}
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Senha
              </label>
              <div className="relative">
                <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 transition-colors ${
                  fieldErrors.password ? 'text-red-400' : 'text-amber-500'
                }`} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={credentials.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`w-full pl-10 pr-12 py-3 border-2 rounded-lg transition-all duration-200 font-medium focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                    fieldErrors.password 
                      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200' 
                      : 'border-gray-200 dark:border-gray-600 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 hover:border-amber-300'
                  }`}
                  placeholder="Digite sua senha"
                  disabled={isLoading}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={togglePassword}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-500 hover:text-amber-700 transition-colors p-1 rounded focus:outline-none focus:ring-2 focus:ring-amber-200"
                  disabled={isLoading}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="text-red-500 text-sm mt-2 flex items-center gap-2 font-medium">
                  <AlertCircle className="h-4 w-4" />
                  A senha deve ter pelo menos 6 caracteres
                </p>
              )}
            </div>



            {/* Mensagens de Erro/Sucesso */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg flex items-center gap-3">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm font-bold">{error}</span>
              </div>
            )}
            
            {success && (
              <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 px-4 py-3 rounded-lg flex items-center gap-3">
                <CheckCircle className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm font-bold">{success}</span>
              </div>
            )}

            {/* Botão de Envio */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-bold text-white transition-all duration-200 flex items-center justify-center gap-2 ${
                isLoading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 focus:ring-4 focus:ring-amber-200 shadow-lg hover:shadow-xl hover:scale-105'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Entrando...
                </>
              ) : (
                'Entrar'
              )}
            </button>
          </form>
          
          {/* Credenciais de Teste */}
          <div className="mt-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
            <p className="text-xs font-bold text-amber-800 dark:text-amber-400 mb-1">
              🔐 Teste: admin@bistro.com / bistro2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};