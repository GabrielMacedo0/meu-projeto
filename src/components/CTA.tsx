import { Calendar, Mail } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-white mb-6">
          Pronto Para Dar o Próximo Passo na Sua Carreira?
        </h2>
        <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
          Agende uma conversa inicial sem compromisso e descubra como posso 
          ajudar você a alcançar seus objetivos profissionais.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
            <Calendar className="w-5 h-5" />
            Agendar Conversa Gratuita
          </button>
          <button className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
            <Mail className="w-5 h-5" />
            Enviar Email
          </button>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/20">
          <p className="text-blue-100 text-sm">
            © 2025 Consultoria de Carreira. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </section>
  );
}
