import { useState } from "react";
import { ChevronLeft, ChevronRight, Edit3, Save, X, Upload, Download, Printer, Check } from "lucide-react";

export const ProposalSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [uploadedImages, setUploadedImages] = useState({
    team: [],
    locations: {
      'Espaço Brites de Albuquerque': [],
      'UPA Curado': [],
      'Lagoa Encantada': [],
      'Espaço UPA Sotave': []
    },
    vehicles: []
  });
  
  const [proposalData, setProposalData] = useState({
    // Dados do Cliente (Editáveis)
    clientData: {
      name: "",
      event: "",
      date: "",
      location: "",
      guestCount: "",
      totalValue: "",
      paymentMethod: "",
      proposalValidity: "30",
      additionalNotes: ""
    },
    // Serviços (Selecionáveis)
    services: {
      collectiveMeals: false,
      weddings: false,
      birthdays: false,
      corporateEvents: false,
      hospitalFood: false
    },
    // Conteúdo Fixo da Empresa
    companyData: {
      name: "Bistrô Restaurante",
      phones: ["(81) 99233-9661", "(81) 99699-9741", "(81) 99105-7929"],
      aboutUs: "O Bistrô Restaurante é especializado em alimentação de qualidade, oferecendo refeições saborosas, nutritivas e preparadas com cuidado. Atuamos em eventos sociais, corporativos e no fornecimento de refeições coletivas, com compromisso em excelência no atendimento e na entrega.",
      vision: "Ser uma empresa reconhecida dentro do setor alimentício, buscando qualidade, agilidade no atendimento, mantendo um bom relacionamento com os nossos clientes, colaboradores e fornecedores.",
      mission: "Oferecer produtos e serviços na área alimentícia, valorizando nutrição, qualidade, e sabor. Buscando sempre contribuir para a saúde dos nossos clientes, oferecendo um sistema de atendimento diferenciado e acolhedor.",
      values: "Nutrição, Sabor, Variedade, Receptividade, Responsabilidade, Pontualidade e Qualidade.",
      responsibilities: [
        "Garantir a entrega dentro dos prazos estabelecidos.",
        "Utilizar alimentos de alta qualidade e procedência.",
        "Oferecer atendimento diferenciado e cordial.",
        "Cumprir normas de higiene e segurança alimentar.",
        "Manter transparência em todos os processos."
      ],
      team: "Contamos com profissionais capacitados e experientes, prontos para oferecer atendimento acolhedor e um serviço diferenciado.",
      locations: [
        "Espaço Brites de Albuquerque",
        "UPA Curado",
        "Lagoa Encantada",
        "Espaço UPA Sotave"
      ]
    }
  });

  const updateClientData = (field, value) => {
    setProposalData(prev => ({
      ...prev,
      clientData: {
        ...prev.clientData,
        [field]: value
      }
    }));
  };

  const toggleService = (service) => {
    setProposalData(prev => ({
      ...prev,
      services: {
        ...prev.services,
        [service]: !prev.services[service]
      }
    }));
  };

  const handleImageUpload = (event, type, location = null) => {
    const files = Array.from(event.target.files);
    
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const imageData = {
            id: Date.now() + Math.random(),
            name: file.name,
            url: e.target.result,
            file: file
          };
          
          setUploadedImages(prev => {
            const newImages = { ...prev };
            
            if (type === 'team') {
              newImages.team = [...newImages.team, imageData];
            } else if (type === 'location' && location) {
              newImages.locations[location] = [...newImages.locations[location], imageData];
            } else if (type === 'vehicles') {
              newImages.vehicles = [...newImages.vehicles, imageData];
            }
            
            return newImages;
          });
        };
        reader.readAsDataURL(file);
      }
    });
    
    // Reset input
    event.target.value = '';
  };

  const removeImage = (type, imageId, location = null) => {
    setUploadedImages(prev => {
      const newImages = { ...prev };
      
      if (type === 'team') {
        newImages.team = newImages.team.filter(img => img.id !== imageId);
      } else if (type === 'location' && location) {
        newImages.locations[location] = newImages.locations[location].filter(img => img.id !== imageId);
      } else if (type === 'vehicles') {
        newImages.vehicles = newImages.vehicles.filter(img => img.id !== imageId);
      }
      
      return newImages;
    });
  };

  const EditableField = ({ value, onSave, className = "", placeholder = "", multiline = false }) => {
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
        <div className="relative group">
          {multiline ? (
            <textarea
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className={`${className} border-2 border-yellow-500 rounded-lg p-2 bg-white/90 backdrop-blur-sm resize-none w-full`}
              rows={3}
              placeholder={placeholder}
            />
          ) : (
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className={`${className} border-2 border-yellow-500 rounded-lg p-2 bg-white/90 backdrop-blur-sm w-full`}
              placeholder={placeholder}
            />
          )}
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleSave}
              className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-colors"
            >
              <Save className="h-4 w-4" />
            </button>
            <button
              onClick={handleCancel}
              className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="relative group cursor-pointer" onClick={() => setIsEditing(true)}>
        <div className={`${className} ${!value && 'text-gray-400'}`}>
          {value || placeholder}
        </div>
        <Edit3 className="h-4 w-4 absolute -top-2 -right-2 bg-yellow-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    );
  };

  // Página 1 - Cabeçalho e Dados do Cliente
  const renderPage1 = () => (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 p-8">
      {/* Cabeçalho da Proposta */}
      <div className="bg-gradient-to-r from-yellow-600 via-amber-600 to-orange-600 rounded-2xl p-8 mb-8 shadow-2xl">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <img 
                src="https://i.imgur.com/T2tZ2R1.jpg" 
                alt="Bistrô Logo" 
                className="w-16 h-16 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-amber-600 rounded-lg flex items-center justify-center text-white font-bold text-2xl" style={{display: 'none'}}>
                B
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold">{proposalData.companyData.name}</h1>
              <div className="text-yellow-200 text-lg font-medium mt-2">
                {proposalData.companyData.phones.map((phone, index) => (
                  <div key={index}>{phone}</div>
                ))}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <h2 className="text-2xl font-bold">PROPOSTA COMERCIAL</h2>
              <p className="text-yellow-200">Documento gerado em {new Date().toLocaleDateString('pt-BR')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dados do Cliente */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-yellow-200/50">
        <div className="flex items-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl flex items-center justify-center mr-4">
            <Edit3 className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-amber-800">Dados do Cliente</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-amber-700 mb-2">Nome/Razão Social:</label>
            <EditableField
              value={proposalData.clientData.name}
              onSave={(value) => updateClientData('name', value)}
              placeholder="Digite o nome do cliente"
              className="text-lg font-medium text-gray-800 p-3 border border-yellow-300 rounded-lg min-h-[50px] flex items-center"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-amber-700 mb-2">Tipo de Evento:</label>
            <EditableField
              value={proposalData.clientData.event}
              onSave={(value) => updateClientData('event', value)}
              placeholder="Ex: Casamento, Aniversário, Evento Corporativo"
              className="text-lg font-medium text-gray-800 p-3 border border-yellow-300 rounded-lg min-h-[50px] flex items-center"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-amber-700 mb-2">Data do Evento:</label>
            <EditableField
              value={proposalData.clientData.date}
              onSave={(value) => updateClientData('date', value)}
              placeholder="DD/MM/AAAA"
              className="text-lg font-medium text-gray-800 p-3 border border-yellow-300 rounded-lg min-h-[50px] flex items-center"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-amber-700 mb-2">Local do Evento:</label>
            <EditableField
              value={proposalData.clientData.location}
              onSave={(value) => updateClientData('location', value)}
              placeholder="Endereço completo do evento"
              className="text-lg font-medium text-gray-800 p-3 border border-yellow-300 rounded-lg min-h-[50px] flex items-center"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-amber-700 mb-2">Número de Pessoas:</label>
            <EditableField
              value={proposalData.clientData.guestCount}
              onSave={(value) => updateClientData('guestCount', value)}
              placeholder="Quantidade de convidados"
              className="text-lg font-medium text-gray-800 p-3 border border-yellow-300 rounded-lg min-h-[50px] flex items-center"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Página 2 - Quem Somos
  const renderPage2 = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">ℹ️</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-800 to-yellow-700 bg-clip-text text-transparent">
              Quem Somos
            </h2>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-amber-200/50">
          <p className="text-lg leading-relaxed text-gray-700 text-justify">
            {proposalData.companyData.aboutUs}
          </p>
        </div>
        
        {/* Elementos Decorativos */}
        <div className="mt-12 flex justify-center space-x-6">
          <div className="w-4 h-4 bg-amber-400 rounded-full opacity-60"></div>
          <div className="w-4 h-4 bg-yellow-400 rounded-full opacity-80"></div>
          <div className="w-4 h-4 bg-orange-400 rounded-full opacity-60"></div>
        </div>
      </div>
    </div>
  );

  // Página 3 - Missão, Visão e Valores
  const renderPage3 = () => (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">🎯</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-yellow-800 to-amber-700 bg-clip-text text-transparent">
              Missão, Visão e Valores
            </h2>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Visão */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-yellow-200/50">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">👁️</span>
              </div>
              <h3 className="text-2xl font-bold text-yellow-800">Visão</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-center">
              {proposalData.companyData.vision}
            </p>
          </div>
          
          {/* Missão */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-amber-200/50">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🚀</span>
              </div>
              <h3 className="text-2xl font-bold text-amber-800">Missão</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-center">
              {proposalData.companyData.mission}
            </p>
          </div>
          
          {/* Valores */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-orange-200/50">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">💎</span>
              </div>
              <h3 className="text-2xl font-bold text-orange-800">Valores</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-center">
              {proposalData.companyData.values}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // Página 4 - Serviços Oferecidos
  const renderPage4 = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">🛎️</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-800 to-yellow-700 bg-clip-text text-transparent">
              Serviços Oferecidos
            </h2>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-amber-200/50">
          <p className="text-lg text-gray-600 mb-8 text-center">
            Marque os serviços que serão aplicados para este cliente:
          </p>
          
          <div className="space-y-6">
            {[
              { key: 'collectiveMeals', label: 'Fornecimento de refeições coletivas', icon: '🍽️' },
              { key: 'weddings', label: 'Casamentos', icon: '💒' },
              { key: 'birthdays', label: 'Aniversários', icon: '🎂' },
              { key: 'corporateEvents', label: 'Eventos corporativos / Confraternizações', icon: '🏢' },
              { key: 'hospitalFood', label: 'Fornecimento de alimentação hospitalar', icon: '🏥' }
            ].map((service) => (
              <div key={service.key} className="flex items-center space-x-4 p-4 rounded-xl hover:bg-yellow-50 transition-colors">
                <button
                  onClick={() => toggleService(service.key)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    proposalData.services[service.key]
                      ? 'bg-green-500 text-white shadow-lg'
                      : 'bg-gray-200 hover:bg-gray-300'
                  }`}
                >
                  {proposalData.services[service.key] && <Check className="h-5 w-5" />}
                </button>
                <div className="text-2xl">{service.icon}</div>
                <span className="text-lg font-medium text-gray-800">{service.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Página 5 - Nossas Responsabilidades
  const renderPage5 = () => (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">✅</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-yellow-800 to-amber-700 bg-clip-text text-transparent">
              Nossas Responsabilidades
            </h2>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-yellow-200/50">
          <div className="space-y-6">
            {proposalData.companyData.responsibilities.map((responsibility, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="h-5 w-5 text-white" />
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">{responsibility}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Página 6 - Nossa Equipe
  const renderPage6 = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">👥</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-800 to-yellow-700 bg-clip-text text-transparent">
              Nossa Equipe
            </h2>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-amber-200/50 mb-8">
          <p className="text-lg leading-relaxed text-gray-700 text-center">
            {proposalData.companyData.team}
          </p>
        </div>
        
        {/* Área para fotos da equipe */}
         <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border-2 border-dashed border-amber-300">
           <div className="text-center mb-6">
             <Upload className="h-12 w-12 text-amber-500 mx-auto mb-4" />
             <h3 className="text-xl font-semibold text-amber-700 mb-2">Fotos da Equipe</h3>
             <p className="text-gray-600 mb-4">Clique para adicionar fotos da equipe</p>
             <input
               type="file"
               id="team-upload"
               multiple
               accept="image/*"
               onChange={(e) => handleImageUpload(e, 'team')}
               className="hidden"
             />
             <label
               htmlFor="team-upload"
               className="inline-block bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-6 py-2 rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all cursor-pointer"
             >
               Adicionar Fotos
             </label>
           </div>
           
           {/* Preview das imagens */}
           {uploadedImages.team.length > 0 && (
             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
               {uploadedImages.team.map((image) => (
                 <div key={image.id} className="relative group">
                   <img
                     src={image.url}
                     alt={image.name}
                     className="w-full h-24 object-cover rounded-lg shadow-md"
                   />
                   <button
                     onClick={() => removeImage('team', image.id)}
                     className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                   >
                     <X className="h-4 w-4" />
                   </button>
                   <p className="text-xs text-gray-600 mt-1 truncate">{image.name}</p>
                 </div>
               ))}
             </div>
           )}
         </div>
      </div>
    </div>
  );

  // Página 7 - Estrutura/Espaços
  const renderPage7 = () => (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">🏢</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-yellow-800 to-amber-700 bg-clip-text text-transparent">
              Nossa Estrutura / Espaços
            </h2>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {proposalData.companyData.locations.map((location, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-yellow-200/50">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">📍</span>
                </div>
                <h3 className="text-xl font-bold text-amber-800">{location}</h3>
              </div>
              
              {/* Área para fotos do local */}
               <div className="bg-amber-50 rounded-xl p-6 border-2 border-dashed border-amber-300">
                 <div className="text-center mb-4">
                   <Upload className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                   <p className="text-sm text-amber-600 mb-3">Inserir fotos do {location}</p>
                   <input
                     type="file"
                     id={`location-upload-${index}`}
                     multiple
                     accept="image/*"
                     onChange={(e) => handleImageUpload(e, 'location', location)}
                     className="hidden"
                   />
                   <label
                     htmlFor={`location-upload-${index}`}
                     className="inline-block bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-4 py-1 rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all cursor-pointer text-sm"
                   >
                     Adicionar
                   </label>
                 </div>
                 
                 {/* Preview das imagens do local */}
                 {uploadedImages.locations[location].length > 0 && (
                   <div className="grid grid-cols-2 gap-2">
                     {uploadedImages.locations[location].map((image) => (
                       <div key={image.id} className="relative group">
                         <img
                           src={image.url}
                           alt={image.name}
                           className="w-full h-16 object-cover rounded-lg shadow-sm"
                         />
                         <button
                           onClick={() => removeImage('location', image.id, location)}
                           className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                         >
                           <X className="h-3 w-3" />
                         </button>
                       </div>
                     ))}
                   </div>
                 )}
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Página 8 - Frota de Veículos
  const renderPage8 = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">🚛</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-800 to-yellow-700 bg-clip-text text-transparent">
              Nossos Veículos
            </h2>
          </div>
        </div>
        
        {/* Área para fotos dos veículos */}
         <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-amber-200/50">
           <div className="bg-amber-50 rounded-2xl p-12 border-2 border-dashed border-amber-300">
             <div className="text-center mb-8">
               <Upload className="h-16 w-16 text-amber-500 mx-auto mb-6" />
               <h3 className="text-2xl font-semibold text-amber-700 mb-4">Frota de Veículos</h3>
               <p className="text-lg text-gray-600 mb-6">Clique para adicionar fotos dos veículos</p>
               <input
                 type="file"
                 id="vehicles-upload"
                 multiple
                 accept="image/*"
                 onChange={(e) => handleImageUpload(e, 'vehicles')}
                 className="hidden"
               />
               <label
                 htmlFor="vehicles-upload"
                 className="inline-block bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-8 py-3 rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all text-lg font-medium cursor-pointer"
               >
                 Adicionar Fotos dos Veículos
               </label>
             </div>
             
             {/* Preview das imagens dos veículos */}
             {uploadedImages.vehicles.length > 0 && (
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                 {uploadedImages.vehicles.map((image) => (
                   <div key={image.id} className="relative group">
                     <img
                       src={image.url}
                       alt={image.name}
                       className="w-full h-32 object-cover rounded-lg shadow-md"
                     />
                     <button
                       onClick={() => removeImage('vehicles', image.id)}
                       className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                     >
                       <X className="h-4 w-4" />
                     </button>
                     <p className="text-xs text-gray-600 mt-1 truncate">{image.name}</p>
                   </div>
                 ))}
               </div>
             )}
           </div>
         </div>
      </div>
    </div>
  );

  // Página 9 - Condições Comerciais
  const renderPage9 = () => (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">💰</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-yellow-800 to-amber-700 bg-clip-text text-transparent">
              Condições Comerciais
            </h2>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-yellow-200/50">
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-amber-700 mb-2">Valor Total da Proposta:</label>
                <EditableField
                  value={proposalData.clientData.totalValue}
                  onSave={(value) => updateClientData('totalValue', value)}
                  placeholder="R$ 0,00"
                  className="text-2xl font-bold text-green-600 p-4 border border-yellow-300 rounded-lg min-h-[60px] flex items-center"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-amber-700 mb-2">Forma de Pagamento:</label>
                <EditableField
                  value={proposalData.clientData.paymentMethod}
                  onSave={(value) => updateClientData('paymentMethod', value)}
                  placeholder="Ex: 50% antecipado, 50% no evento"
                  className="text-lg font-medium text-gray-800 p-4 border border-yellow-300 rounded-lg min-h-[60px] flex items-center"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-amber-700 mb-2">Validade da Proposta:</label>
              <EditableField
                value={`${proposalData.clientData.proposalValidity} dias a contar da data de emissão`}
                onSave={(value) => updateClientData('proposalValidity', value.replace(' dias a contar da data de emissão', ''))}
                placeholder="30 dias a contar da data de emissão"
                className="text-lg font-medium text-gray-800 p-4 border border-yellow-300 rounded-lg min-h-[60px] flex items-center"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-amber-700 mb-2">Observações Adicionais:</label>
              <EditableField
                value={proposalData.clientData.additionalNotes}
                onSave={(value) => updateClientData('additionalNotes', value)}
                placeholder="Informações adicionais sobre a proposta..."
                className="text-lg text-gray-800 p-4 border border-yellow-300 rounded-lg min-h-[120px]"
                multiline={true}
              />
            </div>
          </div>
        </div>
        
        {/* Botões de Ação */}
        <div className="mt-8 flex justify-center space-x-4">
          <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all flex items-center space-x-2">
            <Download className="h-5 w-5" />
            <span>Baixar Proposta</span>
          </button>
          <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all flex items-center space-x-2">
             <Printer className="h-5 w-5" />
             <span>Imprimir</span>
           </button>
        </div>
      </div>
    </div>
  );

  const pages = [
    renderPage1(), renderPage2(), renderPage3(), renderPage4(), renderPage5(),
    renderPage6(), renderPage7(), renderPage8(), renderPage9()
  ];

  return (
    <section id="proposal" className="relative">
      {/* Navegação */}
      <div className="fixed top-1/2 left-4 transform -translate-y-1/2 z-50 flex flex-col gap-2">
        <button
          onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
          disabled={currentPage === 0}
          className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-6 w-6 text-gray-700" />
        </button>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <div className="text-center text-sm font-semibold text-gray-700">
            {currentPage + 1}/{pages.length}
          </div>
        </div>
        
        <button
          onClick={() => setCurrentPage(Math.min(pages.length - 1, currentPage + 1))}
          disabled={currentPage === pages.length - 1}
          className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight className="h-6 w-6 text-gray-700" />
        </button>
      </div>
      
      {/* Indicadores de Página */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex gap-2">
        {pages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              currentPage === index 
                ? 'bg-yellow-500 w-8' 
                : 'bg-white/60 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
      
      {/* Conteúdo da Página */}
      <div className="min-h-screen">
        {pages[currentPage]}
      </div>
    </section>
  );
};

export default ProposalSection;