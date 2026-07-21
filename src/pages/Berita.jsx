import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import NewsCard from '../components/public/NewsCard';
import { getPublishedArticles } from '../services/articleService';
import { Newspaper, Loader2, Sparkles } from 'lucide-react';

export default function Berita() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticles();
  }, [category]);

  async function loadArticles() {
    setLoading(true);
    try {
      const categoryFilter = category === 'all' ? null : category;
      const data = await getPublishedArticles(categoryFilter);
      setArticles(data);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setLoading(false);
    }
  }

  const categories = [
    { value: 'all', label: 'Semua Berita' },
    { value: 'BERITA', label: 'Berita Umum' },
    { value: 'PENGUMUMAN', label: 'Pengumuman' },
    { value: 'PRESTASI', label: 'Prestasi' }
  ];

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-orange/20 rounded-full blur-[100px] mix-blend-screen"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-yellow/10 rounded-full blur-[120px] mix-blend-screen"></div>
        </div>
        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-8">
            <Newspaper size={28} className="text-brand-orange" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">Berita & <span className="text-brand-orange">Pengumuman</span></h1>
          <p className="text-lg md:text-xl font-light text-white/70 max-w-2xl mx-auto">
            Dapatkan informasi terbaru seputar kegiatan, prestasi, dan pengumuman penting dari sekolah.
          </p>
        </div>
      </div>

      <main className="flex-grow bg-brand-light relative z-20 rounded-t-[4rem] px-6 py-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto">
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 ${
                  category === cat.value
                    ? 'bg-brand-dark text-white shadow-md'
                    : 'bg-white text-brand-dark/60 hover:text-brand-dark border border-brand-dark/10 hover:border-brand-dark/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          {loading ? (
            <div className="text-center py-20">
              <Loader2 size={40} className="animate-spin text-brand-orange mx-auto" />
            </div>
          ) : articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-[2rem] border border-brand-dark/5 p-12 text-center shadow-sm">
              <Newspaper size={48} className="mx-auto text-brand-dark/20 mb-4" />
              <p className="text-brand-dark/50 font-light text-lg">Belum ada berita dalam kategori ini.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}