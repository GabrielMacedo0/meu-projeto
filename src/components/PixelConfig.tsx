import { useState } from 'react';
import { Save, Eye, EyeOff } from 'lucide-react';

interface PixelConfigProps {
  onClose: () => void;
}

export function PixelConfig({ onClose }: PixelConfigProps) {
  const [config, setConfig] = useState({
    googleAnalytics: '',
    facebookPixel: '',
    googleTagManager: '',
    linkedInInsight: '',
    mailchimpApiKey: '',
    rdStationToken: '',
  });

  const [showKeys, setShowKeys] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig({
      ...config,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    // Salvar configurações no localStorage
    localStorage.setItem('pixelConfig', JSON.stringify(config));
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-slate-900">
              Configuração de Pixels e Integrações
            </h2>
            <button
              onClick={() => setShowKeys(!showKeys)}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label={showKeys ? 'Ocultar chaves' : 'Mostrar chaves'}
            >
              {showKeys ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="space-y-6">
            {/* Google Analytics */}
            <div>
              <label htmlFor="googleAnalytics" className="block text-slate-700 mb-2">
                Google Analytics 4 (GA4)
              </label>
              <input
                type={showKeys ? 'text' : 'password'}
                id="googleAnalytics"
                name="googleAnalytics"
                value={config.googleAnalytics}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="G-XXXXXXXXXX"
              />
              <p className="text-xs text-slate-500 mt-1">
                Formato: G-XXXXXXXXXX
              </p>
            </div>

            {/* Facebook Pixel */}
            <div>
              <label htmlFor="facebookPixel" className="block text-slate-700 mb-2">
                Facebook Pixel ID
              </label>
              <input
                type={showKeys ? 'text' : 'password'}
                id="facebookPixel"
                name="facebookPixel"
                value={config.facebookPixel}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="123456789012345"
              />
            </div>

            {/* Google Tag Manager */}
            <div>
              <label htmlFor="googleTagManager" className="block text-slate-700 mb-2">
                Google Tag Manager
              </label>
              <input
                type={showKeys ? 'text' : 'password'}
                id="googleTagManager"
                name="googleTagManager"
                value={config.googleTagManager}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="GTM-XXXXXXX"
              />
              <p className="text-xs text-slate-500 mt-1">
                Formato: GTM-XXXXXXX
              </p>
            </div>

            {/* LinkedIn Insight Tag */}
            <div>
              <label htmlFor="linkedInInsight" className="block text-slate-700 mb-2">
                LinkedIn Insight Tag
              </label>
              <input
                type={showKeys ? 'text' : 'password'}
                id="linkedInInsight"
                name="linkedInInsight"
                value={config.linkedInInsight}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Partner ID"
              />
            </div>

            {/* Mailchimp */}
            <div>
              <label htmlFor="mailchimpApiKey" className="block text-slate-700 mb-2">
                Mailchimp API Key
              </label>
              <input
                type={showKeys ? 'text' : 'password'}
                id="mailchimpApiKey"
                name="mailchimpApiKey"
                value={config.mailchimpApiKey}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="API Key do Mailchimp"
              />
            </div>

            {/* RD Station */}
            <div>
              <label htmlFor="rdStationToken" className="block text-slate-700 mb-2">
                RD Station Token
              </label>
              <input
                type={showKeys ? 'text' : 'password'}
                id="rdStationToken"
                name="rdStationToken"
                value={config.rdStationToken}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Token de integração RD Station"
              />
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              onClick={handleSave}
              disabled={saved}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Save className="w-5 h-5" />
              {saved ? 'Salvo!' : 'Salvar Configurações'}
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Fechar
            </button>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Nota:</strong> As configurações são salvas localmente no seu navegador. 
              Para implementação em produção, integre com seu backend.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
