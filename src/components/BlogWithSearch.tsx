import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, ArrowRight, Search } from 'lucide-react';
import { blogTracking } from '../utils/tracking';
import { blogPosts } from './Blog';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  content: string;
}

interface BlogWithSearchProps {
  onPostClick: (post: BlogPost) => void;
}

export function BlogWithSearch({ onPostClick }: BlogWithSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = blogPosts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePostClick = (post: BlogPost) => {
    blogTracking.postClick(post.title, post.id);
    onPostClick(post);
  };

  return (
    <section id="artigos" className="py-20 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-slate-900 mb-4">
            Blog: Conteúdo de Carreira
          </h2>
          <p className="text-slate-600 text-lg mb-8">
            Dicas, estratégias e insights para impulsionar sua carreira profissional
          </p>

          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar artigos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600">
              Nenhum artigo encontrado para "{searchTerm}"
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group cursor-pointer bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300"
                onClick={() => handlePostClick(post)}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span>{post.readTime} de leitura</span>
                  </div>

                  <h3 className="text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-slate-600 mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center text-blue-600 group-hover:gap-2 transition-all">
                    <span>Ler mais</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
