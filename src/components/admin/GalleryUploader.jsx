import { useState, useCallback } from 'react';
import { UploadCloud, X, Loader2 } from 'lucide-react';
import Button from '../ui/Button';

export default function GalleryUploader({ onUploadComplete, onCancel }) {
  const [files, setFiles] = useState([]);
  const [category, setCategory] = useState('KEGIATAN');
  const [title, setTitle] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
      setFiles(prev => [...prev, ...newFiles]);
    }
  }, []);

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).filter(file => file.type.startsWith('image/'));
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setUploading(true);
    
    try {
      await onUploadComplete(files, category, title);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Category & Title */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Kategori *</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={uploading}
          >
            <option value="KEGIATAN">Kegiatan</option>
            <option value="PRESTASI">Prestasi</option>
            <option value="FASILITAS">Fasilitas</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Label / Judul (Opsional)</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Biarkan kosong jika foto banyak"
            disabled={uploading}
          />
        </div>
      </div>

      {/* Drag & Drop Area */}
      <div
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
          isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:bg-gray-50'
        } ${uploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !uploading && document.getElementById('file-upload').click()}
      >
        <input
          id="file-upload"
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={handleFileInput}
          disabled={uploading}
        />
        <UploadCloud size={48} className="mx-auto text-gray-400 mb-4" />
        <p className="text-gray-600 font-medium mb-1">
          Klik atau Drag & Drop foto di sini
        </p>
        <p className="text-gray-400 text-sm">PNG, JPG, JPEG (Max. 5MB)</p>
      </div>

      {/* Selected Files Preview */}
      {files.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-700 mb-2">{files.length} File terpilih:</p>
          <div className="flex flex-wrap gap-2">
            {files.map((file, i) => (
              <div key={i} className="relative group">
                <img 
                  src={URL.createObjectURL(file)} 
                  alt={`Preview ${i}`} 
                  className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                />
                {!uploading && (
                  <button
                    onClick={() => removeFile(i)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 justify-end pt-4 border-t">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={uploading}>
          Batal
        </Button>
        <Button 
          type="button" 
          onClick={handleUpload} 
          disabled={files.length === 0 || uploading}
          className="min-w-[120px]"
        >
          {uploading ? (
            <>
              <Loader2 size={16} className="animate-spin mr-2" />
              Upload...
            </>
          ) : (
            `Upload ${files.length} Foto`
          )}
        </Button>
      </div>
    </div>
  );
}
