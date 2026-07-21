import { Link } from 'react-router-dom';

export default function PPDBBanner() {
  return (
    <div className="container mx-auto px-6 lg:px-12 py-12">
      <div className="relative rounded-[2rem] overflow-hidden bg-brand-dark text-white p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 group">
        
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop" 
            alt="Students" 
            className="w-full h-full object-cover opacity-40 transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-2xl">
          <span className="inline-block bg-brand-orange/20 text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
            Pendaftaran 2026 Dibuka
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
            Bergabunglah Menjadi Bagian dari <span className="text-brand-orange">SekolahKu</span>.
          </h2>
          <p className="text-brand-light/80 text-lg mb-8 font-light max-w-xl">
            Pendaftaran Peserta Didik Baru (PPDB) tahun ajaran baru telah dibuka. 
            Daftarkan putra-putri Anda sekarang untuk mendapatkan pendidikan terbaik.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/ppdb-daftar"
              className="bg-brand-orange text-white px-8 py-4 rounded-full font-semibold transition-transform duration-300 hover:scale-105"
            >
              Daftar Sekarang
            </Link>
            <Link
              to="/ppdb-cek-status"
              className="glass-nav-dark border border-white/20 text-white px-8 py-4 rounded-full font-semibold transition-transform duration-300 hover:scale-105 hover:bg-white/10"
            >
              Cek Status Pendaftaran
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}