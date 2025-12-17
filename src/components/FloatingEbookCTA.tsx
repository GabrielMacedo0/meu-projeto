import { Download, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface FloatingEbookCTAProps {
  onOpenModal: () => void;
}

export function FloatingEbookCTA({ onOpenModal }: FloatingEbookCTAProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Mostra o CTA flutuante após o usuário rolar 500px
      if (window.scrollY > 500 && !isDismissed) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-slide-up">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl shadow-2xl p-4 pr-12 max-w-sm">
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 w-6 h-6 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
          aria-label="Fechar"
        >
          <X className="w-4 h-4" />
        </button>
        
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Download className="w-5 h-5" />
          </div>
          
          <div className="flex-1">
            <p className="text-sm mb-2">
              🎁 <strong>E-book Gratuito</strong>
            </p>
            <p className="text-xs text-purple-100 mb-3">
              10 Estratégias para Turbinar Sua Carreira
            </p>
            <button
              onClick={onOpenModal}
              className="px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors text-sm w-full"
            >
              Baixar Agora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
