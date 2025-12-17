import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight } from 'lucide-react';
import { ebookTracking, trackCTA } from '../utils/tracking';
import { useState, useEffect } from 'react';
import { getABTestVariant, ebookCTATest, getEbookCTAText } from '../utils/abTesting';
import type { ABTest } from '../utils/abTesting';


interface HeroProps {
  onOpenEbookModal: () => void;
}

export function Hero({ onOpenEbookModal }: HeroProps) {
  const [ctaVariant, setCtaVariant] = useState<ABTest>('control');

  useEffect(() => {
    // Determinar variante do A/B test
    const variant = getABTestVariant('ebook_cta_hero', ebookCTATest);
    setCtaVariant(variant);
  }, []);

  const handleEbookClick = () => {
    ebookTracking.ctaClick('hero');
    // Track qual variante foi clicada
    console.log(`CTA Clicked - Variant: ${ctaVariant}`);
    onOpenEbookModal();
  };

  const handleAgendarClick = () => {
    trackCTA('Agendar Conversa', 'hero');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full">
              Consultoria de Carreira
            </div>
            
            <h1 className="text-slate-900">
              Conquiste Novas Oportunidades com Clareza e Estratégia
            </h1>
            
            <p className="text-slate-600 text-lg">
              Ofereço correção de Currículo e LinkedIn, mentoria para recolocação, 
              orientação de carreira e conversas pontuais em inglês. Te ajudo a se 
              posicionar melhor, ganhar confiança e conquistar novas oportunidades.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleAgendarClick}
                className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                Agendar Conversa
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={handleEbookClick}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg"
              >
                {getEbookCTAText(ctaVariant)}
              </button>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
                alt="Profissional em ambiente de trabalho"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-slate-100">
              <p className="text-blue-600">100+</p>
              <p className="text-slate-600 text-sm">Profissionais Recolocados</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}