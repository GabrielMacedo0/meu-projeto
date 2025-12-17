import { FileText, Linkedin, Compass, MessageCircle } from 'lucide-react';

const services = [
  {
    icon: FileText,
    title: 'Correção de Currículo',
    description: 'Análise detalhada e otimização do seu currículo para destacar suas conquistas e competências mais relevantes.',
  },
  {
    icon: Linkedin,
    title: 'Otimização de LinkedIn',
    description: 'Melhore sua presença digital com um perfil estratégico que atrai recrutadores e oportunidades.',
  },
  {
    icon: Compass,
    title: 'Orientação de Carreira',
    description: 'Mentoria personalizada para recolocação profissional com foco em seus objetivos e potencial.',
  },
  {
    icon: MessageCircle,
    title: 'Conversas em Inglês',
    description: 'Sessões pontuais de conversação em inglês para ganhar fluência e confiança em ambientes profissionais.',
  },
];

export function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-slate-900 mb-4">
            Serviços Personalizados
          </h2>
          <p className="text-slate-600 text-lg">
            Soluções completas para impulsionar sua carreira e alcançar seus objetivos profissionais
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                <service.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
