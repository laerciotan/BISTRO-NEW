import { useState, useEffect } from "react";
import { 
  FileText, Plus, Search, Filter, Download, Edit3, Trash2, Eye, Users,
  Calendar, DollarSign, TrendingUp, TrendingDown, BarChart3, PieChart,
  Receipt, Building, ShoppingCart, Zap, Car, AlertCircle, CreditCard,
  CheckCircle, Clock, X, Save, Calculator, Target, RefreshCw, Wallet,
  BanknoteIcon, PiggyBank, Home, UserCheck, Smartphone, FileBarChart
} from "lucide-react";

export const FinancialSystem = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeSubTab, setActiveSubTab] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  
  // Estados para modais
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  
  // Formulários unificados
  const [formData, setFormData] = useState({});
  
  // Dados das Notas Fiscais
  const [notasFiscais, setNotasFiscais] = useState([
    {
      id: 1,
      numero: '000123',
      tipo: 'entrada',
      fornecedor: 'Distribuidora ABC Ltda',
      cnpj: '12.345.678/0001-90',
      dataEmissao: '2024-01-15',
      dataVencimento: '2024-02-15',
      valor: 2850.00,
      categoria: 'ingredientes',
      descricao: 'Compra de ingredientes',
      status: 'pendente',
      observacoes: 'Entrega programada'
    },
    {
      id: 2,
      numero: '000456',
      tipo: 'saida',
      cliente: 'Evento Corporativo XYZ',
      dataEmissao: '2024-01-20',
      valor: 4200.00,
      categoria: 'servicos',
      descricao: 'Catering evento corporativo',
      status: 'pago',
      observacoes: 'Pagamento via PIX'
    }
  ]);
  
  // Dados de Vales
  const [vales, setVales] = useState([
    {
      id: 1,
      funcionario: 'João Silva',
      valor: 150.00,
      motivo: 'Vale alimentação',
      dataSolicitacao: '2024-01-18',
      status: 'aprovado',
      observacoes: 'Aprovado pela gerência'
    },
    {
      id: 2,
      funcionario: 'Maria Santos',
      valor: 200.00,
      motivo: 'Adiantamento salarial',
      dataSolicitacao: '2024-01-19',
      status: 'pendente',
      observacoes: 'Aguardando aprovação'
    }
  ]);
  
  // Dados de Pagamentos
  const [pagamentos, setPagamentos] = useState([
    {
      id: 1,
      funcionario: 'João Silva',
      cargo: 'Cozinheiro',
      salario: 2500.00,
      semana: '15-21/01/2024',
      valorSemanal: 625.00,
      descontos: 50.00,
      valorLiquido: 575.00,
      status: 'pago',
      dataPagamento: '2024-01-21'
    },
    {
      id: 2,
      funcionario: 'Maria Santos',
      cargo: 'Garçonete',
      salario: 1800.00,
      semana: '15-21/01/2024',
      valorSemanal: 450.00,
      descontos: 0.00,
      valorLiquido: 450.00,
      status: 'pendente',
      dataPagamento: null
    }
  ]);
  
  // Dados de PIX dos Funcionários
  const [pixFuncionarios, setPixFuncionarios] = useState([
    {
      id: 1,
      funcionario: 'João Silva',
      cargo: 'Cozinheiro',
      chavePix: 'joao.silva@email.com',
      tipoChave: 'email',
      banco: 'Banco do Brasil',
      ativo: true,
      dataCadastro: '2024-01-10'
    },
    {
      id: 2,
      funcionario: 'Maria Santos',
      cargo: 'Garçonete',
      chavePix: '(11) 99999-9999',
      tipoChave: 'telefone',
      banco: 'Caixa Econômica',
      ativo: true,
      dataCadastro: '2024-01-12'
    }
  ]);
  
  // Dados de Contas Fixas
  const [contasFixas, setContasFixas] = useState([
    {
      id: 1,
      nome: 'Aluguel do Restaurante',
      categoria: 'infraestrutura',
      valor: 3500.00,
      vencimento: 10,
      fornecedor: 'Imobiliária Central',
      status: 'ativo',
      proximoVencimento: '2024-02-10',
      observacoes: 'Pagamento até dia 10'
    },
    {
      id: 2,
      nome: 'Energia Elétrica',
      categoria: 'utilidades',
      valor: 850.00,
      vencimento: 15,
      fornecedor: 'Companhia Elétrica',
      status: 'ativo',
      proximoVencimento: '2024-02-15',
      observacoes: 'Conta com variação mensal'
    },
    {
      id: 3,
      nome: 'Internet e Telefone',
      categoria: 'comunicacao',
      valor: 180.00,
      vencimento: 5,
      fornecedor: 'Telecom Plus',
      status: 'ativo',
      proximoVencimento: '2024-02-05',
      observacoes: 'Plano empresarial'
    }
  ]);
  
  // Categorias
  const categorias = {
    notasFiscais: [
      { id: 'ingredientes', name: 'Ingredientes', icon: ShoppingCart, color: 'green' },
      { id: 'equipamentos', name: 'Equipamentos', icon: Zap, color: 'blue' },
      { id: 'servicos', name: 'Serviços', icon: Users, color: 'purple' },
      { id: 'marketing', name: 'Marketing', icon: TrendingUp, color: 'pink' },
      { id: 'outros', name: 'Outros', icon: Receipt, color: 'gray' }
    ],
    contasFixas: [
      { id: 'infraestrutura', name: 'Infraestrutura', icon: Building, color: 'blue' },
      { id: 'utilidades', name: 'Utilidades', icon: Zap, color: 'yellow' },
      { id: 'comunicacao', name: 'Comunicação', icon: Smartphone, color: 'green' },
      { id: 'seguros', name: 'Seguros', icon: CheckCircle, color: 'purple' },
      { id: 'outros', name: 'Outros', icon: Receipt, color: 'gray' }
    ]
  };
  
  // Tabs principais do sistema
  const mainTabs = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'notas-fiscais', name: 'Notas Fiscais', icon: FileText },
    { id: 'gestao-valores', name: 'Gestão de Valores', icon: Wallet },
    { id: 'contas-fixas', name: 'Contas Fixas', icon: Home }
  ];
  
  // Sub-tabs para Gestão de Valores
  const gestaoValoresSubTabs = [
    { id: 'vales', name: 'Vales', icon: CreditCard },
    { id: 'pagamentos', name: 'Pagamentos', icon: DollarSign },
    { id: 'pix-funcionarios', name: 'PIX Funcionários', icon: Smartphone }
  ];
  
  // Cálculos do Dashboard
  const calculateDashboardStats = () => {
    const totalEntradas = notasFiscais.filter(nf => nf.tipo === 'entrada').reduce((sum, nf) => sum + nf.valor, 0);
    const totalSaidas = notasFiscais.filter(nf => nf.tipo === 'saida').reduce((sum, nf) => sum + nf.valor, 0);
    const totalVales = vales.filter(v => v.status === 'aprovado').reduce((sum, v) => sum + v.valor, 0);
    const totalPagamentos = pagamentos.filter(p => p.status === 'pago').reduce((sum, p) => sum + p.valorLiquido, 0);
    const totalContasFixas = contasFixas.filter(c => c.status === 'ativo').reduce((sum, c) => sum + c.valor, 0);
    
    return {
      totalEntradas,
      totalSaidas,
      saldoLiquido: totalEntradas - totalSaidas,
      totalVales,
      totalPagamentos,
      totalContasFixas,
      gastosTotais: totalSaidas + totalVales + totalPagamentos + totalContasFixas
    };
  };
  
  const dashboardStats = calculateDashboardStats();
  
  // Funções de manipulação de dados
  const handleOpenModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item || {});
    setShowModal(true);
  };
  
  const handleSaveItem = () => {
    const newItem = {
      ...formData,
      id: editingItem ? editingItem.id : Date.now(),
      ...(modalType.includes('nota') && { dataEmissao: formData.dataEmissao || new Date().toISOString().split('T')[0] }),
      ...(modalType.includes('vale') && { dataSolicitacao: formData.dataSolicitacao || new Date().toISOString().split('T')[0] }),
      ...(modalType.includes('pix') && { dataCadastro: formData.dataCadastro || new Date().toISOString().split('T')[0] })
    };
    
    switch (modalType) {
      case 'nota-fiscal':
        if (editingItem) {
          setNotasFiscais(prev => prev.map(item => item.id === editingItem.id ? newItem : item));
        } else {
          setNotasFiscais(prev => [newItem, ...prev]);
        }
        break;
      case 'vale':
        if (editingItem) {
          setVales(prev => prev.map(item => item.id === editingItem.id ? newItem : item));
        } else {
          setVales(prev => [newItem, ...prev]);
        }
        break;
      case 'pagamento':
        if (editingItem) {
          setPagamentos(prev => prev.map(item => item.id === editingItem.id ? newItem : item));
        } else {
          setPagamentos(prev => [newItem, ...prev]);
        }
        break;
      case 'pix-funcionario':
        if (editingItem) {
          setPixFuncionarios(prev => prev.map(item => item.id === editingItem.id ? newItem : item));
        } else {
          setPixFuncionarios(prev => [newItem, ...prev]);
        }
        break;
      case 'conta-fixa':
        if (editingItem) {
          setContasFixas(prev => prev.map(item => item.id === editingItem.id ? newItem : item));
        } else {
          setContasFixas(prev => [newItem, ...prev]);
        }
        break;
    }
    
    setShowModal(false);
    setFormData({});
    setEditingItem(null);
  };
  
  const handleDeleteItem = (type, id) => {
    if (!confirm('Tem certeza que deseja excluir este item?')) return;
    
    switch (type) {
      case 'nota-fiscal':
        setNotasFiscais(prev => prev.filter(item => item.id !== id));
        break;
      case 'vale':
        setVales(prev => prev.filter(item => item.id !== id));
        break;
      case 'pagamento':
        setPagamentos(prev => prev.filter(item => item.id !== id));
        break;
      case 'pix-funcionario':
        setPixFuncionarios(prev => prev.filter(item => item.id !== id));
        break;
      case 'conta-fixa':
        setContasFixas(prev => prev.filter(item => item.id !== id));
        break;
    }
  };
  
  // Componente de Card de Estatística
  const StatCard = ({ title, value, subtitle, icon: Icon, color, trend, isMonetary = true }) => (
    <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100 hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-xl font-bold text-gray-900 mb-1">
            {isMonetary ? `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : value}
          </p>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
          {trend && (
            <div className={`flex items-center mt-1 text-xs ${
              trend.type === 'positive' ? 'text-green-600' : 'text-red-600'
            }`}>
              {trend.type === 'positive' ? 
                <TrendingUp className="h-3 w-3 mr-1" /> : 
                <TrendingDown className="h-3 w-3 mr-1" />
              }
              {trend.value}
            </div>
          )}
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          color === 'green' ? 'bg-green-100 text-green-600' :
          color === 'blue' ? 'bg-blue-100 text-blue-600' :
          color === 'red' ? 'bg-red-100 text-red-600' :
          color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
          color === 'purple' ? 'bg-purple-100 text-purple-600' :
          'bg-gray-100 text-gray-600'
        }`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
  
  // Renderização do Dashboard
  const renderDashboard = () => (
    <div className="space-y-4">
      {/* KPIs Principais */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          title="Receitas"
          value={dashboardStats.totalEntradas}
          subtitle="Entradas do mês"
          icon={TrendingUp}
          color="green"
        />
        <StatCard
          title="Despesas"
          value={dashboardStats.gastosTotais}
          subtitle="Gastos totais"
          icon={TrendingDown}
          color="red"
        />
        <StatCard
          title="Saldo Líquido"
          value={dashboardStats.saldoLiquido}
          subtitle="Resultado do período"
          icon={BarChart3}
          color={dashboardStats.saldoLiquido >= 0 ? 'green' : 'red'}
        />
        <StatCard
          title="Contas Fixas"
          value={dashboardStats.totalContasFixas}
          subtitle="Mensais"
          icon={Home}
          color="blue"
        />
      </div>
      
      {/* Resumo por Categoria */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <PieChart className="h-5 w-5 mr-2 text-blue-600" />
            Distribuição de Gastos
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-red-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Notas Fiscais</span>
              <span className="text-sm font-bold text-red-600">
                R$ {dashboardStats.totalSaidas.toLocaleString('pt-BR')}
              </span>
            </div>
            <div className="flex justify-between items-center p-2 bg-yellow-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Vales</span>
              <span className="text-sm font-bold text-yellow-600">
                R$ {dashboardStats.totalVales.toLocaleString('pt-BR')}
              </span>
            </div>
            <div className="flex justify-between items-center p-2 bg-blue-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Pagamentos</span>
              <span className="text-sm font-bold text-blue-600">
                R$ {dashboardStats.totalPagamentos.toLocaleString('pt-BR')}
              </span>
            </div>
            <div className="flex justify-between items-center p-2 bg-purple-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Contas Fixas</span>
              <span className="text-sm font-bold text-purple-600">
                R$ {dashboardStats.totalContasFixas.toLocaleString('pt-BR')}
              </span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <FileBarChart className="h-5 w-5 mr-2 text-green-600" />
              Integração Power BI
            </h3>
            <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm flex items-center gap-1">
              <Download className="h-3 w-3" />
              Exportar
            </button>
          </div>
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
            <p className="text-sm text-gray-600 mb-2">Relatórios automáticos disponíveis</p>
            <p className="text-xs text-gray-500">Dados sincronizados em tempo real</p>
          </div>
        </div>
      </div>
    </div>
  );
  
  // Renderização das Notas Fiscais
  const renderNotasFiscais = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-lg p-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <h2 className="text-xl font-bold text-gray-900">Notas Fiscais</h2>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-sm w-full sm:w-48"
              />
            </div>
            <button
              onClick={() => handleOpenModal('nota-fiscal')}
              className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm whitespace-nowrap"
            >
              <Plus className="h-4 w-4" />
              Nova NF
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-amber-50 to-yellow-50">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Número</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Tipo</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Fornecedor/Cliente</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Valor</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Ações</th>
              </tr>
            </thead>
            <tbody>
              {notasFiscais.filter(nf => 
                nf.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (nf.fornecedor && nf.fornecedor.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (nf.cliente && nf.cliente.toLowerCase().includes(searchTerm.toLowerCase()))
              ).map((nf) => (
                <tr key={nf.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="text-sm font-medium text-gray-900">NF {nf.numero}</div>
                    <div className="text-xs text-gray-500">{new Date(nf.dataEmissao).toLocaleDateString('pt-BR')}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      nf.tipo === 'entrada' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {nf.tipo === 'entrada' ? 'Entrada' : 'Saída'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-sm text-gray-900">{nf.fornecedor || nf.cliente}</div>
                    <div className="text-xs text-gray-500">{nf.descricao}</div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-sm font-semibold text-gray-900">
                      R$ {nf.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      nf.status === 'pago' ? 'bg-green-100 text-green-800' :
                      nf.status === 'vencido' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {nf.status === 'pago' ? 'Pago' : nf.status === 'vencido' ? 'Vencido' : 'Pendente'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <button
                        onClick={() => handleOpenModal('nota-fiscal', nf)}
                        className="text-blue-600 hover:text-blue-700 p-1"
                        title="Editar"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem('nota-fiscal', nf.id)}
                        className="text-red-600 hover:text-red-700 p-1"
                        title="Excluir"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
  
  // Renderização da Gestão de Valores
  const renderGestaoValores = () => {
    const currentSubTab = activeSubTab || 'vales';
    
    return (
      <div className="space-y-4">
        {/* Sub-navegação */}
        <div className="bg-white rounded-xl shadow-lg p-1">
          <nav className="flex space-x-1">
            {gestaoValoresSubTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors flex-1 justify-center ${
                    currentSubTab === tab.id
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white'
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>
        
        {/* Conteúdo das sub-abas */}
        {currentSubTab === 'vales' && renderVales()}
        {currentSubTab === 'pagamentos' && renderPagamentos()}
        {currentSubTab === 'pix-funcionarios' && renderPixFuncionarios()}
      </div>
    );
  };
  
  // Renderização dos Vales
  const renderVales = () => (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Solicitações de Vale</h3>
        <button
          onClick={() => handleOpenModal('vale')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
        >
          <Plus className="h-4 w-4" />
          Novo Vale
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Funcionário</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Valor</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Motivo</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Status</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Ações</th>
            </tr>
          </thead>
          <tbody>
            {vales.map((vale) => (
              <tr key={vale.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">
                  <div className="text-sm font-medium text-gray-900">{vale.funcionario}</div>
                  <div className="text-xs text-gray-500">{new Date(vale.dataSolicitacao).toLocaleDateString('pt-BR')}</div>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="text-sm font-semibold text-gray-900">
                    R$ {vale.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="text-sm text-gray-900">{vale.motivo}</div>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    vale.status === 'aprovado' ? 'bg-green-100 text-green-800' :
                    vale.status === 'rejeitado' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {vale.status === 'aprovado' ? 'Aprovado' : vale.status === 'rejeitado' ? 'Rejeitado' : 'Pendente'}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <button
                      onClick={() => handleOpenModal('vale', vale)}
                      className="text-blue-600 hover:text-blue-700 p-1"
                      title="Editar"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteItem('vale', vale.id)}
                      className="text-red-600 hover:text-red-700 p-1"
                      title="Excluir"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
  
  // Renderização dos Pagamentos
  const renderPagamentos = () => (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Pagamentos Semanais</h3>
        <button
          onClick={() => handleOpenModal('pagamento')}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
        >
          <Plus className="h-4 w-4" />
          Novo Pagamento
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Funcionário</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Período</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Valor Líquido</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Status</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Ações</th>
            </tr>
          </thead>
          <tbody>
            {pagamentos.map((pagamento) => (
              <tr key={pagamento.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">
                  <div className="text-sm font-medium text-gray-900">{pagamento.funcionario}</div>
                  <div className="text-xs text-gray-500">{pagamento.cargo}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-sm text-gray-900">{pagamento.semana}</div>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="text-sm font-semibold text-gray-900">
                    R$ {pagamento.valorLiquido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </div>
                  {pagamento.descontos > 0 && (
                    <div className="text-xs text-red-600">
                      Desc: R$ {pagamento.descontos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                  )}
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    pagamento.status === 'pago' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {pagamento.status === 'pago' ? 'Pago' : 'Pendente'}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <button
                      onClick={() => handleOpenModal('pagamento', pagamento)}
                      className="text-blue-600 hover:text-blue-700 p-1"
                      title="Editar"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteItem('pagamento', pagamento.id)}
                      className="text-red-600 hover:text-red-700 p-1"
                      title="Excluir"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
  
  // Renderização do PIX dos Funcionários
  const renderPixFuncionarios = () => (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Chaves PIX dos Funcionários</h3>
        <button
          onClick={() => handleOpenModal('pix-funcionario')}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
        >
          <Plus className="h-4 w-4" />
          Novo PIX
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Funcionário</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Chave PIX</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Banco</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Status</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Ações</th>
            </tr>
          </thead>
          <tbody>
            {pixFuncionarios.map((pix) => (
              <tr key={pix.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">
                  <div className="text-sm font-medium text-gray-900">{pix.funcionario}</div>
                  <div className="text-xs text-gray-500">{pix.cargo}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-sm text-gray-900">{pix.chavePix}</div>
                  <div className="text-xs text-gray-500 capitalize">{pix.tipoChave}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-sm text-gray-900">{pix.banco}</div>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    pix.ativo ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {pix.ativo ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <button
                      onClick={() => handleOpenModal('pix-funcionario', pix)}
                      className="text-blue-600 hover:text-blue-700 p-1"
                      title="Editar"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteItem('pix-funcionario', pix.id)}
                      className="text-red-600 hover:text-red-700 p-1"
                      title="Excluir"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
  
  // Renderização das Contas Fixas
  const renderContasFixas = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-lg p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Contas Fixas</h2>
          <button
            onClick={() => handleOpenModal('conta-fixa')}
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
          >
            <Plus className="h-4 w-4" />
            Nova Conta
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-blue-50 to-purple-50">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Conta</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Fornecedor</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Valor</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Vencimento</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Ações</th>
              </tr>
            </thead>
            <tbody>
              {contasFixas.map((conta) => {
                const category = categorias.contasFixas.find(c => c.id === conta.categoria);
                return (
                  <tr key={conta.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        {category && <category.icon className={`h-4 w-4 mr-2 text-${category.color}-600`} />}
                        <div>
                          <div className="text-sm font-medium text-gray-900">{conta.nome}</div>
                          <div className="text-xs text-gray-500">{category?.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-sm text-gray-900">{conta.fornecedor}</div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className="text-sm font-semibold text-gray-900">
                        R$ {conta.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="text-sm text-gray-900">Dia {conta.vencimento}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(conta.proximoVencimento).toLocaleDateString('pt-BR')}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        conta.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {conta.status === 'ativo' ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <button
                          onClick={() => handleOpenModal('conta-fixa', conta)}
                          className="text-blue-600 hover:text-blue-700 p-1"
                          title="Editar"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem('conta-fixa', conta.id)}
                          className="text-red-600 hover:text-red-700 p-1"
                          title="Excluir"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
  
  // Modal Universal
  const renderModal = () => {
    if (!showModal) return null;
    
    const getModalTitle = () => {
      switch (modalType) {
        case 'nota-fiscal': return editingItem ? 'Editar Nota Fiscal' : 'Nova Nota Fiscal';
        case 'vale': return editingItem ? 'Editar Vale' : 'Novo Vale';
        case 'pagamento': return editingItem ? 'Editar Pagamento' : 'Novo Pagamento';
        case 'pix-funcionario': return editingItem ? 'Editar PIX' : 'Novo PIX';
        case 'conta-fixa': return editingItem ? 'Editar Conta Fixa' : 'Nova Conta Fixa';
        default: return 'Modal';
      }
    };
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-amber-50 to-yellow-50">
            <h3 className="text-xl font-semibold text-gray-900">{getModalTitle()}</h3>
          </div>
          
          <div className="p-6">
            {modalType === 'nota-fiscal' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Número da NF *</label>
                  <input
                    type="text"
                    value={formData.numero || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, numero: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tipo *</label>
                  <select
                    value={formData.tipo || 'entrada'}
                    onChange={(e) => setFormData(prev => ({ ...prev, tipo: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="entrada">Entrada</option>
                    <option value="saida">Saída</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {formData.tipo === 'entrada' ? 'Fornecedor *' : 'Cliente *'}
                  </label>
                  <input
                    type="text"
                    value={formData.tipo === 'entrada' ? (formData.fornecedor || '') : (formData.cliente || '')}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      [formData.tipo === 'entrada' ? 'fornecedor' : 'cliente']: e.target.value 
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">CNPJ</label>
                  <input
                    type="text"
                    value={formData.cnpj || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, cnpj: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Data de Emissão *</label>
                  <input
                    type="date"
                    value={formData.dataEmissao || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, dataEmissao: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Valor (R$) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.valor || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, valor: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
                  <textarea
                    value={formData.descricao || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, descricao: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 resize-none"
                    rows={3}
                  />
                </div>
              </div>
            )}
            
            {modalType === 'vale' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Funcionário *</label>
                  <input
                    type="text"
                    value={formData.funcionario || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, funcionario: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Valor (R$) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.valor || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, valor: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Motivo *</label>
                  <input
                    type="text"
                    value={formData.motivo || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, motivo: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={formData.status || 'pendente'}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="pendente">Pendente</option>
                    <option value="aprovado">Aprovado</option>
                    <option value="rejeitado">Rejeitado</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Observações</label>
                  <textarea
                    value={formData.observacoes || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, observacoes: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 resize-none"
                    rows={3}
                  />
                </div>
              </div>
            )}
            
            {modalType === 'pix-funcionario' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Funcionário *</label>
                  <input
                    type="text"
                    value={formData.funcionario || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, funcionario: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cargo</label>
                  <input
                    type="text"
                    value={formData.cargo || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, cargo: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Chave PIX *</label>
                  <input
                    type="text"
                    value={formData.chavePix || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, chavePix: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Chave</label>
                  <select
                    value={formData.tipoChave || 'email'}
                    onChange={(e) => setFormData(prev => ({ ...prev, tipoChave: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="email">E-mail</option>
                    <option value="telefone">Telefone</option>
                    <option value="cpf">CPF</option>
                    <option value="aleatoria">Chave Aleatória</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Banco</label>
                  <input
                    type="text"
                    value={formData.banco || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, banco: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={formData.ativo !== undefined ? (formData.ativo ? 'true' : 'false') : 'true'}
                    onChange={(e) => setFormData(prev => ({ ...prev, ativo: e.target.value === 'true' }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="true">Ativo</option>
                    <option value="false">Inativo</option>
                  </select>
                </div>
              </div>
            )}
            
            {modalType === 'pagamento' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Funcionário *</label>
                  <input
                    type="text"
                    value={formData.funcionario || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, funcionario: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cargo</label>
                  <input
                    type="text"
                    value={formData.cargo || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, cargo: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Salário Base (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.salario || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, salario: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Semana</label>
                  <input
                    type="text"
                    value={formData.semana || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, semana: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    placeholder="Ex: 15-21/01/2024"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Valor Semanal (R$) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.valorSemanal || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, valorSemanal: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Descontos (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.descontos || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, descontos: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={formData.status || 'pendente'}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="pendente">Pendente</option>
                    <option value="pago">Pago</option>
                  </select>
                </div>
              </div>
            )}
            
            {modalType === 'conta-fixa' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nome da Conta *</label>
                  <input
                    type="text"
                    value={formData.nome || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, nome: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
                  <select
                    value={formData.categoria || 'infraestrutura'}
                    onChange={(e) => setFormData(prev => ({ ...prev, categoria: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  >
                    {categorias.contasFixas.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fornecedor *</label>
                  <input
                    type="text"
                    value={formData.fornecedor || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, fornecedor: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Valor (R$) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.valor || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, valor: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Dia do Vencimento *</label>
                  <input
                    type="number"
                    min="1"
                    max="31"
                    value={formData.vencimento || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, vencimento: parseInt(e.target.value) || 1 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={formData.status || 'ativo'}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="ativo">Ativo</option>
                    <option value="inativo">Inativo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Observações</label>
                  <textarea
                    value={formData.observacoes || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, observacoes: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 resize-none"
                    rows={3}
                  />
                </div>
              </div>
            )}
          </div>
          
          <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
            <button
              onClick={() => setShowModal(false)}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSaveItem}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white rounded-lg transition-all flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              {editingItem ? 'Atualizar' : 'Salvar'}
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Compacto */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-lg flex items-center justify-center">
                <Receipt className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Sistema Financeiro Integrado</h1>
                <p className="text-xs text-gray-600">Bistrô Restaurante - Gestão Completa</p>
              </div>
            </div>
            
            <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm flex items-center gap-1">
              <FileBarChart className="h-4 w-4" />
              Power BI
            </button>
          </div>
          
          {/* Navigation Tabs Compactas */}
          <div className="border-t border-gray-200">
            <nav className="flex space-x-6">
              {mainTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setActiveSubTab('');
                    }}
                    className={`flex items-center gap-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-amber-500 text-amber-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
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
      <div className="max-w-7xl mx-auto p-3">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'notas-fiscais' && renderNotasFiscais()}
        {activeTab === 'gestao-valores' && renderGestaoValores()}
        {activeTab === 'contas-fixas' && renderContasFixas()}
      </div>
      
      {/* Modal Universal */}
      {renderModal()}
    </div>
  );
};