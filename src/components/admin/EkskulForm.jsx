import { useState, useEffect } from 'react';
import Button from '../ui/Button';

export default function EkskulForm({ ekskul, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    instructor: '',
    instructor_phone: '',
    instructor_email: '',
    schedule_day: 'Senin',
    location: '',
    max_participants: '',
    description: '',
    icon_name: '',
    image_url: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ekskul) {
      setFormData({
        name: ekskul.name || '',
        instructor: ekskul.instructor || '',
        instructor_phone: ekskul.instructor_phone || '',
        instructor_email: ekskul.instructor_email || '',
        schedule_day: ekskul.schedule_day || 'Senin',
        location: ekskul.location || '',
        max_participants: ekskul.max_participants || '',
        description: ekskul.description || '',
        icon_name: ekskul.icon_name || '',
        image_url: ekskul.image_url || ''
      });
    }
  }, [ekskul]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave(formData);
    } catch (error) {
      console.error('Error saving ekskul:', error);
    } finally {
      setLoading(false);
    }
  };

  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Ekstrakurikuler *</label>
        <input type="text" required value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-transparent" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Pembina/Pelatih *</label>
          <input type="text" required value={formData.instructor}
            onChange={(e) => handleChange('instructor', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hari Kegiatan *</label>
          <select value={formData.schedule_day}
            onChange={(e) => handleChange('schedule_day', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-transparent">
            {days.map(day => <option key={day} value={day}>{day}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">No. HP Pembina</label>
          <input type="tel" value={formData.instructor_phone}
            onChange={(e) => handleChange('instructor_phone', e.target.value)}
            placeholder="0812xxxxxxxx"
            className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Pembina</label>
          <input type="email" value={formData.instructor_email}
            onChange={(e) => handleChange('instructor_email', e.target.value)}
            placeholder="pembina@sekolah.sch.id"
            className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-transparent" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
          <input type="text" value={formData.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="Ruang Aula / Lapangan"
            className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Maks Peserta</label>
          <input type="number" value={formData.max_participants}
            onChange={(e) => handleChange('max_participants', e.target.value)}
            placeholder="30"
            className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-transparent" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
        <textarea value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3} placeholder="Deskripsi kegiatan ekstrakurikuler..."
          className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-transparent" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">URL Gambar (Opsional)</label>
        <input type="url" value={formData.image_url}
          onChange={(e) => handleChange('image_url', e.target.value)}
          placeholder="https://example.com/icon.png"
          className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-transparent" />
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Batal</Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Menyimpan...' : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}