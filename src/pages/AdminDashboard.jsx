import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllArticles } from '../services/articleService';
import { getApplicants } from '../services/ppdbService';
import { getAllAgendas } from '../services/agendaService';
import { getAllExtracurriculars } from '../services/ekskulService';
import { getSession } from '../services/authService';
import { 
  Users, Newspaper, CheckCircle, Clock, CalendarDays, 
  Trophy, TrendingUp, Eye, Sparkles, ArrowRight
} from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [stats, setStats] = useState({
    totalArticles: 0,
    totalApplicants: 0,
    verifiedApplicants: 0,
    pendingApplicants: 0,
    totalAgendas: 0,
    totalEkskuls: 0,
    rejectedApplicants: 0
  });
  const [recentApplicants, setRecentApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const session = await getSession();
      if (!session) {
        navigate('/login');
        return;
      }
      setUser(session.user);
    } catch (error) {
      navigate('/login');
    } finally {
      setAuthLoading(false);
    }
  }

  useEffect(() => {
    if (user) loadStats();
  }, [user]);

  async function loadStats() {
    try {
      const [articles, applicants, agendas, ekskuls] = await Promise.all([
        getAllArticles(),
        getApplicants(),
        getAllAgendas().catch(() => []),
        getAllExtracurriculars().catch(() => [])
      ]);

      setStats({
        totalArticles: articles?.length || 0,
        totalApplicants: applicants?.length || 0,
        verifiedApplicants: applicants?.filter(a => a.status === 'VERIFIED').length || 0,
        pendingApplicants: applicants?.filter(a => a.status === 'PENDING').length || 0,
        rejectedApplicants: applicants?.filter(a => a.status === 'REJECTED').length || 0,
        totalAgendas: agendas?.length || 0,
        totalEkskuls: ekskuls?.length || 0
      });

      // Recent applicants (last 5)
      const recent = applicants?.slice(0, 5) || [];
      setRecentApplicants(recent);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  }

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-3 border-brand-orange/20 border-t-brand-orange mx-auto" />
          <p className="text-brand-dark/40 mt-4 font-light">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  const statCards = [
    { 
      title: 'Total Pendaftar', 
      value: stats.totalApplicants, 
      icon: Users, 
      color: 'from-brand-orange to-brand-orange/80',
      bg: 'bg-brand-orange/10',
      text: 'text-brand-orange'
    },
    { 
      title: 'Terverifikasi', 
      value: stats.verifiedApplicants, 
      icon: CheckCircle, 
      color: 'from-brand-green to-brand-green/80',
      bg: 'bg-brand-green/10',
      text: 'text-brand-green'
    },
    { 
      title: 'Menunggu Review', 
      value: stats.pendingApplicants, 
      icon: Clock, 
      color: 'from-brand-yellow to-brand-yellow/80',
      bg: 'bg-brand-yellow/10',
      text: 'text-brand-yellow'
    },
    { 
      title: 'Total Artikel', 
      value: stats.totalArticles, 
      icon: Newspaper, 
      color: 'from-blue-500 to-blue-500/80',
      bg: 'bg-blue-50',
      text: 'text-blue-500'
    },
    { 
      title: 'Agenda', 
      value: stats.totalAgendas, 
      icon: CalendarDays, 
      color: 'from-purple-500 to-purple-500/80',
      bg: 'bg-purple-50',
      text: 'text-purple-500'
    },
    { 
      title: 'Ekstrakurikuler', 
      value: stats.totalEkskuls, 
      icon: Trophy, 
      color: 'from-pink-500 to-pink-500/80',
      bg: 'bg-pink-50',
      text: 'text-pink-500'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-brand-dark tracking-tight">
            Selamat Datang, <span className="text-brand-orange">Admin!</span>
          </h1>
          <p className="text-brand-dark/50 mt-1 font-light">
            Pantau dan kelola seluruh aktivitas sekolah dari sini.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 bg-brand-green rounded-full animate-pulse" />
          <span className="text-sm text-brand-dark/60">Online</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((card, index) => (
          <div 
            key={index}
            className="bg-white rounded-2xl border border-brand-dark/5 p-5 shadow-sm hover:shadow-md transition-all duration-300 group cursor-default"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon size={22} className={card.text} />
              </div>
              <TrendingUp size={14} className="text-brand-dark/20 group-hover:text-brand-orange transition-colors" />
            </div>
            <p className="text-3xl font-bold text-brand-dark tracking-tight">{card.value}</p>
            <p className="text-xs text-brand-dark/40 mt-1 font-medium uppercase tracking-wider">{card.title}</p>
          </div>
        ))}
      </div>

      {/* Two Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Applicants */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-brand-dark/5 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-brand-dark/5">
            <div>
              <h2 className="font-heading text-lg font-semibold text-brand-dark">Pendaftar Terbaru</h2>
              <p className="text-xs text-brand-dark/40 mt-0.5">{stats.totalApplicants} total pendaftar</p>
            </div>
            <button 
              onClick={() => navigate('/ppdb')}
              className="flex items-center gap-1.5 text-sm font-medium text-brand-orange hover:text-brand-orange/80 transition-colors"
            >
              Lihat Semua <ArrowRight size={16} />
            </button>
          </div>
          <div className="overflow-x-auto">
            {recentApplicants.length > 0 ? (
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-brand-dark/[0.01] text-brand-dark/40 text-xs font-bold uppercase tracking-wider">
                    <th className="py-3 px-6">Nama</th>
                    <th className="py-3 px-6">No. Pendaftaran</th>
                    <th className="py-3 px-6">Jalur</th>
                    <th className="py-3 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-dark/5">
                  {recentApplicants.map((applicant) => (
                    <tr key={applicant.id} className="hover:bg-brand-dark/[0.01] transition-colors">
                      <td className="py-3 px-6">
                        <p className="font-medium text-brand-dark text-sm">{applicant.full_name}</p>
                        <p className="text-xs text-brand-dark/40">{applicant.nisn || '-'}</p>
                      </td>
                      <td className="py-3 px-6">
                        <span className="font-mono text-sm text-brand-dark/70">{applicant.registration_number}</span>
                      </td>
                      <td className="py-3 px-6">
                        <span className="text-xs font-medium bg-brand-dark/5 text-brand-dark/60 px-2.5 py-1 rounded-full">
                          {applicant.track === 'PRESTASI' ? 'Prestasi' : applicant.track === 'ZONASI' ? 'Zonasi' : 'Afirmasi'}
                        </span>
                      </td>
                      <td className="py-3 px-6">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                          applicant.status === 'VERIFIED' ? 'bg-brand-green/10 text-brand-green' :
                          applicant.status === 'REJECTED' ? 'bg-brand-red/10 text-brand-red' :
                          'bg-brand-yellow/10 text-brand-yellow'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            applicant.status === 'VERIFIED' ? 'bg-brand-green' :
                            applicant.status === 'REJECTED' ? 'bg-brand-red' :
                            'bg-brand-yellow'
                          }`} />
                          {applicant.status === 'VERIFIED' ? 'Diverifikasi' :
                           applicant.status === 'REJECTED' ? 'Ditolak' : 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-12">
                <Users size={32} className="mx-auto text-brand-dark/15 mb-3" />
                <p className="text-brand-dark/40">Belum ada pendaftar.</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions & Info */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm p-6">
            <h3 className="font-heading font-semibold text-brand-dark mb-4">Aksi Cepat</h3>
            <div className="space-y-3">
              {[
                { label: 'Kelola PPDB', path: '/ppdb', icon: Users, bg: 'bg-brand-orange/10', text: 'text-brand-orange' },
                { label: 'Tulis Berita', path: '/berita', icon: Newspaper, bg: 'bg-blue-50', text: 'text-blue-500' },
                { label: 'Tambah Agenda', path: '/agenda', icon: CalendarDays, bg: 'bg-purple-50', text: 'text-purple-500' },
                { label: 'Tambah Ekskul', path: '/ekskul', icon: Trophy, bg: 'bg-pink-50', text: 'text-pink-500' }
              ].map((action, i) => (
                <button
                  key={i}
                  onClick={() => navigate(action.path)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand-dark/[0.02] transition-colors group"
                >
                  <div className={`w-10 h-10 rounded-xl ${action.bg} flex items-center justify-center`}>
                    <action.icon size={18} className={action.text} />
                  </div>
                  <span className="font-medium text-sm text-brand-dark/70 group-hover:text-brand-dark flex-1 text-left">{action.label}</span>
                  <ArrowRight size={16} className="text-brand-dark/20 group-hover:text-brand-orange transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Stats Summary */}
          <div className="bg-gradient-to-br from-brand-dark to-brand-dark/95 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/20 rounded-full blur-3xl" />
            <div className="relative z-10">
              <Sparkles size={24} className="text-brand-orange mb-3" />
              <p className="text-2xl font-bold">{stats.verifiedApplicants}</p>
              <p className="text-white/60 text-sm">Siswa Terverifikasi</p>
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Tingkat Verifikasi</span>
                  <span className="text-brand-green font-semibold">
                    {stats.totalApplicants > 0 
                      ? Math.round((stats.verifiedApplicants / stats.totalApplicants) * 100) 
                      : 0}%
                  </span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-1.5 mt-2">
                  <div 
                    className="bg-brand-green h-1.5 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${stats.totalApplicants > 0 
                        ? Math.round((stats.verifiedApplicants / stats.totalApplicants) * 100) 
                        : 0}%` 
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}