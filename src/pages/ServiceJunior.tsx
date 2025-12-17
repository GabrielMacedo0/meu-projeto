import { ArrowLeft, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import type { PlanType } from '../App';

interface ServiceJuniorProps {
  onBackToHome: () => void;
  onOpenEbookModal: () => void;
  onPlanSelect: (plan: PlanType) => void;
}

export function ServiceJunior({ onBackToHome, onOpenEbookModal, onPlanSelect }: ServiceJuniorProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-50 via-white to-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar ao início
          </button>
          
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full mb-4">
              Nível Júnior
            </div>
            <h1 className="text-slate-900 mb-4">
              Serviços para Profissionais Júnior
            </h1>
            <p className="text-slate-600 text-lg">
              Dê os primeiros passos da sua carreira com confiança e direcionamento estratégico
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-slate-900 mb-6">
              Por que investir em consultoria no início da carreira?
            </h2>
            <p className="text-slate-600 mb-4">
              Os primeiros anos de carreira são fundamentais para construir uma base sólida. 
              Muitos profissionais júnior enfrentam desafios como falta de clareza sobre o 
              caminho a seguir, dificuldade em se destacar no mercado competitivo e insegurança 
              nas primeiras entrevistas.
            </p>
            <p className="text-slate-600 mb-6">
              Nossa consultoria especializada para júnior ajuda você a evitar erros comuns, 
              posicionar-se estrategicamente desde o início e acelerar seu crescimento profissional.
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
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
                alt="Profissionais júnior em treinamento"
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
                title: 'Revisão e Otimização de Currículo',
                description: 'Transforme seu currículo em uma ferramenta poderosa para conseguir entrevistas, mesmo com pouca experiência.',
              },
              {
                title: 'Otimização de Perfil no LinkedIn',
                description: 'Construa presença profissional digital atrativa para recrutadores e oportunidades de network.',
              },
              {
                title: 'Orientação de Carreira Inicial',
                description: 'Defina sua trajetória profissional com clareza sobre próximos passos e áreas de desenvolvimento.',
              },
              {
                title: 'Preparação para Entrevistas',
                description: 'Técnicas e simulações para você se sair bem em processos seletivos e conquistar sua vaga.',
              },
              {
                title: 'Personal Branding Básico',
                description: 'Aprenda a se posicionar e comunicar seu valor, mesmo no início da carreira.',
              },
              {
                title: 'Estratégias de Networking',
                description: 'Como construir relacionamentos profissionais que podem abrir portas para oportunidades.',
              },
            ].map((service, index) => (
              <div key={index} className="flex gap-4 p-6 bg-slate-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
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
                Básico
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-slate-900">R$ 297</span>
                <span className="text-slate-500 text-sm">sessão única</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Revisão de Currículo
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  1 sessão de 1h
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  E-mail de suporte (7 dias)
                </li>
              </ul>
              <button 
                onClick={() => onPlanSelect({
                  name: 'Plano Básico',
                  price: 'R$ 297',
                  level: 'Nível Júnior',
                  features: ['Revisão de Currículo', '1 sessão de 1h', 'E-mail de suporte (7 dias)']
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
                Completo
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-slate-900">R$ 897</span>
                <span className="text-slate-500 text-sm">pacote</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Currículo + LinkedIn
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  3 sessões de 1h
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Preparação para entrevistas
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Suporte por 30 dias
                </li>
              </ul>
              <button 
                onClick={() => onPlanSelect({
                  name: 'Plano Completo',
                  price: 'R$ 897',
                  level: 'Nível Júnior',
                  features: ['Currículo + LinkedIn', '3 sessões de 1h', 'Preparação para entrevistas', 'Suporte por 30 dias']
                })}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Escolher Plano
              </button>
            </div>

            {/* Plano Premium */}
            <div className="border-2 border-slate-200 rounded-xl p-6 hover:border-blue-300 transition-colors">
              <h3 className="text-slate-900 mb-2">
                Premium
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-slate-900">R$ 1.497</span>
                <span className="text-slate-500 text-sm">3 meses</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Tudo do Completo
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  6 sessões de mentoria
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Acompanhamento contínuo
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Suporte por 90 dias
                </li>
              </ul>
              <button 
                onClick={() => onPlanSelect({
                  name: 'Plano Premium',
                  price: 'R$ 1.497',
                  level: 'Nível Júnior',
                  features: ['Tudo do Completo', '6 sessões de mentoria', 'Acompanhamento contínuo', 'Suporte por 90 dias']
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
            Pronto para Começar sua Jornada?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Agende uma conversa gratuita de 30 minutos para entender suas necessidades 
            e como podemos ajudar você a decolar na sua carreira.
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