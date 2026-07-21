import { useState, useEffect } from 'react';
import AgendaForm from '../components/admin/AgendaForm';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Badge from '../components/ui/Badge';
import { getAllAgendas, createAgenda, updateAgenda, deleteAgenda } from '../services/agendaService';
import { formatDate } from '../lib/utils';
import { Plus, Edit, Trash2, CalendarDays, CheckCircle2, Clock, MapPin, Users, Flag } from 'lucide-react';

export default function AdminAgenda() {
  const [agendas, setAgendas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAgenda, setEditingAgenda] = useState(null);
  const [filter, setFilter] = useState('all'); // all, upcoming, completed

  useEffect(() => {
    loadAgendas();
  }, []);

  async function loadAgendas() {
    try {
      const data = await getAllAgendas();
      setAgendas(data);
    } catch (error) {
      console.error('Error loading agendas:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleSave = async (agendaData) => {
    try {
      if (editingAgenda) {
        await updateAgenda(editingAgenda.id, agendaData);
      } else {
        await createAgenda(agendaData);
      }
      await loadAgendas();
      setShowForm(false);
      setEditingAgenda(null);
    } catch (error) {
      console.error('Error saving agenda:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus agenda ini?')) {
      try {
        await deleteAgenda(id);
        await loadAgendas();
      } catch (error) {
        console.error('Error deleting agenda:', error);
      }
    }
  };

  const handleToggleStatus = async (agenda) => {
    const newStatus = agenda.status === 'COMPLETED' ? 'UPCOMING' : 'COMPLETED';
    try {
      await updateAgenda(agenda.id, { status: newStatus });
      await loadAgendas();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const openForm = (agenda = null) => {
    setEditingAgenda(agenda);
    setShowForm(true);
  };

  // Filter agendas
  const filteredAgendas = agendas.filter(a => {
    if (filter === 'upcoming') return a.status !== 'COMPLETED';
    if (filter === 'completed') return a.status === 'COMPLETED';
    return true;
  });

  // Stats
  const totalAgendas = agendas.length;
  const upcomingAgendas = agendas.filter(a => a.status !== 'COMPLETED').length;
  const completedAgendas = agendas.filter(a => a.status === 'COMPLETED').length;

  return (
    <>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-brand-dark">Kelola Agenda</h1>
          <p className="text-brand-dark/50 text-sm mt-1">Atur jadwal kegiatan dan event sekolah.</p>
        </div>
        <Button onClick={() => openForm()}>
          <Plus size={20} className="mr-2" />
          Tambah Agenda
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 border border-brand-dark/5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-dark/5 flex items-center justify-center">
              <Flag size={20} className="text-brand-dark" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{totalAgendas}</p>
              <p className="text-xs text-brand-dark/50">Total Agenda</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-brand-dark/5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center">
              <Clock size={20} className="text-brand-orange" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{upcomingAgendas}</p>
              <p className="text-xs text-brand-dark/50">Akan Datang</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-brand-dark/5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
              <CheckCircle2 size={20} className="text-brand-green" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{completedAgendas}</p>
              <p className="text-xs text-brand-dark/50">Selesai</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { value: 'all', label: 'Semua' },
          { value: 'upcoming', label: 'Akan Datang' },
          { value: 'completed', label: 'Selesai' }
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
              filter === tab.value
                ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20'
                : 'bg-white text-brand-dark/60 border border-brand-dark/10 hover:border-brand-dark/20'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-brand-dark/5 overflow-hidden">
        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-10 w-10 border-2 border-brand-orange/20 border-t-brand-orange mx-auto" />
            <p className="text-brand-dark/40 mt-4 text-sm">Memuat data...</p>
          </div>
        ) : filteredAgendas.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-brand-dark/[0.02] border-b border-brand-dark/5 text-brand-dark/40 text-xs font-bold uppercase tracking-wider">
                  <th className="py-4 px-6">Agenda</th>
                  <th className="py-4 px-6">Tanggal</th>
                  <th className="py-4 px-6">Lokasi</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-dark/5">
                {filteredAgendas.map((agenda) => {
                  const isCompleted = agenda.status === 'COMPLETED';
                  
                  return (
                    <tr key={agenda.id} className={`hover:bg-brand-dark/[0.01] transition-colors group ${
                      isCompleted ? 'opacity-60' : ''
                    }`}>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isCompleted ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-orange/10 text-brand-orange'
                          }`}>
                            <CalendarDays size={18} />
                          </div>
                          <div>
                            <p className={`font-semibold ${isCompleted ? 'line-through text-brand-dark/40' : 'text-brand-dark'}`}>
                              {agenda.title}
                            </p>
                            <p className="text-xs text-brand-dark/40 line-clamp-1 mt-0.5">{agenda.description || 'Tidak ada deskripsi'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`text-sm ${isCompleted ? 'text-brand-dark/30' : 'text-brand-dark/70'}`}>
                          {formatDate(agenda.event_date)}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-1.5 text-sm text-brand-dark/50">
                          <MapPin size={14} />
                          {agenda.location || '-'}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <button
                          onClick={() => handleToggleStatus(agenda)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                            isCompleted
                              ? 'bg-brand-green/10 text-brand-green hover:bg-brand-green/20'
                              : 'bg-brand-orange/10 text-brand-orange hover:bg-brand-orange/20'
                          }`}
                        >
                          {isCompleted ? (
                            <><CheckCircle2 size={14} /> Selesai</>
                          ) : (
                            <><Clock size={14} /> Akan Datang</>
                          )}
                        </button>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleToggleStatus(agenda)}
                            className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all ${
                              isCompleted
                                ? 'bg-brand-orange/5 text-brand-orange hover:bg-brand-orange/10'
                                : 'bg-brand-green/5 text-brand-green hover:bg-brand-green/10'
                            }`}
                            title={isCompleted ? 'Tandai belum selesai' : 'Tandai selesai'}
                          >
                            {isCompleted ? <Clock size={16} /> : <CheckCircle2 size={16} />}
                          </button>
                          <button
                            onClick={() => openForm(agenda)}
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-dark/5 text-brand-dark/50 hover:bg-brand-dark/10 hover:text-brand-dark transition-all"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(agenda.id)}
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-red/5 text-brand-red/50 hover:bg-brand-red/10 hover:text-brand-red transition-all"
                          >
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
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-2xl bg-brand-dark/5 flex items-center justify-center mx-auto mb-4">
              <CalendarDays size={28} className="text-brand-dark/30" />
            </div>
            <p className="text-brand-dark/40 font-medium">Belum ada data agenda.</p>
            <p className="text-brand-dark/30 text-sm mt-1">Klik "Tambah Agenda" untuk memulai.</p>
          </div>
        )}
      </div>

      <Modal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingAgenda(null);
        }}
        title={editingAgenda ? 'Edit Agenda' : 'Tambah Agenda Baru'}
      >
        <AgendaForm
          agenda={editingAgenda}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingAgenda(null);
          }}
        />
      </Modal>
    </>
  );
}