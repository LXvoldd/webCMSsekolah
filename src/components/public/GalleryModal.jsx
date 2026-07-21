import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useCallback } from 'react';

export default function GalleryModal({ images, currentIndex, onClose, onPrev, onNext }) {
  if (currentIndex === null || currentIndex === undefined) return null;

  const currentImage = images[currentIndex];
  if (!currentImage) return null;

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft' && currentIndex > 0) onPrev();
    if (e.key === 'ArrowRight' && currentIndex < images.length - 1) onNext();
  }, [currentIndex, images.length, onClose, onPrev, onNext]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-brand-dark/95 backdrop-blur-md transition-opacity duration-300" onClick={onClose}></div>

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-20 w-12 h-12 flex items-center justify-center text-white/80 hover:text-white bg-white/10 hover:bg-brand-orange rounded-full backdrop-blur-sm transition-all duration-300 group shadow-lg"
      >
        <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
      </button>

      {/* Image Counter */}
      <div className="absolute top-6 left-6 z-20 text-white/90 text-sm font-bold tracking-widest bg-white/10 border border-white/10 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Prev Button */}
      {currentIndex > 0 && (
        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-6 z-20 w-14 h-14 flex items-center justify-center text-white/80 hover:text-white bg-white/10 hover:bg-brand-orange rounded-full backdrop-blur-sm transition-all duration-300 hover:-translate-x-1 shadow-lg"
        >
          <ChevronLeft size={32} />
        </button>
      )}

      {/* Image Container */}
      <div className="relative z-10 w-full max-w-6xl max-h-[90vh] flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <img
          src={currentImage.image_url}
          alt={currentImage.title || 'Galeri'}
          className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl transition-transform duration-500 scale-100"
        />
        {currentImage.title && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent p-8 rounded-b-2xl flex flex-col items-center text-center">
            {currentImage.category && (
              <span className="text-brand-orange text-xs font-bold uppercase tracking-wider mb-2">{currentImage.category}</span>
            )}
            <p className="text-white font-bold text-xl md:text-2xl">{currentImage.title}</p>
          </div>
        )}
      </div>

      {/* Next Button */}
      {currentIndex < images.length - 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-6 z-20 w-14 h-14 flex items-center justify-center text-white/80 hover:text-white bg-white/10 hover:bg-brand-orange rounded-full backdrop-blur-sm transition-all duration-300 hover:translate-x-1 shadow-lg"
        >
          <ChevronRight size={32} />
        </button>
      )}
    </div>
  );
}
