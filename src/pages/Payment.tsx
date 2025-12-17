import { useState } from 'react';
import { ArrowLeft, CreditCard, QrCode, FileText, Check, Shield, Lock } from 'lucide-react';


interface PaymentProps {
  onBackToService: () => void;
  plan: {
    name: string;
    price: string;
    level: string;
    features: string[];
  };
}

type PaymentMethod = 'credit' | 'pix' | 'boleto';

export function Payment({ onBackToService, plan }: PaymentProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui você integraria com uma plataforma de pagamento real
    // Como Stripe, PagSeguro, Mercado Pago, etc.
    alert('Em produção, este formulário seria integrado com um gateway de pagamento real.');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBackToService}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Formulário de Pagamento */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-slate-900 mb-6">
                Finalizar Compra
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Dados Pessoais */}
                <div>
                  <h3 className="text-slate-900 mb-4">
                    Dados Pessoais
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm text-slate-700 mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        placeholder="Seu nome completo"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm text-slate-700 mb-2">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        placeholder="seu@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm text-slate-700 mb-2">
                        Telefone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        placeholder="(00) 00000-0000"
                      />
                    </div>
                    <div>
                      <label htmlFor="cpf" className="block text-sm text-slate-700 mb-2">
                        CPF *
                      </label>
                      <input
                        type="text"
                        id="cpf"
                        name="cpf"
                        required
                        value={formData.cpf}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        placeholder="000.000.000-00"
                      />
                    </div>
                  </div>
                </div>

                {/* Método de Pagamento */}
                <div>
                  <h3 className="text-slate-900 mb-4">
                    Método de Pagamento
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-3 mb-6">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('credit')}
                      className={`p-4 border-2 rounded-lg transition-all flex flex-col items-center gap-2 ${
                        paymentMethod === 'credit'
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <CreditCard className={`w-6 h-6 ${paymentMethod === 'credit' ? 'text-blue-600' : 'text-slate-600'}`} />
                      <span className={`text-sm ${paymentMethod === 'credit' ? 'text-blue-600' : 'text-slate-700'}`}>
                        Cartão de Crédito
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('pix')}
                      className={`p-4 border-2 rounded-lg transition-all flex flex-col items-center gap-2 ${
                        paymentMethod === 'pix'
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <QrCode className={`w-6 h-6 ${paymentMethod === 'pix' ? 'text-blue-600' : 'text-slate-600'}`} />
                      <span className={`text-sm ${paymentMethod === 'pix' ? 'text-blue-600' : 'text-slate-700'}`}>
                        PIX
                      </span>
                      <span className="text-xs text-green-600">-5% desconto</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('boleto')}
                      className={`p-4 border-2 rounded-lg transition-all flex flex-col items-center gap-2 ${
                        paymentMethod === 'boleto'
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <FileText className={`w-6 h-6 ${paymentMethod === 'boleto' ? 'text-blue-600' : 'text-slate-600'}`} />
                      <span className={`text-sm ${paymentMethod === 'boleto' ? 'text-blue-600' : 'text-slate-700'}`}>
                        Boleto
                      </span>
                    </button>
                  </div>

                  {/* Formulário de Cartão */}
                  {paymentMethod === 'credit' && (
                    <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
                      <div>
                        <label htmlFor="cardNumber" className="block text-sm text-slate-700 mb-2">
                          Número do Cartão *
                        </label>
                        <input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          required
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                          placeholder="0000 0000 0000 0000"
                          maxLength={19}
                        />
                      </div>
                      <div>
                        <label htmlFor="cardName" className="block text-sm text-slate-700 mb-2">
                          Nome no Cartão *
                        </label>
                        <input
                          type="text"
                          id="cardName"
                          name="cardName"
                          required
                          value={formData.cardName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                          placeholder="Nome como está no cartão"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="expiryDate" className="block text-sm text-slate-700 mb-2">
                            Validade *
                          </label>
                          <input
                            type="text"
                            id="expiryDate"
                            name="expiryDate"
                            required
                            value={formData.expiryDate}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            placeholder="MM/AA"
                            maxLength={5}
                          />
                        </div>
                        <div>
                          <label htmlFor="cvv" className="block text-sm text-slate-700 mb-2">
                            CVV *
                          </label>
                          <input
                            type="text"
                            id="cvv"
                            name="cvv"
                            required
                            value={formData.cvv}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            placeholder="000"
                            maxLength={4}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Informações PIX */}
                  {paymentMethod === 'pix' && (
                    <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-sm text-slate-700 mb-2">
                        Após confirmar o pedido, você receberá o QR Code do PIX por e-mail.
                      </p>
                      <p className="text-sm text-green-700">
                        ✓ Ganhe 5% de desconto pagando com PIX
                      </p>
                    </div>
                  )}

                  {/* Informações Boleto */}
                  {paymentMethod === 'boleto' && (
                    <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
                      <p className="text-sm text-slate-700 mb-2">
                        Após confirmar o pedido, você receberá o boleto por e-mail.
                      </p>
                      <p className="text-sm text-slate-600">
                        O boleto tem vencimento em 3 dias úteis.
                      </p>
                    </div>
                  )}
                </div>

                {/* Botão de Confirmar */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                >
                  <Lock className="w-5 h-5" />
                  Confirmar Pagamento
                </button>

                <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                  <Shield className="w-4 h-4" />
                  Pagamento 100% seguro e criptografado
                </div>
              </form>
            </div>
          </div>

          {/* Resumo do Pedido */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-24">
              <h3 className="text-slate-900 mb-4">
                Resumo do Pedido
              </h3>

              <div className="mb-4 pb-4 border-b border-slate-200">
                <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm mb-3">
                  {plan.level}
                </div>
                <h4 className="text-slate-900 mb-2">
                  {plan.name}
                </h4>
                <p className="text-slate-900 text-2xl">
                  {plan.price}
                </p>
              </div>

              <div className="space-y-3 mb-6">
                <p className="text-sm text-slate-600 mb-2">O que está incluído:</p>
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>

              {paymentMethod === 'pix' && (
                <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800">
                    <strong>Desconto PIX:</strong> -5%
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-600">Subtotal:</span>
                  <span className="text-slate-900">{plan.price}</span>
                </div>
                {paymentMethod === 'pix' && (
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-green-600 text-sm">Desconto PIX:</span>
                    <span className="text-green-600 text-sm">
                      -{(parseFloat(plan.price.replace('R$ ', '').replace('.', '').replace(',', '.')) * 0.05).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-3 border-t border-slate-200">
                  <span className="text-slate-900">Total:</span>
                  <span className="text-slate-900 text-xl">
                    {paymentMethod === 'pix' 
                      ? (parseFloat(plan.price.replace('R$ ', '').replace('.', '').replace(',', '.')) * 0.95).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                      : plan.price
                    }
                  </span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-slate-700">
                  <strong>Garantia de 7 dias:</strong> Se não ficar satisfeito, devolvemos 100% do seu dinheiro.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
