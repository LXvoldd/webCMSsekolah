import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Berita from './pages/Berita';
import BeritaDetail from './pages/BeritaDetail';
import PPDBDaftar from './pages/PPDBDaftar';
import PPDBCekStatus from './pages/PPDBCekStatus';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminPPDB from './pages/AdminPPDB';
import AdminBerita from './pages/AdminBerita';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/berita" element={<Berita />} />
        <Route path="/berita/:slug" element={<BeritaDetail />} />
        <Route path="/BeritaDetail" element={<BeritaDetail />} />
        <Route path="/ppdb-daftar" element={<PPDBDaftar />} />
        <Route path="/ppdb-cek-status" element={<PPDBCekStatus />} />
        <Route path="/PPDBDaftar" element={<PPDBDaftar />} />
        <Route path="/PPDBCekStatus" element={<PPDBCekStatus />} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/ppdb" element={<AdminPPDB />} />
        <Route path="/admin/berita" element={<AdminBerita />} />
        <Route path="/AdminLogin" element={<AdminLogin />} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/AdminPPDB" element={<AdminPPDB />} />
        <Route path="/AdminBerita" element={<AdminBerita />} />
      </Routes>
    </Router>
  );
}

export default App;