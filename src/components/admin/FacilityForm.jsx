import { useState, useEffect } from 'react';
import Button from '../ui/Button';
import { uploadFacilityImage } from '../../services/facilityService';

export default function FacilityForm({ facility, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image_url: '',
    condition: 'BAIK'
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(false);

  useEffect(() => {
    if (facility) {
      setFormData({
        name: facility.name || '',
        description: facility.description || '',
        image_url: facility.image_url || '',
        condition: facility.condition || 'BAIK'
      });
    }
  }, [facility]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let finalData = { ...formData };
      
      if (file) {
        setUploadProgress(true);
        const url = await uploadFacilityImage(file);
        finalData.image_url = url;
        setUploadProgress(false);
      }

      await onSave(finalData);
    } catch (error) {
      console.error('Error saving facility:', error);
    } finally {
      setLoading(false);
      setUploadProgress(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Fasilitas *</label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Kondisi *</label>
        <select
          value={formData.condition}
          onChange={(e) => handleChange('condition', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="BAIK">Baik</option>
          <option value="PERBAIKAN">Dalam Perbaikan</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Foto Fasilitas</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {formData.image_url && !file && (
          <div className="mt-2 text-sm text-gray-500">
            Gambar saat ini sudah ada. Upload baru untuk mengganti.
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
        <textarea
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        ></textarea>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Batal</Button>
        <Button type="submit" disabled={loading}>
          {loading ? (uploadProgress ? 'Mengunggah Foto...' : 'Menyimpan...') : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}
