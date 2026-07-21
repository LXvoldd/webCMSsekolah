import { useState, useEffect } from 'react';
import Button from '../ui/Button';

export default function AgendaForm({ agenda, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_date: '',
    location: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (agenda) {
      // Format the ISO string to YYYY-MM-DDThh:mm for datetime-local input
      const dateForInput = agenda.event_date ? new Date(agenda.event_date).toISOString().slice(0, 16) : '';
      setFormData({
        title: agenda.title || '',
        description: agenda.description || '',
        event_date: dateForInput,
        location: agenda.location || ''
      });
    }
  }, [agenda]);

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Convert back to ISO string for Supabase (timestamptz)
      const dataToSave = {
        ...formData,
        event_date: new Date(formData.event_date).toISOString()
      };
      await onSave(dataToSave);
    } catch (error) {
      console.error('Error saving agenda:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Agenda *</label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal & Waktu *</label>
        <input
          type="datetime-local"
          required
          value={formData.event_date}
          onChange={(e) => handleChange('event_date', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
        <input
          type="text"
          value={formData.location}
          onChange={(e) => handleChange('location', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Misal: Aula Sekolah"
        />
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
          {loading ? 'Menyimpan...' : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}
