import { motion } from "framer-motion";

const partners = [
  {
    name: "CASA DE TRÂNSITO/HOTEL DE TRÂNSITO PMPE",
    logo: "https://i.imgur.com/Ag4HvPj.jpg",
    description: "Polícia Militar de Pernambuco"
  },
  {
    name: "UPA CURADO E LAGOA ENCANTADA",
    logo: "https://i.imgur.com/aB98HMf.jpg",
    description: "Unidades de Pronto Atendimento"
  },
  {
    name: "CONTAFIS ESCRITÓRIO VIRTUAL",
    logo: "https://i.imgur.com/Q26xmQ3.jpg",
    description: "Serviços Contábeis e Fiscais"
  },
  {
    name: "HOSPITAL BRITES DE ALBUQUERQUE",
    logo: "https://i.imgur.com/c3fKZX0.jpg",
    description: "Instituição Hospitalar"
  }
];

export const PartnersSection = () => {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nossos Parceiros
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fornecemos refeições de qualidade para instituições que confiam em nosso trabalho
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center p-6 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-40 h-40 mb-4 flex items-center justify-center">
                {partner.logo.startsWith('<svg') ? (
                  <div dangerouslySetInnerHTML={{ __html: partner.logo }} />
                ) : (
                  <img 
                    src={partner.logo} 
                    alt={partner.name}
                    className="w-full h-full object-contain rounded-lg"
                    style={{
                      backgroundColor: 'transparent'
                    }}
                  />
                )}
              </div>
              <h3 className="font-semibold text-center text-sm">
                {partner.name}
              </h3>
              <p className="text-xs text-muted-foreground text-center mt-1">
                {partner.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};