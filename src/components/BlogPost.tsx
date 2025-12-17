import { X, Calendar, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { EbookCTA } from './EbookCTA';
import { SocialShare } from './SocialShare';
import { blogTracking, ebookTracking, trackCTA } from '../utils/tracking';
import { useEffect } from 'react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  content: string;
}

interface BlogPostProps {
  post: BlogPost;
  onClose: () => void;
  onOpenEbookModal: () => void;
}

export function BlogPost({ post, onClose, onOpenEbookModal }: BlogPostProps) {
  useEffect(() => {
    blogTracking.postView(post.title, post.id);
  }, [post.id, post.title]);

  const handleEbookClick = () => {
    ebookTracking.ctaClick('blog_post');
    onOpenEbookModal();
  };

  const handleAgendarClick = () => {
    trackCTA('Agendar Conversa', 'blog_post');
  };
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              aria-label="Fechar"
            >
              <X className="w-5 h-5 text-slate-700" />
            </button>
            
            <div className="aspect-[21/9] overflow-hidden">
              <ImageWithFallback
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Content */}
          <div className="p-8 md:p-12">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao blog
            </button>
            
            <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span>•</span>
              <span>{post.readTime} de leitura</span>
            </div>
            
            <h1 className="text-slate-900 mb-6">
              {post.title}
            </h1>

            {/* Social Share */}
            <div className="mb-8 pb-6 border-b border-slate-200">
              <SocialShare
                url={typeof window !== 'undefined' ? window.location.href : ''}
                title={post.title}
                description={post.excerpt}
              />
            </div>
            
            <div 
              className="prose prose-slate max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
              style={{
                lineHeight: '1.75',
              }}
            />
            
            <div className="mt-12 pt-8 border-t border-slate-200 space-y-6">
              {/* E-book CTA */}
              <EbookCTA onOpenModal={handleEbookClick} variant="inline" location="blog_post" />
              
              {/* Consultoria CTA */}
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-slate-900 mb-3">
                  Precisa de Ajuda Personalizada?
                </h3>
                <p className="text-slate-600 mb-4">
                  Agende uma conversa e descubra como posso ajudar você a alcançar seus objetivos profissionais.
                </p>
                <button 
                  onClick={handleAgendarClick}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Agendar Conversa
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}