export default function HeroSection({ profile }) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {profile?.name || 'Selamat Datang di Sekolah Kami'}
          </h1>
          <p className="text-xl mb-8 opacity-90">
            {profile?.tagline || 'Membangun Generasi Unggul dan Berkarakter'}
          </p>
          <div className="flex gap-4">
            <a
              href="/PPDBDaftar"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Daftar PPDB
            </a>
            <a
              href="/Berita"
              className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Baca Berita
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}