import { Link } from 'react-router-dom';
import { Calendar, ChevronRight } from 'lucide-react';
import { formatDate } from '../../lib/utils';

export default function NewsCard({ article }) {
  return (
    <Link 
      to={`/berita/${article.slug}`} 
      className="group block bg-white rounded-3xl overflow-hidden border border-brand-dark/5 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2"
    >
      {/* Image Container */}
      <div className="h-56 relative overflow-hidden bg-gradient-to-br from-brand-dark/5 to-brand-dark/[0.02]">
        {article.cover_image_url ? (
          <img 
            src={article.cover_image_url} 
            alt={article.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '';
              e.target.style.display = 'none';
            }}
          />
        ) : null}
        
        {/* Placeholder jika tidak ada gambar */}
        {!article.cover_image_url && (
          <div className="w-full h-full flex items-center justify-center bg-brand-dark/[0.02]">
            <span className="text-5xl opacity-20">📰</span>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className={`backdrop-blur-sm text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${
            article.category === 'BERITA' 
              ? 'bg-white/90 text-blue-600' 
              : article.category === 'PENGUMUMAN'
              ? 'bg-white/90 text-purple-600'
              : 'bg-white/90 text-amber-600'
          }`}>
            {article.category === 'BERITA' ? 'Berita' : 
             article.category === 'PENGUMUMAN' ? 'Pengumuman' : 'Prestasi'}
          </span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-2 text-brand-dark/50 text-sm mb-4 font-medium">
          <Calendar size={16} />
          {formatDate(article.published_at || article.created_at)}
        </div>
        
        <h3 className="text-xl md:text-2xl font-heading font-semibold text-brand-dark mb-3 line-clamp-2 leading-tight group-hover:text-brand-orange transition-colors">
          {article.title}
        </h3>
        
        <p className="text-brand-dark/50 line-clamp-2 font-light leading-relaxed mb-6">
          {article.excerpt || article.content?.replace(/<[^>]*>/g, '').substring(0, 100) + '...' || 'Baca selengkapnya tentang berita ini.'}
        </p>

        <div className="flex items-center text-brand-orange font-semibold text-sm uppercase tracking-wide group-hover:gap-3 transition-all">
          Baca Selengkapnya
          <ChevronRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}