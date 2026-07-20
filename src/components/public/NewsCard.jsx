import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { formatDate } from '../../lib/utils';

export default function NewsCard({ article }) {
  return (
    <Link 
      to={`/berita/${article.slug}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow block"
    >
      {article.cover_image_url && (
        <img 
          src={article.cover_image_url} 
          alt={article.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <span className="text-sm text-blue-600 font-semibold">
          {article.category}
        </span>
        <h3 className="text-lg font-semibold mt-2 mb-2 line-clamp-2">
          {article.title}
        </h3>
        <div className="flex items-center text-gray-500 text-sm">
          <Calendar size={14} className="mr-1" />
          <span>{formatDate(article.published_at)}</span>
        </div>
      </div>
    </Link>
  );
}