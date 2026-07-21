import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import EkskulCard from '../components/public/EkskulCard';
import { getAllExtracurriculars } from '../services/ekskulService';
import { Trophy, Loader2 } from 'lucide-react';

export default function Ekstrakurikuler() {
  const [ekskuls, setEkskuls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadEkskuls(); }, []);

  async function loadEkskuls() {
    try {
      const data = await getAllExtracurriculars();
      setEkskuls(data);
    } catch (error) {
      console.error('Error loading ekstrakurikuler:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Navbar />
      <div className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-yellow/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[120px]" />
        </div>
        <div className="container relative z-10 mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-8">
            <Trophy size={28} className="text-brand-yellow" />
          </div>
          <h1 className="font-heading text-5xl md:text-6xl font-semibold text-white mb-6">Ekstra<span className="text-brand-yellow">kurikuler</span></h1>
          <p className="text-lg text-white/60 font-light max-w-2xl mx-auto">Kembangkan bakat & minat melalui berbagai kegiatan.</p>
        </div>
      </div>

      <main className="flex-grow bg-brand-light rounded-t-section relative z-20 shadow-[0_-20px_60px_rgba(0,0,0,0.1)] px-6 py-20">
        <div className="container mx-auto">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 size={40} className="animate-spin text-brand-yellow" />
            </div>
          ) : ekskuls.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {ekskuls.map((ekskul) => (
                <EkskulCard key={ekskul.id} ekskul={ekskul} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Trophy size={48} className="mx-auto text-brand-dark/20 mb-4" />
              <p className="text-brand-dark/40 text-lg">Belum ada data ekstrakurikuler.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}