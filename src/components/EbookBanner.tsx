import { Download, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ebookTracking } from '../utils/tracking';

interface EbookBannerProps {
  onOpenModal: () => void;
}

export function EbookBanner({ onOpenModal }: EbookBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (isVisible) {
      ebookTracking.bannerView();
    }
  }, [isVisible]);

  const handleBannerClick = () => {
    ebookTracking.bannerClick();
    onOpenModal();
  };

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Download className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm md:text-base">
            <span className="hidden sm:inline">🎁 </span>
            <strong>E-book Gratuito:</strong> "10 Estratégias para Turbinar Sua Carreira"
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={handleBannerClick}
            className="px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors text-sm whitespace-nowrap"
          >
            Baixar Grátis
          </button>
          
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-white/20 rounded transition-colors flex-shrink-0"
            aria-label="Fechar banner"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
