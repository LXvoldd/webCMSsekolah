import { GraduationCap, Clock, ArrowRight } from 'lucide-react';

export default function PPDBBanner() {
  return (
    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-white">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <GraduationCap size={48} />
          <div>
            <h2 className="text-2xl font-bold mb-2">
              Pendaftaran Peserta Didik Baru
            </h2>
            <p className="text-green-100">
              Tahun Ajaran 2024/2025 telah dibuka!
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Clock size={20} />
            <span>Batas: 30 Juni 2024</span>
          </div>
          <a
            href="/PPDBDaftar"
            className="flex items-center gap-2 bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Daftar Sekarang
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </div>
  );
}