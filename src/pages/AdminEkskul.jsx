import { useState, useEffect } from 'react';
import EkskulForm from '../components/admin/EkskulForm';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { getAllExtracurriculars, createExtracurricular, updateExtracurricular, deleteExtracurricular } from '../services/ekskulService';
import { 
  Plus, Edit, Trash2, Trophy, User, Calendar, Phone, Mail, MapPin, Users,
  Search, Sparkles, Grid3X3, List, Eye, Star, Clock, TrendingUp
} from 'lucide-react';

export default function AdminEkskul() {
  const [ekskuls, setEkskuls] = useState([]);
  const [filteredEkskuls, setFilteredEkskuls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEkskul, setEditingEkskul] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [dayFilter, setDayFilter] = useState('all');
  const [viewMode, setViewMode] = useState('table');
  const [selectedEkskul, setSelectedEkskul] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => { loadEkskuls(); }, []);
  useEffect(() => { filterEkskuls(); }, [ekskuls, searchTerm, dayFilter]);

  async function loadEkskuls() {
    try {
      const data = await getAllExtracurriculars();
      setEkskuls(data || []);
    } catch (error) {
      console.error('Error loading ekskuls:', error);
    } finally { setLoading(false); }
  }

  function filterEkskuls() {
    let filtered = ekskuls;
    if (searchTerm) {
      filtered = filtered.filter(e =>
        e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.instructor?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (dayFilter !== 'all') {
      filtered = filtered.filter(e => e.schedule_day === dayFilter);
    }
    setFilteredEkskuls(filtered);
  }

  const handleSave = async (ekskulData) => {
    try {
      if (editingEkskul) {
        await updateExtracurricular(editingEkskul.id, ekskulData);
      } else {
        await createExtracurricular(ekskulData);
      }
      await loadEkskuls();
      setShowForm(false);
      setEditingEkskul(null);
    } catch (error) {
      console.error('Error saving ekskul:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus kegiatan ekstrakurikuler ini?')) {
      try { await deleteExtracurricular(id); await loadEkskuls(); } 
      catch (error) { console.error('Error deleting ekskul:', error); }
    }
  };

  const openForm = (ekskul = null) => {
    setEditingEkskul(ekskul);
    setShowForm(true);
  };

  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  // Stats
  const totalEkskuls = ekskuls.length;
  const totalInstructors = [...new Set(ekskuls.map(e => e.instructor).filter(Boolean))].length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-3 border-brand-orange/20 border-t-brand-orange mx-auto" />
          <p className="text-brand-dark/40 mt-4 font-light">Memuat data ekstrakurikuler...</p>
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
            Kelola <span className="text-brand-orange">Ekstrakurikuler</span>
          </h1>
          <p className="text-brand-dark/50 mt-1 font-light">
            {totalEkskuls} ekskul • {totalInstructors} pembina
          </p>
        </div>
        <Button onClick={() => openForm()}>
          <Plus size={20} className="mr-2" /> Tambah Ekskul
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center">
              <Trophy size={24} className="text-brand-orange" />
            </div>
            <div>
              <p className="text-3xl font-bold text-brand-dark">{totalEkskuls}</p>
              <p className="text-xs text-brand-dark/40 font-medium uppercase tracking-wider">Total Ekskul</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center">
              <User size={24} className="text-brand-green" />
            </div>
            <div>
              <p className="text-3xl font-bold text-brand-dark">{totalInstructors}</p>
              <p className="text-xs text-brand-dark/40 font-medium uppercase tracking-wider">Pembina</p>
            </div>
          </div>
        </div>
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
              placeholder="Cari nama ekskul, pembina, atau deskripsi..."
              className="w-full pl-11 pr-4 py-3 bg-brand-dark/[0.02] border-2 border-transparent rounded-xl focus:border-brand-orange focus:bg-white transition-all outline-none text-sm"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setDayFilter('all')}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                dayFilter === 'all'
                  ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20'
                  : 'bg-brand-dark/[0.02] text-brand-dark/60 hover:bg-brand-dark/[0.05] border border-transparent hover:border-brand-dark/10'
              }`}
            >
              Semua Hari
            </button>
            {days.map(day => (
              <button
                key={day}
                onClick={() => setDayFilter(day)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                  dayFilter === day
                    ? 'bg-brand-dark text-white shadow-lg'
                    : 'bg-brand-dark/[0.02] text-brand-dark/60 hover:bg-brand-dark/[0.05] border border-transparent hover:border-brand-dark/10'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
          <div className="flex bg-brand-dark/[0.02] rounded-xl p-1">
            <button onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'table' ? 'bg-white text-brand-dark shadow-sm' : 'text-brand-dark/40'
              }`}>
              📋 List
            </button>
            <button onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'grid' ? 'bg-white text-brand-dark shadow-sm' : 'text-brand-dark/40'
              }`}>
              🎴 Grid
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {filteredEkskuls.length > 0 ? (
        viewMode === 'table' ? (
          /* Table View */
          <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-brand-dark/[0.02] border-b border-brand-dark/5 text-brand-dark/40 text-xs font-bold uppercase tracking-wider">
                    <th className="py-4 px-4">Ekskul</th>
                    <th className="py-4 px-4">Pembina</th>
                    <th className="py-4 px-4">Kontak</th>
                    <th className="py-4 px-4">Jadwal</th>
                    <th className="py-4 px-4">Lokasi</th>
                    <th className="py-4 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-dark/5">
                  {filteredEkskuls.map((ekskul) => (
                    <tr key={ekskul.id} className="hover:bg-brand-dark/[0.01] transition-colors group">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0 overflow-hidden">
                            {ekskul.image_url ? (
                              <img src={ekskul.image_url} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <Trophy size={22} />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-brand-dark text-sm">{ekskul.name}</p>
                            {ekskul.max_participants && (
                              <p className="text-xs text-brand-dark/40 flex items-center gap-1 mt-0.5">
                                <Users size={11} /> Maks {ekskul.max_participants} siswa
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2 text-brand-dark/70 text-sm">
                          <div className="w-8 h-8 rounded-full bg-brand-dark/5 flex items-center justify-center">
                            <User size={14} className="text-brand-dark/40" />
                          </div>
                          {ekskul.instructor || '-'}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="space-y-1">
                          {ekskul.instructor_phone && (
                            <a href={`tel:${ekskul.instructor_phone}`} className="flex items-center gap-1.5 text-xs text-brand-dark/50 hover:text-brand-orange transition-colors">
                              <Phone size={11} /> {ekskul.instructor_phone}
                            </a>
                          )}
                          {ekskul.instructor_email && (
                            <a href={`mailto:${ekskul.instructor_email}`} className="flex items-center gap-1.5 text-xs text-brand-dark/50 hover:text-brand-orange transition-colors">
                              <Mail size={11} /> <span className="truncate max-w-[120px]">{ekskul.instructor_email}</span>
                            </a>
                          )}
                          {!ekskul.instructor_phone && !ekskul.instructor_email && (
                            <span className="text-xs text-brand-dark/30">-</span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center gap-1.5 bg-brand-dark/5 text-brand-dark/70 text-xs font-medium px-3 py-1.5 rounded-full">
                          <Calendar size={12} />
                          {ekskul.schedule_day || '-'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        {ekskul.location ? (
                          <div className="flex items-center gap-1.5 text-sm text-brand-dark/50">
                            <MapPin size={14} />
                            <span className="truncate max-w-[100px]">{ekskul.location}</span>
                          </div>
                        ) : (
                          <span className="text-brand-dark/30 text-sm">-</span>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => { setSelectedEkskul(ekskul); setShowDetail(true); }}
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-dark/5 text-brand-dark/40 hover:bg-brand-dark/10 hover:text-brand-dark transition-all"
                            title="Lihat Detail"
                          >
                            <Eye size={16} />
                          </button>
                          <button onClick={() => openForm(ekskul)} 
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-dark/5 text-brand-dark/50 hover:bg-brand-dark/10 hover:text-brand-dark transition-all">
                            <Edit size={16} />
                          </button>
                          <button onClick={() => handleDelete(ekskul.id)} 
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-red/5 text-brand-red/50 hover:bg-brand-red/10 hover:text-brand-red transition-all">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredEkskuls.map((ekskul) => (
              <div key={ekskul.id} className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm overflow-hidden hover:shadow-md transition-all group">
                <div className="h-36 bg-gradient-to-br from-brand-orange/10 to-brand-yellow/5 flex items-center justify-center relative overflow-hidden">
                  {ekskul.image_url ? (
                    <img src={ekskul.image_url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <Trophy size={48} className="text-brand-orange/20" />
                  )}
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/90 backdrop-blur-sm text-brand-dark text-xs font-semibold px-2.5 py-1 rounded-full">
                      {ekskul.schedule_day}
                    </span>
                  </div>
                  <div className="absolute top-3 left-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openForm(ekskul)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/90 text-brand-dark/70 hover:text-brand-orange shadow-sm transition-all">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => handleDelete(ekskul.id)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/90 text-brand-dark/70 hover:text-brand-red shadow-sm transition-all">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-brand-dark mb-1">{ekskul.name}</h3>
                  <p className="text-xs text-brand-dark/50 flex items-center gap-1.5 mb-3">
                    <User size={12} /> {ekskul.instructor || 'Pembina tidak tersedia'}
                  </p>
                  {ekskul.description && (
                    <p className="text-xs text-brand-dark/40 line-clamp-2 mb-3">{ekskul.description}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {ekskul.location && (
                      <span className="inline-flex items-center gap-1 text-xs bg-brand-dark/5 text-brand-dark/50 px-2 py-1 rounded-lg">
                        <MapPin size={10} /> {ekskul.location}
                      </span>
                    )}
                    {ekskul.max_participants && (
                      <span className="inline-flex items-center gap-1 text-xs bg-brand-dark/5 text-brand-dark/50 px-2 py-1 rounded-lg">
                        <Users size={10} /> {ekskul.max_participants}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm p-16 text-center">
          <div className="w-20 h-20 rounded-full bg-brand-dark/5 flex items-center justify-center mx-auto mb-6">
            <Trophy size={36} className="text-brand-dark/20" />
          </div>
          <h3 className="text-xl font-semibold text-brand-dark mb-2">
            {searchTerm || dayFilter !== 'all' ? 'Tidak Ada Hasil' : 'Belum Ada Ekskul'}
          </h3>
          <p className="text-brand-dark/40 mb-6">
            {searchTerm || dayFilter !== 'all'
              ? 'Coba ubah filter atau kata kunci pencarian.'
              : 'Klik "Tambah Ekskul" untuk menambahkan kegiatan ekstrakurikuler.'}
          </p>
          {(searchTerm || dayFilter !== 'all') && (
            <Button variant="secondary" onClick={() => { setSearchTerm(''); setDayFilter('all'); }}>
              Reset Filter
            </Button>
          )}
        </div>
      )}

      {/* Detail Modal */}
      {showDetail && selectedEkskul && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-brand-dark/50 backdrop-blur-sm" onClick={() => { setShowDetail(false); setSelectedEkskul(null); }} />
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-8">
            <button
              onClick={() => { setShowDetail(false); setSelectedEkskul(null); }}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full hover:bg-brand-dark/5 text-brand-dark/40 hover:text-brand-dark transition-all"
            >
              ✕
            </button>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-brand-orange/10 flex items-center justify-center">
                  <Trophy size={32} className="text-brand-orange" />
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-semibold text-brand-dark">{selectedEkskul.name}</h2>
                  <p className="text-brand-dark/50">{selectedEkskul.schedule_day}</p>
                </div>
              </div>

              {selectedEkskul.description && (
                <p className="text-brand-dark/60 leading-relaxed">{selectedEkskul.description}</p>
              )}

              <div className="grid grid-cols-2 gap-4 p-6 bg-brand-dark/[0.02] rounded-2xl">
                {[
                  { label: 'Pembina', value: selectedEkskul.instructor || '-', icon: User },
                  { label: 'Telepon', value: selectedEkskul.instructor_phone || '-', icon: Phone },
                  { label: 'Email', value: selectedEkskul.instructor_email || '-', icon: Mail },
                  { label: 'Lokasi', value: selectedEkskul.location || '-', icon: MapPin },
                  { label: 'Maks Peserta', value: selectedEkskul.max_participants || '-', icon: Users },
                  { label: 'Hari', value: selectedEkskul.schedule_day || '-', icon: Calendar },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-xs text-brand-dark/40 uppercase tracking-wider font-bold flex items-center gap-1.5">
                      <item.icon size={12} /> {item.label}
                    </p>
                    <p className="font-medium text-brand-dark mt-1">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-4 border-t border-brand-dark/5">
                <button onClick={() => { setShowDetail(false); openForm(selectedEkskul); }}
                  className="flex-1 flex items-center justify-center gap-2 bg-brand-dark hover:bg-brand-dark/90 text-white font-semibold py-3 rounded-full transition-all">
                  <Edit size={16} /> Edit
                </button>
                <button onClick={() => { handleDelete(selectedEkskul.id); setShowDetail(false); }}
                  className="flex items-center justify-center gap-2 bg-brand-red/5 hover:bg-brand-red/10 text-brand-red font-semibold py-3 px-6 rounded-full transition-all">
                  <Trash2 size={16} /> Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Modal
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditingEkskul(null); }}
        title={editingEkskul ? 'Edit Ekstrakurikuler' : 'Tambah Ekskul Baru'}
      >
        <EkskulForm
          ekskul={editingEkskul}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditingEkskul(null); }}
        />
      </Modal>
    </div>
  );
}