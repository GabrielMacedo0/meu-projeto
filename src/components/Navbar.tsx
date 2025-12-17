import { useState } from 'react';
import { Menu, X, Download, ChevronDown } from 'lucide-react';
import { ebookTracking } from '../utils/tracking';

type Page = 'home' | 'junior' | 'pleno' | 'senior' | 'payment';


interface NavbarProps {
  onOpenEbookModal: () => void;
  onNavigate: (page: Page) => void;
  currentPage: Page;
}



export function Navbar({ onOpenEbookModal, onNavigate, currentPage }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    // Se não estiver na home, navega para home primeiro
    if (currentPage !== 'home') {
      onNavigate('home');
      // Aguarda um pouco para garantir que a página foi renderizada
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    setIsMobileMenuOpen(false);
    setIsServicesDropdownOpen(false);
  };

  const handleEbookClick = () => {
    ebookTracking.ctaClick('navbar');
    onOpenEbookModal();
    setIsMobileMenuOpen(false);
  };

  const handleServiceClick = (level: 'junior' | 'pleno' | 'senior') => {
    onNavigate(level);
    setIsServicesDropdownOpen(false);
    setIsMobileServicesOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white">CC</span>
              </div>
              <span className="hidden sm:block text-slate-900">Consultoria de Carreira</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-slate-700 hover:text-blue-600 transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className="text-slate-700 hover:text-blue-600 transition-colors"
            >
              Sobre Nós
            </button>
            
            {/* Dropdown Serviços - Desktop */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <button
                className="text-slate-700 hover:text-blue-600 transition-colors flex items-center gap-1"
              >
                Serviços
                <ChevronDown className={`w-4 h-4 transition-transform ${isServicesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isServicesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 py-2 z-50">
                  <button
                    onClick={() => handleServiceClick('junior')}
                    className="w-full px-4 py-2 text-left text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Júnior
                  </button>
                  <button
                    onClick={() => handleServiceClick('pleno')}
                    className="w-full px-4 py-2 text-left text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Pleno
                  </button>
                  <button
                    onClick={() => handleServiceClick('senior')}
                    className="w-full px-4 py-2 text-left text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Sênior
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => scrollToSection('artigos')}
              className="text-slate-700 hover:text-blue-600 transition-colors"
            >
              Artigos
            </button>
            <button
              onClick={handleEbookClick}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              E-book Grátis
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200">
            <div className="flex flex-col gap-3">
              <button
                onClick={() => scrollToSection('home')}
                className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg text-left transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg text-left transition-colors"
              >
                Sobre Nós
              </button>
              
              {/* Dropdown Serviços - Mobile */}
              <div>
                <button
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                  className="w-full px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg text-left transition-colors flex items-center justify-between"
                >
                  Serviços
                  <ChevronDown className={`w-4 h-4 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isMobileServicesOpen && (
                  <div className="ml-4 mt-2 space-y-2">
                    <button
                      onClick={() => handleServiceClick('junior')}
                      className="w-full px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-left transition-colors"
                    >
                      Júnior
                    </button>
                    <button
                      onClick={() => handleServiceClick('pleno')}
                      className="w-full px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-left transition-colors"
                    >
                      Pleno
                    </button>
                    <button
                      onClick={() => handleServiceClick('senior')}
                      className="w-full px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-left transition-colors"
                    >
                      Sênior
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={() => scrollToSection('artigos')}
                className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg text-left transition-colors"
              >
                Artigos
              </button>
              <button
                onClick={handleEbookClick}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2 justify-center"
              >
                <Download className="w-4 h-4" />
                E-book Grátis
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}