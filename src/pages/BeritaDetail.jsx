import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { getArticleBySlug } from '../services/articleService';
import { formatDate } from '../lib/utils';
import { Calendar, ArrowLeft } from 'lucide-react';


export default function BeritaDetail() {
  const { slug } = useParams(); // Ganti dari router.query
  const navigate = useNavigate(); // Ganti dari router.push/back
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      loadArticle();
    }
  }, [slug]);

  async function loadArticle() {
    try {
      const data = await getArticleBySlug(slug);
      setArticle(data);
    } catch (error) {
      console.error('Error loading article:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Artikel tidak ditemukan</h1>
          <button
            onClick={() => navigate(-1)}
            className="text-blue-600 hover:underline"
          >
            Kembali
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={20} />
          Kembali
        </button>

        <article className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
          {article.cover_image_url && (
            <img
              src={article.cover_image_url}
              alt={article.title}
              className="w-full h-96 object-cover"
            />
          )}
          
          <div className="p-8">
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                {article.category}
              </span>
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                {formatDate(article.published_at)}
              </div>
            </div>

            <h1 className="text-3xl font-bold mb-6">{article.title}</h1>
            
            <div 
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}