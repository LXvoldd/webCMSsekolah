import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatsCard from '../components/admin/StatsCard';
import { getAllArticles } from '../services/articleService';
import { getApplicants } from '../services/ppdbService';
import { getSession } from '../services/authService';
import { Users, Newspaper, CheckCircle, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [stats, setStats] = useState({
    totalArticles: 0,
    totalApplicants: 0,
    verifiedApplicants: 0,
    pendingApplicants: 0
  });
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
    if (user) {
      loadStats();
    }
  }, [user]);

  async function loadStats() {
    try {
      const [articles, applicants] = await Promise.all([
        getAllArticles(),
        getApplicants()
      ]);

      setStats({
        totalArticles: articles.length,
        totalApplicants: applicants.length,
        verifiedApplicants: applicants.filter(a => a.status === 'VERIFIED').length,
        pendingApplicants: applicants.filter(a => a.status === 'PENDING').length
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  }

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // ✅ HANYA KONTEN, TANPA div flex & AdminSidebar
  return (
    <>
      <h1 className="text-2xl font-bold mb-8">Dashboard Admin</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Total Artikel" value={stats.totalArticles} icon={Newspaper} color="blue" />
        <StatsCard title="Total Pendaftar" value={stats.totalApplicants} icon={Users} color="green" />
        <StatsCard title="Diverifikasi" value={stats.verifiedApplicants} icon={CheckCircle} color="emerald" />
        <StatsCard title="Menunggu" value={stats.pendingApplicants} icon={Clock} color="yellow" />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Selamat Datang, Admin!</h2>
        <p className="text-gray-600">
          Gunakan menu di sidebar untuk mengelola berita dan pendaftaran PPDB.
        </p>
      </div>
    </>
  );
}