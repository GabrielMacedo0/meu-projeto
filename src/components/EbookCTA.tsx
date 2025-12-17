import { Download, Sparkles } from 'lucide-react';

interface EbookCTAProps {
  onOpenModal: () => void;
  variant?: 'default' | 'compact' | 'inline';
  location?: string;
}

export function EbookCTA({ onOpenModal, variant = 'default', }: EbookCTAProps) {
  if (variant === 'compact') {
    return (
      <button
        onClick={onOpenModal}
        className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
      >
        <Download className="w-5 h-5" />
        Baixar E-book Grátis
      </button>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="flex items-center gap-3 p-4 bg-purple-50 border-l-4 border-purple-600 rounded-lg">
        <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm text-slate-700">
            <strong>E-book Gratuito:</strong> 10 Estratégias para Turbinar Sua Carreira
          </p>
        </div>
        <button
          onClick={onOpenModal}
          className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors whitespace-nowrap"
        >
          Baixar
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 text-white text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur rounded-full mb-4">
        <Download className="w-8 h-8" />
      </div>
      <h3 className="text-white mb-3">
        Baixe Nosso E-book Gratuito
      </h3>
      <p className="text-purple-100 mb-6">
        "10 Estratégias para Turbinar Sua Carreira" - Um guia completo com dicas práticas para impulsionar seu desenvolvimento profissional.
      </p>
      <button
        onClick={onOpenModal}
        className="px-6 py-3 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
      >
        Baixar Agora
      </button>
    </div>
  );
}
