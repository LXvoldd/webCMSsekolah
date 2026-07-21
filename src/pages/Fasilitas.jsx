import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FacilityGrid from '../components/public/FacilityGrid';
import { getAllFacilities } from '../services/facilityService';
import { Building2, Loader2, Sparkles } from 'lucide-react';

export default function Fasilitas() {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFacilities();
  }, []);

  async function loadFacilities() {
    try {
      const data = await getAllFacilities();
      setFacilities(data);
    } catch (error) {
      console.error('Error loading facilities:', error);
    } finally {
      setLoading(false);
    }
  }

  // Pisahkan fasilitas kondisi baik dan perbaikan untuk showcase jika perlu,
  // namun di sini kita tampilkan semua di grid.
  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <div className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-brand-green/20 rounded-full blur-[100px] mix-blend-screen"></div>
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[120px] mix-blend-screen"></div>
        </div>
        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-8">
            <Building2 size={28} className="text-brand-green" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">Fasilitas <span className="text-brand-green">Sekolah</span></h1>
          <p className="text-lg md:text-xl font-light text-white/70 max-w-2xl mx-auto">
            Sarana dan prasarana modern yang mendukung proses pembelajaran dan pengembangan karakter peserta didik.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow bg-brand-light relative z-20 rounded-t-[4rem] px-6 py-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 size={40} className="animate-spin text-brand-green mb-4" />
            </div>
          ) : facilities.length > 0 ? (
            <>
              <div className="max-w-3xl mx-auto text-center mb-16">
                <span className="inline-flex items-center gap-2 bg-brand-green/10 text-brand-green px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
                  <Sparkles size={14} /> Fasilitas Unggulan
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Mendukung Setiap Langkah Belajar</h2>
                <p className="text-brand-dark/60 font-light text-lg">Lingkungan yang nyaman dan fasilitas yang lengkap merupakan komitmen kami dalam memberikan layanan pendidikan terbaik.</p>
              </div>
              <FacilityGrid facilities={facilities} />
            </>
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-[2rem] border border-brand-dark/5 p-12 text-center shadow-sm">
              <Building2 size={48} className="mx-auto text-brand-dark/20 mb-4" />
              <p className="text-brand-dark/50 font-light text-lg">Data fasilitas belum tersedia saat ini.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
