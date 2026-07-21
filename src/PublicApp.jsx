import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Berita from './pages/Berita';
import BeritaDetail from './pages/BeritaDetail';
import PPDBDaftar from './pages/PPDBDaftar';
import PPDBCekStatus from './pages/PPDBCekStatus';
import Agenda from './pages/Agenda';
import Fasilitas from './pages/Fasilitas';
import Ekstrakurikuler from './pages/Ekstrakurikuler';
import Galeri from './pages/Galeri';
import Kontak from './pages/Kontak';

function PublicApp() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/berita" element={<Berita />} />
      <Route path="/berita/:slug" element={<BeritaDetail />} />
      <Route path="/ppdb-daftar" element={<PPDBDaftar />} />
      <Route path="/ppdb-cek-status" element={<PPDBCekStatus />} />
      <Route path="/agenda" element={<Agenda />} />
      <Route path="/fasilitas" element={<Fasilitas />} />
      <Route path="/ekstrakurikuler" element={<Ekstrakurikuler />} />
      <Route path="/galeri" element={<Galeri />} />
      <Route path="/kontak" element={<Kontak />} />
      
      {/* Fallback routes (case sensitivity fix) */}
      <Route path="/PPDBDaftar" element={<PPDBDaftar />} />
      <Route path="/PPDBCekStatus" element={<PPDBCekStatus />} />
      <Route path="/BeritaDetail" element={<BeritaDetail />} />
      <Route path="*" element={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
            <p className="text-gray-500 mb-6">Halaman tidak ditemukan</p>
            <a href="/" className="text-blue-600 hover:underline">Kembali ke Beranda</a>
          </div>
        </div>
      } />
    </Routes>
  );
}

export default PublicApp;