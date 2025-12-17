import { Star, Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const testimonials = [
  {
    name: 'Maria Silva',
    role: 'Gerente de Marketing',
    company: 'Tech Solutions',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    text: 'A consultoria foi fundamental para minha recolocação. Em apenas 2 meses consegui uma posição melhor do que esperava. O trabalho de revisão do currículo e preparação para entrevistas foi excepcional!',
    rating: 5,
  },
  {
    name: 'João Santos',
    role: 'Desenvolvedor Senior',
    company: 'Startup Inc',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    text: 'Estava há 6 meses procurando emprego sem sucesso. Depois da consultoria, recebi 3 propostas em 1 mês. A otimização do LinkedIn fez toda diferença!',
    rating: 5,
  },
  {
    name: 'Ana Carolina',
    role: 'Analista de RH',
    company: 'Corporate Group',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    text: 'O e-book já me ajudou muito, mas a mentoria personalizada foi transformadora. Hoje me sinto muito mais confiante nas entrevistas e no meu posicionamento profissional.',
    rating: 5,
  },
  {
    name: 'Pedro Oliveira',
    role: 'Coordenador de Projetos',
    company: 'Consulting Partners',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    text: 'Estava em transição de carreira e estava perdido. A orientação que recebi foi clara, estratégica e me ajudou a identificar o caminho certo. Recomendo 100%!',
    rating: 5,
  },
  {
    name: 'Juliana Costa',
    role: 'Gerente Comercial',
    company: 'Sales Pro',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80',
    text: 'As conversas em inglês me deram a confiança que faltava para participar de entrevistas em multinacionais. Hoje trabalho na empresa dos meus sonhos!',
    rating: 5,
  },
  {
    name: 'Carlos Ferreira',
    role: 'Designer UX/UI',
    company: 'Creative Studio',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
    text: 'Profissionalismo, atenção aos detalhes e resultados reais. A consultoria superou minhas expectativas e me ajudou a dobrar meu salário na nova posição.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-slate-900 mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-slate-600 text-lg">
            Histórias reais de profissionais que transformaram suas carreiras
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Quote Icon */}
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Quote className="w-5 h-5 text-blue-600" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-600 mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-slate-900 truncate">
                    {testimonial.name}
                  </p>
                  <p className="text-slate-500 text-sm truncate">
                    {testimonial.role}
                  </p>
                  <p className="text-slate-400 text-xs truncate">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
