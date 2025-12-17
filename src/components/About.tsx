import { Award, Users, Target, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const stats = [
  { label: 'Anos de Experiência', value: '10+' },
  { label: 'Profissionais Atendidos', value: '500+' },
  { label: 'Taxa de Sucesso', value: '92%' },
  { label: 'Empresas Parceiras', value: '50+' },
];

const values = [
  {
    icon: Award,
    title: 'Excelência',
    description: 'Compromisso com a qualidade em cada atendimento e orientação.',
  },
  {
    icon: Users,
    title: 'Empatia',
    description: 'Entendemos que cada jornada profissional é única e merece atenção personalizada.',
  },
  {
    icon: Target,
    title: 'Resultados',
    description: 'Focamos em estratégias práticas que geram resultados concretos.',
  },
  {
    icon: Heart,
    title: 'Propósito',
    description: 'Acreditamos que todos merecem uma carreira que traga realização e sucesso.',
  },
];

export function About() {
  return (
    <section id="sobre" className="py-20 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-slate-900 mb-4">
            Sobre Nós
          </h2>
          <p className="text-slate-600 text-lg">
            Somos apaixonados por ajudar profissionais a alcançarem todo seu potencial
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-blue-600 mb-2">
                {stat.value}
              </div>
              <p className="text-slate-600 text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-slate-900 mb-4">
              Nossa História
            </h3>
            <div className="space-y-4 text-slate-600">
              <p>
                Nossa jornada começou com uma missão clara: transformar a forma como profissionais 
                encaram suas carreiras. Ao longo dos anos, tivemos o privilégio de acompanhar 
                centenas de histórias de sucesso, desde jovens profissionais dando os primeiros 
                passos até executivos em transição de carreira.
              </p>
              <p>
                Combinamos experiência prática em Recursos Humanos, Recrutamento e Desenvolvimento 
                de Carreira com uma abordagem humana e personalizada. Acreditamos que cada pessoa 
                tem potencial único, e nosso papel é ajudá-la a descobrir e comunicar esse valor 
                ao mercado.
              </p>
              <p>
                Hoje, somos reconhecidos pela qualidade de nossos serviços e pela taxa de sucesso 
                na recolocação profissional. Mas o que nos motiva mesmo são as histórias de transformação 
                que testemunhamos todos os dias.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Equipe de consultoria em reunião"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-slate-900 mb-8 text-center">
            Nossos Valores
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="p-6 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-slate-900 mb-2">
                  {value.title}
                </h4>
                <p className="text-slate-600 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
