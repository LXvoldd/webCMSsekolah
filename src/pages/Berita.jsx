import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import NewsCard from '../components/public/NewsCard';
import { getPublishedArticles } from '../services/articleService';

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
    { value: 'all', label: 'Semua' },
    { value: 'BERITA', label: 'Berita' },
    { value: 'PENGUMUMAN', label: 'Pengumuman' },
    { value: 'PRESTASI', label: 'Prestasi' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Berita & Pengumuman</h1>
        
        {/* Category Filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                category === cat.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            Tidak ada artikel ditemukan.
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}