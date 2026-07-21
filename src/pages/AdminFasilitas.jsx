import { useState, useEffect } from 'react';
import FacilityForm from '../components/admin/FacilityForm';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { getAllFacilities, createFacility, updateFacility, deleteFacility } from '../services/facilityService';
import { 
  Plus, Edit, Trash2, Building2, CheckCircle, Wrench, 
  Search, MapPin, Users, Package, Sparkles, TrendingUp,
  Eye, Grid3X3, List, Star, Clock, AlertTriangle
} from 'lucide-react';

export default function AdminFasilitas() {
  const [facilities, setFacilities] = useState([]);
  const [filteredFacilities, setFilteredFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingFacility, setEditingFacility] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [conditionFilter, setConditionFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => { loadFacilities(); }, []);
  useEffect(() => { filterFacilities(); }, [facilities, searchTerm, conditionFilter]);

  async function loadFacilities() {
    try {
      const data = await getAllFacilities();
      setFacilities(data || []);
    } catch (error) {
      console.error('Error loading facilities:', error);
    } finally { setLoading(false); }
  }

  function filterFacilities() {
    let filtered = facilities;
    if (searchTerm) {
      filtered = filtered.filter(f => 
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (f.description && f.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    if (conditionFilter !== 'all') {
      filtered = filtered.filter(f => f.condition === conditionFilter);
    }
    setFilteredFacilities(filtered);
  }

  const handleSave = async (facilityData) => {
    try {
      if (editingFacility) {
        await updateFacility(editingFacility.id, facilityData);
      } else {
        await createFacility(facilityData);
      }
      await loadFacilities();
      setShowForm(false);
      setEditingFacility(null);
    } catch (error) {
      console.error('Error saving facility:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus fasilitas ini?')) {
      try { await deleteFacility(id); await loadFacilities(); } 
      catch (error) { console.error('Error deleting facility:', error); }
    }
  };

  const openForm = (facility = null) => {
    setEditingFacility(facility);
    setShowForm(true);
  };

  // Stats
  const totalFacilities = facilities.length;
  const goodCondition = facilities.filter(f => f.condition === 'BAIK').length;
  const needRepair = facilities.filter(f => f.condition !== 'BAIK').length;

  const getConditionBadge = (condition) => {
    return condition === 'BAIK' 
      ? { bg: 'bg-brand-green/10', text: 'text-brand-green', icon: CheckCircle, label: 'Baik' }
      : { bg: 'bg-brand-yellow/10', text: 'text-brand-yellow', icon: Wrench, label: 'Perbaikan' };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-3 border-brand-orange/20 border-t-brand-orange mx-auto" />
          <p className="text-brand-dark/40 mt-4 font-light">Memuat data fasilitas...</p>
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
            Kelola <span className="text-brand-orange">Fasilitas</span>
          </h1>
          <p className="text-brand-dark/50 mt-1 font-light">
            {totalFacilities} fasilitas • {goodCondition} baik • {needRepair} perlu perbaikan
          </p>
        </div>
        <Button onClick={() => openForm()}>
          <Plus size={20} className="mr-2" />
          Tambah Fasilitas
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center">
              <Building2 size={20} className="text-brand-orange" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{totalFacilities}</p>
              <p className="text-xs text-brand-dark/40">Total Fasilitas</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
              <CheckCircle size={20} className="text-brand-green" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{goodCondition}</p>
              <p className="text-xs text-brand-dark/40">Kondisi Baik</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-yellow/10 flex items-center justify-center">
              <Wrench size={20} className="text-brand-yellow" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{needRepair}</p>
              <p className="text-xs text-brand-dark/40">Perlu Perbaikan</p>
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
              placeholder="Cari nama atau deskripsi fasilitas..."
              className="w-full pl-11 pr-4 py-3 bg-brand-dark/[0.02] border-2 border-transparent rounded-xl focus:border-brand-orange focus:bg-white transition-all outline-none text-sm"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {[
              { value: 'all', label: 'Semua' },
              { value: 'BAIK', label: '✅ Baik' },
              { value: 'PERBAIKAN', label: '🔧 Perbaikan' }
            ].map((c) => (
              <button
                key={c.value}
                onClick={() => setConditionFilter(c.value)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                  conditionFilter === c.value
                    ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20'
                    : 'bg-brand-dark/[0.02] text-brand-dark/60 hover:bg-brand-dark/[0.05] border border-transparent hover:border-brand-dark/10'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="flex bg-brand-dark/[0.02] rounded-xl p-1">
            <button onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'grid' ? 'bg-white text-brand-dark shadow-sm' : 'text-brand-dark/40'
              }`}>
              🎴 Grid
            </button>
            <button onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'list' ? 'bg-white text-brand-dark shadow-sm' : 'text-brand-dark/40'
              }`}>
              📋 List
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {filteredFacilities.length > 0 ? (
        viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredFacilities.map((facility) => {
              const condition = getConditionBadge(facility.condition);
              return (
                <div key={facility.id} className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm overflow-hidden hover:shadow-md transition-all group">
                  {/* Image */}
                  <div className="h-52 relative bg-gradient-to-br from-brand-dark/5 to-brand-dark/[0.02] overflow-hidden">
                    {facility.image_url ? (
                      <img src={facility.image_url} alt={facility.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full">
                        <Building2 size={56} className="text-brand-dark/10" />
                      </div>
                    )}
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${condition.bg} ${condition.text} backdrop-blur-sm`}>
                        <condition.icon size={12} />
                        {condition.label}
                      </span>
                    </div>
                    
                    {/* Actions */}
                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openForm(facility)}
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm text-brand-dark/70 hover:bg-white hover:text-brand-orange shadow-lg transition-all">
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDelete(facility.id)}
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm text-brand-dark/70 hover:bg-white hover:text-brand-red shadow-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-heading font-semibold text-brand-dark text-lg mb-2">{facility.name}</h3>
                    {facility.description && (
                      <p className="text-sm text-brand-dark/50 line-clamp-2 leading-relaxed">{facility.description}</p>
                    )}
                    
                    {/* Detail Hover */}
                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-brand-dark/5 opacity-0 group-hover:opacity-100 transition-opacity">
                      {facility.location && (
                        <span className="flex items-center gap-1 text-xs text-brand-dark/40">
                          <MapPin size={12} /> {facility.location}
                        </span>
                      )}
                      {facility.capacity && (
                        <span className="flex items-center gap-1 text-xs text-brand-dark/40">
                          <Users size={12} /> {facility.capacity}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* List View */
          <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-brand-dark/[0.02] border-b border-brand-dark/5 text-brand-dark/40 text-xs font-bold uppercase tracking-wider">
                    <th className="py-4 px-6">Fasilitas</th>
                    <th className="py-4 px-6">Deskripsi</th>
                    <th className="py-4 px-6">Lokasi</th>
                    <th className="py-4 px-6">Kondisi</th>
                    <th className="py-4 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-dark/5">
                  {filteredFacilities.map((facility) => {
                    const condition = getConditionBadge(facility.condition);
                    return (
                      <tr key={facility.id} className="hover:bg-brand-dark/[0.01] transition-colors group">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            {facility.image_url ? (
                              <img src={facility.image_url} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                            ) : (
                              <div className="w-12 h-12 rounded-xl bg-brand-dark/5 flex items-center justify-center shrink-0">
                                <Building2 size={20} className="text-brand-dark/30" />
                              </div>
                            )}
                            <span className="font-semibold text-brand-dark">{facility.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <p className="text-sm text-brand-dark/50 line-clamp-2 max-w-xs">{facility.description || '-'}</p>
                        </td>
                        <td className="py-4 px-6">
                          <span className="text-sm text-brand-dark/50 flex items-center gap-1.5">
                            <MapPin size={14} /> {facility.location || '-'}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${condition.bg} ${condition.text}`}>
                            <condition.icon size={12} /> {condition.label}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => openForm(facility)}
                              className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-dark/5 text-brand-dark/50 hover:bg-brand-dark/10 hover:text-brand-dark transition-all">
                              <Edit size={16} />
                            </button>
                            <button onClick={() => handleDelete(facility.id)}
                              className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-red/5 text-brand-red/50 hover:bg-brand-red/10 hover:text-brand-red transition-all">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm p-16 text-center">
          <div className="w-20 h-20 rounded-full bg-brand-dark/5 flex items-center justify-center mx-auto mb-6">
            <Building2 size={36} className="text-brand-dark/20" />
          </div>
          <h3 className="text-xl font-semibold text-brand-dark mb-2">
            {searchTerm || conditionFilter !== 'all' ? 'Tidak Ada Hasil' : 'Belum Ada Fasilitas'}
          </h3>
          <p className="text-brand-dark/40 mb-6">
            {searchTerm || conditionFilter !== 'all'
              ? 'Coba ubah filter atau kata kunci pencarian.'
              : 'Klik tombol "Tambah Fasilitas" untuk menambahkan data sarana prasarana.'}
          </p>
          {(searchTerm || conditionFilter !== 'all') && (
            <Button variant="secondary" onClick={() => { setSearchTerm(''); setConditionFilter('all'); }}>
              Reset Filter
            </Button>
          )}
        </div>
      )}

      <Modal
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditingFacility(null); }}
        title={editingFacility ? 'Edit Fasilitas' : 'Tambah Fasilitas Baru'}
      >
        <FacilityForm
          facility={editingFacility}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditingFacility(null); }}
        />
      </Modal>
    </div>
  );
}