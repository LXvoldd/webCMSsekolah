import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import GalleryModal from '../components/public/GalleryModal';
import { getAllGalleries } from '../services/galleryService';
import { Image as ImageIcon, Loader2, Filter } from 'lucide-react';

export default function Galeri() {
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('ALL');
  
  // State for Modal Lightbox
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  useEffect(() => {
    loadGalleries();
  }, []);

  async function loadGalleries() {
    try {
      const data = await getAllGalleries();
      setGalleries(data);
    } catch (error) {
      console.error('Error loading galleries:', error);
    } finally {
      setLoading(false);
    }
  }

  const categories = [
    { id: 'ALL', label: 'Semua Kategori' },
    { id: 'KEGIATAN', label: 'Kegiatan' },
    { id: 'PRESTASI', label: 'Prestasi' },
    { id: 'FASILITAS', label: 'Fasilitas' }
  ];

  const filteredGalleries = activeCategory === 'ALL' 
    ? galleries 
    : galleries.filter(g => g.category === activeCategory);

  const openModal = (index) => {
    setSelectedImageIndex(index);
  };

  const closeModal = () => {
    setSelectedImageIndex(null);
  };

  const showNext = () => {
    setSelectedImageIndex((prev) => (prev === filteredGalleries.length - 1 ? 0 : prev + 1));
  };

  const showPrev = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? filteredGalleries.length - 1 : prev - 1));
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <div className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] mix-blend-screen"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[120px] mix-blend-screen"></div>
        </div>
        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-8">
            <ImageIcon size={28} className="text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">Galeri <span className="text-brand-orange">Sekolah</span></h1>
          <p className="text-lg md:text-xl font-light text-white/70 max-w-2xl mx-auto">
            Dokumentasi berbagai momen berharga dan kegiatan menarik di sekolah kami.
          </p>
        </div>
      </div>

      <main className="flex-grow bg-brand-light relative z-20 rounded-t-[4rem] px-6 py-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto">
          
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 ${
                  activeCategory === cat.id 
                    ? 'bg-brand-dark text-white shadow-md' 
                    : 'bg-white text-brand-dark/60 hover:text-brand-dark border border-brand-dark/10 hover:border-brand-dark/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 size={40} className="animate-spin text-brand-orange mb-4" />
            </div>
          ) : filteredGalleries.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filteredGalleries.map((item, index) => (
                <div 
                  key={item.id} 
                  className="group relative rounded-3xl overflow-hidden aspect-square bg-brand-dark/5 cursor-pointer border border-brand-dark/5 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1"
                  onClick={() => openModal(index)}
                >
                  <img 
                    src={item.image_url} 
                    alt={item.title || 'Gallery image'} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                    {item.title && (
                      <h3 className="text-white font-bold text-lg leading-tight mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h3>
                    )}
                    <p className="text-brand-orange text-xs font-bold uppercase tracking-wider translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.category}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-[2rem] border border-brand-dark/5 p-12 text-center shadow-sm">
              <ImageIcon size={48} className="mx-auto text-brand-dark/20 mb-4" />
              <p className="text-brand-dark/50 font-light text-lg">Belum ada foto dalam kategori ini.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <GalleryModal 
          images={filteredGalleries}
          currentIndex={selectedImageIndex}
          onClose={closeModal}
          onNext={showNext}
          onPrev={showPrev}
        />
      )}
    </div>
  );
}
