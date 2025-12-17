import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { EbookModal } from './components/EbookModal';
import { FloatingEbookCTA } from './components/FloatingEbookCTA';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Benefits } from './components/Benefits';
import { Testimonials } from './components/Testimonials';
import { BlogWithSearch } from './components/BlogWithSearch';
import { BlogPost } from './components/BlogPost';
import { ContactForm } from './components/ContactForm';
import { CTA } from './components/CTA';
import { ServiceJunior } from './pages/ServiceJunior';
import { ServicePleno } from './pages/ServicePleno';
import { ServiceSenior } from './pages/ServiceSenior';
import { Payment } from './pages/Payment';

interface BlogPostType {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  content: string;
}

export interface PlanType {
  name: string;
  price: string;
  level: string;
  features: string[];
}

type Page = 'home' | 'junior' | 'pleno' | 'senior' | 'payment';

export default function App() {
  const [selectedPost, setSelectedPost] = useState<BlogPostType | null>(null);
  const [showEbookModal, setShowEbookModal] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(null);

  // Scroll to top when changing pages
  const navigateToPage = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlanSelect = (plan: PlanType) => {
    setSelectedPlan(plan);
    navigateToPage('payment');
  };

  const handleBackFromPayment = () => {
    // Volta para a página do serviço correspondente ao nível do plano
    if (selectedPlan) {
      if (selectedPlan.level.includes('Júnior')) {
        navigateToPage('junior');
      } else if (selectedPlan.level.includes('Pleno')) {
        navigateToPage('pleno');
      } else if (selectedPlan.level.includes('Sênior')) {
        navigateToPage('senior');
      } else {
        navigateToPage('home');
      }
    } else {
      navigateToPage('home');
    }
  };

  return (
      
    <div className="min-h-screen bg-white">
      <Navbar 
        onOpenEbookModal={() => setShowEbookModal(true)}
        onNavigate={navigateToPage}
        currentPage={currentPage}
      />
      
      {currentPage === 'home' && (
        <>
          <div id="home">
            <Hero onOpenEbookModal={() => setShowEbookModal(true)} />
          </div>
          
          <About />
          
          <div id="servicos">
            <Services />
          </div>
          
          <Benefits onOpenEbookModal={() => setShowEbookModal(true)} />
          <Testimonials />
          <BlogWithSearch onPostClick={setSelectedPost} />
          <ContactForm />
          <CTA />
          
          <FloatingEbookCTA onOpenModal={() => setShowEbookModal(true)} />
        </>
      )}

      {currentPage === 'junior' && (
        <ServiceJunior 
          onBackToHome={() => navigateToPage('home')}
          onOpenEbookModal={() => setShowEbookModal(true)}
          onPlanSelect={handlePlanSelect}
        />
      )}

      {currentPage === 'pleno' && (
        <ServicePleno 
          onBackToHome={() => navigateToPage('home')}
          onOpenEbookModal={() => setShowEbookModal(true)}
          onPlanSelect={handlePlanSelect}
        />
      )}

      {currentPage === 'senior' && (
        <ServiceSenior 
          onBackToHome={() => navigateToPage('home')}
          onOpenEbookModal={() => setShowEbookModal(true)}
          onPlanSelect={handlePlanSelect}
        />
      )}

      {currentPage === 'payment' && selectedPlan && (
        <Payment 
          onBackToService={handleBackFromPayment}
          plan={selectedPlan}
        />
      )}
      
      {selectedPost && (
        <BlogPost 
          post={selectedPost} 
          onClose={() => setSelectedPost(null)}
          onOpenEbookModal={() => setShowEbookModal(true)}
        />
      )}
      
      {showEbookModal && (
        <EbookModal onClose={() => setShowEbookModal(false)} />
      )}
    </div>
  );
}