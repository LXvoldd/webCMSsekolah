import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApplicants, updateApplicantStatus } from '../services/ppdbService';
import { getSession } from '../services/authService';
import { 
  Search, Filter, Users, CheckCircle, Clock, XCircle,
  GraduationCap, Phone, Mail, MapPin, Eye, FileText,
  Download, MoreHorizontal, ChevronDown, TrendingUp,
  UserCheck, UserX, UserPlus, Sparkles
} from 'lucide-react';

export default function AdminPPDB() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [applicants, setApplicants] = useState([]);
  const [filteredApplicants, setFilteredApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [trackFilter, setTrackFilter] = useState('all');
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => { checkAuth(); }, []);

  async function checkAuth() {
    try {
      const session = await getSession();
      if (!session) { navigate('/login'); return; }
      setUser(session.user);
    } catch (error) { navigate('/login'); }
    finally { setAuthLoading(false); }
  }

  useEffect(() => { if (user) loadApplicants(); }, [user]);

  useEffect(() => { filterApplicants(); }, [applicants, searchTerm, statusFilter, trackFilter]);

  async function loadApplicants() {
    try {
      const data = await getApplicants();
      setApplicants(data || []);
    } catch (error) {
      console.error('Error loading applicants:', error);
    } finally { setLoading(false); }
  }

  function filterApplicants() {
    let filtered = applicants;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(a =>
        a.full_name.toLowerCase().includes(term) ||
        a.registration_number?.toLowerCase().includes(term) ||
        a.nisn?.includes(term) ||
        a.phone?.includes(term)
      );
    }
    if (statusFilter !== 'all') {
      filtered = filtered.filter(a => a.status === statusFilter);
    }
    if (trackFilter !== 'all') {
      filtered = filtered.filter(a => a.track === trackFilter);
    }
    setFilteredApplicants(filtered);
  }

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateApplicantStatus(id, status);
      await loadApplicants();
      setShowDetail(false);
      setSelectedApplicant(null);
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  // Stats
  const stats = {
    total: applicants.length,
    pending: applicants.filter(a => a.status === 'PENDING').length,
    verified: applicants.filter(a => a.status === 'VERIFIED').length,
    rejected: applicants.filter(a => a.status === 'REJECTED').length,
    prestasi: applicants.filter(a => a.track === 'PRESTASI').length,
    zonasi: applicants.filter(a => a.track === 'ZONASI').length,
    afirmasi: applicants.filter(a => a.track === 'AFIRMASI').length,
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'VERIFIED': return { bg: 'bg-brand-green/10', text: 'text-brand-green', dot: 'bg-brand-green', label: 'Terverifikasi' };
      case 'REJECTED': return { bg: 'bg-brand-red/10', text: 'text-brand-red', dot: 'bg-brand-red', label: 'Ditolak' };
      default: return { bg: 'bg-brand-yellow/10', text: 'text-brand-yellow', dot: 'bg-brand-yellow', label: 'Pending' };
    }
  };

  const getTrackBadge = (track) => {
    switch(track) {
      case 'PRESTASI': return 'bg-purple-50 text-purple-600';
      case 'AFIRMASI': return 'bg-blue-50 text-blue-600';
      default: return 'bg-amber-50 text-amber-600';
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-3 border-brand-orange/20 border-t-brand-orange mx-auto" />
          <p className="text-brand-dark/40 mt-4 font-light">Memuat data pendaftar...</p>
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
            Kelola <span className="text-brand-orange">PPDB</span>
          </h1>
          <p className="text-brand-dark/50 mt-1 font-light">
            {stats.total} pendaftar • {stats.pending} menunggu review
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-brand-dark/10 rounded-full text-sm font-medium text-brand-dark/70 hover:bg-brand-dark/[0.02] transition-all">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Pendaftar', value: stats.total, icon: Users, bg: 'bg-brand-orange/10', text: 'text-brand-orange' },
          { label: 'Terverifikasi', value: stats.verified, icon: UserCheck, bg: 'bg-brand-green/10', text: 'text-brand-green' },
          { label: 'Pending', value: stats.pending, icon: Clock, bg: 'bg-brand-yellow/10', text: 'text-brand-yellow' },
          { label: 'Ditolak', value: stats.rejected, icon: UserX, bg: 'bg-brand-red/10', text: 'text-brand-red' }
        ].map((card, i) => (
          <div key={i} className="bg-white rounded-2xl border border-brand-dark/5 p-5 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-11 h-11 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon size={22} className={card.text} />
              </div>
              <TrendingUp size={14} className="text-brand-dark/20" />
            </div>
            <p className="text-3xl font-bold text-brand-dark">{card.value}</p>
            <p className="text-xs text-brand-dark/40 mt-1 font-medium uppercase tracking-wider">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Jalur Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-brand-dark/60">Zonasi</span>
            <span className="text-lg font-bold text-amber-600">{stats.zonasi}</span>
          </div>
          <div className="w-full bg-amber-100 rounded-full h-1.5 mt-2">
            <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${stats.total > 0 ? (stats.zonasi/stats.total)*100 : 0}%` }} />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-brand-dark/60">Prestasi</span>
            <span className="text-lg font-bold text-purple-600">{stats.prestasi}</span>
          </div>
          <div className="w-full bg-purple-100 rounded-full h-1.5 mt-2">
            <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${stats.total > 0 ? (stats.prestasi/stats.total)*100 : 0}%` }} />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-brand-dark/60">Afirmasi</span>
            <span className="text-lg font-bold text-blue-600">{stats.afirmasi}</span>
          </div>
          <div className="w-full bg-blue-100 rounded-full h-1.5 mt-2">
            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${stats.total > 0 ? (stats.afirmasi/stats.total)*100 : 0}%` }} />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-brand-dark/5 p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari nama, nomor pendaftaran, NISN, atau telepon..."
              className="w-full pl-11 pr-4 py-3 bg-brand-dark/[0.02] border-2 border-transparent rounded-xl focus:border-brand-orange focus:bg-white transition-all outline-none text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 bg-brand-dark/[0.02] border-2 border-transparent rounded-xl focus:border-brand-orange outline-none text-sm text-brand-dark/70"
          >
            <option value="all">Semua Status</option>
            <option value="PENDING">⏳ Pending</option>
            <option value="VERIFIED">✅ Terverifikasi</option>
            <option value="REJECTED">❌ Ditolak</option>
          </select>
          <select
            value={trackFilter}
            onChange={(e) => setTrackFilter(e.target.value)}
            className="px-4 py-3 bg-brand-dark/[0.02] border-2 border-transparent rounded-xl focus:border-brand-orange outline-none text-sm text-brand-dark/70"
          >
            <option value="all">Semua Jalur</option>
            <option value="ZONASI">📍 Zonasi</option>
            <option value="PRESTASI">🏆 Prestasi</option>
            <option value="AFIRMASI">🤝 Afirmasi</option>
          </select>
        </div>
      </div>

      {/* Table */}
      {filteredApplicants.length > 0 ? (
        <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-brand-dark/[0.02] border-b border-brand-dark/5 text-brand-dark/40 text-xs font-bold uppercase tracking-wider">
                  <th className="py-4 px-4">No. Daftar</th>
                  <th className="py-4 px-4">Nama</th>
                  <th className="py-4 px-4">Kontak</th>
                  <th className="py-4 px-4">Jalur</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-4 text-center">Dokumen</th>
                  <th className="py-4 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-dark/5">
                {filteredApplicants.map((applicant) => {
                  const statusBadge = getStatusBadge(applicant.status);
                  const docCount = applicant.ppdb_documents?.length || 0;
                  
                  return (
                    <tr key={applicant.id} className="hover:bg-brand-dark/[0.01] transition-colors group">
                      <td className="py-4 px-4">
                        <span className="font-mono text-sm font-semibold text-brand-orange">
                          {applicant.registration_number}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-brand-dark/5 flex items-center justify-center shrink-0">
                            <Users size={18} className="text-brand-dark/40" />
                          </div>
                          <div>
                            <p className="font-semibold text-brand-dark text-sm">{applicant.full_name}</p>
                            <p className="text-xs text-brand-dark/40">
                              {applicant.gender === 'L' ? '👦 Laki-laki' : '👧 Perempuan'} • NISN: {applicant.nisn || '-'}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="space-y-1 text-xs">
                          {applicant.phone && (
                            <a href={`tel:${applicant.phone}`} className="flex items-center gap-1.5 text-brand-dark/60 hover:text-brand-orange transition-colors">
                              <Phone size={12} /> {applicant.phone}
                            </a>
                          )}
                          {applicant.email && (
                            <a href={`mailto:${applicant.email}`} className="flex items-center gap-1.5 text-brand-dark/60 hover:text-brand-orange transition-colors">
                              <Mail size={12} /> <span className="truncate max-w-[120px]">{applicant.email}</span>
                            </a>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${getTrackBadge(applicant.track)}`}>
                          {applicant.track === 'PRESTASI' ? '🏆' : applicant.track === 'AFIRMASI' ? '🤝' : '📍'}
                          {applicant.track === 'PRESTASI' ? 'Prestasi' : 
                           applicant.track === 'AFIRMASI' ? 'Afirmasi' : 'Zonasi'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${statusBadge.bg} ${statusBadge.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot}`} />
                          {statusBadge.label}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`inline-flex items-center gap-1 text-xs font-medium ${
                          docCount === 3 ? 'text-brand-green' : docCount > 0 ? 'text-brand-yellow' : 'text-brand-red'
                        }`}>
                          <FileText size={14} />
                          {docCount}/3
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex justify-end gap-1.5">
                          {/* View Detail */}
                          <button
                            onClick={() => { setSelectedApplicant(applicant); setShowDetail(true); }}
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-dark/5 text-brand-dark/40 hover:bg-brand-dark/10 hover:text-brand-dark transition-all"
                            title="Lihat Detail"
                          >
                            <Eye size={16} />
                          </button>

                          {/* Verify */}
                          {applicant.status === 'PENDING' && (
                            <button
                              onClick={() => handleStatusUpdate(applicant.id, 'VERIFIED')}
                              className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-green/5 text-brand-green/60 hover:bg-brand-green/10 hover:text-brand-green transition-all"
                              title="Verifikasi"
                            >
                              <CheckCircle size={16} />
                            </button>
                          )}

                          {/* Reject */}
                          {applicant.status === 'PENDING' && (
                            <button
                              onClick={() => handleStatusUpdate(applicant.id, 'REJECTED')}
                              className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-red/5 text-brand-red/60 hover:bg-brand-red/10 hover:text-brand-red transition-all"
                              title="Tolak"
                            >
                              <XCircle size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm p-16 text-center">
          <div className="w-20 h-20 rounded-full bg-brand-dark/5 flex items-center justify-center mx-auto mb-6">
            <Users size={36} className="text-brand-dark/20" />
          </div>
          <h3 className="text-xl font-semibold text-brand-dark mb-2">
            {searchTerm || statusFilter !== 'all' || trackFilter !== 'all' 
              ? 'Tidak Ada Hasil' 
              : 'Belum Ada Pendaftar'}
          </h3>
          <p className="text-brand-dark/40">
            {searchTerm || statusFilter !== 'all' || trackFilter !== 'all'
              ? 'Coba ubah filter atau kata kunci pencarian.'
              : 'Pendaftar PPDB akan muncul di sini setelah ada yang mendaftar.'}
          </p>
        </div>
      )}

      {/* Detail Modal */}
      {showDetail && selectedApplicant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-brand-dark/50 backdrop-blur-sm" onClick={() => { setShowDetail(false); setSelectedApplicant(null); }} />
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
            <button
              onClick={() => { setShowDetail(false); setSelectedApplicant(null); }}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full hover:bg-brand-dark/5 text-brand-dark/40 hover:text-brand-dark transition-all"
            >
              <XCircle size={20} />
            </button>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-brand-orange/10 flex items-center justify-center">
                  <GraduationCap size={32} className="text-brand-orange" />
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-semibold text-brand-dark">{selectedApplicant.full_name}</h2>
                  <p className="text-brand-dark/50 font-mono">{selectedApplicant.registration_number}</p>
                </div>
                <span className={`ml-auto px-3 py-1.5 rounded-full text-xs font-medium ${getStatusBadge(selectedApplicant.status).bg} ${getStatusBadge(selectedApplicant.status).text}`}>
                  {getStatusBadge(selectedApplicant.status).label}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 p-6 bg-brand-dark/[0.02] rounded-2xl">
                {[
                  { label: 'NISN', value: selectedApplicant.nisn || '-' },
                  { label: 'Email', value: selectedApplicant.email || '-' },
                  { label: 'Telepon', value: selectedApplicant.phone || '-' },
                  { label: 'Jenis Kelamin', value: selectedApplicant.gender === 'L' ? 'Laki-laki' : 'Perempuan' },
                  { label: 'Jalur', value: selectedApplicant.track === 'PRESTASI' ? 'Prestasi' : selectedApplicant.track === 'AFIRMASI' ? 'Afirmasi' : 'Zonasi' },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-xs text-brand-dark/40 uppercase tracking-wider font-bold">{item.label}</p>
                    <p className="font-medium text-brand-dark mt-1">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Documents */}
              {selectedApplicant.ppdb_documents?.length > 0 && (
                <div>
                  <h3 className="font-heading font-semibold text-brand-dark mb-3">Dokumen</h3>
                  <div className="space-y-2">
                    {selectedApplicant.ppdb_documents.map((doc) => (
                      <a
                        key={doc.id}
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 bg-brand-dark/[0.02] rounded-xl hover:bg-brand-dark/[0.05] transition-colors group"
                      >
                        <FileText size={18} className="text-brand-dark/30 group-hover:text-brand-orange transition-colors" />
                        <span className="text-sm text-brand-dark/70 flex-1">
                          {doc.document_type === 'KK' ? 'Kartu Keluarga' : 
                           doc.document_type === 'IJAZAH' ? 'Ijazah/SKL' : 'Akta Kelahiran'}
                        </span>
                        <Eye size={16} className="text-brand-dark/20 group-hover:text-brand-orange transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              {selectedApplicant.status === 'PENDING' && (
                <div className="flex gap-3 pt-4 border-t border-brand-dark/5">
                  <button
                    onClick={() => handleStatusUpdate(selectedApplicant.id, 'VERIFIED')}
                    className="flex-1 flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green/90 text-white font-semibold py-3.5 rounded-full transition-all hover:-translate-y-0.5"
                  >
                    <CheckCircle size={18} />
                    Verifikasi
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(selectedApplicant.id, 'REJECTED')}
                    className="flex-1 flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red/90 text-white font-semibold py-3.5 rounded-full transition-all hover:-translate-y-0.5"
                  >
                    <XCircle size={18} />
                    Tolak
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}