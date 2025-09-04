import { useState } from "react";
import { Building, Camera, DollarSign, Edit3, Save, Download, Send, Plus, Trash2, Eye, Star, Award, Users, Clock } from "lucide-react";

export const CompanyPresentation = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [presentationData, setPresentationData] = useState({
    companyName: "Bistrô Gourmet",
    tagline: "Excelência Gastronômica desde 2018",
    description: "Especialistas em catering premium e eventos corporativos de alto padrão",
    phone: "(81) 99999-9999",
    email: "gerenciabistrorestaurante@gmail.com",
    website: "www.bistrogourmet.com.br",
    address: "Rua da Gastronomia, 123 - Recife/PE"
  });

  const [services, setServices] = useState([
    {
      id: 1,
      category: "Catering Corporativo",
      items: [
        { name: "Coffee Break Executivo", price: "R$ 25,00", unit: "por pessoa", description: "Salgados gourmet, doces finos, café especial" },
        { name: "Almoço Corporativo", price: "R$ 45,00", unit: "por pessoa", description: "Entrada, prato principal, sobremesa, bebidas" },
        { name: "Jantar de Gala", price: "R$ 85,00", unit: "por pessoa", description: "Menu degustação 5 tempos, vinhos selecionados" }
      ]
    },
    {
      id: 2,
      category: "Eventos Sociais",
      items: [
        { name: "Casamento Premium", price: "R$ 120,00", unit: "por pessoa", description: "Cerimônia completa, buffet, decoração, serviço" },
        { name: "Aniversário Executivo", price: "R$ 65,00", unit: "por pessoa", description: "Buffet personalizado, decoração temática" },
        { name: "Formatura", price: "R$ 55,00", unit: "por pessoa", description: "Coquetel, jantar, bolo personalizado" }
      ]
    },
    {
      id: 3,
      category: "Serviços Adicionais",
      items: [
        { name: "Decoração Completa", price: "R$ 2.500,00", unit: "por evento", description: "Flores, arranjos, iluminação, mobiliário" },
        { name: "Equipe de Garçons", price: "R$ 180,00", unit: "por garçom/dia", description: "Profissionais uniformizados e treinados" },
        { name: "Som e Iluminação", price: "R$ 1.200,00", unit: "por evento", description: "Sistema completo, DJ, operador técnico" }
      ]
    }
  ]);

  const [companyPhotos] = useState([
    {
      id: 1,
      title: "Cozinha Industrial",
      url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop",
      description: "Nossa cozinha equipada com tecnologia de ponta e certificações sanitárias"
    },
    {
      id: 2,
      title: "Ambiente Elegante",
      url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
      description: "Espaços sofisticados para eventos corporativos e sociais"
    },
    {
      id: 3,
      title: "Equipe Especializada",
      url: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&h=600&fit=crop",
      description: "Profissionais qualificados e experientes em gastronomia"
    },
    {
      id: 4,
      title: "Eventos Corporativos",
      url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
      description: "Experiência comprovada em eventos empresariais de grande porte"
    },
    {
      id: 5,
      title: "Apresentação Gourmet",
      url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop",
      description: "Arte culinária em cada prato, apresentação impecável"
    },
    {
      id: 6,
      title: "Buffet Completo",
      url: "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&h=600&fit=crop",
      description: "Variedade gastronômica para todos os gostos e ocasiões"
    }
  ]);

  const [companyStats] = useState([
    { icon: Users, label: "Clientes Atendidos", value: "500+", color: "text-blue-600" },
    { icon: Award, label: "Anos de Experiência", value: "6+", color: "text-green-600" },
    { icon: Star, label: "Eventos Realizados", value: "1000+", color: "text-yellow-600" },
    { icon: Clock, label: "Horas de Serviço", value: "10.000+", color: "text-purple-600" }
  ]);

  const addServiceItem = (categoryId) => {
    setServices(prev => prev.map(category => 
      category.id === categoryId 
        ? {
            ...category,
            items: [...category.items, {
              name: "Novo Serviço",
              price: "R$ 0,00",
              unit: "por pessoa",
              description: "Descrição do serviço"
            }]
          }
        : category
    ));
  };

  const removeServiceItem = (categoryId, itemIndex) => {
    setServices(prev => prev.map(category => 
      category.id === categoryId 
        ? {
            ...category,
            items: category.items.filter((_, index) => index !== itemIndex)
          }
        : category
    ));
  };

  const updateServiceItem = (categoryId, itemIndex, field, value) => {
    setServices(prev => prev.map(category => 
      category.id === categoryId 
        ? {
            ...category,
            items: category.items.map((item, index) => 
              index === itemIndex ? { ...item, [field]: value } : item
            )
          }
        : category
    ));
  };

  const generatePresentation = () => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Apresentação Empresarial - ${presentationData.companyName}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; background: linear-gradient(135deg, #f59e0b, #d97706); color: white; padding: 60px 20px; margin-bottom: 40px; }
        .logo { font-size: 48px; font-weight: bold; margin-bottom: 10px; }
        .tagline { font-size: 24px; margin-bottom: 15px; opacity: 0.9; }
        .description { font-size: 18px; max-width: 600px; margin: 0 auto; opacity: 0.8; }
        .section { margin: 50px 0; }
        .section-title { font-size: 32px; font-weight: bold; color: #f59e0b; text-align: center; margin-bottom: 30px; border-bottom: 3px solid #f59e0b; padding-bottom: 10px; }
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; margin: 40px 0; }
        .stat-card { background: white; padding: 30px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); text-align: center; border-top: 5px solid #f59e0b; }
        .stat-value { font-size: 48px; font-weight: bold; color: #f59e0b; margin-bottom: 10px; }
        .stat-label { font-size: 18px; color: #666; font-weight: 500; }
        .photos-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px; margin: 40px 0; }
        .photo-card { background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); transition: transform 0.3s; }
        .photo-card:hover { transform: translateY(-5px); }
        .photo-card img { width: 100%; height: 250px; object-fit: cover; }
        .photo-content { padding: 25px; }
        .photo-title { font-size: 20px; font-weight: bold; color: #333; margin-bottom: 10px; }
        .photo-description { color: #666; font-size: 14px; }
        .services-section { background: #f8f9fa; padding: 50px 20px; margin: 50px -20px; }
        .service-category { margin: 40px 0; }
        .category-title { font-size: 28px; font-weight: bold; color: #f59e0b; margin-bottom: 25px; text-align: center; }
        .services-table { width: 100%; border-collapse: collapse; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .services-table th { background: #f59e0b; color: white; padding: 20px; text-align: left; font-weight: bold; }
        .services-table td { padding: 20px; border-bottom: 1px solid #eee; }
        .services-table tr:hover { background: #f8f9fa; }
        .service-name { font-weight: bold; color: #333; font-size: 16px; }
        .service-price { font-weight: bold; color: #f59e0b; font-size: 18px; }
        .service-unit { color: #666; font-size: 14px; }
        .service-description { color: #666; font-size: 14px; margin-top: 5px; }
        .contact-section { background: linear-gradient(135deg, #1f2937, #374151); color: white; padding: 50px 20px; margin: 50px -20px; text-align: center; }
        .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; margin-top: 30px; }
        .contact-item { padding: 20px; }
        .contact-label { font-size: 14px; opacity: 0.8; margin-bottom: 5px; }
        .contact-value { font-size: 18px; font-weight: bold; }
        .cta-section { text-align: center; padding: 60px 20px; background: linear-gradient(135deg, #f59e0b, #d97706); color: white; margin: 50px -20px; }
        .cta-title { font-size: 36px; font-weight: bold; margin-bottom: 20px; }
        .cta-text { font-size: 18px; margin-bottom: 30px; opacity: 0.9; }
        .cta-button { display: inline-block; background: white; color: #f59e0b; padding: 15px 40px; border-radius: 50px; font-weight: bold; text-decoration: none; font-size: 18px; transition: transform 0.3s; }
        .cta-button:hover { transform: scale(1.05); }
        @media print { .container { max-width: none; } .section { page-break-inside: avoid; } }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">🍽️ ${presentationData.companyName}</div>
            <div class="tagline">${presentationData.tagline}</div>
            <div class="description">${presentationData.description}</div>
        </div>

        <div class="section">
            <h2 class="section-title">Nossa Trajetória de Sucesso</h2>
            <div class="stats-grid">
                ${companyStats.map(stat => `
                <div class="stat-card">
                    <div class="stat-value">${stat.value}</div>
                    <div class="stat-label">${stat.label}</div>
                </div>
                `).join('')}
            </div>
        </div>

        <div class="section">
            <h2 class="section-title">Conheça Nossa Estrutura</h2>
            <div class="photos-grid">
                ${companyPhotos.map(photo => `
                <div class="photo-card">
                    <img src="${photo.url}" alt="${photo.title}" />
                    <div class="photo-content">
                        <h3 class="photo-title">${photo.title}</h3>
                        <p class="photo-description">${photo.description}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </div>

        <div class="services-section">
            <h2 class="section-title">Nossos Serviços e Valores</h2>
            ${services.map(category => `
            <div class="service-category">
                <h3 class="category-title">${category.category}</h3>
                <table class="services-table">
                    <thead>
                        <tr>
                            <th>Serviço</th>
                            <th>Valor</th>
                            <th>Descrição</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${category.items.map(item => `
                        <tr>
                            <td>
                                <div class="service-name">${item.name}</div>
                                <div class="service-unit">${item.unit}</div>
                            </td>
                            <td class="service-price">${item.price}</td>
                            <td class="service-description">${item.description}</td>
                        </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            `).join('')}
        </div>

        <div class="contact-section">
            <h2 class="section-title" style="color: white; border-color: white;">Entre em Contato</h2>
            <div class="contact-grid">
                <div class="contact-item">
                    <div class="contact-label">Telefone</div>
                    <div class="contact-value">${presentationData.phone}</div>
                </div>
                <div class="contact-item">
                    <div class="contact-label">E-mail</div>
                    <div class="contact-value">${presentationData.email}</div>
                </div>
                <div class="contact-item">
                    <div class="contact-label">Website</div>
                    <div class="contact-value">${presentationData.website}</div>
                </div>
                <div class="contact-item">
                    <div class="contact-label">Endereço</div>
                    <div class="contact-value">${presentationData.address}</div>
                </div>
            </div>
        </div>

        <div class="cta-section">
            <h2 class="cta-title">Pronto para Criar Momentos Inesquecíveis?</h2>
            <p class="cta-text">Entre em contato conosco e descubra como podemos tornar seu evento único e memorável</p>
            <a href="mailto:${presentationData.email}" class="cta-button">Solicitar Orçamento</a>
        </div>
    </div>
</body>
</html>
    `;
  };

  const handleDownload = () => {
    const presentationHTML = generatePresentation();
    const blob = new Blob([presentationHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apresentacao-${presentationData.companyName.replace(/\s+/g, '-').toLowerCase()}-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSendEmail = () => {
    const subject = `Apresentação Empresarial - ${presentationData.companyName}`;
    const body = `Prezado(a) Cliente,\n\nSegue em anexo nossa apresentação empresarial com informações detalhadas sobre nossos serviços e valores.\n\nEstamos à disposição para esclarecer dúvidas e elaborar uma proposta personalizada.\n\nAtenciosamente,\nEquipe ${presentationData.companyName}`;
    const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink);
  };

  if (previewMode) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Preview - Apresentação Empresarial</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setPreviewMode(false)}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2"
            >
              <Edit3 className="h-4 w-4" />
              Editar
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Download
            </button>
            <button
              onClick={handleSendEmail}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Send className="h-4 w-4" />
              Enviar
            </button>
          </div>
        </div>
        <div className="bg-white border rounded-lg overflow-hidden">
          <div dangerouslySetInnerHTML={{ __html: generatePresentation() }} />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Building className="h-8 w-8 text-amber-600" />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Apresentação Empresarial</h2>
            <p className="text-gray-600">Crie apresentações profissionais com fotos e tabela de preços</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setPreviewMode(true)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2"
          >
            <Eye className="h-4 w-4" />
            Visualizar
          </button>
          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
          <button
            onClick={handleSendEmail}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <Send className="h-4 w-4" />
            Enviar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informações da Empresa */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Building className="h-5 w-5 text-amber-600" />
              Informações da Empresa
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Nome da Empresa"
                value={presentationData.companyName}
                onChange={(e) => setPresentationData(prev => ({ ...prev, companyName: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Slogan/Tagline"
                value={presentationData.tagline}
                onChange={(e) => setPresentationData(prev => ({ ...prev, tagline: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <textarea
                placeholder="Descrição da empresa"
                value={presentationData.description}
                onChange={(e) => setPresentationData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <input
                type="tel"
                placeholder="Telefone"
                value={presentationData.phone}
                onChange={(e) => setPresentationData(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <input
                type="email"
                placeholder="E-mail"
                value={presentationData.email}
                onChange={(e) => setPresentationData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Website"
                value={presentationData.website}
                onChange={(e) => setPresentationData(prev => ({ ...prev, website: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Endereço"
                value={presentationData.address}
                onChange={(e) => setPresentationData(prev => ({ ...prev, address: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Estatísticas da Empresa */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-600" />
              Estatísticas
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {companyStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                    <IconComponent className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                    <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Serviços e Preços */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-amber-600" />
              Tabela de Serviços e Preços
            </h3>
            
            {services.map((category) => (
              <div key={category.id} className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-bold text-amber-600">{category.category}</h4>
                  <button
                    onClick={() => addServiceItem(category.id)}
                    className="flex items-center gap-2 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                  >
                    <Plus className="h-4 w-4" />
                    Adicionar
                  </button>
                </div>
                
                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="grid grid-cols-12 gap-3 p-4 border border-gray-200 rounded-lg">
                      <div className="col-span-3">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => updateServiceItem(category.id, itemIndex, 'name', e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder="Nome do serviço"
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="text"
                          value={item.price}
                          onChange={(e) => updateServiceItem(category.id, itemIndex, 'price', e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder="Preço"
                        />
                      </div>
                      <div className="col-span-2">
                        <select
                          value={item.unit}
                          onChange={(e) => updateServiceItem(category.id, itemIndex, 'unit', e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                        >
                          <option value="por pessoa">por pessoa</option>
                          <option value="por evento">por evento</option>
                          <option value="por hora">por hora</option>
                          <option value="por dia">por dia</option>
                          <option value="por mesa">por mesa</option>
                        </select>
                      </div>
                      <div className="col-span-4">
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateServiceItem(category.id, itemIndex, 'description', e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder="Descrição"
                        />
                      </div>
                      <div className="col-span-1 flex items-center justify-center">
                        <button
                          onClick={() => removeServiceItem(category.id, itemIndex)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Galeria de Fotos */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Camera className="h-5 w-5 text-amber-600" />
              Galeria da Empresa
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {companyPhotos.map((photo) => (
                <div key={photo.id} className="bg-gray-50 rounded-lg overflow-hidden">
                  <img 
                    src={photo.url} 
                    alt={photo.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">{photo.title}</h4>
                    <p className="text-sm text-gray-600">{photo.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <p className="text-sm text-amber-800">
                <strong>💡 Dica:</strong> As fotos são carregadas automaticamente de nossa galeria profissional. 
                Na versão final, você poderá personalizar as imagens conforme sua necessidade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyPresentation;