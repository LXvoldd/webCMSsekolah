import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminPPDB from './pages/AdminPPDB';
import AdminBerita from './pages/AdminBerita';
import AdminAgenda from './pages/AdminAgenda';
import AdminFasilitas from './pages/AdminFasilitas';
import AdminEkskul from './pages/AdminEkskul';
import AdminGaleri from './pages/AdminGaleri';
import AdminPesan from './pages/AdminPesan';
import AdminSidebar from './components/layout/AdminSidebar';
import { getSession } from './services/authService';

function AdminApp() {
  return (
    <Routes>
      <Route path="/" element={<AdminLogin />} />
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/dashboard" element={<ProtectedRoute><AdminLayout><AdminDashboard /></AdminLayout></ProtectedRoute>} />
      <Route path="/ppdb" element={<ProtectedRoute><AdminLayout><AdminPPDB /></AdminLayout></ProtectedRoute>} />
      <Route path="/berita" element={<ProtectedRoute><AdminLayout><AdminBerita /></AdminLayout></ProtectedRoute>} />
      <Route path="/agenda" element={<ProtectedRoute><AdminLayout><AdminAgenda /></AdminLayout></ProtectedRoute>} />
      <Route path="/fasilitas" element={<ProtectedRoute><AdminLayout><AdminFasilitas /></AdminLayout></ProtectedRoute>} />
      <Route path="/ekskul" element={<ProtectedRoute><AdminLayout><AdminEkskul /></AdminLayout></ProtectedRoute>} />
      <Route path="/galeri" element={<ProtectedRoute><AdminLayout><AdminGaleri /></AdminLayout></ProtectedRoute>} />
      <Route path="/pesan" element={<ProtectedRoute><AdminLayout><AdminPesan /></AdminLayout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1 p-8">{children}</div>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { checkAuth(); }, []);

  async function checkAuth() {
    try {
      const session = await getSession();
      setUser(session?.user || null);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  if (!user) return <Navigate to="/login" replace />;

  return children;
}

export default AdminApp;