import { useState, useRef } from "react";
import { FileText, Download, Save, Eye, User, Calendar, MapPin, DollarSign, Clock, Phone, Mail } from "lucide-react";

export const ContractEditor = () => {
  const [contractData, setContractData] = useState({
    // Dados do Cliente
    clientName: "",
    clientDocument: "",
    clientEmail: "",
    clientPhone: "",
    clientAddress: "",
    
    // Dados do Serviço
    serviceDescription: "Serviços de Catering e Alimentação",
    eventDate: "",
    eventTime: "",
    eventLocation: "",
    guestCount: "",
    
    // Valores e Condições
    totalValue: "",
    paymentMethod: "PIX/Transferência",
    paymentTerms: "50% na assinatura do contrato, 50% até 48h antes do evento",
    
    // Observações
    additionalNotes: ""
  });
  
  const [previewMode, setPreviewMode] = useState(false);
  const printRef = useRef();

  const updateField = (field, value) => {
    setContractData(prev => ({ ...prev, [field]: value }));
  };

  const generateContract = () => {
    const today = new Date().toLocaleDateString('pt-BR');
    const contractNumber = `BR-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
    
    return `
═══════════════════════════════════════════════════════════════════════════════════
                                    BISTRÔ RESTAURANTE
                              Excelência em Gastronomia e Eventos
                                                                                      
                    R. do Giriquiti, 139 - Boa Vista - Recife/PE - CEP: 50070-010
                      CNPJ: 00.000.000/0001-00 | Tel: (81) 99999-9999
                            E-mail: contato@bistrorestaurante.com
═══════════════════════════════════════════════════════════════════════════════════

                           CONTRATO DE PRESTAÇÃO DE SERVIÇOS
                                  GASTRONOMIA E CATERING

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Contrato nº: ${contractNumber}
Data de Emissão: ${today}
Validade: 30 (trinta) dias a partir da data de emissão

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. IDENTIFICAÇÃO DAS PARTES CONTRATANTES

1.1. CONTRATADA:
     Razão Social: BISTRÔ RESTAURANTE LTDA.
     CNPJ: 00.000.000/0001-00
     Inscrição Estadual: ISENTO
     Endereço: R. do Giriquiti, 139 - Boa Vista - Recife/PE - CEP: 50070-010
     Telefone: (81) 99999-9999
     E-mail: contato@bistrorestaurante.com
     Representante Legal: [Nome do Representante]

1.2. CONTRATANTE:
     Nome/Razão Social: ${contractData.clientName || '[NOME/RAZÃO SOCIAL DO CLIENTE]'}
     CPF/CNPJ: ${contractData.clientDocument || '[CPF/CNPJ]'}
     Endereço: ${contractData.clientAddress || '[ENDEREÇO COMPLETO]'}
     Telefone: ${contractData.clientPhone || '[TELEFONE]'}
     E-mail: ${contractData.clientEmail || '[E-MAIL]'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. OBJETO DO CONTRATO

2.1. A CONTRATADA compromete-se a prestar serviços especializados de ${contractData.serviceDescription || 'Catering e Alimentação'}, 
     incluindo planejamento, preparação, apresentação e serviço de alimentos e bebidas, 
     conforme especificações técnicas e padrões de qualidade estabelecidos.

2.2. DETALHES DO EVENTO:
     • Data: ${contractData.eventDate || '[DATA DO EVENTO]'}
     • Horário: ${contractData.eventTime || '[HORÁRIO DE INÍCIO]'}
     • Local: ${contractData.eventLocation || '[LOCAL DO EVENTO]'}
     • Número de Participantes: ${contractData.guestCount || '[QUANTIDADE]'} pessoas
     • Tipo de Serviço: ${contractData.serviceDescription || 'Serviços de Catering'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONDIÇÕES COMERCIAIS E FINANCEIRAS

3.1. VALOR TOTAL DOS SERVIÇOS: R$ ${contractData.totalValue || '[VALOR TOTAL]'}
     (${contractData.totalValue ? 'valor por extenso conforme acordado' : '[VALOR POR EXTENSO]'})

3.2. FORMA DE PAGAMENTO: ${contractData.paymentMethod || 'PIX/Transferência Bancária'}

3.3. CONDIÇÕES DE PAGAMENTO:
     ${contractData.paymentTerms || '50% na assinatura do contrato, 50% até 48h antes do evento'}

3.4. DADOS BANCÁRIOS PARA PAGAMENTO:
     Banco: [Banco da Empresa]
     Agência: [Agência]
     Conta Corrente: [Conta]
     PIX: contato@bistrorestaurante.com

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. OBRIGAÇÕES E RESPONSABILIDADES DA CONTRATADA

4.1. Fornecer todos os alimentos, bebidas e insumos conforme cardápio e especificações acordadas;
4.2. Disponibilizar equipe técnica qualificada, uniformizada e treinada para o atendimento;
4.3. Garantir a qualidade, higiene e segurança alimentar de todos os produtos servidos;
4.4. Cumprir rigorosamente os horários de montagem, serviço e desmontagem estabelecidos;
4.5. Providenciar todos os utensílios, equipamentos e materiais necessários para o serviço;
4.6. Manter seguro de responsabilidade civil vigente durante a prestação dos serviços;
4.7. Realizar limpeza e organização completa do local após o término do evento;
4.8. Atender às normas sanitárias e de segurança alimentar vigentes;
4.9. Substituir imediatamente qualquer produto que não atenda aos padrões de qualidade;
4.10. Manter sigilo sobre informações confidenciais do CONTRATANTE.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. OBRIGAÇÕES E RESPONSABILIDADES DO CONTRATANTE

5.1. Efetuar os pagamentos nas datas e condições estabelecidas neste contrato;
5.2. Fornecer informações precisas e completas sobre o evento e suas especificidades;
5.3. Garantir acesso adequado ao local do evento para montagem e desmontagem;
5.4. Disponibilizar infraestrutura básica necessária (energia elétrica, água, etc.);
5.5. Comunicar alterações ou cancelamentos com antecedência mínima de 72 horas;
5.6. Permitir vistoria prévia do local pela equipe técnica da CONTRATADA;
5.7. Designar responsável para acompanhar e aprovar os serviços durante o evento;
5.8. Informar sobre restrições alimentares, alergias ou necessidades especiais dos convidados;
5.9. Garantir segurança do local e dos equipamentos da CONTRATADA durante o evento.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. POLÍTICA DE CANCELAMENTO E ALTERAÇÕES

6.1. CANCELAMENTO PELO CONTRATANTE:
     • Até 15 dias antes do evento: reembolso de 80% do valor pago;
     • Entre 7 a 14 dias antes: reembolso de 50% do valor pago;
     • Com menos de 7 dias: sem direito a reembolso.

6.2. ALTERAÇÕES NO EVENTO:
     • Mudanças de data, local ou número de convidados devem ser comunicadas com 
       antecedência mínima de 7 dias;
     • Alterações podem implicar em reajuste de valores;
     • Confirmação por escrito é obrigatória para todas as alterações.

6.3. CANCELAMENTO POR FORÇA MAIOR:
     • Em casos de força maior ou caso fortuito, as partes negociarão nova data 
       ou reembolso proporcional aos custos já incorridos.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. GARANTIAS E QUALIDADE

7.1. A CONTRATADA garante a qualidade superior de todos os produtos e serviços fornecidos;
7.2. Todos os alimentos seguem rigorosos padrões de higiene e segurança alimentar;
7.3. A equipe é treinada e capacitada para atendimento de excelência;
7.4. Equipamentos e utensílios são higienizados e em perfeito estado de conservação;
7.5. Cardápio e apresentação seguem padrões gourmet estabelecidos pela empresa.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. DISPOSIÇÕES GERAIS

8.1. Este contrato é regido pelas leis brasileiras, especialmente pelo Código Civil 
     e Código de Defesa do Consumidor;
8.2. Alterações devem ser formalizadas por escrito e acordadas por ambas as partes;
8.3. A invalidade de qualquer cláusula não compromete a validade das demais;
8.4. O presente contrato substitui todos os acordos anteriores sobre o mesmo objeto;
8.5. Questões omissas serão resolvidas de comum acordo entre as partes;
8.6. Foro competente: Comarca de Recife/PE, com renúncia expressa a qualquer outro.

${contractData.additionalNotes ? `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. OBSERVAÇÕES ESPECIAIS

${contractData.additionalNotes}

` : ''}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

E, por estarem justas e contratadas, as partes assinam o presente contrato em 
2 (duas) vias de igual teor e forma, na presença de 2 (duas) testemunhas.

Recife/PE, ${today}



_________________________________              _________________________________
        BISTRÔ RESTAURANTE                         ${contractData.clientName || '[NOME DO CLIENTE]'}
           CONTRATADA                                    CONTRATANTE
      CNPJ: 00.000.000/0001-00                    CPF/CNPJ: ${contractData.clientDocument || '[DOCUMENTO]'}


TESTEMUNHAS:

1. _________________________________     2. _________________________________
   Nome:                                     Nome:
   CPF:                                      CPF:
   Assinatura:                               Assinatura:


═══════════════════════════════════════════════════════════════════════════════════
                    Este contrato foi gerado pelo Sistema Premium
                              BISTRÔ RESTAURANTE - ${today}
═══════════════════════════════════════════════════════════════════════════════════
    `;
  };

  const handleSave = () => {
    const contract = generateContract();
    const blob = new Blob([contract], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Contrato_${contractData.clientName || 'Cliente'}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const contract = generateContract();
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Contrato de Prestação de Serviços - Bistrô Restaurante</title>
          <meta charset="UTF-8">
          <style>
            @page {
              margin: 2cm;
              size: A4;
            }
            body {
              font-family: 'Courier New', monospace;
              font-size: 11px;
              line-height: 1.4;
              margin: 0;
              padding: 20px;
              color: #000;
              background: #fff;
            }
            .contract-content {
              white-space: pre-line;
              max-width: 100%;
              overflow-wrap: break-word;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
              font-weight: bold;
            }
            .section {
              margin: 20px 0;
            }
            .signature-area {
              margin-top: 40px;
              page-break-inside: avoid;
            }
            @media print {
              body {
                font-size: 10px;
                margin: 0;
                padding: 15px;
              }
              .no-print {
                display: none;
              }
            }
          </style>
        </head>
        <body>
          <div class="contract-content">${contract}</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Premium Header with Branding */}
      <div className="mb-8 relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 rounded-2xl opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 via-transparent to-orange-400/10 rounded-2xl"></div>
        
        <div className="relative bg-white/80 backdrop-blur-sm border border-amber-200/50 rounded-2xl p-8 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-6">
              {/* Logo do Bistrô */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl blur-lg opacity-30"></div>
                <div className="relative bg-gradient-to-br from-amber-500 to-orange-600 p-4 rounded-2xl shadow-lg">
                  <img 
                    src="https://i.imgur.com/T2tZ2R1.jpg" 
                    alt="Bistrô Restaurante Logo" 
                    className="h-16 w-16 object-contain rounded-lg bg-white/95 p-2 shadow-inner"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="h-16 w-16 bg-white/90 rounded-lg flex items-center justify-center" style={{display: 'none'}}>
                    <FileText className="h-8 w-8 text-amber-600" />
                  </div>
                </div>
              </div>
              
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600 bg-clip-text text-transparent mb-2">
                  BISTRÔ RESTAURANTE
                </h1>
                <h2 className="text-2xl font-semibold text-gray-700 mb-1">Editor de Contratos Profissional</h2>
                <p className="text-lg text-gray-600 font-medium mb-3">Sistema Premium de Gestão Contratual</p>
                
                {/* Informações da Empresa */}
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-amber-200/40 mb-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center text-gray-700">
                      <span className="font-semibold text-amber-700">CNPJ:</span>
                      <span className="ml-2">00.000.000/0001-00</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <span className="font-semibold text-amber-700">Telefone:</span>
                      <span className="ml-2">(81) 99999-9999</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <span className="font-semibold text-amber-700">Endereço:</span>
                      <span className="ml-2">R. do Giriquiti, 139 - Boa Vista, Recife/PE</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <span className="font-semibold text-amber-700">E-mail:</span>
                      <span className="ml-2">contato@bistrorestaurante.com</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center mt-2 space-x-4">
                  <div className="flex items-center text-sm text-amber-600">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mr-2 animate-pulse"></div>
                    Identidade Corporativa Oficial
                  </div>
                  <div className="flex items-center text-sm text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    Sistema Premium Ativo
                  </div>
                  <div className="flex items-center text-sm text-blue-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    Contratos Profissionais
                  </div>
                </div>
              </div>
            </div>
            
            {/* Professional Badge */}
            <div className="text-right">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-xl blur-lg opacity-40"></div>
                <div className="relative bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-xl shadow-2xl border border-amber-300/50">
                  <div className="text-center">
                    <div className="text-lg font-bold tracking-wider">✨ PREMIUM ✨</div>
                    <div className="text-xs opacity-95 font-medium">Bistrô Restaurante</div>
                    <div className="text-xs opacity-90">Contratos Profissionais</div>
                    <div className="mt-2 flex justify-center">
                      <div className="w-8 h-px bg-white/60"></div>
                    </div>
                    <div className="text-xs opacity-80 mt-1">Sistema Oficial</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-4 right-4 opacity-20">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              <div className="w-3 h-3 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formulário */}
        <div className="lg:col-span-2 space-y-6">
          {/* Dados do Cliente */}
          <div className="relative bg-gradient-to-br from-white via-amber-50/30 to-orange-50/30 rounded-2xl shadow-xl p-8 border border-amber-200/50 backdrop-blur-sm">
            {/* Card Header with Branding */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 rounded-t-2xl"></div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent flex items-center">
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2 rounded-xl mr-3 shadow-lg">
                  <User className="h-5 w-5 text-white" />
                </div>
                Dados do Cliente
              </h3>
              <div className="text-xs text-amber-600 font-semibold bg-amber-100 px-3 py-1 rounded-full">
                OBRIGATÓRIO
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nome Completo *</label>
                <input
                  type="text"
                  value={contractData.clientName}
                  onChange={(e) => updateField('clientName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Nome completo do cliente"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">CPF/CNPJ *</label>
                <input
                  type="text"
                  value={contractData.clientDocument}
                  onChange={(e) => updateField('clientDocument', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="000.000.000-00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    value={contractData.clientEmail}
                    onChange={(e) => updateField('clientEmail', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="email@exemplo.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Telefone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="tel"
                    value={contractData.clientPhone}
                    onChange={(e) => updateField('clientPhone', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="(81) 99999-9999"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Endereço Completo</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={contractData.clientAddress}
                    onChange={(e) => updateField('clientAddress', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Rua, número, bairro, cidade, CEP"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dados do Evento */}
          <div className="relative bg-gradient-to-br from-white via-amber-50/30 to-orange-50/30 rounded-2xl shadow-xl p-8 border border-amber-200/50 backdrop-blur-sm">
            {/* Card Header with Branding */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 rounded-t-2xl"></div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent flex items-center">
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2 rounded-xl mr-3 shadow-lg">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                Informações do Evento
              </h3>
              <div className="text-xs text-green-600 font-semibold bg-green-100 px-3 py-1 rounded-full">
                DETALHES
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Descrição do Serviço</label>
                <input
                  type="text"
                  value={contractData.serviceDescription}
                  onChange={(e) => updateField('serviceDescription', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Tipo de serviço a ser prestado"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Número de Convidados</label>
                <input
                  type="number"
                  value={contractData.guestCount}
                  onChange={(e) => updateField('guestCount', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Quantidade de pessoas"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Data do Evento *</label>
                <input
                  type="date"
                  value={contractData.eventDate}
                  onChange={(e) => updateField('eventDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Horário</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="time"
                    value={contractData.eventTime}
                    onChange={(e) => updateField('eventTime', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Local do Evento</label>
                <input
                  type="text"
                  value={contractData.eventLocation}
                  onChange={(e) => updateField('eventLocation', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Endereço onde será realizado o evento"
                />
              </div>
            </div>
          </div>

          {/* Valores e Condições */}
          <div className="relative bg-gradient-to-br from-white via-amber-50/30 to-orange-50/30 rounded-2xl shadow-xl p-8 border border-amber-200/50 backdrop-blur-sm">
            {/* Card Header with Branding */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 rounded-t-2xl"></div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent flex items-center">
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2 rounded-xl mr-3 shadow-lg">
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                Valores e Condições
              </h3>
              <div className="text-xs text-blue-600 font-semibold bg-blue-100 px-3 py-1 rounded-full">
                FINANCEIRO
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Valor Total *</label>
                <input
                  type="text"
                  value={contractData.totalValue}
                  onChange={(e) => updateField('totalValue', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="R$ 0,00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Forma de Pagamento</label>
                <select
                  value={contractData.paymentMethod}
                  onChange={(e) => updateField('paymentMethod', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="PIX/Transferência">PIX/Transferência</option>
                  <option value="Dinheiro">Dinheiro</option>
                  <option value="Cartão de Crédito">Cartão de Crédito</option>
                  <option value="Cartão de Débito">Cartão de Débito</option>
                  <option value="Boleto Bancário">Boleto Bancário</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Condições de Pagamento</label>
                <textarea
                  value={contractData.paymentTerms}
                  onChange={(e) => updateField('paymentTerms', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  rows={3}
                  placeholder="Descreva as condições de pagamento"
                />
              </div>
            </div>
          </div>

          {/* Observações Adicionais */}
          <div className="relative bg-gradient-to-br from-white via-amber-50/30 to-orange-50/30 rounded-2xl shadow-xl p-8 border border-amber-200/50 backdrop-blur-sm">
            {/* Card Header with Branding */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 rounded-t-2xl"></div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent flex items-center">
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2 rounded-xl mr-3 shadow-lg">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                Observações Adicionais
              </h3>
              <div className="text-xs text-purple-600 font-semibold bg-purple-100 px-3 py-1 rounded-full">
                OPCIONAL
              </div>
            </div>
            <textarea
              value={contractData.additionalNotes}
              onChange={(e) => updateField('additionalNotes', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              rows={4}
              placeholder="Informações adicionais, cláusulas especiais ou observações importantes..."
            />
          </div>
        </div>

        {/* Painel Lateral */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <div className="relative bg-gradient-to-br from-white via-amber-50/40 to-orange-50/40 rounded-2xl shadow-2xl p-8 border border-amber-200/50 backdrop-blur-sm">
              {/* Premium Header */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 rounded-t-2xl"></div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-3 rounded-xl mr-3 shadow-lg">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Resumo Premium</h3>
                    <p className="text-sm text-gray-600">Contrato Bistrô</p>
                  </div>
                </div>
                <button
                  onClick={() => setPreviewMode(!previewMode)}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white p-3 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
                  title="Visualizar Contrato"
                >
                  <Eye className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="text-gray-600 dark:text-gray-400">Cliente:</span>
                  <span className="font-medium text-gray-900 dark:text-white text-right">
                    {contractData.clientName || 'Não informado'}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="text-gray-600 dark:text-gray-400">Data:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {contractData.eventDate ? new Date(contractData.eventDate).toLocaleDateString('pt-BR') : 'Não informada'}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="text-gray-600 dark:text-gray-400">Convidados:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {contractData.guestCount || '0'} pessoas
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg px-3">
                  <span className="font-bold text-gray-900 dark:text-white">Valor Total:</span>
                  <span className="font-bold text-xl text-amber-600">
                    {contractData.totalValue || 'R$ 0,00'}
                  </span>
                </div>
              </div>

              {/* Botões de Ação Premium */}
              <div className="space-y-4">
                <button
                  onClick={handleSave}
                  disabled={!contractData.clientName || !contractData.eventDate}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
                >
                  <Download className="h-5 w-5 mr-3" />
                  Baixar Contrato Premium
                </button>
                
                <button
                  onClick={handlePrint}
                  disabled={!contractData.clientName || !contractData.eventDate}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
                >
                  <FileText className="h-5 w-5 mr-3" />
                  Imprimir Profissional
                </button>
              </div>

              <div className="mt-8 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-2xl blur-lg"></div>
                <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200/50 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center mb-3">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-2 rounded-lg mr-3">
                      <span className="text-white text-lg">💡</span>
                    </div>
                    <h4 className="font-bold text-blue-900 text-lg">Dica Profissional Bistrô</h4>
                  </div>
                  <p className="text-blue-700 leading-relaxed">
                    Preencha todos os campos obrigatórios (*) para gerar um contrato completo e profissional com a identidade visual do Bistrô.
                  </p>
                  <div className="mt-3 flex items-center text-xs text-blue-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
                    Sistema Premium Ativo
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Visualização */}
      {previewMode && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl max-h-[90vh] overflow-auto shadow-2xl">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Visualização do Contrato</h3>
              <button
                onClick={() => setPreviewMode(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <pre className="whitespace-pre-wrap text-sm text-gray-900 dark:text-white font-mono leading-relaxed">
                {generateContract()}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};