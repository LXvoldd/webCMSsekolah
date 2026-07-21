import { useState, useEffect } from 'react';
import GalleryUploader from '../components/admin/GalleryUploader';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { getAllGalleries, createGallery, deleteGallery, uploadMultipleImages } from '../services/galleryService';
import { 
  Plus, Trash2, ImageIcon, Filter, Search, Grid3X3, 
  Eye, Download, Sparkles, TrendingUp, X, CheckCircle,
  Upload, FolderOpen
} from 'lucide-react';

export default function AdminGaleri() {
  const [galleries, setGalleries] = useState([]);
  const [filteredGalleries, setFilteredGalleries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUploader, setShowUploader] = useState(false);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectMode, setSelectMode] = useState(false);

  useEffect(() => { loadGalleries(); }, []);
  useEffect(() => { filterGalleries(); }, [galleries, activeCategory, searchTerm]);

  async function loadGalleries() {
    try {
      const data = await getAllGalleries();
      setGalleries(data || []);
    } catch (error) {
      console.error('Error loading galleries:', error);
    } finally { setLoading(false); }
  }

  function filterGalleries() {
    let filtered = galleries;
    if (activeCategory !== 'ALL') {
      filtered = filtered.filter(g => g.category === activeCategory);
    }
    if (searchTerm) {
      filtered = filtered.filter(g => 
        g.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        g.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredGalleries(filtered);
  }

  const handleUploadComplete = async (files, category, title) => {
    try {
      const urls = await uploadMultipleImages(files);
      for (const url of urls) {
        await createGallery({ image_url: url, category, title });
      }
      await loadGalleries();
      setShowUploader(false);
    } catch (error) {
      console.error('Upload failed:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus foto ini?')) {
      try { await deleteGallery(id); await loadGalleries(); } 
      catch (error) { console.error('Error deleting photo:', error); }
    }
  };

  const handleBulkDelete = async () => {
    if (window.confirm(`Yakin ingin menghapus ${selectedItems.length} foto?`)) {
      try {
        for (const id of selectedItems) { await deleteGallery(id); }
        await loadGalleries();
        setSelectedItems([]);
        setSelectMode(false);
      } catch (error) { console.error('Error bulk deleting:', error); }
    }
  };

  const toggleSelect = (id) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const categories = [
    { id: 'ALL', label: 'Semua', icon: Grid3X3 },
    { id: 'KEGIATAN', label: 'Kegiatan', icon: FolderOpen },
    { id: 'PRESTASI', label: 'Prestasi', icon: Sparkles },
    { id: 'FASILITAS', label: 'Fasilitas', icon: ImageIcon }
  ];

  // Stats
  const totalPhotos = galleries.length;
  const categoryStats = categories.filter(c => c.id !== 'ALL').map(c => ({
    ...c,
    count: galleries.filter(g => g.category === c.id).length
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-3 border-brand-orange/20 border-t-brand-orange mx-auto" />
          <p className="text-brand-dark/40 mt-4 font-light">Memuat galeri foto...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-brand-dark tracking-tight">
            Kelola <span className="text-brand-orange">Galeri</span>
          </h1>
          <p className="text-brand-dark/50 mt-1 font-light">{totalPhotos} foto tersimpan</p>
        </div>
        <div className="flex gap-2">
          {selectMode && (
            <>
              <Button variant="danger" onClick={handleBulkDelete} disabled={selectedItems.length === 0}>
                <Trash2 size={18} className="mr-2" /> Hapus ({selectedItems.length})
              </Button>
              <Button variant="secondary" onClick={() => { setSelectMode(false); setSelectedItems([]); }}>
                <X size={18} className="mr-2" /> Batal
              </Button>
            </>
          )}
          <Button onClick={() => setShowUploader(true)}>
            <Upload size={20} className="mr-2" /> Upload Foto
          </Button>
          {!selectMode && (
            <button onClick={() => setSelectMode(true)} 
              className="px-4 py-2.5 bg-white border border-brand-dark/10 rounded-full text-sm font-medium text-brand-dark/60 hover:bg-brand-dark/[0.02] transition-all">
              Pilih
            </button>
          )}
        </div>
      </div>

      {/* Category Stats */}
      <div className="grid grid-cols-3 gap-4">
        {categoryStats.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.id} className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center">
                  <Icon size={20} className="text-brand-orange" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-brand-dark">{cat.count}</p>
                  <p className="text-xs text-brand-dark/40">{cat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari judul atau kategori foto..."
              className="w-full pl-11 pr-4 py-3 bg-brand-dark/[0.02] border-2 border-transparent rounded-xl focus:border-brand-orange focus:bg-white transition-all outline-none text-sm"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20'
                    : 'bg-brand-dark/[0.02] text-brand-dark/60 hover:bg-brand-dark/[0.05] border border-transparent hover:border-brand-dark/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredGalleries.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredGalleries.map((item) => (
            <div 
              key={item.id} 
              className={`relative group rounded-2xl overflow-hidden aspect-square bg-brand-dark/5 border-2 transition-all cursor-pointer ${
                selectedItems.includes(item.id) 
                  ? 'border-brand-orange shadow-lg shadow-brand-orange/20' 
                  : 'border-transparent hover:border-brand-dark/10 hover:shadow-md'
              }`}
              onClick={() => selectMode ? toggleSelect(item.id) : setSelectedImage(item)}
            >
              <img src={item.image_url} alt={item.title || ''} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              
              {/* Selection Check */}
              {selectMode && (
                <div className={`absolute top-3 left-3 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedItems.includes(item.id) 
                    ? 'bg-brand-orange border-brand-orange text-white' 
                    : 'border-white bg-black/20'
                }`}>
                  {selectedItems.includes(item.id) && <CheckCircle size={16} />}
                </div>
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <div className="flex justify-end gap-2 mb-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedImage(item); }}
                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all"
                  >
                    <Eye size={16} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-red-500 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                {item.title && (
                  <p className="text-white text-sm font-semibold truncate">{item.title}</p>
                )}
                <span className="text-white/60 text-xs">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm p-16 text-center">
          <div className="w-20 h-20 rounded-full bg-brand-dark/5 flex items-center justify-center mx-auto mb-6">
            <ImageIcon size={36} className="text-brand-dark/20" />
          </div>
          <h3 className="text-xl font-semibold text-brand-dark mb-2">
            {searchTerm || activeCategory !== 'ALL' ? 'Tidak Ada Hasil' : 'Belum Ada Foto'}
          </h3>
          <p className="text-brand-dark/40 mb-6">
            {searchTerm || activeCategory !== 'ALL'
              ? 'Coba ubah filter atau kata kunci pencarian.'
              : 'Klik "Upload Foto" untuk menambahkan foto ke galeri.'}
          </p>
          {(searchTerm || activeCategory !== 'ALL') && (
            <Button variant="secondary" onClick={() => { setSearchTerm(''); setActiveCategory('ALL'); }}>
              Reset Filter
            </Button>
          )}
          {galleries.length === 0 && (
            <Button onClick={() => setShowUploader(true)}>
              <Upload size={20} className="mr-2" /> Upload Foto Pertama
            </Button>
          )}
        </div>
      )}

      {/* Lightbox */}
      {selectedImage && !selectMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/90 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}>
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
          >
            <X size={24} />
          </button>
          <div className="max-w-5xl max-h-[90vh] relative" onClick={(e) => e.stopPropagation()}>
            <img 
              src={selectedImage.image_url} 
              alt={selectedImage.title || ''} 
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl" 
            />
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3">
              <a 
                href={selectedImage.image_url} 
                download 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium hover:bg-white/30 transition-all"
              >
                <Download size={16} /> Download
              </a>
              <button 
                onClick={() => handleDelete(selectedImage.id)}
                className="flex items-center gap-2 px-5 py-2.5 bg-red-500/80 backdrop-blur-sm text-white rounded-full text-sm font-medium hover:bg-red-500 transition-all"
              >
                <Trash2 size={16} /> Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      <Modal
        isOpen={showUploader}
        onClose={() => setShowUploader(false)}
        title="Upload Foto Galeri"
      >
        <GalleryUploader
          onUploadComplete={handleUploadComplete}
          onCancel={() => setShowUploader(false)}
        />
      </Modal>
    </div>
  );
}