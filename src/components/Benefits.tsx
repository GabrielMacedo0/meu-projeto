import { Target, TrendingUp, Shield, Sparkles } from 'lucide-react';
import { EbookCTA } from './EbookCTA';
import { ebookTracking } from '../utils/tracking';

const benefits = [
  {
    icon: Target,
    title: 'Posicionamento Estratégico',
    description: 'Aprenda a comunicar seu valor de forma clara e impactante no mercado.',
  },
  {
    icon: TrendingUp,
    title: 'Resultados Comprovados',
    description: 'Metodologia testada com centenas de profissionais recolocados com sucesso.',
  },
  {
    icon: Shield,
    title: 'Confiança Profissional',
    description: 'Desenvolva autoconfiança para entrevistas, networking e negociações.',
  },
  {
    icon: Sparkles,
    title: 'Abordagem Personalizada',
    description: 'Cada profissional é único. Sua estratégia também será.',
  },
];

interface BenefitsProps {
  onOpenEbookModal: () => void;
}

export function Benefits({ onOpenEbookModal }: BenefitsProps) {
  const handleEbookClick = () => {
    ebookTracking.ctaClick('benefits');
    onOpenEbookModal();
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-slate-900 mb-4">
            Por Que Escolher Esta Consultoria?
          </h2>
          <p className="text-slate-600 text-lg">
            Uma abordagem completa e estratégica para transformar sua trajetória profissional
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="flex gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <benefit.icon className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div>
                <h3 className="text-slate-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-slate-600">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* E-book CTA */}
        <div className="max-w-2xl mx-auto">
          <EbookCTA onOpenModal={handleEbookClick} variant="default" location="benefits" />
        </div>
      </div>
    </section>
  );
}
