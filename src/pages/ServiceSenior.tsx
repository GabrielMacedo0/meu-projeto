import { ArrowLeft, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import type { PlanType } from '../App';

interface ServiceSeniorProps {
  onBackToHome: () => void;
  onOpenEbookModal: () => void;
  onPlanSelect: (plan: PlanType) => void;
}

export function ServiceSenior({ onBackToHome, onOpenEbookModal, onPlanSelect }: ServiceSeniorProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar ao início
          </button>
          
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full mb-4">
              Nível Sênior
            </div>
            <h1 className="text-slate-900 mb-4">
              Serviços para Executivos e Líderes Sênior
            </h1>
            <p className="text-slate-600 text-lg">
              Posicionamento estratégico e transição para cargos C-Level e posições executivas de alta complexidade
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-slate-900 mb-6">
              Consultoria Executiva Personalizada
            </h2>
            <p className="text-slate-600 mb-4">
              Como executivo ou líder sênior, você enfrenta desafios únicos: transição para 
              C-Level, recolocação em empresas de grande porte, negociação de pacotes executivos, 
              gestão de crises de carreira ou preparação para conselhos administrativos.
            </p>
            <p className="text-slate-600 mb-6">
              Nossa consultoria executiva oferece abordagem confidencial, estratégica e 
              personalizada, com foco em posicionamento premium, networking de alto nível 
              e negociações complexas.
            </p>
            
            <button
              onClick={onOpenEbookModal}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all"
            >
              Baixar E-book Gratuito
            </button>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80"
                alt="Executivos em reunião estratégica"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Serviços Incluídos */}
        <div className="mb-16">
          <h2 className="text-slate-900 mb-8 text-center">
            Serviços Executivos Especializados
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Posicionamento Executivo Premium',
                description: 'Currículo executivo, LinkedIn de alto impacto e materiais de apresentação diferenciados para o mercado C-Level.',
              },
              {
                title: 'Estratégia de Transição C-Level',
                description: 'Planejamento estratégico para movimentos para CEO, CFO, COO, CMO e outras posições de alta liderança.',
              },
              {
                title: 'Negociação de Pacotes Executivos',
                description: 'Consultoria especializada em negociação de remuneração executiva, bônus, equity, e benefícios complexos.',
              },
              {
                title: 'Coaching Executivo e Liderança',
                description: 'Desenvolvimento contínuo de habilidades de liderança estratégica e gestão de alto desempenho.',
              },
              {
                title: 'Autoridade e Thought Leadership',
                description: 'Construção de marca pessoal executiva, palestras, publicações e posicionamento como referência no setor.',
              },
              {
                title: 'Networking Estratégico C-Level',
                description: 'Acesso e conexões com redes executivas, headhunters premium e oportunidades não divulgadas publicamente.',
              },
            ].map((service, index) => (
              <div key={index} className="flex gap-4 p-6 bg-slate-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-slate-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Planos e Preços */}
        <div className="mb-16">
          <h2 className="text-slate-900 mb-8 text-center">
            Pacotes Executivos
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Plano Básico */}
            <div className="border-2 border-slate-200 rounded-xl p-6 hover:border-purple-300 transition-colors">
              <h3 className="text-slate-900 mb-2">
                Consultoria Pontual
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-slate-900">R$ 1.497</span>
                <span className="text-slate-500 text-sm">sessão</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Análise executiva profunda
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Estratégia personalizada
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  3 sessões de 2h
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Atendimento VIP
                </li>
              </ul>
              <button 
                onClick={() => onPlanSelect({
                  name: 'Consultoria Pontual',
                  price: 'R$ 1.497',
                  level: 'Nível Sênior',
                  features: ['Análise executiva profunda', 'Estratégia personalizada', '3 sessões de 2h', 'Atendimento VIP']
                })}
                className="w-full px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Escolher Pacote
              </button>
            </div>

            {/* Plano Completo */}
            <div className="border-2 border-purple-600 rounded-xl p-6 relative bg-purple-50">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-purple-600 text-white text-sm rounded-full">
                Recomendado
              </div>
              <h3 className="text-slate-900 mb-2">
                Transição C-Level
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-slate-900">R$ 4.997</span>
                <span className="text-slate-500 text-sm">3 meses</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Posicionamento executivo completo
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  8 sessões de coaching executivo
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Materiais premium (CV + LinkedIn)
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Suporte prioritário 24/7
                </li>
              </ul>
              <button 
                onClick={() => onPlanSelect({
                  name: 'Transição C-Level',
                  price: 'R$ 4.997',
                  level: 'Nível Sênior',
                  features: ['Posicionamento executivo completo', '8 sessões de coaching executivo', 'Materiais premium (CV + LinkedIn)', 'Suporte prioritário 24/7']
                })}
                className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Escolher Pacote
              </button>
            </div>

            {/* Plano Premium */}
            <div className="border-2 border-slate-200 rounded-xl p-6 hover:border-purple-300 transition-colors">
              <h3 className="text-slate-900 mb-2">
                Executivo Elite
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-slate-900">R$ 9.997</span>
                <span className="text-slate-500 text-sm">6 meses</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Tudo do Transição C-Level
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  15 sessões de mentoria executiva
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Thought leadership completo
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Garantia até colocação
                </li>
              </ul>
              <button 
                onClick={() => onPlanSelect({
                  name: 'Executivo Elite',
                  price: 'R$ 9.997',
                  level: 'Nível Sênior',
                  features: ['Tudo do Transição C-Level', '15 sessões de mentoria executiva', 'Thought leadership completo', 'Garantia até colocação']
                })}
                className="w-full px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Escolher Pacote
              </button>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-white mb-4">
            Atendimento Executivo Confidencial
          </h2>
          <p className="text-purple-100 text-lg mb-8 max-w-2xl mx-auto">
            Agende uma conversa estratégica confidencial de 45 minutos para discutir 
            seus objetivos executivos e como podemos apoiar sua transição.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
              Agendar Conversa Confidencial
            </button>
            <button 
              onClick={onOpenEbookModal}
              className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              Baixar E-book Executivo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}