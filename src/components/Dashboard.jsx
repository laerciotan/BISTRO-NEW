import { useState } from "react";
import { ChefHat, Edit3, Save, X, Printer, LogOut, Calendar, FileText, History, Menu, ArrowLeft, Home, Calculator } from "lucide-react";
import { ContractEditor } from "./ContractEditor";
import { ProposalSection } from "./ProposalSection";
import { FinancialSystem } from "./FinancialSystem";

export const Dashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('menu');
  const [isEditing, setIsEditing] = useState(false);
  const [editingCell, setEditingCell] = useState(null);
  const [savedMenus, setSavedMenus] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [showLogoSelector, setShowLogoSelector] = useState({ left: false, right: false });
  const [selectedLogos, setSelectedLogos] = useState({ left: null, right: null });
  const [unitName, setUnitName] = useState('');
  const [headerInfo, setHeaderInfo] = useState({
    title: 'UPA - LAGOA - CURADO',
    subtitle: 'MENU ALMOÇO - COLABORADOR',
    weekStart: '18/08/2025',
    weekEnd: '24/08/2025'
  });
  const [menuTitle, setMenuTitle] = useState('MENU ALMOÇO/MENU COLABORADOR E AS DATAS');

  // Logos disponíveis
  const partnerLogos = [
    {
      id: 'pmpe',
      name: 'CASA DE TRÂNSITO/HOTEL DE TRÂNSITO PMPE',
      logo: 'https://i.imgur.com/Ag4HvPj.jpg',
      description: 'Polícia Militar de Pernambuco'
    },
    {
      id: 'upa',
      name: 'UPA CURADO E LAGOA ENCANTADA',
      logo: 'https://i.imgur.com/aB98HMf.jpg',
      description: 'Unidades de Pronto Atendimento'
    },
    {
      id: 'contafis',
      name: 'CONTAFIS ESCRITÓRIO VIRTUAL',
      logo: 'https://i.imgur.com/Q26xmQ3.jpg',
      description: 'Serviços Contábeis e Fiscais'
    },
    {
      id: 'hospital',
      name: 'HOSPITAL BRITES DE ALBUQUERQUE',
      logo: 'https://i.imgur.com/c3fKZX0.jpg',
      description: 'Instituição Hospitalar'
    }
  ];

  const teamLogos = [
    {
      id: 'team1',
      name: 'Atendimento e Experiência',
      logo: 'https://i.imgur.com/XnYmUOu.jpg',
      description: 'Equipe de Atendimento'
    },
    {
      id: 'team2',
      name: 'Criação Culinária',
      logo: 'https://i.imgur.com/3SuAPGk.jpg',
      description: 'Equipe Culinária'
    },
    {
      id: 'team3',
      name: 'Representação e Parcerias',
      logo: 'https://i.imgur.com/4kj0kPt.jpg',
      description: 'Equipe de Parcerias'
    },
    {
      id: 'team4',
      name: 'Produção em Grande Escala',
      logo: 'https://i.imgur.com/6AmeCNg.jpg',
      description: 'Equipe de Produção'
    },
    {
      id: 'team5',
      name: 'Administração e Coordenação',
      logo: 'https://i.imgur.com/j8VsGGf.jpg',
      description: 'Equipe Administrativa'
    },
    {
      id: 'team6',
      name: 'Organização e Planejamento',
      logo: 'https://i.imgur.com/Qzebj7P.jpg',
      description: 'Equipe de Planejamento'
    }
  ];

  const defaultLogo = {
    id: 'bistro',
    name: 'Bistrô Restaurante',
    logo: 'https://i.imgur.com/T2tZ2R1.jpg',
    description: 'Logo Principal'
  };

  const allLogos = [defaultLogo, ...partnerLogos, ...teamLogos];

  const [menuData, setMenuData] = useState({
    days: [
      {
        day: "SEGUNDA",
        date: "19/08/2025",
        opcao1: "SURURU AO MOLHO DE COCO 50%",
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
        opcao1: "FILET A PARMEGIANA 50%",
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
        opcao3: "TOSCANA RECHEADA 20%",
        guarnicao: "BATATA A DORÉ",
        arroz: "ARROZ BRANCO",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA DE SOJA",
        salada1: "SALADA A BISTRO",
        salada2: "VINAGRETE",
        feijao: "FEIJÃO PRETO",
        sobremesa: "MOUSSE DE MARACUJÁ",
        suco: "GOIABA / REFRI"
      },
      {
        day: "QUINTA",
        date: "22/08/2025",
        opcao1: "BODE BISTRÔ 50%",
        opcao2: "FRANGO AO FORNO (1 coxa e 1 sobrecoxa) 30%",
        opcao3: "PANQUECA DE CARNE MOÍDA 30%",
        guarnicao: "MANDIOCA COZIDA",
        arroz: "ARROZ BRANCO",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA CROCANTE",
        salada1: "SALADA MISTA",
        salada2: "MIX DE FOLHAS",
        feijao: "FEIJÃO MULATO",
        sobremesa: "GELATINA",
        suco: "CAJÚ / REFRI"
      },
      {
        day: "SEXTA",
        date: "23/08/2025",
        opcao1: "FEIJOADA MODA BISTRÔ 50% (1 linguiça + 1 costeleta)",
        opcao2: "QUICHE MISTO 30%",
        opcao3: "QUICHE MISTO 30%",
        guarnicao: "PURÊ MISTO",
        arroz: "ARROZ COLORIDO",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA CUSCUZ",
        salada1: "SALADA MISTA",
        salada2: "MIX DE FOLHAS",
        feijao: "FEIJÃO PRETO",
        sobremesa: "ACEROLA/REFRI",
        suco: "ACEROLA/REFRI"
      },
      {
        day: "SÁBADO",
        date: "24/08/2025",
        opcao1: "RABADA BISTRÔ 50%",
        opcao2: "PANQUECA DE CARNE MOÍDA 30%",
        opcao3: "PANQUECA DE CARNE MOÍDA 30%",
        guarnicao: "PURÊ MISTO",
        arroz: "ARROZ COLORIDO",
        macarrao: "MACARRÃO ESPAGUETE",
        farinha: "FAROFA CUSCUZ",
        salada1: "SALADA MISTA",
        salada2: "MIX DE FOLHAS",
        feijao: "FEIJÃO PRETO",
        sobremesa: "ACEROLA/REFRI",
        suco: "ACEROLA/REFRI"
      },
      {
        day: "DOMINGO",
        date: "25/08/2025",
        opcao1: "FRANGO EM CUBOS 50%",
        opcao2: "SALADA DE LEGUMES PRETO COZIDO COM LEGUMES 30%",
        opcao3: "INTEGRAL",
        guarnicao: "INTEGRAL",
        arroz: "INTEGRAL",
        macarrao: "INTEGRAL",
        farinha: "INTEGRAL",
        salada1: "INTEGRAL",
        salada2: "INTEGRAL",
        feijao: "INTEGRAL",
        sobremesa: "INTEGRAL",
        suco: "INTEGRAL"
      }
    ]
  });

  const tabs = [
    { id: 'menu', name: 'Edição do Cardápio', icon: Menu },
    { id: 'contracts', name: 'Editor de Contratos', icon: FileText },
    { id: 'proposals', name: 'Editor de Propostas', icon: FileText },
    { id: 'financial', name: 'Sistema Financeiro', icon: Calculator },
    { id: 'history', name: 'Histórico de Cardápios', icon: History }
  ];

  const saveCurrentMenu = () => {
    const newMenu = {
      id: Date.now(),
      data: menuData,
      date: new Date().toLocaleDateString('pt-BR'),
      time: new Date().toLocaleTimeString('pt-BR')
    };
    setSavedMenus(prev => [newMenu, ...prev]);
  };

  const loadSavedMenu = (savedMenu) => {
    setMenuData(savedMenu.data);
    setActiveTab('menu');
  };

  const handlePrint = () => {
    window.print();
  };

  const EditableCell = ({ value, onSave, className = "" }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(value);

    const handleSave = () => {
      onSave(editValue);
      setIsEditing(false);
    };

    const handleCancel = () => {
      setEditValue(value);
      setIsEditing(false);
    };

    if (isEditing) {
      return (
        <div className="flex items-center space-x-1">
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="flex-1 px-1 py-0.5 text-xs border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') handleCancel();
            }}
            autoFocus
          />
          <button onClick={handleSave} className="p-0.5 text-green-600 hover:text-green-800">
            <Save className="h-3 w-3" />
          </button>
          <button onClick={handleCancel} className="p-0.5 text-red-600 hover:text-red-800">
            <X className="h-3 w-3" />
          </button>
        </div>
      );
    }

    return (
      <div className={`group cursor-pointer ${className}`} onClick={() => setIsEditing(true)}>
        <div className="flex items-center justify-center">
          <span>{value}</span>
          <Edit3 className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors font-medium"
                title="Voltar ao Site"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Voltar</span>
              </button>
              
              <div className="flex items-center space-x-3">
                <ChefHat className="h-8 w-8 text-amber-600" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Administrativo</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Sistema de Gerenciamento Completo</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {activeTab === 'menu' && (
                <>
                  <button
                    onClick={saveCurrentMenu}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-medium shadow-sm"
                  >
                    <Save className="h-4 w-4" />
                    <span className="hidden md:inline">Salvar</span>
                  </button>
                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium shadow-sm"
                  >
                    <Printer className="h-4 w-4" />
                    <span className="hidden md:inline">Imprimir</span>
                  </button>
                </>
              )}
              
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
              
              <button
                onClick={() => window.location.href = '/'}
                className="flex items-center gap-2 px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors font-medium shadow-sm"
                title="Ir para o Site Principal"
              >
                <Home className="h-4 w-4" />
                <span className="hidden lg:inline">Site</span>
              </button>
              
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium shadow-sm"
                title="Fazer Logout"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden lg:inline">Sair</span>
              </button>
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <div className="border-t border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.name}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4">
        {activeTab === 'contracts' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <ContractEditor />
          </div>
        )}

        {activeTab === 'proposals' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <ProposalSection />
          </div>
        )}

        {activeTab === 'financial' && (
          <div className="bg-gray-50">
            <FinancialSystem />
          </div>
        )}

        {activeTab === 'history' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Histórico de Cardápios</h2>
            {savedMenus.length === 0 ? (
              <div className="text-center py-12">
                <History className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-lg">Nenhum cardápio salvo ainda</p>
                <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">Salve um cardápio na aba de edição para vê-lo aqui</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {savedMenus.map((savedMenu) => (
                  <div key={savedMenu.id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{savedMenu.data.header.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{savedMenu.data.header.subtitle}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Salvo em: {savedMenu.date} às {savedMenu.time}</p>
                      </div>
                      <button
                        onClick={() => loadSavedMenu(savedMenu)}
                        className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                      >
                        Carregar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="bg-white shadow-2xl print:shadow-none print-menu">
            {/* Header da Tabela - Informações Editáveis */}
            <div className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 border-2 border-gray-800 shadow-xl">
              
              {/* Seção das Logos */}
              <div className="flex items-stretch justify-between">
                {/* Logo Esquerda - Selecionável */}
                <div className="w-40 h-32 bg-gradient-to-br from-amber-700 to-amber-900 border-r-2 border-gray-800 flex items-center justify-center relative group shadow-inner">
                  <div 
                    className="w-28 h-28 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl bg-white/10 backdrop-blur-sm border border-white/20"
                    onClick={() => setShowLogoSelector(prev => ({ ...prev, left: !prev.left }))}
                  >
                    {selectedLogos.left ? (
                      <img 
                        src={selectedLogos.left.logo} 
                        alt={selectedLogos.left.name}
                        className="w-full h-full object-cover rounded-full border-3 border-white shadow-lg"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-amber-600 rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-white font-bold text-2xl">B</span>
                      </div>
                    )}
                    <div className="w-full h-full bg-amber-600 rounded-full flex items-center justify-center shadow-lg" style={{display: 'none'}}>
                      <span className="text-white font-bold text-2xl">B</span>
                    </div>
                  </div>
                 
                  {/* Dropdown de seleção */}
                  {showLogoSelector.left && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-white border-2 border-black rounded-lg shadow-2xl z-50 max-h-80 overflow-y-auto">
                      <div className="p-2">
                        <h4 className="text-xs font-bold text-gray-800 mb-2 px-2">Selecionar Logo:</h4>
                        {allLogos.map((logo) => (
                          <div 
                            key={logo.id}
                            className="flex items-center p-2 hover:bg-gray-100 cursor-pointer rounded transition-colors"
                            onClick={() => {
                              setSelectedLogos(prev => ({ ...prev, left: logo }));
                              setShowLogoSelector(prev => ({ ...prev, left: false }));
                            }}
                          >
                            <img 
                              src={logo.logo} 
                              alt={logo.name}
                              className="w-10 h-10 object-cover rounded border mr-3"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                              }}
                            />
                            <div className="w-10 h-10 bg-amber-600 rounded flex items-center justify-center mr-3" style={{display: 'none'}}>
                              <span className="text-white font-bold text-xs">B</span>
                            </div>
                            <div className="flex-1">
                              <div className="text-xs font-semibold text-gray-800 truncate">{logo.name}</div>
                              <div className="text-xs text-gray-500 truncate">{logo.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              
                {/* Área Central - Informações Editáveis do Cabeçalho */}
                  <div className="flex-1 flex flex-col items-center justify-center py-2 space-y-1 min-w-0 px-2">
                    <input
                      type="text"
                      value={headerInfo.title}
                      onChange={(e) => setHeaderInfo(prev => ({ ...prev, title: e.target.value }))}
                      className="text-lg font-bold text-gray-800 text-center leading-tight bg-transparent border-none outline-none focus:bg-gray-100 rounded px-2 py-1 transition-all duration-200 w-full max-w-md"
                      placeholder="Título principal"
                    />
                    <input
                      type="text"
                      value={headerInfo.subtitle}
                      onChange={(e) => setHeaderInfo(prev => ({ ...prev, subtitle: e.target.value }))}
                      className="text-base font-semibold text-gray-700 text-center bg-transparent border-none outline-none focus:bg-gray-100 rounded px-2 py-1 transition-all duration-200 w-full max-w-sm"
                      placeholder="Subtítulo"
                    />
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={headerInfo.weekStart}
                        onChange={(e) => setHeaderInfo(prev => ({ ...prev, weekStart: e.target.value }))}
                        className="text-sm text-gray-600 text-center bg-transparent border-none outline-none focus:bg-gray-100 rounded px-2 py-1 transition-all duration-200 w-28"
                        placeholder="Data início"
                      />
                      <span className="text-sm text-gray-600">-</span>
                      <input
                        type="text"
                        value={headerInfo.weekEnd}
                        onChange={(e) => setHeaderInfo(prev => ({ ...prev, weekEnd: e.target.value }))}
                        className="text-sm text-gray-600 text-center bg-transparent border-none outline-none focus:bg-gray-100 rounded px-2 py-1 transition-all duration-200 w-28"
                        placeholder="Data fim"
                      />
                    </div>
                  </div>
                
                {/* Logo Direita - Selecionável */}
                <div className="w-40 h-32 bg-gradient-to-bl from-blue-500 to-blue-700 border-l-2 border-gray-800 flex items-center justify-center relative group shadow-inner">
                  <div 
                    className="w-28 h-28 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl bg-white/10 backdrop-blur-sm border border-white/20"
                    onClick={() => setShowLogoSelector(prev => ({ ...prev, right: !prev.right }))}
                  >
                    {selectedLogos.right ? (
                      <img 
                        src={selectedLogos.right.logo} 
                        alt={selectedLogos.right.name}
                        className="w-full h-full object-cover rounded-full border-3 border-white shadow-lg"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : (
                      <div className="text-white font-bold text-lg text-center">
                        <div>UPA</div>
                        <div>24h</div>
                      </div>
                    )}
                    <div className="text-white font-bold text-lg text-center" style={{display: 'none'}}>
                      <div>UPA</div>
                      <div>24h</div>
                    </div>
                  </div>
               
                  {/* Dropdown de seleção */}
                  {showLogoSelector.right && (
                    <div className="absolute top-full right-0 mt-2 w-64 bg-white border-2 border-black rounded-lg shadow-2xl z-50 max-h-80 overflow-y-auto">
                      <div className="p-2">
                        <h4 className="text-xs font-bold text-gray-800 mb-2 px-2">Selecionar Logo:</h4>
                        {allLogos.map((logo) => (
                          <div 
                            key={logo.id}
                            className="flex items-center p-2 hover:bg-gray-100 cursor-pointer rounded transition-colors"
                            onClick={() => {
                              setSelectedLogos(prev => ({ ...prev, right: logo }));
                              setShowLogoSelector(prev => ({ ...prev, right: false }));
                            }}
                          >
                            <img 
                              src={logo.logo} 
                              alt={logo.name}
                              className="w-10 h-10 object-cover rounded border mr-3"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                              }}
                            />
                            <div className="w-10 h-10 bg-amber-600 rounded flex items-center justify-center mr-3" style={{display: 'none'}}>
                              <span className="text-white font-bold text-xs">B</span>
                            </div>
                            <div className="flex-1">
                              <div className="text-xs font-semibold text-gray-800 truncate">{logo.name}</div>
                              <div className="text-xs text-gray-500 truncate">{logo.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tabela do Cardápio */}
            <table className="w-full border-collapse border-2 border-black text-center dashboard-table">
              <thead>
                <tr className="bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 border-2 border-black relative">
                  <th className="border-2 border-black p-3 text-sm font-black text-black tracking-wider relative">
                    <div className="relative z-10">DATA</div>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10"></div>
                  </th>
                  <th className="border-2 border-black p-3 text-sm font-black text-black tracking-wider relative">
                    <div className="relative z-10">SEGUNDA</div>
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-orange-600/10"></div>
                  </th>
                  <th className="border-2 border-black p-3 text-sm font-black text-black tracking-wider relative">
                    <div className="relative z-10">TERÇA</div>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10"></div>
                  </th>
                  <th className="border-2 border-black p-3 text-sm font-black text-black tracking-wider relative">
                    <div className="relative z-10">QUARTA</div>
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-orange-600/10"></div>
                  </th>
                  <th className="border-2 border-black p-3 text-sm font-black text-black tracking-wider relative">
                    <div className="relative z-10">QUINTA</div>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10"></div>
                  </th>
                  <th className="border-2 border-black p-3 text-sm font-black text-black tracking-wider relative">
                    <div className="relative z-10">SEXTA</div>
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-orange-600/10"></div>
                  </th>
                  <th className="border-2 border-black p-3 text-sm font-black text-black tracking-wider relative">
                    <div className="relative z-10">SÁBADO</div>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10"></div>
                  </th>
                  <th className="border-2 border-black p-3 text-sm font-black text-black tracking-wider relative">
                    <div className="relative z-10">DOMINGO</div>
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-orange-600/10"></div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* Datas */}
                <tr>
                  <td className="bg-green-400 border-2 border-black p-2 text-xs font-bold text-black">DATAS</td>
                  {menuData.days.map((day, index) => (
                    <td key={index} className="bg-white border-2 border-black p-1">
                      <EditableCell
                        value={day.date}
                        onSave={(newValue) => {
                          const newDays = [...menuData.days];
                          newDays[index].date = newValue;
                          setMenuData({ ...menuData, days: newDays });
                        }}
                      />
                    </td>
                  ))}
                </tr>

                {/* Opções 1, 2, 3 */}
                {['opcao1', 'opcao2', 'opcao3'].map((opcao, opcaoIndex) => (
                  <tr key={opcao}>
                    <td className="bg-green-400 border-2 border-black p-2 text-xs font-bold text-black">
                      OPÇÃO {opcaoIndex + 1}
                    </td>
                    {menuData.days.map((day, dayIndex) => (
                      <td key={dayIndex} className={`border-2 border-black p-1 ${
                        opcao === 'opcao3' && day[opcao].includes('TOSCANA') ? 'bg-red-200' : 'bg-white'
                      }`}>
                        <EditableCell
                          value={day[opcao]}
                          onSave={(newValue) => {
                            const newDays = [...menuData.days];
                            newDays[dayIndex][opcao] = newValue;
                            setMenuData({ ...menuData, days: newDays });
                          }}
                        />
                      </td>
                    ))}
                  </tr>
                ))}

                {/* Outras linhas do cardápio */}
                {[
                  { key: 'guarnicao', label: 'GUARNIÇÃO', bg: 'bg-yellow-300' },
                  { key: 'arroz', label: 'ARROZ', bg: 'bg-green-300' },
                  { key: 'macarrao', label: 'MACARRÃO', bg: 'bg-green-300' },
                  { key: 'farinha', label: 'FARINHA', bg: 'bg-green-300' },
                  { key: 'salada1', label: 'SALADA', bg: 'bg-green-300' },
                  { key: 'feijao', label: 'FEIJÃO', bg: 'bg-red-300' },
                  { key: 'sobremesa', label: 'SOBREMESA', bg: 'bg-red-300' },
                  { key: 'suco', label: 'SUCO', bg: 'bg-green-400' }
                ].map((item) => (
                  <tr key={item.key}>
                    <td className={`${item.bg} border-2 border-black p-2 text-xs font-bold text-black`}>
                      {item.label}
                    </td>
                    {menuData.days.map((day, dayIndex) => (
                      <td key={dayIndex} className="bg-white border-2 border-black p-1">
                        <EditableCell
                          value={day[item.key]}
                          onSave={(newValue) => {
                            const newDays = [...menuData.days];
                            newDays[dayIndex][item.key] = newValue;
                            setMenuData({ ...menuData, days: newDays });
                          }}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Estilos de impressão otimizados */}
      <style>{`
        @media print {
          @page {
            size: A4 landscape;
            margin: 0.2cm;
          }
          
          body * {
            visibility: hidden;
          }
          
          .print-menu, .print-menu * {
            visibility: visible;
          }
          
          .print-menu {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: white;
            transform: scale(1.0);
            transform-origin: top left;
            font-family: Arial, sans-serif;
          }
          
          .print\:hidden {
            display: none !important;
          }
          
          .print\:shadow-none {
            box-shadow: none !important;
          }
          
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          
          /* Cabeçalho otimizado */
          .print-menu .bg-gradient-to-r {
            height: auto !important;
            min-height: 80px !important;
          }
          
          .print-menu .w-40 {
            width: 120px !important;
            min-width: 120px !important;
          }
          
          .print-menu .h-32 {
            height: 80px !important;
            min-height: 80px !important;
          }
          
          /* Inputs do cabeçalho */
          .print-menu input {
            background: transparent !important;
            border: none !important;
            font-weight: bold !important;
            text-align: center !important;
            width: auto !important;
            min-width: auto !important;
            max-width: none !important;
          }
          
          /* Tabela otimizada */
          .print-menu table {
            width: 100% !important;
            margin: 0 !important;
            border-collapse: collapse !important;
            font-size: 9px !important;
          }
          
          .print-menu th {
            font-size: 10px !important;
            padding: 3px 4px !important;
            line-height: 1.3 !important;
            font-weight: bold !important;
            text-align: center !important;
          }
          
          .print-menu td {
            font-size: 10px !important;
            padding: 3px 4px !important;
            line-height: 1.3 !important;
            text-align: center !important;
            vertical-align: middle !important;
            word-wrap: break-word !important;
            overflow-wrap: break-word !important;
          }
          
          .print-menu .bg-green-400 {
            background-color: #4ade80 !important;
          }
          
          .print-menu .border-2 {
            border-width: 1px !important;
          }
          
          .print-menu .border-black {
            border-color: #000000 !important;
          }
          
          /* Quebras de página */
          table {
            page-break-inside: avoid;
          }
          
          tr {
            page-break-inside: avoid;
          }
        }
        
        @media screen {
          .dashboard-table {
            font-size: 13px;
          }
          
          .dashboard-table td {
            padding: 5px 7px;
            font-size: 12px;
            word-wrap: break-word;
            overflow-wrap: break-word;
          }
          
          .dashboard-table th {
            padding: 5px 7px;
            font-size: 11px;
          }
        }
      `}</style>
    </div>
  );
};