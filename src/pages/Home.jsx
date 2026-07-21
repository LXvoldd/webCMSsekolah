import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/public/HeroSection';
import NewsCard from '../components/public/NewsCard';
import PPDBBanner from '../components/public/PPDBBanner';
import { getPublishedArticles } from '../services/articleService';
import { getSchoolProfile } from '../services/profileService';
import { ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const mainRef = useRef(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (!loading && mainRef.current) {
      // Fade-up animations for sections
      const sections = gsap.utils.toArray('.fade-up-section');
      sections.forEach(sec => {
        gsap.fromTo(sec, 
          { y: 50, opacity: 0 },
          { 
            y: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 85%',
            }
          }
        );
      });
    }
  }, [loading]);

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
    <div className="min-h-screen bg-brand-dark">
      <Navbar />
      
      <HeroSection profile={profile} />
      
      {/* Ticker Section */}
      <div className="bg-brand-orange text-brand-dark py-4 overflow-hidden relative z-20">
        <div className="flex whitespace-nowrap animate-marquee">
          <span className="text-sm font-bold tracking-widest uppercase mx-4">ADMISSIONS OPEN FOR 2026</span>
          <span className="mx-4 text-white">•</span>
          <span className="text-sm font-bold tracking-widest uppercase mx-4">EXCELLENCE IN EDUCATION</span>
          <span className="mx-4 text-white">•</span>
          <span className="text-sm font-bold tracking-widest uppercase mx-4">SHAPING THE FUTURE</span>
          <span className="mx-4 text-white">•</span>
          <span className="text-sm font-bold tracking-widest uppercase mx-4">ADMISSIONS OPEN FOR 2026</span>
          <span className="mx-4 text-white">•</span>
          <span className="text-sm font-bold tracking-widest uppercase mx-4">EXCELLENCE IN EDUCATION</span>
          <span className="mx-4 text-white">•</span>
          <span className="text-sm font-bold tracking-widest uppercase mx-4">SHAPING THE FUTURE</span>
          <span className="mx-4 text-white">•</span>
        </div>
        <style>{`
          .animate-marquee {
            animation: marquee 20s linear infinite;
          }
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* Main Content Area stacked over hero */}
      <main ref={mainRef} className="relative z-20 bg-brand-light rounded-t-[4rem] min-h-screen pb-24 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        
        {/* News Section */}
        <section className="pt-32 pb-24 px-6 lg:px-12 container mx-auto fade-up-section">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-brand-dark/10 pb-8">
            <div className="max-w-2xl">
              <h2 className="text-brand-orange text-sm font-bold tracking-widest uppercase mb-4">Latest Insights</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tight">Berita & Informasi Terbaru</h3>
            </div>
            <Link to="/berita" className="group flex items-center gap-2 mt-6 md:mt-0 text-brand-dark font-medium hover:text-brand-orange transition-colors">
              Lihat Semua Berita 
              <span className="w-8 h-8 rounded-full border border-current flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white group-hover:border-transparent transition-all">
                <ChevronRight size={16} />
              </span>
            </Link>
          </div>
          
          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-orange mx-auto"></div>
            </div>
          ) : articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.slice(0, 3).map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/50 rounded-3xl border border-brand-dark/5 backdrop-blur-sm">
              <p className="text-brand-dark/50 font-light text-lg">Belum ada berita terbaru.</p>
            </div>
          )}
        </section>

        {/* Stats / Quick Info Section */}
        <section className="bg-brand-dark text-brand-light py-32 rounded-t-[4rem] fade-up-section">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-brand-yellow text-sm font-bold tracking-widest uppercase mb-4">Mengapa SekolahKu</h2>
                <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Pendidikan Berkarakter & Inovatif.</h3>
                <p className="text-brand-light/70 text-lg font-light leading-relaxed mb-10">
                  Kami berkomitmen untuk menyediakan lingkungan belajar yang inklusif, modern, dan mendorong setiap siswa mencapai potensi terbaik mereka.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-5xl font-bold text-brand-orange mb-2">A+</h4>
                    <p className="text-brand-light/60 text-sm font-medium uppercase tracking-wider">Akreditasi</p>
                  </div>
                  <div>
                    <h4 className="text-5xl font-bold text-brand-orange mb-2">98%</h4>
                    <p className="text-brand-light/60 text-sm font-medium uppercase tracking-wider">Lulusan Terbaik</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 h-full">
                <div className="space-y-4 pt-12">
                  <div className="bg-brand-light/5 rounded-[2rem] aspect-square flex flex-col items-center justify-center p-8 text-center border border-white/5 hover:bg-brand-light/10 transition-colors">
                    <span className="text-3xl mb-4">🏫</span>
                    <h5 className="font-semibold mb-2">Fasilitas Modern</h5>
                    <p className="text-xs text-brand-light/50 font-light">Laboratorium & perpus digital.</p>
                  </div>
                  <div className="bg-brand-orange rounded-[2rem] aspect-square flex flex-col items-center justify-center p-8 text-center text-white">
                    <span className="text-3xl mb-4">🏆</span>
                    <h5 className="font-semibold mb-2">Prestasi Tinggi</h5>
                    <p className="text-xs text-white/80 font-light">Berbagai kejuaraan akademik & non-akademik.</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-brand-green rounded-[2rem] aspect-square flex flex-col items-center justify-center p-8 text-center text-white">
                    <span className="text-3xl mb-4">🌿</span>
                    <h5 className="font-semibold mb-2">Lingkungan Asri</h5>
                    <p className="text-xs text-white/80 font-light">Area hijau yang mendukung fokus belajar.</p>
                  </div>
                  <div className="bg-brand-light/5 rounded-[2rem] aspect-square flex flex-col items-center justify-center p-8 text-center border border-white/5 hover:bg-brand-light/10 transition-colors">
                    <span className="text-3xl mb-4">🤝</span>
                    <h5 className="font-semibold mb-2">Komunitas Solid</h5>
                    <p className="text-xs text-brand-light/50 font-light">Kerja sama guru, siswa & orang tua.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PPDB Banner Section */}
        <section className="bg-brand-light fade-up-section relative -mt-8 rounded-t-[4rem] pt-8 z-10">
           <PPDBBanner />
        </section>
        
      </main>

      <Footer />
    </div>
  );
}