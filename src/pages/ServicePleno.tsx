import { ArrowLeft, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import type { PlanType } from '../App';

interface ServicePlenoProps {
  onBackToHome: () => void;
  onOpenEbookModal: () => void;
  onPlanSelect: (plan: PlanType) => void;
}

export function ServicePleno({ onBackToHome, onOpenEbookModal, onPlanSelect }: ServicePlenoProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar ao início
          </button>
          
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-4">
              Nível Pleno
            </div>
            <h1 className="text-slate-900 mb-4">
              Serviços para Profissionais Pleno
            </h1>
            <p className="text-slate-600 text-lg">
              Acelere sua evolução profissional e conquiste posições de maior impacto e reconhecimento
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-slate-900 mb-6">
              Impulsione sua carreira para o próximo nível
            </h2>
            <p className="text-slate-600 mb-4">
              Como profissional pleno, você já tem experiência consolidada, mas pode estar 
              enfrentando desafios como: estagnação salarial, dificuldade em conseguir promoções, 
              falta de visibilidade no mercado ou incerteza sobre os próximos passos da carreira.
            </p>
            <p className="text-slate-600 mb-6">
              Nossa consultoria para nível pleno foca em estratégias avançadas de posicionamento, 
              transição para cargos sênior, negociação salarial e desenvolvimento de liderança.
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
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="Profissionais pleno em reunião"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Serviços Incluídos */}
        <div className="mb-16">
          <h2 className="text-slate-900 mb-8 text-center">
            O que está incluído
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Reposicionamento Estratégico',
                description: 'Atualize seu currículo e LinkedIn para refletir suas conquistas e posicionar-se para cargos sênior.',
              },
              {
                title: 'Estratégia de Transição de Carreira',
                description: 'Planeje movimentos estratégicos: mudança de área, setor ou busca por cargos de liderança.',
              },
              {
                title: 'Coaching de Negociação Salarial',
                description: 'Técnicas avançadas para negociar aumentos significativos e pacotes de remuneração competitivos.',
              },
              {
                title: 'Desenvolvimento de Liderança',
                description: 'Prepare-se para assumir posições de gestão e liderança de equipes.',
              },
              {
                title: 'Personal Branding Avançado',
                description: 'Construa autoridade na sua área através de conteúdo, networking estratégico e visibilidade.',
              },
              {
                title: 'Preparação para Headhunters',
                description: 'Como ser encontrado e abordado por recrutadores executivos e empresas top de mercado.',
              },
            ].map((service, index) => (
              <div key={index} className="flex gap-4 p-6 bg-slate-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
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
            Planos Disponíveis
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Plano Básico */}
            <div className="border-2 border-slate-200 rounded-xl p-6 hover:border-blue-300 transition-colors">
              <h3 className="text-slate-900 mb-2">
                Estratégico
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-slate-900">R$ 597</span>
                <span className="text-slate-500 text-sm">sessão única</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Análise profunda de carreira
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Plano de ação personalizado
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  2 sessões de 1h30
                </li>
              </ul>
              <button 
                onClick={() => onPlanSelect({
                  name: 'Plano Estratégico',
                  price: 'R$ 597',
                  level: 'Nível Pleno',
                  features: ['Análise profunda de carreira', 'Plano de ação personalizado', '2 sessões de 1h30']
                })}
                className="w-full px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Escolher Plano
              </button>
            </div>

            {/* Plano Completo */}
            <div className="border-2 border-blue-600 rounded-xl p-6 relative bg-blue-50">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-sm rounded-full">
                Mais Popular
              </div>
              <h3 className="text-slate-900 mb-2">
                Aceleração
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-slate-900">R$ 1.797</span>
                <span className="text-slate-500 text-sm">pacote</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Reposicionamento completo
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  5 sessões de mentoria
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Revisão currículo + LinkedIn
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Suporte por 60 dias
                </li>
              </ul>
              <button 
                onClick={() => onPlanSelect({
                  name: 'Plano Aceleração',
                  price: 'R$ 1.797',
                  level: 'Nível Pleno',
                  features: ['Reposicionamento completo', '5 sessões de mentoria', 'Revisão currículo + LinkedIn', 'Suporte por 60 dias']
                })}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Escolher Plano
              </button>
            </div>

            {/* Plano Premium */}
            <div className="border-2 border-slate-200 rounded-xl p-6 hover:border-blue-300 transition-colors">
              <h3 className="text-slate-900 mb-2">
                Executivo
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-slate-900">R$ 3.497</span>
                <span className="text-slate-500 text-sm">6 meses</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Tudo do Aceleração
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  10 sessões de mentoria
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Personal branding completo
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Acompanhamento até contratação
                </li>
              </ul>
              <button 
                onClick={() => onPlanSelect({
                  name: 'Plano Executivo',
                  price: 'R$ 3.497',
                  level: 'Nível Pleno',
                  features: ['Tudo do Aceleração', '10 sessões de mentoria', 'Personal branding completo', 'Acompanhamento até contratação']
                })}
                className="w-full px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Escolher Plano
              </button>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-white mb-4">
            Pronto para o Próximo Nível?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Agende uma conversa estratégica de 30 minutos para discutir seus objetivos 
            e como podemos acelerar sua evolução profissional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              Agendar Conversa Gratuita
            </button>
            <button 
              onClick={onOpenEbookModal}
              className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              Baixar E-book Grátis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}