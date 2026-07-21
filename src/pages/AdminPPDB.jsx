import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PPDBTable from '../components/admin/PPDBTable';
import { getApplicants, updateApplicantStatus } from '../services/ppdbService';
import { getSession } from '../services/authService';
import { Search } from 'lucide-react';

export default function AdminPPDB() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [applicants, setApplicants] = useState([]);
  const [filteredApplicants, setFilteredApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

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
      loadApplicants();
    }
  }, [user]);

  useEffect(() => {
    filterApplicants();
  }, [applicants, searchTerm, statusFilter]);

  async function loadApplicants() {
    try {
      const data = await getApplicants();
      setApplicants(data);
    } catch (error) {
      console.error('Error loading applicants:', error);
    } finally {
      setLoading(false);
    }
  }

  function filterApplicants() {
    let filtered = applicants;

    if (searchTerm) {
      filtered = filtered.filter(
        (a) =>
          a.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          a.registration_number.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter((a) => a.status === statusFilter);
    }

    setFilteredApplicants(filtered);
  }

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateApplicantStatus(id, status);
      await loadApplicants();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // ✅ HANYA KONTEN, TANPA AdminSidebar & div flex
  return (
    <>
      <h1 className="text-2xl font-bold mb-8">Kelola Pendaftaran PPDB</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cari Pendaftar
            </label>
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari nama atau nomor pendaftaran..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Semua Status</option>
              <option value="PENDING">Pending</option>
              <option value="VERIFIED">Terverifikasi</option>
              <option value="REJECTED">Ditolak</option>
            </select>
          </div>
        </div>
      </div>

      <PPDBTable
        applicants={filteredApplicants}
        onStatusUpdate={handleStatusUpdate}
      />
    </>
  );
}