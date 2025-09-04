import { motion } from "framer-motion";

const teamMembers = [
  {
    id: 1,
    name: "Bistrô Gastronomia",
    role: "Atendimento e Experiência do Cliente",
    image: "https://i.imgur.com/XnYmUOu.jpg",
    description: "Nossa equipe dedicada que garante que cada cliente tenha uma experiência excepcional."
  },
  {
    id: 2,
    name: "Bistrô Gastronomia",
    role: "Criação Culinária",
    image: "https://i.imgur.com/3SuAPGk.jpg",
    description: "Mestres da culinária que preparam cada prato com paixão e dedicação."
  },
  {
    id: 3,
    name: "Bistrô Gastronomia",
    role: "Representação e Parcerias",
    image: "https://i.imgur.com/4kj0kPt.jpg",
    description: "Nossos embaixadores que levam a qualidade Bistro para nossos parceiros."
  },
  {
    id: 4,
    name: "Bistrô Gastronomia",
    role: "Produção em Grande Escala",
    image: "https://i.imgur.com/6AmeCNg.jpg",
    description: "Especialistas em produção que mantêm a qualidade em grandes volumes."
  },
  {
    id: 5,
    name: "Bistrô Gastronomia",
    role: "Administração e Coordenação",
    image: "https://i.imgur.com/j8VsGGf.jpg",
    description: "Líderes que coordenam todas as operações para garantir excelência."
  },
  {
    id: 6,
    name: "Bistrô Gastronomia",
    role: "Organização e Planejamento",
    image: "https://i.imgur.com/Qzebj7P.jpg",
    description: "Especialistas em criar eventos memoráveis e experiências únicas."
  },
  {
    id: 7,
    name: "Bistrô Gastronomia",
    role: "Logística e Operações",
    image: "https://i.imgur.com/dWyCm13.jpg",
    description: "Profissionais que garantem que tudo funcione perfeitamente nos bastidores."
  },
  {
    id: 8,
    name: "Bistrô Gastronomia",
    role: "Controle e Padrões",
    image: "https://i.imgur.com/SlXzLuh.jpg",
    description: "Responsáveis por manter os mais altos padrões de qualidade."
  },
  {
    id: 9,
    name: "Bistrô Gastronomia",
    role: "Inovação e Melhorias",
    image: "https://i.imgur.com/65mUerx.jpg",
    description: "Profissionais focados em inovação e desenvolvimento contínuo."
  },
  {
    id: 10,
    name: "Bistrô Gastronomia",
    role: "Experiências Personalizadas",
    image: "https://i.imgur.com/SODRCzy.jpg",
    description: "Especialistas em criar experiências personalizadas para cada cliente."
  },
  {
    id: 11,
    name: "Bistrô Gastronomia",
    role: "Capacitação e Desenvolvimento",
    image: "https://i.imgur.com/hijXzp3.jpg",
    description: "Profissionais dedicados ao treinamento e desenvolvimento da equipe."
  }
];

export const TeamSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nossa Equipe
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça as pessoas apaixonadas que fazem a diferença todos os dias, 
            criando experiências gastronômicas únicas e memoráveis
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-lg bg-muted/50 aspect-[3/4] mb-4">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 team-image"
                  style={{
                    imageRendering: 'high-quality',
                    filter: 'contrast(1.15) brightness(1.08) saturate(1.15)',
                    minHeight: '300px',
                    maxWidth: '100%',
                  }}
                  loading="lazy"
                  decoding="async"
                  width="300"
                  height="400"
                />
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm font-medium">{member.description}</p>
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                <p className="text-muted-foreground text-sm">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-muted/50 rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-center">Nossos Compromissos</h3>
            <div className="w-20 h-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full mx-auto mb-6"></div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                <strong>Somos mais que um restaurante</strong> - somos uma família dedicada à arte culinária e ao atendimento excepcional. 
                Desde 2018, construímos nossa reputação baseada em valores sólidos: qualidade superior, tradição familiar, 
                inovação constante e compromisso absoluto com a excelência em cada detalhe de nossa operação.
              </p>
              <p className="text-lg">
                <strong>Nossa missão</strong> é proporcionar experiências gastronômicas únicas e transformadoras, seja em nosso 
                acolhedor restaurante na histórica Rua do Giriquiti ou através de nossos serviços especializados para instituições 
                parceiras. Atendemos com orgulho e distinção hospitais, unidades de saúde, órgãos públicos e empresas, levando 
                nossa expertise e dedicação a cada refeição cuidadosamente elaborada.
              </p>
              <p className="text-lg">
                <strong>Nosso diferencial</strong> está na harmoniosa combinação entre tradição familiar centenária e técnicas 
                culinárias contemporâneas de vanguarda. Utilizamos exclusivamente ingredientes premium, frescos e rigorosamente 
                selecionados. Nossa moderna cozinha industrial na Rua Manoel Borba garante a mesma qualidade artesanal em 
                grande escala, preservando o sabor caseiro autêntico que nos consagrou como referência gastronômica em Recife.
              </p>
              <p className="text-lg">
                <strong>Cada membro da nossa equipe</strong> compartilha os mesmos valores fundamentais: paixão genuína pela 
                culinária, respeito incondicional pelo cliente e dedicação incansável à qualidade superior. Trabalhamos unidos 
                como uma família para criar não apenas refeições, mas momentos especiais e significativos que nutrem o corpo 
                e a alma, fortalecendo laços humanos e construindo memórias que ecoam através do tempo.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};