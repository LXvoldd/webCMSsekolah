import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { getArticleBySlug } from '../services/articleService';
import { formatDate } from '../lib/utils';
import { Calendar, ArrowLeft, Loader2, FileText } from 'lucide-react';


export default function BeritaDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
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
      <div className="min-h-screen bg-brand-dark flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center pt-32 pb-24">
          <Loader2 size={40} className="animate-spin text-brand-orange" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-brand-dark flex flex-col">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center pt-32 pb-24 text-center px-6">
          <FileText size={64} className="text-white/20 mb-6" />
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">Artikel Tidak Ditemukan</h1>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-brand-orange text-white px-6 py-3 rounded-full font-semibold hover:-translate-y-1 transition-transform"
          >
            <ArrowLeft size={18} />
            Kembali
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Navbar />
      
      {/* Hero Header for Article */}
      <div className="relative pt-32 pb-32 lg:pt-40 lg:pb-40 overflow-hidden bg-brand-dark">
        {article.cover_image_url ? (
          <>
            <div className="absolute inset-0 z-0">
              <img src={article.cover_image_url} alt={article.title} className="w-full h-full object-cover opacity-20 filter blur-sm" />
              <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/60 to-brand-dark"></div>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-brand-orange/20 rounded-full blur-[100px] mix-blend-screen"></div>
          </div>
        )}
        
        <div className="container relative z-10 mx-auto px-6 lg:px-12 max-w-4xl text-center">
          <div className="flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-widest text-brand-orange mb-6">
            <span className="bg-brand-orange/10 px-4 py-1.5 rounded-full border border-brand-orange/20">
              {article.category}
            </span>
            <div className="flex items-center gap-1.5 text-white/70">
              <Calendar size={16} />
              {formatDate(article.published_at)}
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-8">
            {article.title}
          </h1>
        </div>
      </div>

      <main className="flex-grow bg-brand-light relative z-20 rounded-t-[4rem] px-6 py-20 -mt-20 shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
        <div className="container mx-auto max-w-4xl">
          
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-brand-dark/50 hover:text-brand-orange font-semibold mb-10 transition-colors"
          >
            <span className="w-10 h-10 rounded-full bg-white border border-brand-dark/5 flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white group-hover:border-transparent transition-all shadow-sm">
              <ArrowLeft size={18} />
            </span>
            Kembali ke Berita
          </button>

          <article className="bg-white rounded-[3rem] shadow-sm border border-brand-dark/5 overflow-hidden">
            {article.cover_image_url && (
              <div className="w-full h-[400px] relative">
                <img
                  src={article.cover_image_url}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <div className="p-8 md:p-12 lg:p-16">
              <div 
                className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-brand-dark prose-p:text-brand-dark/70 prose-a:text-brand-orange hover:prose-a:text-brand-orange/80 prose-img:rounded-2xl"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}