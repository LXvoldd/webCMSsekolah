import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">SekolahKu</h3>
            <p className="text-gray-400">
              Membangun generasi unggul dengan pendidikan berkualitas.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak</h3>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Jl. Pendidikan No. 123, Jakarta</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+62 123 4567 890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@sekolahku.sch.id</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Tautan Cepat</h3>
            <div className="space-y-2 text-gray-400">
              <a href="/Berita" className="block hover:text-white">Berita</a>
              <a href="/PPDBDaftar" className="block hover:text-white">PPDB</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 SekolahKu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}