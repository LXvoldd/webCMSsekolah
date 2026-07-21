import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-light/70 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="text-3xl font-bold tracking-tight text-white mb-6 inline-block">
              SekolahKu<span className="text-brand-orange">.</span>
            </Link>
            <p className="font-light text-sm leading-relaxed mb-8">
              Membangun generasi unggul melalui pendidikan berkarakter, inovatif, dan berwawasan global.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange hover:text-white transition-all text-xs font-bold">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange hover:text-white transition-all text-xs font-bold">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange hover:text-white transition-all text-xs font-bold">
                X
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Tautan Cepat</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><Link to="/berita" className="hover:text-brand-orange transition-colors">Berita & Pengumuman</Link></li>
              <li><Link to="/agenda" className="hover:text-brand-orange transition-colors">Agenda Sekolah</Link></li>
              <li><Link to="/fasilitas" className="hover:text-brand-orange transition-colors">Fasilitas</Link></li>
              <li><Link to="/ekstrakurikuler" className="hover:text-brand-orange transition-colors">Ekstrakurikuler</Link></li>
              <li><Link to="/galeri" className="hover:text-brand-orange transition-colors">Galeri Kegiatan</Link></li>
            </ul>
          </div>

          {/* Admission */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Pendaftaran</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><Link to="/ppdb-daftar" className="hover:text-brand-orange transition-colors">Informasi PPDB</Link></li>
              <li><Link to="/ppdb-daftar" className="hover:text-brand-orange transition-colors">Formulir Pendaftaran</Link></li>
              <li><Link to="/ppdb-cek-status" className="hover:text-brand-orange transition-colors">Cek Status PPDB</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-orange shrink-0 mt-0.5" />
                <span>Jl. Pendidikan No. 123, Kota Cerdas, Indonesia 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-orange shrink-0" />
                <span>+62 21 1234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-orange shrink-0" />
                <span>info@sekolahku.sch.id</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light">
          <p>&copy; {new Date().getFullYear()} SekolahKu. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/login" className="hover:text-white transition-colors">Admin Login</Link>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}