import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/public/HeroSection';
import NewsCard from '../components/public/NewsCard';
import PPDBBanner from '../components/public/PPDBBanner';
import { getPublishedArticles } from '../services/articleService';
import { getSchoolProfile } from '../services/profileService';

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [articlesData, profileData] = await Promise.all([
        getPublishedArticles().catch(err => {
          console.error('Error articles:', err);
          return [];
        }),
        getSchoolProfile().catch(err => {
          console.error('Error profile:', err);
          return null;
        })
      ]);
      
      setArticles(articlesData || []);
      setProfile(profileData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <HeroSection profile={profile} />
      
      <main className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Berita Terbaru</h2>
            <Link to="/berita" className="text-blue-600 hover:underline">
              Lihat Semua
            </Link>
          </div>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-500">Memuat data...</p>
            </div>
          ) : articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-white rounded-lg shadow">
              <p className="text-gray-500">Belum ada berita.</p>
            </div>
          )}
        </section>

        <PPDBBanner />
      </main>

      <Footer />
    </div>
  );
}