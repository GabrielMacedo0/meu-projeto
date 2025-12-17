import { X, Download, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ebookTracking } from '../utils/tracking';
import { addLead, sendEbookEmail } from '../utils/emailMarketing';

interface EbookModalProps {
  onClose: () => void;
}

export function EbookModal({ onClose }: EbookModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formStarted, setFormStarted] = useState(false);

  useEffect(() => {
    ebookTracking.modalOpen();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Track conversion
    ebookTracking.formSubmit(formData.email);
    
    // Integrar com email marketing
    try {
      const result = await addLead({
        name: formData.name,
        email: formData.email,
        source: 'ebook_download',
        tags: ['ebook', 'lead_magnet'],
      });

      // Enviar e-book por email
      await sendEbookEmail(formData.email, formData.name);
      
      console.log('Integração com email marketing:', result);
    } catch (error) {
      console.error('Erro ao integrar com email marketing:', error);
    }
    
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!formStarted) {
      setFormStarted(true);
      ebookTracking.formStart();
    }
    
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
          aria-label="Fechar"
        >
          <X className="w-5 h-5 text-slate-700" />
        </button>

        {!isSubmitted ? (
          <div className="grid md:grid-cols-2">
            {/* Left side - Image and benefits */}
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-8 md:p-12 text-white">
              <div className="mb-6">
                <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur rounded-full text-sm mb-4">
                  E-book Gratuito
                </div>
                <h2 className="text-white mb-4">
                  10 Estratégias para Turbinar Sua Carreira
                </h2>
                <p className="text-purple-100 mb-6">
                  Um guia completo com as melhores práticas para impulsionar seu desenvolvimento profissional.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-purple-50">
                    Como criar um currículo que chama atenção de recrutadores
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-purple-50">
                    Estratégias comprovadas de networking profissional
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-purple-50">
                    Como se preparar para entrevistas de forma eficaz
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-purple-50">
                    Dicas para negociar salário com confiança
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-purple-50">
                    Como planejar sua transição de carreira
                  </p>
                </div>
              </div>

              <div className="mt-8 p-4 bg-white/10 backdrop-blur rounded-lg">
                <p className="text-sm text-purple-100">
                  📥 Mais de 5.000 profissionais já baixaram este e-book!
                </p>
              </div>
            </div>

            {/* Right side - Form */}
            <div className="p-8 md:p-12">
              <h3 className="text-slate-900 mb-2">
                Baixe Gratuitamente
              </h3>
              <p className="text-slate-600 mb-6">
                Preencha os dados abaixo e receba o e-book no seu email.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-slate-700 mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="seu@email.com"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Baixar E-book Grátis
                </button>

                <p className="text-xs text-slate-500 text-center">
                  Ao baixar, você concorda em receber conteúdos sobre carreira. 
                  Seus dados estão seguros e você pode sair da lista a qualquer momento.
                </p>
              </form>
            </div>
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-slate-900 mb-3">
              E-book Enviado com Sucesso!
            </h2>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">
              Verifique seu email <strong>{formData.email}</strong> para acessar o e-book "10 Estratégias para Turbinar Sua Carreira".
            </p>
            <p className="text-sm text-slate-500 mb-8">
              Não esqueça de verificar sua caixa de spam caso não encontre o email.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
            >
              Fechar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}